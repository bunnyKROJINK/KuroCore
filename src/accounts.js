"use strict";
const fs = require("node:fs");
const project = "6b29b3a9003ca6fbe1bf";
const endpoint = "https://fra.cloud.appwrite.io/v1/account";
const service = "https://kurocore-api.babushkazelena.workers.dev";
function client(file, vault, request = fetch, fallback) {
  let cookie = "",
    pending = null,
    user = null,
    token = "",
    until = 0;
  const err = (code) => {
    throw new Error(code);
  };
  function clear() {
    cookie = "";
    user = null;
    token = "";
    until = 0;
    pending = null;
    fs.rmSync(file, { force: true });
  }
  try {
    cookie = vault.decryptString(fs.readFileSync(file));
  } catch {}
  async function api(path = "", body, method = body ? "POST" : "GET") {
    const headers = {
      "X-Appwrite-Project": project,
      "X-Appwrite-Response-Format": "2.7.2",
      "Content-Type": "application/json",
    };
    if (cookie) headers.Cookie = cookie;
    const r = await request(endpoint + path, {
      method,
      headers,
      body: JSON.stringify(body),
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      if (path === "/jwts") err("AUTH-" + r.status);
      if (r.status === 401 && !path) clear();
      err(
        r.status === 429
          ? "limit"
          : data.type === "user_already_exists"
            ? "exists"
            : r.status === 401
              ? "denied"
              : r.status >= 500
                ? "network"
                : "invalid",
      );
    }
    if (path.startsWith("/sessions/") && method === "POST") {
      const session = r.headers
        .getSetCookie()
        .find((s) => s.startsWith("a_session_" + project + "="));
      if (!session) err("session");
      cookie = session.split(";")[0];
      token = "";
      until = 0;
      if (vault.isEncryptionAvailable())
        fs.writeFileSync(file, vault.encryptString(cookie), { mode: 0o600 });
    }
    return data;
  }
  async function server(path, data = {}) {
    if (!user?.verified) err("denied");
    if (!token || Date.now() >= until) {
      try {
        token = (await api("/jwts", {})).jwt;
      } catch (e) {
        err(/^AUTH-\d{3}$/.test(e.message) ? e.message : "AUTH-NET");
      }
      if (typeof token !== "string" || !token) err("AUTH-FORMAT");
      until = Date.now() + 600000;
    }
    const options = {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      redirect: "error",
    };
    let r;
    try {
      r = await request(service + path, {
        ...options,
        signal: AbortSignal.timeout(10000),
      });
    } catch (e) {
      // Only replay a read. Chromium can use the Windows network configuration.
      if (path !== "/me" || !fallback)
        err(e.name === "TimeoutError" ? "API-TIMEOUT" : "API-NET");
      try {
        r = await fallback(service + path, {
          ...options,
          credentials: "omit",
          signal: AbortSignal.timeout(10000),
        });
      } catch (second) {
        err(second.name === "TimeoutError" ? "API-TIMEOUT" : "API-NET");
      }
    }
    if (r.status === 401) token = "";
    if (!r.ok && path === "/me") err("API-" + r.status);
    if (!r.ok)
      err(
        r.status === 409
          ? "taken"
          : r.status === 403
            ? "denied"
            : r.status === 400
              ? "invalid"
              : "server",
      );
    const result = await r.json().catch(() => null);
    if (!result || (path === "/me" && typeof result.owner !== "boolean"))
      err("API-FORMAT");
    return result;
  }
  async function refresh() {
    if (!cookie) return { guest: true };
    const u = await api();
    user = {
      id: u.$id,
      email: u.email,
      verified: u.emailVerification === true,
      registered: u.registration,
    };
    if (!user.verified) return { ...user };
    let state;
    try {
      state = await server("/me").catch((e) => {
        if (e.message === "API-401") return server("/me");
        throw e;
      });
    } catch (e) {
      const code = /^(AUTH|API)-(\d{3}|NET|TIMEOUT|FORMAT)$/.test(e.message)
        ? e.message
        : "API-UNKNOWN";
      state = { offline: true, code };
    }
    return { ...user, ...state };
  }
  async function run(cmd, d = {}) {
    const { email, password, secret } = d;
    switch (cmd) {
      case "me":
        return refresh();
      case "logout": {
        let local = false;
        try {
          if (cookie) await api("/sessions/current", undefined, "DELETE");
        } catch {
          local = true;
        }
        clear();
        return { guest: true, local };
      }
      case "register":
      case "login":
        if (cookie) err("session");
        if (cmd === "register")
          await api("", { email, password, userId: "unique()" });
        await api("/sessions/email", { email, password });
        return refresh();
      case "sendVerify":
        if (!user || user.verified) err("denied");
        await api("/verifications/email/otp", {});
        return { sent: true };
      case "verify":
        await api(
          "/verifications/email/otp",
          { userId: user.id, secret },
          "PUT",
        );
        return refresh();
      case "sendLogin":
      case "recover": {
        if (cookie) err("session");
        const t =
          cmd === "recover"
            ? await api("/recovery/otp", { email })
            : await api("/tokens/email", { userId: "unique()", email });
        pending = { kind: cmd, id: t.$id };
        return { sent: true };
      }
      case "code":
      case "reset":
        if (
          !pending ||
          pending.kind !== (cmd === "reset" ? "recover" : "sendLogin")
        )
          err("invalid");
        if (cmd === "reset") {
          await api(
            "/recovery/otp",
            { tokenId: pending.id, secret, password },
            "PUT",
          );
          pending = null;
          return { reset: true };
        }
        await api("/sessions/token", { tokenId: pending.id, secret });
        pending = null;
        return refresh();
      case "save":
        return server("/save", d);
      case "news":
        return server("/news");
      case "admin":
        return server("/admin");
      case "announce":
        return server("/announce", { message: d.message });
      case "tick":
        return server("/tick", { game: d.game });
      default:
        err("invalid");
    }
  }
  return { run, active: () => user?.verified === true };
}
function install(win, game) {
  const { ipcMain, safeStorage, app } = require("electron");
  const auth = client(
    require("node:path").join(app.getPath("userData"), "account.bin"),
    safeStorage,
    fetch,
    (url, init) => win.webContents.session.fetch(url, init),
  );
  let queue = Promise.resolve();
  function send(cmd, d) {
    const job = queue.then(() => auth.run(cmd, d));
    queue = job.catch(() => {});
    return job;
  }
  ipcMain.handle("accounts", async (e, cmd, data) => {
    if (
      e.sender !== win.webContents ||
      e.senderFrame !== win.webContents.mainFrame ||
      cmd === "tick"
    )
      return { error: "denied" };
    try {
      return await send(cmd, data);
    } catch (e) {
      return {
        error: [
          "limit",
          "exists",
          "denied",
          "invalid",
          "taken",
          "server",
          "session",
        ].includes(e.message)
          ? e.message
          : "network",
      };
    }
  });
  const beat = () => {
    if (auth.active())
      send("tick", { game: String(game() || "") }).catch(() => {});
  };
  const timer = setInterval(() => {
    if (game()) beat();
  }, 30000);
  win.once("closed", () => clearInterval(timer));
  return beat;
}
module.exports = { install, client };

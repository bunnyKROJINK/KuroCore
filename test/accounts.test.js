const test = require("node:test"),
  assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite");
const { client } = require("../src/accounts");
const profile = {
  user: "Bunny",
  nick: "Имя",
  bio: "",
  status: "",
  avatar: "",
  banner: "",
  color: "#384660",
  first: "#243349",
  second: "#101116",
  angle: 165,
  from: "#ffffff",
  to: "#bddaff",
  tilt: 90,
  font: 0,
  shine: false,
  pos: 50,
  state: 0,
  private: true,
  board: ["games", "fav", "activity"],
  games: [],
  fav: "",
  comment: "",
};
test("D1 ownership, verification, handle conflict, news and accounting", async (t) => {
  const { default: worker } = await import("../server/worker.mjs");
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  const env = {
    DB: {
      prepare(q) {
        const p = db.prepare(q);
        let params = [];
        return {
          bind(...values) {
            params = values;
            return this;
          },
          first() {
            return p.get(...params);
          },
          run() {
            return p.run(...params);
          },
          all() {
            return p.all(...params);
          },
        };
      },
      batch(list) {
        return list.map((p) => ({ results: p.all() }));
      },
    },
  };
  let user = { $id: "a", status: true, emailVerification: false };
  let accountStatus = 200;
  t.mock.method(global, "fetch", async (url, options) => {
    if (options.redirect !== "manual")
      throw new TypeError("Unsupported redirect mode");
    return Response.json(user, { status: accountStatus });
  });
  const call = (
    path,
    d = {},
    headers = { Authorization: "Bearer abcdefghijklmnop" },
  ) =>
    worker.fetch(
      new Request("https://example.org/" + path, {
        method: "POST",
        headers,
        body: JSON.stringify(d),
      }),
      env,
    );
  assert.equal((await call("me", {}, {})).status, 401);
  assert.equal((await call("me")).status, 403);
  user.emailVerification = true;
  assert.equal((await call("admin")).status, 403);
  env.OWNER_ID = "a";
  assert.equal((await call("save", profile)).status, 200);
  assert.equal((await (await call("admin")).json()).count, 1);
  assert.equal((await call("announce", { message: "Hello" })).status, 200);
  user.$id = "b";
  assert.equal(
    (await call("announce", { message: "Test", owner: true })).status,
    403,
  );
  assert.equal((await (await call("news")).json()).news.body, "Hello");
  assert.equal((await call("save", { ...profile, user: "bunny" })).status, 409);
  assert.equal(
    (await call("save", { ...profile, user: "abc", color: "url(x)" })).status,
    400,
  );
  accountStatus = 302;
  assert.equal((await call("me")).status, 503);
  accountStatus = 200;
  let time = 0;
  t.mock.method(Date, "now", () => time * 1000);
  const tick = async (s, game = "12") => {
    time = s;
    assert.equal((await call("tick", { game })).status, 200);
    return db.prepare("SELECT seconds FROM usage_clock WHERE uid=?").get("b")
      .seconds;
  };
  for (let i = 0; i <= 3600; i += 30) assert.equal(await tick(i), i);
  assert.equal(await tick(3600), 3600);
  assert.equal(await tick(3700, ""), 3600);
  assert.equal(await tick(3710), 3600);
  assert.equal((await (await call("me")).json()).points, 500);
});
test("Appwrite session stays in main and only a JWT reaches Worker", async (t) => {
  const fs = require("node:fs"),
    dir = fs.mkdtempSync(
      require("node:path").join(require("node:os").tmpdir(), "kc-"),
    );
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const mock = async (url, opt) => {
    if (url.endsWith("/sessions/email"))
      return Response.json(
        {},
        {
          headers: {
            "Set-Cookie": "a_session_6b29b3a9003ca6fbe1bf=private; Path=/",
          },
        },
      );
    if (url.endsWith("/me")) {
      assert.equal(opt.headers.Authorization, "Bearer test-token");
      assert.equal(opt.headers.Cookie, undefined);
      return Response.json({ owner: false });
    }
    assert.match(opt.headers.Cookie, /=private$/);
    if (url.endsWith("/jwts")) return Response.json({ jwt: "test-token" });
    return Response.json({ $id: "a", emailVerification: true });
  };
  const c = client(
    dir + "/cookie",
    { isEncryptionAvailable: () => false },
    mock,
  );
  const r = await c.run("login", {
    email: "test@example.com",
    password: "123456789",
  });
  assert.equal(r.owner, false);
  assert.doesNotMatch(JSON.stringify(r), /private|test-token/);
  await c.run("logout");
  assert.deepEqual(await c.run("me"), { guest: true });
});
test("Profile diagnosis, read-only fallback and automatic token renewal", async () => {
  let status = 503,
    issue = 200,
    attempts = 0,
    fallbackCalls = 0;
  const mock = async (url) => {
    if (url.endsWith("/sessions/email"))
      return Response.json(
        {},
        {
          headers: {
            "Set-Cookie": "a_session_6b29b3a9003ca6fbe1bf=private; Path=/",
          },
        },
      );
    if (url.endsWith("/jwts"))
      return Response.json({ jwt: "sensitive" }, { status: issue });
    if (url.endsWith("/me")) {
      attempts++;
      if (!status) throw Error("sensitive");
      return Response.json({ owner: true }, { status });
    }
    return Response.json({ $id: "a", emailVerification: true });
  };
  const c = client(
    "/unused-kc-test",
    { isEncryptionAvailable: () => false },
    mock,
    async (_, options) => {
      fallbackCalls++;
      assert.equal(options.credentials, "omit");
      assert.equal(options.headers.Cookie, undefined);
      return Response.json({ owner: false, profile: null });
    },
  );
  const u = await c.run("login");
  assert.equal(u.code, "API-503");
  assert.equal(u.owner, undefined);
  status = 401;
  assert.equal((await c.run("me")).code, "API-401");
  assert.equal(attempts, 3);
  issue = 429;
  assert.equal((await c.run("me")).code, "AUTH-429");
  issue = 200;
  status = 0;
  assert.equal((await c.run("me")).owner, false);
  assert.equal(fallbackCalls, 1);
  status = 200;
  assert.equal((await c.run("me")).owner, true);
});

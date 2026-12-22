// Cloudflare Worker. Bind D1 as DB. Configure OWNER_ID only after verification.
const project = "6b29b3a9003ca6fbe1bf";
const response = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const migrations = [
  "CREATE TABLE IF NOT EXISTS profiles(uid TEXT PRIMARY KEY, handle TEXT NOT NULL COLLATE NOCASE UNIQUE, data TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS usage_clock(uid TEXT PRIMARY KEY, seconds INTEGER NOT NULL, last INTEGER NOT NULL, game TEXT NOT NULL)",
  "CREATE TABLE IF NOT EXISTS bulletin(id INTEGER PRIMARY KEY CHECK(id=1), body TEXT NOT NULL, expires INTEGER NOT NULL)",
];
let ready;
export function valid(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  const str = (s, n) => typeof s === "string" && s.length <= n;
  const pic = (s) =>
    s === "" ||
    (str(s, 300000) &&
      /^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(s));
  return (
    str(data.user, 24) &&
    /^[A-Za-z0-9_]{3,24}$/.test(data.user) &&
    str(data.nick, 24) &&
    !!data.nick.trim() &&
    str(data.bio, 160) &&
    str(data.status, 76) &&
    pic(data.avatar) &&
    pic(data.banner) &&
    ["color", "first", "second", "from", "to"].every(
      (k) => typeof data[k] === "string" && /^#[a-f0-9]{6}$/i.test(data[k]),
    ) &&
    ["angle", "tilt", "font", "pos"].every(
      (k) =>
        Number.isInteger(data[k]) &&
        data[k] >= 0 &&
        data[k] <= ({ font: 5, pos: 100 }[k] || 360),
    ) &&
    typeof data.shine === "boolean" &&
    typeof data.private === "boolean" &&
    Array.isArray(data.board) &&
    data.board.length <= 3 &&
    data.board.every((k) => ["games", "fav", "activity"].includes(k)) &&
    Array.isArray(data.games) &&
    data.games.length <= 20 &&
    data.games.every((id) => typeof id === "string" && /^\d{1,10}$/.test(id)) &&
    str(data.fav, 10) &&
    /^\d*$/.test(data.fav) &&
    str(data.comment, 90) &&
    Number.isInteger(data.state) &&
    data.state >= 0 &&
    data.state <= 3
  );
}
export const tickSQL = `INSERT INTO usage_clock(uid,seconds,last,game) VALUES(?1,0,?2,?3)
ON CONFLICT(uid) DO UPDATE SET
seconds=seconds+CASE WHEN game<>'' AND ?2-last BETWEEN 1 AND 90 THEN ?2-last ELSE 0 END,
last=?2,game=?3 WHERE ?2>=last RETURNING seconds`;
export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    if (
      req.method !== "POST" ||
      !["/news", "/me", "/save", "/tick", "/admin", "/announce"].includes(path)
    )
      return response({}, 404);
    const jwt = req.headers
      .get("Authorization")
      ?.match(/^Bearer ([A-Za-z0-9_.-]{16,4096})$/)?.[1];
    if (!jwt) return response({}, 401);
    try {
      const account = await fetch("https://fra.cloud.appwrite.io/v1/account", {
        headers: { "X-Appwrite-Project": project, "X-Appwrite-JWT": jwt },
        redirect: "error",
      });
      if (!account.ok) return response({}, account.status === 401 ? 401 : 503);
      const user = await account.json(),
        uid = user.$id;
      if (!uid || user.status !== true || user.emailVerification !== true)
        return response({}, 403);
      const owner = !!env.OWNER_ID && env.OWNER_ID === uid;
      if ((path === "/admin" || path === "/announce") && !owner)
        return response({}, 403);
      const db = env.DB;
      if (ready !== db) {
        await db.batch(migrations.map((sql) => db.prepare(sql)));
        ready = db;
      }
      const sql = (q, ...a) =>
        a.length ? db.prepare(q).bind(...a) : db.prepare(q);
      const now = Math.floor(Date.now() / 1000);
      if (Number(req.headers.get("Content-Length")) > 660000)
        return response({}, 413);
      const data = await req.json().catch(() => null);
      if (path === "/news")
        return response({
          news:
            (await sql(
              "SELECT body,expires FROM bulletin WHERE expires>?",
              now,
            ).first()) || null,
        });
      if (path === "/admin")
        return response({
          count: (await sql("SELECT count(*) AS n FROM profiles").first()).n,
        });
      if (path === "/announce") {
        if (typeof data?.message !== "string" || data.message.length > 240)
          return response({}, 400);
        await sql(
          "INSERT OR REPLACE INTO bulletin VALUES(1,?,?)",
          data.message.trim(),
          now + 86400,
        ).run();
        return response({ ok: true });
      }
      if (path === "/tick") {
        if (typeof data?.game !== "string" || !/^\d{0,10}$/.test(data.game))
          return response({}, 400);
        const result = await sql(tickSQL, uid, now, data.game).first();
        return response({
          points: Math.floor(((result?.seconds || 0) * 500) / 3600),
        });
      }
      if (path === "/save") {
        if (!valid(data) || Object.keys(data).length !== 22)
          return response({}, 400);
        try {
          await sql(
            "INSERT INTO profiles VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET handle=excluded.handle,data=excluded.data",
            uid,
            data.user,
            JSON.stringify(data),
            now,
          ).run();
        } catch (e) {
          if (/UNIQUE constraint failed: profiles.handle/i.test(e.message))
            return response({}, 409);
          throw e;
        }
      }
      const [profile, clock, news] = await db.batch([
        sql("SELECT data,created FROM profiles WHERE uid=?", uid),
        sql("SELECT seconds FROM usage_clock WHERE uid=?", uid),
        sql("SELECT body,expires FROM bulletin WHERE expires>?", now),
      ]);
      const item = profile.results[0];
      return response({
        owner,
        profile: item ? JSON.parse(item.data) : null,
        created: item?.created,
        points: Math.floor(((clock.results[0]?.seconds || 0) * 500) / 3600),
        news: news.results[0] || null,
      });
    } catch {
      return response({}, 503);
    }
  },
};

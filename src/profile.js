"use strict";
(() => {
  const dialog = document.createElement("dialog");
  dialog.id = "accountLayer";
  dialog.style.cssText =
    "position:fixed;inset:58px 0 0;margin:0;padding:0;width:100vw;max-width:none;height:calc(100dvh - 58px);max-height:none;border:0;background:var(--base);color:inherit";
  document.body.append(dialog);
  const root = document.createElement("div");
  dialog.append(root);
  const shadow = root.attachShadow({ mode: "closed" });
  const q = (s) => shadow.querySelector(s),
    all = (s) => shadow.querySelectorAll(s);
  const el = (id) => shadow.getElementById(id);
  const call = (cmd, d) =>
    window.kuro.account(cmd, d).catch(() => ({ error: "network" }));
  let me = null,
    stage = "login",
    busy = false,
    email = "",
    draft = null,
    visitor = false,
    tab = 0;
  const errors = {
    denied: "Проверь данные входа или код.",
    invalid: "Проверь заполненные поля и срок действия кода.",
    limit: "Слишком много попыток. Попробуй позже.",
    exists: "Эта почта уже зарегистрирована.",
    taken: "Имя пользователя занято.",
    session: "Не удалось открыть сессию. Попробуй войти заново.",
    network: "Нет связи с Appwrite. Проверь подключение.",
    server: "Сервис профилей недоступен. Повтори позже.",
  };
  const empty = () => ({
    user: "",
    nick: "",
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
  });
  const fonts = [
    "Inter",
    "Georgia",
    "Impact",
    "Verdana",
    "Comic Sans MS",
    "Consolas",
  ];
  const states = ["В сети", "Нет на месте", "Не беспокоить", "Невидимый"];
  const widgets = {
    games: "Любимые игры",
    fav: "Любимая игра",
    activity: "Недавняя активность",
  };
  const btn = (a, t, c = "") =>
    '<button type="button" class="' +
    c +
    '" data-act="' +
    a +
    '">' +
    t +
    "</button>";
  const input = (k, name, type = "text", limit = 128, value = "") =>
    "<label>" +
    name +
    '<input autocomplete="off" type="' +
    type +
    '" maxlength="' +
    limit +
    '" name="' +
    k +
    '" value="' +
    esc(value) +
    '" required ' +
    (type === "password"
      ? 'minlength="8"'
      : k === "secret"
        ? 'inputmode="numeric" pattern="[0-9]{6}"'
        : "") +
    "></label>";
  const style = document.createElement("style");
  style.textContent = `
*{box-sizing:border-box} .screen{height:calc(100dvh - 58px);overflow:auto;background:radial-gradient(ellipse at 30% 0%,var(--glass),transparent 80%),var(--base);font:500 var(--size)/1.45 Inter,sans-serif}
button,input,textarea,select{font:inherit;color:inherit;border:1px solid var(--line);border-radius:11px;padding:10px 13px;background:var(--glass);min-width:0}button{cursor:pointer;transition:background .2s;font-weight:600}button:hover{background:#98bbee33}button:disabled{opacity:.5;pointer-events:none}
input,textarea,select{display:block;width:100%;margin-top:7px;accent-color:var(--hi)}option{background:var(--base)}label{display:block;margin:14px 0;font-weight:600}textarea{resize:vertical}input[type=checkbox]{display:inline;width:18px;height:18px;vertical-align:middle}input[type=color]{height:42px;padding:3px;cursor:pointer}input[type=range]{padding:0}
.primary{background:var(--hi);color:#0c1a28;border-radius:30px;padding:12px 24px}.primary:hover{background:var(--hi);filter:brightness(.93)}.link{background:none;border:none;padding:7px}
.row,.bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.bar{justify-content:space-between}.row>*{flex:1}
h1,h2,h3,p{margin:0 0 12px}small{opacity:.78;font-size:.92em}.split{display:grid;grid-template-columns:1.15fr 1fr;height:100%;min-height:580px}.scene{display:grid;place-items:center;position:relative;background:radial-gradient(circle at 54% 40%,#406991,#162337 55%,#090f1d);color:white;overflow:hidden}.scene svg{width:80%;height:auto}.brand{position:absolute;bottom:10%;left:10%;font-weight:800;font-size:2.6em;letter-spacing:-.05em}.brand svg{width:1em;vertical-align:middle}
.scene>svg{overflow:visible}.top .row>button{flex:none;white-space:nowrap}form,.box{width:min(86%,420px);margin:auto;padding:30px 0}form>button{width:100%;margin-top:10px}form h1{letter-spacing:-.04em;font-size:2.2em}
.top{padding:14px 2%;border-bottom:1px solid var(--line)}.grid{display:grid;grid-template-columns:clamp(240px,19vw,344px) minmax(330px,1fr) minmax(300px,1.32fr);gap:2vw;padding-right:2vw;height:calc(100% - 78px)}
.grid>*{overflow:auto;scrollbar-width:thin;padding:24px 0}.grid aside{padding:20px;background:var(--glass);border-right:1px solid var(--line)}
.card,.tile{border:1px solid var(--line);border-radius:21px;overflow:hidden}.card{color:white;min-height:90%;overflow-wrap:anywhere}.tile{background:var(--glass);padding:17px;margin:15px 0}.tile button{padding:5px 10px}.banner{height:clamp(130px,12vw,250px);background-size:cover}.identity{padding:0 7% 28px}.hero{display:flex;align-items:center;gap:16px;margin:-4vw 0 14px}.avatar{flex:none;width:9vw;height:9vw;display:grid;place-items:center;background:#192130 center/cover;border-radius:50%;border:5px solid #171920;position:relative}.avatar svg{width:46%;height:auto}.dot{position:absolute;bottom:4%;right:2%;border-radius:50%;width:22%;height:22%;border:4px solid #141927}
.bubble{background:#252a35;position:relative;border-radius:20px;padding:13px 15px;white-space:pre-wrap;min-width:0;box-shadow:0 4px 12px #0002}.bubble:before{content:'';position:absolute;left:-7px;top:6px;border-radius:50%;background:#252a35;width:13px;height:13px;box-shadow:-10px -8px 0 -3px #252a35}
.nick{font-size:clamp(26px,2.1vw,48px);font-weight:bold;line-height:1.2;color:transparent;background-clip:text;width:fit-content;max-width:100%;margin:12px 0}.shine{background-size:220% 100%;animation:shine 3s ease-in-out infinite alternate}@keyframes shine{to{background-position:100% 50%}}
.card h3{margin:25px 0 8px;font-size:1em;color:#c5ccdd}.card p{white-space:pre-wrap}.active{border-color:var(--hi)}details{border-bottom:1px solid var(--line);padding:12px 0}summary{cursor:pointer;font-weight:bold;padding:6px 0}.pick{max-height:225px;overflow:auto}.pick label{margin:6px 0}.pick input{margin:0 8px 0 0}.list{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.game{overflow:hidden;overflow-wrap:anywhere}.game img{display:block;width:100%;aspect-ratio:2.14;object-fit:cover;border-radius:10px;margin-bottom:6px}.visitor{grid-template-columns:minmax(330px,1fr) minmax(320px,1.35fr);max-width:1360px;margin:auto;padding:0 3%}
#error{color:inherit;background:var(--base);border:1px solid var(--line);position:fixed;bottom:24px;left:50%;transform:translateX(-50%);border-radius:16px;padding:15px 20px;box-shadow:0 4px 24px #0005;z-index:5}#error:empty{display:none}.box{white-space:pre-wrap;overflow-wrap:anywhere}.box button{margin:10px 5px 0 0}
`;
  const screen = document.createElement("div"),
    alert = document.createElement("div");
  screen.className = "screen";
  alert.id = "error";
  alert.role = "status";
  shadow.append(style, screen, alert);
  let timer;
  function note(msg) {
    clearTimeout(timer);
    alert.textContent = msg;
    timer = setTimeout(() => (alert.textContent = ""), 4500);
  }
  function show(html) {
    const route = stage + (visitor ? "-preview" : "");
    const changed = !dialog.open || screen.dataset.route !== route;
    screen.dataset.route = route;
    screen.innerHTML = html;
    if (!dialog.open) dialog.showModal();
    if (changed) {
      screen.scrollTop = 0;
      enterPage(screen.querySelector("form,.grid,.box") || screen);
    }
  }
  function login(k = "login") {
    stage = k;
    const code = ["verify", "code", "reset"].includes(k),
      pass = ["login", "register", "reset"].includes(k);
    const title = {
      login: "Вход в KuroCore",
      register: "Создать аккаунт",
      sendLogin: "Вход по коду",
      recover: "Сброс пароля",
      reset: "Новый пароль",
      verify: "Подтверждение почты",
      code: "Вход по коду",
    }[k];
    show(
      '<div class="split"><div class="scene">' +
        art +
        '<div class="brand">' +
        logo +
        " KuroCore</div></div><form><h1>" +
        title +
        "</h1>" +
        (code
          ? "<small>" +
            esc(email) +
            "</small>" +
            input("secret", "Шесть цифр из письма", "text", 6)
          : input("email", "Электронная почта", "email", 254, email)) +
        (pass
          ? input(
              "password",
              k === "reset" ? "Новый пароль" : "Пароль",
              "password",
              256,
            )
          : "") +
        (k === "sendLogin"
          ? "<small>Для нового адреса Appwrite создаст аккаунт.</small>"
          : "") +
        '<button class="primary">' +
        (code
          ? "Подтвердить"
          : k === "login"
            ? "Войти"
            : k === "register"
              ? "Зарегистрироваться"
              : "Отправить код") +
        "</button>" +
        (k === "login"
          ? '<div class="bar">' +
            btn("sendLogin", "Войти по коду", "link") +
            btn("recover", "Забыли пароль?", "link") +
            "</div>" +
            btn("register", "Создать аккаунт")
          : (code ? btn("resend", "Отправить ещё раз", "link") : "") +
            btn(
              k === "verify" ? "logout" : "login",
              "Назад ко входу",
              "link",
            )) +
        btn("guest", "Продолжить как гость", "link") +
        "</form></div>",
    );
  }
  async function request(cmd, data) {
    const r = await call(cmd, data);
    if (r.error) {
      note(errors[r.error] || errors.network);
      return null;
    }
    return r;
  }
  async function logout(guest = false) {
    const r = await request("logout");
    if (!r) return;
    news(null);
    me = null;
    draft = null;
    email = "";
    visitor = false;
    localStorage.setItem("kcGuest", String(guest));
    if (guest) {
      dialog.close();
      if (r.local) toast("Сеанс удалён только на этом устройстве");
    } else {
      login();
      if (r.local) note("Сеанс удалён только на этом устройстве");
    }
  }
  async function enter(r, send = false) {
    me = r;
    email = r.email || email;
    if (!r.verified) {
      login("verify");
      if (send) await request("sendVerify");
      return;
    }
    localStorage.setItem("kcGuest", "false");
    if (r.offline) {
      stage = "offline";
      const code = r.code || "API-UNKNOWN";
      const reason = code.endsWith("-429")
        ? "Слишком много запросов. Подожди минуту перед повтором."
        : code.startsWith("AUTH-")
          ? "Не удалось получить подтверждение сеанса от Appwrite."
          : code === "API-401"
            ? "Сервер отклонил сеанс. Выйди и войди снова."
            : code === "API-403"
              ? "Сервер отклонил доступ к профилю."
              : code === "API-NET" || code === "API-TIMEOUT"
                ? "Не удалось подключиться к серверу профилей."
                : "Сервер не смог загрузить профиль.";
      show(
        '<div class="box"><h2>Почта подтверждена</h2><p>' +
          reason +
          "</p><p>Код проверки · <b>" +
          esc(code) +
          "</b></p>" +
          btn("open", "Повторить подключение", "primary") +
          "<br><br>" +
          accountButtons() +
          "</div>",
      );
      return;
    }
    news(r);
    draft = { ...empty(), ...structuredClone(r.profile) };
    visitor = false;
    tab = 0;
    profile();
  }
  async function authorize(cmd, data) {
    const r = await request(cmd, data);
    if (!r) return;
    if (r.sent) {
      login(
        cmd === "recover" ? "reset" : cmd === "sendVerify" ? "verify" : "code",
      );
      note("Код отправлен");
    } else if (r.reset) {
      login();
      note("Пароль изменён");
    } else await enter(r, true);
  }
  const accountButtons = () =>
    btn("copy", "Скопировать мой ID") +
    btn("logout", "Выйти") +
    btn("back", "К библиотеке");
  async function open() {
    const r = await request("me");
    if (!r) {
      show(
        '<div class="box">Не удалось войти. Можно повторить попытку или выйти из аккаунта на этом устройстве.<br>' +
          btn("open", "Повторить") +
          btn("logout", "Выйти") +
          btn("back", "К библиотеке") +
          "</div>",
      );
      return;
    }
    if (r.guest) login();
    else await enter(r);
  }
  const field = (k, label, max) =>
    "<label>" +
    label +
    '<input data-k="' +
    k +
    '" maxlength="' +
    max +
    '" value="' +
    esc(draft[k]) +
    '"></label>';
  const check = (k, label) =>
    '<label><input type="checkbox" data-k="' +
    k +
    '" ' +
    (draft[k] ? "checked" : "") +
    "> " +
    label +
    "</label>";
  const color = (k) =>
    '<input type="color" aria-label="Цвет ' +
    k +
    '" data-k="' +
    k +
    '" value="' +
    draft[k] +
    '">';
  const range = (k, max = 360) =>
    '<input type="range" aria-label="Положение" max="' +
    max +
    '" data-k="' +
    k +
    '" value="' +
    draft[k] +
    '">';
  const select = (key, values) =>
    '<select data-k="' +
    key +
    '">' +
    values
      .map(
        (v, i) =>
          '<option value="' +
          i +
          '" ' +
          (draft[key] === i ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select>";
  const file = (k) =>
    '<input type="file" data-pic="' +
    k +
    '" accept="image/png,image/webp,image/jpeg">' +
    btn("remove:" + k, "Убрать изображение", "link");
  function editor() {
    return (
      "<aside><h2>Основной профиль</h2><details open><summary>Имя и биография</summary>" +
      field("nick", "Отображаемое имя", 24) +
      field("user", "Имя пользователя", 24) +
      "<small>3–24 символа · A–Z, 0–9 и _</small>" +
      field("status", "Текст в облачке", 76) +
      select("state", states) +
      '<label>О себе<textarea rows="3" maxlength="160" data-k="bio">' +
      esc(draft.bio) +
      "</textarea></label></details>" +
      "<details><summary>Аватар и баннер</summary><label>Аватар</label>" +
      file("avatar") +
      "<label>Баннер</label>" +
      file("banner") +
      color("color") +
      range("pos", 100) +
      "<small>Статичные файлы до 12 МБ. После сохранения изображения загружаются в профиль.</small></details>" +
      '<details><summary>Тема профиля</summary><div class="row">' +
      color("first") +
      color("second") +
      "</div>" +
      range("angle") +
      "</details>" +
      "<details><summary>Стиль имени</summary>" +
      select("font", fonts) +
      '<div class="row">' +
      color("from") +
      color("to") +
      "</div>" +
      range("tilt") +
      check("shine", "Перелив цвета") +
      "</details>" +
      "<details><summary>Приватность</summary>" +
      check("private", "Скрыть игровую активность") +
      "</details><details><summary>Аккаунт</summary>" +
      accountButtons() +
      "</details>" +
      btn("undo", "Отменить изменения", "link") +
      "</aside>"
    );
  }
  function profile() {
    stage = "profile";
    show(
      '<div class="top bar">' +
        btn("back", "← Библиотека", "link") +
        '<b>Мой профиль</b><div class="row">' +
        (visitor
          ? ""
          : (me.owner ? btn("admin", "Управление") : "") +
            btn("copy", "Скопировать мой ID")) +
        btn("preview", visitor ? "К редактору" : "Вид для гостя") +
        (visitor ? "" : btn("save", "Сохранить", "primary")) +
        '</div></div><div class="grid ' +
        (visitor ? "visitor" : "") +
        '">' +
        (visitor ? "" : editor()) +
        '<section><div class="card"><div class="banner"></div><div class="identity"><div class="hero"><div class="avatar">' +
        logo +
        '<i class="dot"></i></div><div class="bubble"></div></div><div class="nick"></div><div id="handle"></div><h3>О себе</h3><p id="bio"></p><h3>В KuroCore с</h3><p>' +
        new Date(me.registered).toLocaleDateString(opt.lang, {
          dateStyle: "long",
        }) +
        '</p><small id="state"></small></div></div></section><section id="board"></section></div>',
    );
    draw();
    board();
  }
  function draw() {
    const p = draft;
    q(".card").style.background =
      "linear-gradient(#08091466,#08091466),linear-gradient(" +
      p.angle +
      "deg," +
      p.first +
      "," +
      p.second +
      ")";
    q(".banner").style.backgroundColor = p.color;
    q(".banner").style.backgroundPosition = "center " + p.pos + "%";
    for (const k of ["avatar", "banner"])
      q("." + k).style.backgroundImage = p[k] ? 'url("' + p[k] + '")' : "none";
    q(".avatar svg").style.visibility = p.avatar ? "hidden" : "visible";
    q(".dot").style.background = ["#4ed5ac", "#fbc762", "#fd7373", "#8992a4"][
      p.state
    ];
    q(".bubble").hidden = !p.status;
    q(".bubble").textContent = p.status;
    const n = q(".nick");
    n.textContent = p.nick || "Имя";
    n.style.fontFamily = fonts[p.font];
    n.style.backgroundImage =
      "linear-gradient(" +
      p.tilt +
      "deg," +
      p.from +
      "," +
      p.to +
      (p.shine ? "," + p.from : "") +
      ")";
    n.classList.toggle("shine", p.shine && opt.motion && !opt.low);
    el("handle").textContent = "@" + p.user;
    el("bio").textContent = p.bio || "—";
    el("state").textContent =
      visitor && p.state === 3 ? "Не в сети" : states[p.state];
  }
  function board() {
    const p = draft,
      items = (tab ? ["activity"] : p.board).filter(
        (k) => !(visitor && p.private && k === "activity"),
      );
    const available = games.filter((g) => !opt.hidden.includes(g.id));
    const game = (g) => '<div class="game">' + img(g) + esc(g.name) + "</div>";
    let html =
      '<div class="row">' +
      btn("tab:0", "Доска", tab ? "" : "active") +
      btn("tab:1", "Активность", tab ? "active" : "") +
      "</div>";
    if (!tab && !visitor)
      html +=
        "<details><summary>Изменить виджеты</summary>" +
        Object.keys(widgets)
          .map(
            (k) =>
              '<label><input type="checkbox" data-widget="' +
              k +
              '" ' +
              (p.board.includes(k) ? "checked" : "") +
              "> " +
              widgets[k] +
              "</label>",
          )
          .join("") +
        "</details>";
    if (!items.length) html += "<p>Нет видимых виджетов</p>";
    for (const [i, k] of items.entries()) {
      html +=
        '<div class="tile"><div class="bar"><b>' +
        widgets[k] +
        "</b><div>" +
        (visitor || tab
          ? ""
          : (i ? btn("up:" + i, "↑") : "") +
            (i < items.length - 1 ? btn("down:" + i, "↓") : "") +
            btn("drop:" + i, "×")) +
        "</div></div>";
      if (k === "games") {
        if (!visitor)
          html +=
            '<details><summary>Выбрать до 20 игр</summary><div class="pick">' +
            available
              .map(
                (g) =>
                  '<label><input type="checkbox" data-game="' +
                  g.id +
                  '" ' +
                  (p.games.includes(g.id) ? "checked" : "") +
                  ">" +
                  esc(g.name) +
                  "</label>",
              )
              .join("") +
            "</div></details>";
        html +=
          '<div class="list">' +
          available
            .filter((g) => p.games.includes(g.id))
            .map(game)
            .join("") +
          "</div>";
      }
      if (k === "fav") {
        const g = available.find((g) => g.id === p.fav);
        if (!visitor)
          html +=
            '<select data-k="fav"><option value="">Выбери игру</option>' +
            available
              .map(
                (v) =>
                  '<option value="' +
                  v.id +
                  '" ' +
                  (g === v ? "selected" : "") +
                  ">" +
                  esc(v.name) +
                  "</option>",
              )
              .join("") +
            "</select>" +
            field("comment", "Комментарий", 90);
        if (g)
          html += game(g) + (visitor ? "<p>" + esc(p.comment) + "</p>" : "");
      }
      if (k === "activity") {
        const list = available
          .filter((g) => g.last)
          .sort((a, b) => b.last - a.last)
          .slice(0, tab ? 20 : 3);
        html +=
          "<small>" +
          (visitor
            ? ""
            : p.private
              ? "Видно только тебе"
              : "На этом компьютере") +
          '</small><div class="list">' +
          list
            .map(
              (g) =>
                game(g) +
                "<small>" +
                new Date(g.last * 1000).toLocaleDateString(opt.lang) +
                "</small>",
            )
            .join("") +
          "</div>";
      }
      html += "</div>";
    }
    el("board").innerHTML = html;
    all("img[data-id]").forEach(loadImage);
  }
  async function upload(input) {
    const f = input.files[0],
      k = input.dataset.pic,
      profileAtStart = draft;
    if (!f) return;
    if (
      f.size > 12000000 ||
      !["image/png", "image/webp", "image/jpeg"].includes(f.type)
    )
      return note("Нужен JPG, PNG или WebP до 12 МБ");
    try {
      const bitmap = await createImageBitmap(f);
      const c = document.createElement("canvas"),
        scale = Math.min(
          1,
          (k === "avatar" ? 420 : 1400) / Math.max(bitmap.width, bitmap.height),
        );
      c.width = Math.max(1, bitmap.width * scale);
      c.height = Math.max(1, bitmap.height * scale);
      c.getContext("2d").drawImage(bitmap, 0, 0, c.width, c.height);
      bitmap.close();
      let src = c.toDataURL("image/webp", 0.88);
      if (src.length > 300000) src = c.toDataURL("image/webp", 0.58);
      if (src.length > 300000) throw Error();
      if (draft === profileAtStart && stage === "profile") {
        draft[k] = src;
        draw();
      }
    } catch {
      note("Выбери изображение меньшего размера");
    }
  }
  shadow.addEventListener("input", (e) => {
    const x = e.target,
      k = x.dataset.k;
    if (!k) return;
    draft[k] =
      x.type === "checkbox"
        ? x.checked
        : typeof draft[k] === "number"
          ? Number(x.value)
          : x.value;
    draw();
    if (k === "fav" || k === "private") board();
  });
  shadow.addEventListener("change", (e) => {
    const x = e.target,
      { widget, game, pic } = x.dataset;
    if (pic) return upload(x);
    if (!widget && !game) return;
    const list = widget ? draft.board : draft.games,
      key = widget || game;
    if (x.checked && list.length >= 20) {
      x.checked = false;
      return note("Можно выбрать до 20 игр");
    }
    if (x.checked) list.push(key);
    else list.splice(list.indexOf(key), 1);
    if (game) {
      const y = q(".pick").scrollTop;
      board();
      q(".pick").parentElement.open = true;
      q(".pick").scrollTop = y;
    } else board();
  });
  async function admin() {
    const r = await request("admin");
    if (!r) return;
    stage = "admin";
    show(
      '<div class="box">' +
        btn("profile", "← Мой профиль", "link") +
        "<h2>Управление</h2>Профилей: " +
        Number(r.count) +
        '<label>Объявление от KuroCore<textarea id="message" rows="5" maxlength="240"></textarea></label><small>Видно вошедшим пользователям в течение суток. Новая публикация заменит предыдущую.</small><p id="preview"></p>' +
        btn("publish", "Опубликовать на 24 часа", "primary") +
        btn("withdraw", "Снять объявление") +
        "</div>",
    );
    el("message").oninput = () =>
      (el("preview").textContent = el("message").value);
  }
  async function action(a, k) {
    if (a === "guest" || a === "logout") return logout(a === "guest");
    if (a === "back") {
      dialog.close();
      return;
    }
    if (a === "open") return open();
    if (a === "resend")
      return authorize(
        { reset: "recover", verify: "sendVerify", code: "sendLogin" }[stage],
        { email },
      );
    if (a === "copy") {
      try {
        await navigator.clipboard.writeText(me.id);
      } catch {
        return note(me.id);
      }
      return note("ID аккаунта скопирован");
    }
    if (a === "admin") return admin();
    if (a === "publish" || a === "withdraw") {
      const message = a === "withdraw" ? "" : el("message").value.trim();
      if (a === "publish" && !message) return note("Введи сообщение");
      if (
        !confirm(
          message
            ? "Опубликовать для всех вошедших пользователей?"
            : "Снять объявление?",
        )
      )
        return;
      if (await request("announce", { message })) {
        note(message ? "Опубликовано" : "Объявление снято");
        poll();
      }
      return;
    }
    if (a === "profile") return profile();
    if (a === "preview") {
      visitor = !visitor;
      return profile();
    }
    if (a === "undo") {
      draft = { ...empty(), ...structuredClone(me.profile) };
      return profile();
    }
    if (a === "save") {
      if (!/^[a-zA-Z0-9_]{3,24}$/.test(draft.user) || !draft.nick.trim())
        return note("Укажи имя и корректный @юзернейм");
      const r = await request("save", draft);
      if (r) {
        Object.assign(me, r);
        note("Профиль сохранён");
      }
      return;
    }
    if (a === "remove") {
      draft[k] = "";
      draw();
      return;
    }
    if (a === "tab") {
      tab = Number(k);
      board();
      return enterPage(el("board"));
    }
    if (["up", "down", "drop"].includes(a)) {
      const [item] = draft.board.splice(Number(k), 1);
      if (a !== "drop")
        draft.board.splice(Number(k) + (a === "up" ? -1 : 1), 0, item);
      return board();
    }
    if (["sendLogin", "login", "recover", "register"].includes(a)) login(a);
  }
  async function task(fn) {
    if (busy) return;
    busy = true;
    screen.inert = true;
    try {
      await fn();
    } catch {
      note("Не удалось завершить действие");
    } finally {
      screen.inert = false;
      busy = false;
    }
  }
  shadow.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (data.email) email = data.email.trim();
    task(() => authorize(stage, data));
  });
  shadow.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (b) task(() => action(...b.dataset.act.split(":")));
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("#accountOpen")) task(open);
  });
  dialog.addEventListener("cancel", (e) => {
    if (busy) e.preventDefault();
  });
  function news(r) {
    const n = r?.news,
      key = n ? String(n.expires) + n.body : "";
    let bar = document.getElementById("accountNews");
    if (!n?.body || sessionStorage.kcDismissed === key) {
      bar?.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "accountNews";
      document.querySelector("#root").before(bar);
      bar.append(
        document.createElement("span"),
        document.createElement("button"),
      );
      bar.lastChild.textContent = "✕";
    }
    bar.firstChild.textContent = "KuroCore　" + n.body;
    bar.lastChild.onclick = () => {
      sessionStorage.kcDismissed = key;
      bar.remove();
    };
  }
  async function poll() {
    const u = me;
    if (!u?.verified) return;
    const r = await call("news");
    if (u === me && !r.error) news(r);
  }
  setInterval(poll, 90000);
  if (localStorage.getItem("kcGuest") !== "true")
    task(async () => {
      const r = await call("me");
      if (r.verified) {
        me = r;
        news(r);
      } else if (r.error) await open();
      else if (r.guest) login();
      else await enter(r);
    });
})();

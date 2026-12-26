const HTML = String.raw`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>شطرنج الأصدقاء</title>
<style>
body{margin:0;background:#0f1b24;color:#eef;font-family:system-ui,sans-serif;padding:12px}
main{max-width:460px;margin:auto}
h1{font-size:20px;text-align:center;margin:6px 0}
input,button{font:inherit;padding:10px;border-radius:8px;border:1px solid #35536b;background:#182a38;color:#fff}
button{background:#1f8f6a;border:0}
#board{direction:ltr;display:grid;grid-template-columns:repeat(8,1fr);margin:10px 0;border:2px solid #35536b}
.sq{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:min(9.5vw,44px);cursor:pointer;user-select:none}
.l{background:#e8d6b0}.d{background:#a5774f}.sel{background:#6ec07a}.to{box-shadow:inset 0 0 0 4px #2e9e55}
.w{color:#fff;text-shadow:0 0 3px #000,0 0 2px #000}.b{color:#111}
#status{text-align:center;min-height:24px}
.row{display:flex;gap:8px;margin:8px 0}.row input{flex:1;min-width:0}
#log{height:160px;overflow-y:auto;background:#182a38;border-radius:8px;padding:8px}
body{background:radial-gradient(circle at top,#1d3b4f,#0b141b 70%);min-height:100vh}
h1{color:#f0c96a;font-size:23px}
button{font-weight:700;cursor:pointer}
.pl{display:flex;justify-content:space-between;align-items:center;background:#142633;border:1px solid #2b465b;border-radius:12px;padding:8px 12px;margin:8px 0}
.pl.on{border-color:#f0c96a;box-shadow:0 0 10px #f0c96a66}
.pl small{color:#c9d8e4;font-size:18px;letter-spacing:-2px}
#board{border:6px solid #5b3d27;border-radius:8px;box-shadow:0 12px 30px #0009;margin:0}
.l{background:#f0d9b5}.d{background:#b58863}.last{background:#cdd26a}.sel{background:#6ec07a}.chk{background:#e06055}
.sq{position:relative}.sq i{position:absolute;left:2px;bottom:0;font:700 9px system-ui;color:#3b2a1a}
.to::after{content:"";position:absolute;width:28%;height:28%;border-radius:50%;background:#1c6b3a99}
#moves{direction:ltr;text-align:left;font-size:13px;white-space:nowrap;overflow-x:auto;background:#142633;border-radius:8px;padding:8px;min-height:18px}
#log{border:1px solid #2b465b}
#promo{display:none;justify-content:center;gap:8px;margin:8px 0}#promo button{font-size:30px}
*{box-sizing:border-box}
#board{grid-template-columns:repeat(8,minmax(0,1fr));width:100%}
.sq{min-width:0;min-height:0;overflow:hidden;line-height:1;font-size:min(8vw,42px)}
.row button{flex:none}
body{background:linear-gradient(160deg,#3a1c71,#1d4e89 50%,#0f8b8d) fixed;padding:6px}
main{max-width:min(100%,640px)}
h1{color:#ffe066;text-shadow:0 2px 8px #0008}
button{background:linear-gradient(135deg,#ff7a59,#e83e8c);border-radius:12px}
input{background:#ffffff1c;border-color:#ffffff55}input::placeholder{color:#e6e0ff}
.pl,#moves,#log{background:#ffffff1a;border-color:#ffffff44}
.pl.on{border-color:#ffe066;box-shadow:0 0 14px #ffe066}
#board{border:4px solid #ffd166;border-radius:10px;margin:0 -2px}
.l{background:#fff3d6}.d{background:#4c9fbd}.last{background:#ffe066}.sel{background:#8be28b}.chk{background:#ff5d73}
.sq{font-size:min(9.6vw,62px)}
#emojis{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0}
#emojis button{background:#ffffff22;font-size:24px;padding:6px 9px}
.sq{font-size:min(10.6vw,68px)}
.sq svg{width:92%;height:92%;pointer-events:none;stroke-linejoin:round;stroke-linecap:round;stroke-width:2.2}
.sq svg.w{fill:#fff;stroke:#111}
.sq svg.b{fill:#1b1b1f;stroke:#000}
.sq svg.b path+path,.sq svg.b circle+path{stroke:#fff;stroke-width:1.2}
.sq i{pointer-events:none}
</style></head><body><main>
<h1>♞ شطرنج الأصدقاء</h1>
<div class="row"><input id="name" maxlength="20" placeholder="اسمك"><button id="invite">🤝 دعوة صديق</button></div>
<div id="status">جاري الاتصال...</div>
<div class="pl" id="top"><b></b><small></small></div>
<div id="board"></div>
<div class="pl" id="bot"><b></b><small></small></div>
<div id="promo"><button data-p="q">♛</button><button data-p="r">♜</button><button data-p="b">♝</button><button data-p="n">♞</button></div>
<div id="moves"></div>
<div class="row"><button id="reset">🔄 مباراة جديدة</button><button id="full">⛶ ملء الشاشة</button></div>
<div id="emojis"></div>
<div id="log"></div>
<form class="row" id="chat"><input id="msg" maxlength="300" placeholder="اكتب رسالة..."><button>📨 إرسال</button></form>
</main>
<script type="module">
import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.0.0/+esm";
const $ = function (id) { return document.getElementById(id); };
let room = new URLSearchParams(location.search).get("room");
if (!room) { room = crypto.randomUUID().slice(0, 8); history.replaceState(null, "", "?room=" + room); }
let pid = localStorage.getItem("pid");
if (!pid) { pid = crypto.randomUUID(); localStorage.setItem("pid", pid); }
$("name").value = localStorage.getItem("name") || "";
$("name").onchange = function () { localStorage.setItem("name", $("name").value); send({ type: "name", name: $("name").value.trim() }); };
const game = new Chess();
const icons = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
const base = '<path d="M9 42h27v-5H9z"/>';
const shapes = {
  p: '<path d="M13 37c1-9 6-11 7-16h5c1 5 6 7 7 16z"/><circle cx="22.5" cy="15" r="7"/>',
  r: '<path d="M13 37l2-19h15l2 19z"/><path d="M11 18V6h5v5h4V6h5v5h4V6h5v12z"/>',
  n: '<path d="M13 37c0-9 7-12 9-17l-8 5-6-4 9-11 3-6 4 5c8 2 11 10 10 28z"/><circle cx="21" cy="13" r="1.6"/>',
  b: '<path d="M14 37c1-6 4-7 4-10-7-6-3-15 4.5-19C30 12 34 21 27 27c0 3 3 4 4 10z"/><circle cx="22.5" cy="5.5" r="3"/><path d="M22.5 14v9M18 18.5h9"/>',
  q: '<path d="M13 37l-6-25 8 11 2-16 5.5 15L28 7l2 16 8-11-6 25z"/><circle cx="7" cy="10" r="3"/><circle cx="17" cy="6" r="3"/><circle cx="28" cy="6" r="3"/><circle cx="38" cy="10" r="3"/>',
  k: '<path d="M14 37C3 25 8 15 22.5 19 37 15 42 25 31 37z"/><path d="M20 19v-7h-6V7h6V2h5v5h6v5h-6v7z"/>'
};
function piece(c, t) {
  return '<svg class="' + c + '" viewBox="0 0 45 45">' + shapes[t] + base + '</svg>';
}
let ws, color = null, sel = null, players = 0, names = {}, seen = 0, pending = null, audio = null;

function send(o) { if (ws.readyState === 1) ws.send(JSON.stringify(o)); else $("status").textContent = "انقطع الاتصال، انتظر..."; }
function connect() {
  ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws?room=" + encodeURIComponent(room) + "&pid=" + pid);
  ws.onmessage = function (e) {
    const m = JSON.parse(e.data);
    if (m.type === "you") { color = m.color; send({ type: "name", name: $("name").value.trim() }); }
    if (m.type === "state") {
      game.reset(); if (m.pgn) game.loadPgn(m.pgn);
      players = m.players; names = m.names || {}; sel = null; pending = null; $("promo").style.display = "none";
      if (game.history().length > seen) beep(); seen = game.history().length;
      $("log").textContent = ""; m.chat.forEach(addChat);
      draw();
    }
    if (m.type === "chat") addChat(m.item);
  };
  ws.onclose = function () { $("status").textContent = "انقطع الاتصال، إعادة المحاولة..."; setTimeout(connect, 2000); };
}
function addChat(c) {
  const d = document.createElement("div");
  d.textContent = c.name + ": " + c.text;
  $("log").appendChild(d); $("log").scrollTop = 1e9;
}
function beep() {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = 440; g.gain.value = 0.08; o.connect(g); g.connect(audio.destination);
  o.start(); o.stop(audio.currentTime + 0.08);
}
document.addEventListener("click", function () { if (!audio && window.AudioContext) audio = new AudioContext(); });
function card(id, c) {
  const el = $(id), lost = c === "w" ? "b" : "w";
  el.querySelector("b").textContent = (c === "w" ? "⚪ " : "⚫ ") + (names[c] || (c === "w" ? "الأبيض" : "الأسود"));
  el.querySelector("small").textContent = game.history({ verbose: true }).filter(function (m) { return m.color === c && m.captured; }).map(function (m) { return icons[m.captured] + "\uFE0E"; }).join("");
  el.className = "pl" + (players === 2 && game.turn() === c && !game.isGameOver() ? " on" : "");
}
function draw() {
  const last = game.history({ verbose: true }).pop();
  card("top", color === "b" ? "w" : "b"); card("bot", color === "b" ? "b" : "w");
  $("moves").textContent = game.history().map(function (x, i) { return (i % 2 ? "" : (i / 2 + 1) + ". ") + x; }).join(" ");
  $("moves").scrollLeft = 1e9;
  const board = $("board"); board.textContent = "";
  const targets = sel ? game.moves({ square: sel, verbose: true }).map(function (m) { return m.to; }) : [];
  for (let i = 0; i < 64; i++) {
    const k = color === "b" ? 63 - i : i, r = Math.floor(k / 8), f = k % 8;
    const name = "abcdefgh"[f] + (8 - r), p = game.get(name), d = document.createElement("div");
    d.className = "sq " + ((r + f) % 2 ? "d" : "l") + (sel === name ? " sel" : "") + (targets.includes(name) ? " to" : "") + (last && (last.from === name || last.to === name) ? " last" : "") + (p && p.type === "k" && p.color === game.turn() && game.isCheck() ? " chk" : "");
    if (p) { d.innerHTML = piece(p.color, p.type); }
    if (i % 8 === 0 || i > 55) { const c = document.createElement("i"); c.textContent = (i > 55 ? name[0] : "") + (i % 8 === 0 ? name[1] : ""); d.appendChild(c); }
    d.onclick = function () { tap(name); };
    board.appendChild(d);
  }
  let t = !color ? "أنت متفرج" : "أنت " + (color === "w" ? "الأبيض" : "الأسود");
  if (players < 2) t += " • بانتظار صديقك";
  else if (game.isCheckmate()) t += " • 🏆 كش مات! فاز " + (game.turn() === "w" ? "الأسود" : "الأبيض");
  else if (game.isDraw()) t += " • 🤝 تعادل";
  else t += (game.turn() === color ? " • دورك" : " • دور " + (game.turn() === "w" ? "الأبيض" : "الأسود")) + (game.isCheck() ? " • كش!" : "");
  $("status").textContent = t;
}
function tap(sq) {
  if (players < 2 || game.turn() !== color || game.isGameOver()) return;
  const p = game.get(sq);
  if (p && p.color === color) { sel = sq; draw(); return; }
  if (!sel) return;
  const moves = game.moves({ square: sel, verbose: true }).filter(function (m) { return m.to === sq; });
  if (!moves.length) return;
  if (moves[0].promotion) { pending = { from: sel, to: sq }; $("promo").style.display = "flex"; return; }
  play({ from: sel, to: sq });
}
function play(move) {
  const ply = game.history().length;
  try { game.move(move); } catch (_) { return; }
  sel = null; pending = null; $("promo").style.display = "none"; seen = ply + 1; beep(); draw();
  send({ type: "move", pgn: game.pgn(), ply: ply });
}
$("promo").onclick = function (e) {
  const p = e.target.getAttribute("data-p");
  if (p && pending) play({ from: pending.from, to: pending.to, promotion: p });
};
$("chat").onsubmit = function (e) {
  e.preventDefault();
  const text = $("msg").value.trim(); if (!text || !color) return;
  send({ type: "chat", name: $("name").value.trim() || (color === "w" ? "الأبيض" : "الأسود"), text: text });
  $("msg").value = "";
};
["😀","😂","😎","🤔","😱","😭","😡","👏","👍","🔥","🎉","🤝"].forEach(function (x) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = x;
  b.onclick = function () { if (color) send({ type: "chat", name: $("name").value.trim() || (color === "w" ? "الأبيض" : "الأسود"), text: x }); };
  $("emojis").appendChild(b);
});
$("full").onclick = function () {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
};
$("reset").onclick = function () { if (color && confirm("بدء مباراة جديدة؟")) send({ type: "reset" }); };
$("invite").onclick = function () {
  if (navigator.share) navigator.share({ title: "تحداني في الشطرنج", url: location.href }).catch(function () {});
  else navigator.clipboard.writeText(location.href).then(function () { alert("تم نسخ الرابط"); });
};
connect();
</script></body></html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/ws") {
      const room = url.searchParams.get("room") || "";
      if (request.headers.get("Upgrade") !== "websocket" || !/^[a-z0-9-]{4,40}$/i.test(room)) {
        return new Response("Bad request", { status: 400 });
      }
      return env.ROOMS.get(env.ROOMS.idFromName(room)).fetch(request);
    }
    return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
  },
};

export class Room {
  constructor(state) { this.state = state; }

  async load() {
    return (await this.state.storage.get("game")) || { w: null, b: null, pgn: "", ply: 0, chat: [] };
  }

  send(ws, data) { try { ws.send(JSON.stringify(data)); } catch (_) {} }

  broadcast(g) {
    const players = (g.w ? 1 : 0) + (g.b ? 1 : 0);
    for (const ws of this.state.getWebSockets()) {
      this.send(ws, { type: "state", pgn: g.pgn, chat: g.chat, players, names: g.names || {} });
    }
  }

  async fetch(request) {
    const pid = (new URL(request.url).searchParams.get("pid") || "").slice(0, 40);
    const g = await this.load();
    let color = g.w === pid ? "w" : g.b === pid ? "b" : null;
    if (!color && pid) {
      color = !g.w ? "w" : !g.b ? "b" : null;
      if (color) { g[color] = pid; await this.state.storage.put("game", g); }
    }
    const [client, server] = Object.values(new WebSocketPair());
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ color });
    this.send(server, { type: "you", color });
    this.broadcast(g);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    const { color } = ws.deserializeAttachment() || {};
    if (!color || typeof raw !== "string" || raw.length > 20000) return;
    let m;
    try { m = JSON.parse(raw); } catch (_) { return; }
    const g = await this.load();
    if (m.type === "name") {
      g.names = { ...g.names, [color]: String(m.name || "").slice(0, 20) };
      await this.state.storage.put("game", g);
      return this.broadcast(g);
    }
    if (m.type === "chat") {
      const item = { name: String(m.name || "").slice(0, 20), text: String(m.text || "").slice(0, 300) };
      g.chat = [...g.chat, item].slice(-50);
      await this.state.storage.put("game", g);
      for (const s of this.state.getWebSockets()) this.send(s, { type: "chat", item });
      return;
    }
    if (m.type === "move") {
      const turn = g.ply % 2 ? "b" : "w";
      if (turn !== color || m.ply !== g.ply) return this.broadcast(g);
      g.pgn = String(m.pgn || "");
      g.ply += 1;
    } else if (m.type === "reset") {
      g.pgn = "";
      g.ply = 0;
    } else return;
    await this.state.storage.put("game", g);
    this.broadcast(g);
  }

  webSocketClose(ws) { try { ws.close(); } catch (_) {} }
}

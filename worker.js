const HTML = String.raw`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="manifest" href="/manifest.json"><link rel="icon" href="/icon-192.png"><meta name="theme-color" content="#3a1c71">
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
.sq span{pointer-events:none}
.sq span.w{color:#fff;-webkit-text-stroke:0;text-shadow:1px 0 #000,-1px 0 #000,0 1px #000,0 -1px #000,0 3px 4px #0008}
.sq span.b{color:#0d0d0d;text-shadow:0 0 2px #fff8,0 3px 4px #0006}
.l{background:#f0e2c8}.d{background:#7b4b2a}.last{background:#e6d45c}.sel{background:#6fc3e8}.chk{background:#d9534f}
#board{border-color:#3e2414}
#country{width:100%;padding:10px;border-radius:10px;background:#22304a;color:#fff;border:1px solid #ffffff55;font:inherit}
body.big main>*:not(#board):not(#full):not(#promo){display:none}
body.big{padding:0}
body.big main{max-width:none;min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center}
body.big #board{margin:0;width:min(100vw,calc(100vh - 60px));border-width:2px;border-radius:0}
body.big #board .sq{font-size:min(10.8vw,calc((100vh - 60px) / 9.5))}
body.big #full{margin-top:10px}
.sq i{pointer-events:none}
.ph{background:#ffffff22;border-radius:10px;padding:10px;cursor:pointer;white-space:nowrap}
#level{text-align:center;color:#ffe066}
.pl b{flex-wrap:wrap;display:flex;align-items:center;gap:6px;min-width:0}.pl img{width:38px;height:38px;border-radius:50%;object-fit:cover}
.l{background:#f0d9b5}.d{background:#b58863}
body.blue .l{background:#ebebd3}body.blue .d{background:#4b7398}
.l.last,.d.last{background:#cdd26a}.l.sel,.d.sel{background:#7fbf7f}.l.chk,.d.chk{background:#d9534f}
#board{border-color:#8a6242}body.blue #board{border-color:#2f4f70}
#theme{width:100%;padding:10px;margin:6px 0;border-radius:10px;background:#22304a;color:#fff;border:1px solid #ffffff55;font:inherit}
#profile{background:#ffffff1a;border:1px solid #ffffff55;border-radius:14px;padding:12px;margin:8px 0;text-align:center}
#profile[hidden],#preview[hidden],#nophoto[hidden]{display:none}
#profile label:not(.ph){display:block;text-align:right;margin:8px 0}
#profile label:not(.ph) input,#profile select{display:block;width:100%}
#preview{display:block;width:96px;height:96px;border-radius:50%;object-fit:cover;margin:10px auto;border:3px solid #ffe066}
#profile .row{justify-content:center}#save{width:100%}
#limit{width:100%;padding:10px;margin:6px 0;border-radius:10px;background:#22304a;color:#fff;border:1px solid #ffffff55;font:inherit}
.nav{direction:ltr;justify-content:center}.pl u{text-decoration:none;font:700 20px monospace;direction:ltr}
body.big main>.pl{display:flex;width:100%}body.big #board{width:min(100vw,calc(100vh - 170px))}body.big #board .sq{font-size:min(10.8vw,calc((100vh - 170px) / 9.5))}
#buy,#logout{width:100%;margin:6px 0}#wallet{font-size:20px;margin:8px 0;color:#ffe066}
.pl em{font-style:normal;color:#ffe066;white-space:nowrap}
#help{background:#ffffff1a;border:1px solid #ffffff55;border-radius:14px;padding:12px;margin:8px 0}
#help[hidden]{display:none}#ranks{padding-inline-start:28px;line-height:1.9}
body{background:radial-gradient(circle at 50% 0,#2b2a33,#07070a 70%) fixed}
h1,h2{color:#f5cd6a}button{background:linear-gradient(135deg,#f7dc8c,#b8862b);color:#1b1305}
#p1,#p2{display:none;max-width:460px;margin:auto;text-align:center}
body[data-p="1"] #p1,body[data-p="2"] #p2{display:block}
body[data-p="1"] main,body[data-p="2"] main,body[data-p="3"] main>*:not(#profile):not(h1),body[data-p="4"] #profile{display:none}
#p1{height:92vh;position:relative;overflow:hidden;cursor:pointer}
.brand{font:900 46px Georgia,serif;margin:14px 0;direction:ltr;background:linear-gradient(#fff3c4,#e8b84a 50%,#9a6a16);-webkit-background-clip:text;background-clip:text;color:transparent;transition:transform .8s;position:relative;z-index:2}
#p1.zoom .brand{transform:translateY(32vh) scale(1.45)}#p1.zoom svg,#p1.zoom p{opacity:0;transition:opacity .6s}
#p1 svg{position:absolute;bottom:13vh;left:50%;transform:translateX(-50%);height:52vh;z-index:1;filter:drop-shadow(0 0 25px #ffdf9a66)}
#p1 p{position:absolute;bottom:0;width:100%;color:#f5cd6a;z-index:2}
.floor{position:absolute;left:-40%;right:-40%;bottom:3vh;height:24vh;background:repeating-conic-gradient(#caa57a 0 25%,#1c1410 0 50%) 0 0/70px 70px;transform:perspective(220px) rotateX(55deg)}
.smoke{position:absolute;width:190px;height:260px;border-radius:50%;background:#c9d3e833;filter:blur(38px);bottom:22vh;animation:s 7s ease-in-out infinite alternate}
@keyframes s{to{transform:translate(50px,-90px) scale(1.4);opacity:.4}}
.card{background:#ffffff12;border:1px solid #c99a3d;border-radius:16px;padding:12px 16px;margin:12px 0}
#p2 button{width:100%;margin:6px 0;font-size:18px}
</style></head><body><section id="p1"><div class="brand">Chess Friends</div><div class="smoke" style="left:8%"></div><div class="smoke" style="right:8%;animation-delay:-3s"></div><div class="floor"></div>
<svg viewBox="0 0 100 190"><defs><linearGradient id="iv"><stop offset="0" stop-color="#8d7a5c"/><stop offset=".4" stop-color="#fffaf0"/><stop offset="1" stop-color="#6e5a3c"/></linearGradient></defs><path fill="url(#iv)" d="M45 4h10v10h10v10H55v10H45V24H35V14h10zM25 40l13 8 12-10 12 10 13-8-9 30H34zM30 72h40v8H30zM40 82h20c0 35 6 55 13 68H27c7-13 13-33 13-68zM22 152h56v10H22zM16 164h68c6 6 6 14 0 20H16c-6-6-6-14 0-20z"/></svg>
<p>اضغط للدخول</p></section>
<section id="p2"><h2>📖 طريقة اللعب</h2>
<div class="card"><h3>♟️ اللعب العادي</h3><p>العب مع صديقك مجانًا مع الدردشة، دون تغيير في الكوينات أو الرتبة.</p><button data-mode="normal">اللعب العادي</button></div>
<div class="card"><h3>👑 Premium</h3><p>الفوز يضيف 3 كوينات والخسارة تخصم 3. كل 90 كوين رتبة، حتى الملك.</p><button data-mode="premium">لعب Premium</button></div></section>
<main>
<h1>♞ شطرنج الأصدقاء</h1>
<div class="row"><button id="edit" type="button">⚙️ الإعدادات</button><button id="invite">🤝 دعوة صديق</button></div>
<section id="profile">
<b>⚙️ الإعدادات</b>
<select id="lang" aria-label="Language"><option value="ar">🌐 العربية</option><option value="en">🌐 English</option><option value="fr">🌐 Français</option></select>
<button id="share" type="button" style="width:100%">🔗 مشاركة رابط التطبيق</button>
<h3 dir="ltr">👑 Chess Friends Premium</h3>
<p>شراء الكوينات اختياري. الشراء غير متاح بعد.</p>
<div id="wallet"></div>
<button id="buy" type="button">🪙 شراء 90 كوين — 10 $ أو 10 €</button>
<img id="preview" alt="" hidden>
<div class="row"><label class="ph"><span id="pick">📷 إضافة صورة</span><input id="photo" type="file" accept="image/*" hidden></label><button id="nophoto" type="button" hidden>🗑️ حذف الصورة</button></div>
<label>الاسم<input id="name" maxlength="20" placeholder="اكتب اسمك"></label>
<label>البلد<select id="country"></select></label>
<label>التقييم<input id="rating" type="number" inputmode="numeric" min="100" max="3000"></label>
<div id="level"></div>
<select id="theme" aria-label="شكل الرقعة"><option value="">🟫 رقعة بنية</option><option value="blue">🟦 رقعة زرقاء</option></select>
<button id="save" type="button">✅ دخول وحفظ</button>
<button id="logout" type="button">🚪 تسجيل الخروج</button>
<button id="sure" type="button" hidden style="width:100%">⚠️ اضغط هنا لتأكيد الخروج</button>
</section>
<button id="how" type="button" style="width:100%;margin:6px 0">📖 طريقة اللعب والرتب</button>
<section id="help" hidden>
<b>📖 طريقة اللعب</b>
<p>🤝 ادعُ صديقك برابط الغرفة، واختر مدة المباراة قبل أول نقلة.</p>
<p>⭐ كل فوز يمنحك 3 كوينات، وكل 90 كوين ترفعك رتبة.</p>
<p>🪙 كل خسارة تخصم 3 كوينات، وقد تنزل رتبتك.</p>
<p>الفائز لا يأخذ كوينات الخاسر. لا قيمة نقدية للكوينات ولا تُسحب ولا تُنقل.</p>
<ol id="ranks"></ol>
</section>
<button id="install" type="button" style="width:100%">📲 تثبيت التطبيق</button>
<div id="status">جاري الاتصال...</div>
<select id="limit" aria-label="مدة المباراة"><option value="0">⏳ وقت مفتوح</option><option value="5">⏱️ 5 دقائق</option><option value="10">⏱️ 10 دقائق</option><option value="15">⏱️ 15 دقيقة</option><option value="30">⏱️ 30 دقيقة</option><option value="60">⏱️ 60 دقيقة</option><option value="90">⏱️ 90 دقيقة</option></select>
<div class="pl" id="top"><b></b><small></small><em></em><u></u></div>
<div id="board"></div>
<div class="pl" id="bot"><b></b><small></small><em></em><u></u></div>
<div id="promo"><button data-p="q">♛</button><button data-p="r">♜</button><button data-p="b">♝</button><button data-p="n">♞</button></div>
<button id="full" type="button">⛶ تكبير الرقعة</button>
<div class="row nav"><button data-go="start">⏮</button><button data-go="back">◀</button><button data-go="next">▶</button><button data-go="end">⏭</button><button data-go="save">💾 حفظ</button></div>
<div id="moves"></div>
<div class="row"><button id="reset">🔄 مباراة جديدة</button></div>
<div id="emojis"></div>
<div id="log"></div>
<form class="row" id="chat"><input id="msg" maxlength="300" placeholder="اكتب رسالة..."><button>📨 إرسال</button></form>
</main>
<script type="module">
import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.0.0/+esm";
const $ = function (id) { return document.getElementById(id); };
const LANG = ["en", "fr"].includes(localStorage.getItem("lang")) ? localStorage.getItem("lang") : "ar";
const WORDS = [["الفائز لا يأخذ كوينات الخاسر. لا قيمة نقدية للكوينات ولا تُسحب ولا تُنقل.","The winner does not take the loser’s coins. Coins have no cash value and cannot be withdrawn or transferred.","Le gagnant ne prend pas les pièces du perdant. Les pièces n’ont aucune valeur et ne sont ni retirables ni transférables."],["من قائمة المتصفح ⋮ اختر: تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية","Browser menu ⋮ : Install app or Add to Home screen","Menu ⋮ : Installer l’application"],["العب مع صديقك مجانًا مع الدردشة، دون تغيير في الكوينات أو الرتبة.","Play free with a friend and chat; coins and rank do not change.","Jouez gratuitement avec un ami ; pièces et rang ne changent pas."],["الفوز يضيف 3 كوينات والخسارة تخصم 3. كل 90 كوين رتبة، حتى الملك.","A win adds 3 coins, a loss takes 3. Every 90 coins is a rank, up to King.","Victoire +3 pièces, défaite −3. 90 pièces par rang, jusqu’au Roi."],["الشراء غير متاح بعد: لم تُربط بوابة دفع. لن يُخصم منك أي مال.","Purchase is not available yet. You will not be charged.","Achat pas encore disponible. Aucun débit."],["ادعُ صديقك برابط الغرفة، واختر مدة المباراة قبل أول نقلة.","Invite a friend with the room link and pick the time before the first move.","Invitez un ami et choisissez la durée avant le premier coup."],["كل فوز يمنحك 3 كوينات، وكل 90 كوين ترفعك رتبة.","Each win gives 3 coins; every 90 coins is a new rank.","Chaque victoire donne 3 pièces ; 90 pièces = un rang."],["شراء الكوينات اختياري. الشراء غير متاح بعد.","Buying coins is optional. Purchase is not available yet.","L’achat de pièces est facultatif. Il n’est pas encore disponible."],["كل خسارة تخصم 3 كوينات، وقد تنزل رتبتك.","Each loss costs 3 coins and may lower your rank.","Chaque défaite coûte 3 pièces et peut baisser votre rang."],["انقطع الاتصال، إعادة المحاولة","Disconnected, retrying","Déconnecté, nouvel essai"],["شراء 90 كوين — 10 $ أو 10 €","Buy 90 coins — $10 or €10","Acheter 90 pièces — 10 $ ou 10 €"],["تسجيل الخروج من هذا الهاتف؟","Sign out on this phone?","Se déconnecter ?"],["اضغط هنا لتأكيد الخروج","Tap to confirm sign out","Confirmer la déconnexion"],["📖 طريقة اللعب والرتب","📖 How to play & ranks","📖 Règles et rangs"],["اختر بلدك من القائمة","Choose your country","Choisissez votre pays"],["انقطع الاتصال، انتظر","Disconnected, wait","Déconnecté, patientez"],["مشاركة رابط التطبيق","Share app link","Partager l’application"],["بدء مباراة جديدة؟","Start a new game?","Nouvelle partie ?"],["انتهى الوقت! فاز","Time out! Winner:","Temps écoulé ! Gagnant :"],["اكتب اسمك أولاً","Enter your name first","Entrez votre nom"],["شطرنج الأصدقاء","Chess Friends","Échecs entre amis"],["مراجعة: النقلة","Review: move","Revue : coup"],["تم نسخ الرابط","Link copied","Lien copié"],["تثبيت التطبيق","Install app","Installer"],["بانتظار صديقك","waiting for your friend","en attente de votre ami"],["تبديل الصورة","Change photo","Changer la photo"],["تسجيل الخروج","Sign out","Déconnexion"],["مباراة جديدة","New game","Nouvelle partie"],["تكبير الرقعة","Enlarge board","Agrandir"],["جاري الاتصال","Connecting","Connexion"],["اللعب العادي","Normal play","Partie normale"],["طريقة اللعب","How to play","Comment jouer"],["كش مات! فاز","Checkmate! Winner:","Échec et mat ! Gagnant :"],["اضغط للدخول","Tap to enter","Touchez pour entrer"],["لعب Premium","Premium play","Partie Premium"],["إضافة صورة","Add photo","Ajouter une photo"],["حذف الصورة","Remove photo","Supprimer la photo"],["اكتب رسالة","Type a message","Écrivez un message"],["رقعة زرقاء","Blue board","Échiquier bleu"],["أنت الأبيض","You are White","Vous : Blancs"],["أنت الأسود","You are Black","Vous : Noirs"],["الإعدادات","Settings","Réglages"],["دعوة صديق","Invite friend","Inviter un ami"],["اكتب اسمك","Your name","Votre nom"],["اختر بلدك","Choose your country","Votre pays"],["دخول وحفظ","Sign in & save","Entrer et enregistrer"],["رقعة بنية","Brown board","Échiquier brun"],["وقت مفتوح","No time limit","Sans limite"],["أنت متفرج","Spectator","Spectateur"],["التقييم","Rating","Classement"],["التسجيل","Sign up","Inscription"],["الأبيض","White","Blancs"],["الأسود","Black","Noirs"],["رصيدك:","Balance:","Solde :"],["كوينات","coins","pièces"],["تقييمك","Your rating","Votre classement"],["القلعة","Rook","Tour"],["تصغير","Shrink","Réduire"],["إرسال","Send","Envoyer"],["دقائق","minutes","minutes"],["دقيقة","minutes","minutes"],["تعادل","Draw","Nulle"],["الاسم","Name","Nom"],["البلد","Country","Pays"],["مبتدئ","Beginner","Débutant"],["الفيل","Bishop","Fou"],["أستاذ","Professor","Professeur"],["الملك","King","Roi"],["دورك","Your turn","À vous"],["لاعب","Player","Joueur"],["كوين","coins","pièces"],["جندي","Soldier","Soldat"],["حارس","Guard","Garde"],["فارس","Knight","Chevalier"],["معلم","Teacher","Maître"],["قائد","Commander","Commandant"],["لواء","General","Général"],["وزير","Vizier","Vizir"],["دور","Turn:","Au tour :"],["كش!","Check!","Échec !"],["حفظ","Save","Enregistrer"],["من","of","sur"]];
function tr(text) {
  if (LANG === "ar" || !/[\u0600-\u06FF]/.test(text)) return text;
  WORDS.forEach(function (w) { text = text.split(w[0]).join(w[LANG === "en" ? 1 : 2]); });
  return text;
}
let room = new URLSearchParams(location.search).get("room");
if (!room && location.search === "?app=1" && localStorage.getItem("room")) { room = localStorage.getItem("room"); history.replaceState(null, "", "?room=" + room); }
if (!room) { room = crypto.randomUUID().slice(0, 8); history.replaceState(null, "", "?room=" + room); }
localStorage.setItem("room", room);
let prompt_ = null;
window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); prompt_ = e; });
$("install").onclick = function () {
  if (prompt_) { prompt_.prompt(); prompt_ = null; }
  else alert("من قائمة المتصفح ⋮ اختر: تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية");
};
if (matchMedia("(display-mode: standalone)").matches) $("install").style.display = "none";
let pid = localStorage.getItem("pid");
if (!pid) { pid = crypto.randomUUID(); localStorage.setItem("pid", pid); }
$("name").value = localStorage.getItem("name") || "";
$("name").onchange = function () { localStorage.setItem("name", $("name").value); sendProfile(); };
const regions = new Intl.DisplayNames([LANG], { type: "region" });
function flag(c) { return String.fromCodePoint(127397 + c.charCodeAt(0), 127397 + c.charCodeAt(1)); }
$("country").add(new Option(tr("🌍 اختر بلدك"), ""));
"AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW".split(" ").map(function (c) { return { c: c, n: c === "PS" ? ({ ar: "فلسطين", en: "Palestine", fr: "Palestine" })[LANG] : regions.of(c) }; })
  .sort(function (a, b) { return a.n.localeCompare(b.n, LANG); })
  .forEach(function (x) { $("country").add(new Option(flag(x.c) + " " + x.n, flag(x.c))); });
$("country").value = localStorage.getItem("country") || "";
function myName() { const n = $("name").value.trim(), f = $("country").value; return f ? f + " " + (n || "لاعب") : n; }
$("country").onchange = function () { localStorage.setItem("country", $("country").value); sendProfile(); };
$("theme").value = localStorage.getItem("theme") || "";
document.body.classList.toggle("blue", $("theme").value === "blue");
$("theme").onchange = function () { localStorage.setItem("theme", $("theme").value); document.body.classList.toggle("blue", $("theme").value === "blue"); };
$("lang").value = LANG;
$("lang").onchange = function () { localStorage.setItem("lang", $("lang").value); location.reload(); };
$("share").onclick = function () {
  if (navigator.share) navigator.share({ title: "Chess Friends", url: location.origin }).catch(function () {});
  else navigator.clipboard.writeText(location.origin).then(function () { alert("تم نسخ الرابط"); });
};
if (LANG !== "ar") {
  document.documentElement.lang = LANG; document.documentElement.dir = "ltr";
  const walk = function (node) {
    if (node.nodeType === 3) { const t = tr(node.nodeValue); if (t !== node.nodeValue) node.nodeValue = t; return; }
    if (node.nodeType !== 1 || ["SCRIPT", "STYLE"].includes(node.tagName) || ["log", "country", "lang"].includes(node.id) || (node.tagName === "B" && node.parentNode.className.indexOf("pl") === 0)) return;
    if (node.placeholder) { const t = tr(node.placeholder); if (t !== node.placeholder) node.placeholder = t; }
    node.childNodes.forEach(walk);
  };
  new MutationObserver(function () { walk(document.body); }).observe(document.body, { subtree: true, childList: true, characterData: true });
  walk(document.body); document.title = tr(document.title);
  const a = window.alert.bind(window), c = window.confirm.bind(window);
  window.alert = function (m) { a(tr(m)); }; window.confirm = function (m) { return c(tr(m)); };
}
const game = new Chess();
const icons = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
let ws, color = null, sel = null, players = 0, names = {}, seen = 0, pending = null, audio = null;

function send(o) { if (ws.readyState === 1) ws.send(JSON.stringify(o)); else $("status").textContent = "انقطع الاتصال، انتظر..."; }
function connect() {
  ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws?room=" + encodeURIComponent(room) + "&pid=" + pid);
  ws.onmessage = function (e) {
    const m = JSON.parse(e.data);
    if (m.type === "you") { color = m.color; sendProfile(); }
    if (m.type === "state") {
      game.reset(); if (m.pgn) game.loadPgn(m.pgn);
      players = m.players; names = m.names || {}; limit = m.limit || 0; times = m.times; running = m.running; timeout = m.timeout; got = Date.now(); flagged = false; view = null; ratings = m.ratings || {}; photos = m.photos || {}; coins = m.coins || {}; points = m.points || {}; sel = null; pending = null; $("promo").style.display = "none";
      if (game.history().length > seen) beep(); seen = game.history().length;
      $("log").textContent = ""; m.chat.forEach(addChat);
      draw(); rate();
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
function levelOf(r) { return r < 1200 ? "مبتدئ" : r < 1600 ? "متوسط" : r < 2000 ? "متقدم" : r < 2200 ? "خبير" : "أستاذ"; }
let myRating = Number(localStorage.getItem("rating")) || 1200, myPhoto = localStorage.getItem("photo") || "";
let ratings = {}, photos = {}, coins = {};
const RANKS = ["🌱 مبتدئ", "♟️ جندي", "🛡️ حارس", "🐘 الفيل", "🏰 القلعة", "⚔️ فارس", "📚 معلم", "🎓 أستاذ", "🎖️ قائد", "⭐ لواء", "📜 وزير", "👑 الملك"];
function rankOf(pts) { return RANKS[Math.min(11, Math.floor(pts / 90))]; }
let points = {}, myPoints = Number(localStorage.getItem("points")) || 0;
let myCoins = localStorage.getItem("coins") === null ? 30 : Number(localStorage.getItem("coins")) || 0;
function showCoins() { $("wallet").textContent = "🪙 رصيدك: " + myCoins + " كوين • " + rankOf(myCoins); }
function showPhoto() {
  $("preview").hidden = !myPhoto; $("nophoto").hidden = !myPhoto;
  if (myPhoto) $("preview").src = myPhoto;
  $("pick").textContent = myPhoto ? "📷 تبديل الصورة" : "📷 إضافة صورة";
}
$("nophoto").onclick = function () { myPhoto = ""; localStorage.removeItem("photo"); showPhoto(); sendProfile(); };
$("profile").hidden = !!localStorage.getItem("registered");
$("edit").onclick = function () { go(3); };
$("save").onclick = function () {
  if (!$("name").value.trim()) { alert("اكتب اسمك أولاً"); return; }
  if (!$("country").value) { alert("اختر بلدك من القائمة"); return; }
  localStorage.setItem("name", $("name").value); localStorage.setItem("registered", "1");
  go(4); sendProfile();
};
showPhoto();
function showMe() { $("rating").value = myRating; $("level").textContent = "⭐ تقييمك " + myRating; }
function sendProfile() { send({ type: "name", name: myName(), rating: myRating, photo: myPhoto, coins: myCoins, points: myPoints }); }
$("rating").onchange = function () {
  myRating = Math.min(3000, Math.max(100, Math.round(Number($("rating").value)) || 1200));
  localStorage.setItem("rating", myRating); showMe(); sendProfile();
};
$("photo").onchange = function () {
  const file = $("photo").files[0]; $("photo").value = ""; if (!file) return;
  const img = new Image();
  img.onload = function () {
    const c = document.createElement("canvas"), n = Math.min(img.width, img.height);
    c.width = c.height = 96;
    c.getContext("2d").drawImage(img, (img.width - n) / 2, (img.height - n) / 2, n, n, 0, 0, 96, 96);
    myPhoto = c.toDataURL("image/jpeg", 0.7);
    localStorage.setItem("photo", myPhoto); URL.revokeObjectURL(img.src); showPhoto(); sendProfile();
  };
  img.src = URL.createObjectURL(file);
};
function rate() {
  const other = color === "w" ? "b" : "w";
  if (!color || players < 2 || !over()) return;
  const id = room + game.pgn();
  if (localStorage.getItem("rated") === id) return;
  localStorage.setItem("rated", id);
  const lost = timeout ? timeout === color : game.isCheckmate() && game.turn() === color;
  const won = timeout ? timeout !== color : game.isCheckmate() && game.turn() !== color;
  const premium = localStorage.getItem("mode") === "premium";
  if (premium && won) { myCoins += 3; localStorage.setItem("coins", myCoins); showCoins(); }
  if (premium && lost) { myCoins = Math.max(0, myCoins - 3); localStorage.setItem("coins", myCoins); showCoins(); }
  if (!ratings[other]) return sendProfile();
  const score = timeout ? (timeout === color ? 0 : 1) : game.isCheckmate() ? (game.turn() === color ? 0 : 1) : 0.5;
  const expected = 1 / (1 + Math.pow(10, (ratings[other] - myRating) / 400));
  myRating = Math.round(myRating + 32 * (score - expected));
  localStorage.setItem("rating", myRating); showMe(); sendProfile();
}
showMe();
showCoins();
RANKS.forEach(function (name, i) { const li = document.createElement("li"); li.textContent = name + " — " + (i * 90) + " كوين"; $("ranks").appendChild(li); });
$("how").onclick = function () { $("help").hidden = !$("help").hidden; };
$("buy").onclick = function () { alert("الشراء غير متاح بعد: لم تُربط بوابة دفع. لن يُخصم منك أي مال."); };
function go(n) { document.body.dataset.p = n; sessionStorage.setItem("page", n); scrollTo(0, 0); }
$("profile").hidden = false;
$("p1").onclick = function () { $("p1").classList.add("zoom"); setTimeout(function () { $("p1").classList.remove("zoom"); go(2); }, 1200); };
$("p2").onclick = function (e) { const m = e.target.getAttribute("data-mode"); if (m) { localStorage.setItem("mode", m); go(3); } };
$("logout").onclick = function () { $("sure").hidden = !$("sure").hidden; };
$("sure").onclick = function () {
  ["name", "country", "photo", "registered", "mode"].forEach(function (k) { localStorage.removeItem(k); });
  $("name").value = ""; $("country").value = ""; myPhoto = ""; showPhoto(); sendProfile(); $("sure").hidden = true; go(1);
};
go(sessionStorage.getItem("page") || 1);
let view = null, limit = 0, times = null, running = false, timeout = null, got = 0, flagged = false;
function over() { return !!timeout || game.isGameOver(); }
function shown() {
  if (view === null) return game;
  const g = new Chess(); game.history().slice(0, view).forEach(function (m) { g.move(m); }); return g;
}
function clock() {
  ["w", "b"].forEach(function (c) {
    const el = $((color === "b" ? c === "w" : c === "b") ? "top" : "bot").querySelector("u");
    if (!limit || !times) { el.textContent = ""; return; }
    let ms = times[c];
    if (running && game.turn() === c) ms -= Date.now() - got;
    if (ms <= 0 && running && color && !flagged) { flagged = true; send({ type: "flag" }); }
    const t = Math.max(0, Math.ceil(ms / 1000));
    el.textContent = Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  });
}
setInterval(clock, 500);
$("limit").onchange = function () { send({ type: "limit", minutes: Number($("limit").value) }); };
document.querySelector(".nav").onclick = function (e) {
  const go = e.target.getAttribute("data-go"), n = game.history().length;
  if (!go) return;
  if (go === "save") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([game.pgn() || "*"], { type: "application/x-chess-pgn" }));
    a.download = "chess-" + new Date().toISOString().slice(0, 10) + ".pgn"; a.click(); return;
  }
  let v = view === null ? n : view;
  v = go === "start" ? 0 : go === "back" ? v - 1 : go === "next" ? v + 1 : n;
  view = v >= n ? null : Math.max(0, v); sel = null; draw();
};
function card(id, c) {
  const el = $(id), lost = c === "w" ? "b" : "w";
  const who = el.querySelector("b");
  who.textContent = "";
  if (photos[c]) { const im = document.createElement("img"); im.src = photos[c]; im.alt = ""; who.appendChild(im); }
  who.appendChild(document.createTextNode((c === "w" ? "⚪ " : "⚫ ") + (names[c] || tr(c === "w" ? "الأبيض" : "الأسود")) + (ratings[c] ? " (" + ratings[c] + ")" : "") + (coins[c] === undefined ? "" : " " + tr(rankOf(coins[c])))));
  el.querySelector("em").textContent = coins[c] === undefined ? "" : "🪙 " + coins[c];
  el.querySelector("small").textContent = game.history({ verbose: true }).filter(function (m) { return m.color === c && m.captured; }).map(function (m) { return icons[m.captured] + "\uFE0E"; }).join("");
  el.className = "pl" + (players === 2 && game.turn() === c && !game.isGameOver() ? " on" : "");
}
function draw() {
  const pos = shown(), last = pos.history({ verbose: true }).pop();
  card("top", color === "b" ? "w" : "b"); card("bot", color === "b" ? "b" : "w");
  $("moves").textContent = game.history().map(function (x, i) { return (i % 2 ? "" : (i / 2 + 1) + ". ") + x; }).join(" ");
  $("moves").scrollLeft = 1e9;
  const board = $("board"); board.textContent = "";
  const targets = sel ? game.moves({ square: sel, verbose: true }).map(function (m) { return m.to; }) : [];
  for (let i = 0; i < 64; i++) {
    const k = color === "b" ? 63 - i : i, r = Math.floor(k / 8), f = k % 8;
    const name = "abcdefgh"[f] + (8 - r), p = pos.get(name), d = document.createElement("div");
    d.className = "sq " + ((r + f) % 2 ? "d" : "l") + (sel === name ? " sel" : "") + (targets.includes(name) ? " to" : "") + (last && (last.from === name || last.to === name) ? " last" : "") + (p && p.type === "k" && p.color === pos.turn() && pos.isCheck() ? " chk" : "");
    if (p) { const g = document.createElement("span"); g.className = p.color; g.textContent = icons[p.type] + "\uFE0E"; d.appendChild(g); }
    if (i % 8 === 0 || i > 55) { const c = document.createElement("i"); c.textContent = (i > 55 ? name[0] : "") + (i % 8 === 0 ? name[1] : ""); d.appendChild(c); }
    d.onclick = function () { tap(name); };
    board.appendChild(d);
  }
  let t = !color ? "أنت متفرج" : "أنت " + (color === "w" ? "الأبيض" : "الأسود");
  if (players < 2) t += " • بانتظار صديقك";
  else if (game.isCheckmate()) t += " • 🏆 كش مات! فاز " + (game.turn() === "w" ? "الأسود" : "الأبيض");
  else if (game.isDraw()) t += " • 🤝 تعادل";
  else t += (game.turn() === color ? " • دورك" : " • دور " + (game.turn() === "w" ? "الأبيض" : "الأسود")) + (game.isCheck() ? " • كش!" : "");
  if (timeout) t = "⏰ انتهى الوقت! فاز " + (timeout === "w" ? "الأسود" : "الأبيض");
  if (view !== null) t = "🔎 مراجعة: النقلة " + view + " من " + game.history().length;
  $("status").textContent = t;
  $("limit").value = String(limit); $("limit").disabled = !color || game.history().length > 0;
  clock();
}
function tap(sq) {
  if (view !== null || players < 2 || game.turn() !== color || over()) return;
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
  send({ type: "chat", name: myName() || (color === "w" ? "الأبيض" : "الأسود"), text: text });
  $("msg").value = "";
};
["😀","😂","😎","🤔","😱","😭","😡","👏","👍","🔥","🎉","🤝"].forEach(function (x) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = x;
  b.onclick = function () { if (color) send({ type: "chat", name: myName() || (color === "w" ? "الأبيض" : "الأسود"), text: x }); };
  $("emojis").appendChild(b);
});
$("full").onclick = function () {
  const big = document.body.classList.toggle("big");
  $("full").textContent = big ? "✖ تصغير" : "⛶ تكبير الرقعة";
  const root = document.documentElement;
  if (big && root.requestFullscreen) root.requestFullscreen().catch(function () {});
  if (!big && document.fullscreenElement) document.exitFullscreen();
};
$("reset").onclick = function () { if (color && confirm("بدء مباراة جديدة؟")) send({ type: "reset" }); };
$("invite").onclick = function () {
  if (navigator.share) navigator.share({ title: "تحداني في الشطرنج", url: location.href }).catch(function () {});
  else navigator.clipboard.writeText(location.href).then(function () { alert("تم نسخ الرابط"); });
};
connect();
</script></body></html>`;

const ICONS = { "/icon-192.png": "iVBORw0KGgoAAAANSUhEUgAAAMAAAADAAQMAAABoEv5EAAAABlBMVEVLLG7/4GZbBwI5AAABwUlEQVR42u2WP0vDUBTFT9IHzSD0jSKowcnRUcEhgx/I0UHwdevmVxA/SRF3v0LbyTEFhSIxxyFV0+QebdXBIXdJyo9zbt+fe2+ALrrooosfha//iGvvhwqcKatSASorSBAs0AtC2pvgamxaeZUjEcA5jG1FrKwivY7M/rsMNJcSkfZeEcBY7VWqgLdPgywsRdSQx/WXoUxuLaRP8mFiKBIAC28AD2AnMUAKgM5KPgN8MEB2C2zdWYoAxFPr4vZJDj693tNFJQBcnLRAFae7rRzVcw+GIgEwsMBR+zZWl4Qki0t1/8YCxDMBIlmDc5Gc10EojpVVkQmQKkWZCuBbiuWe0QtFIpvMSAAnFa4Jkua+y37QtJqt3fp8VeqRtJpboFTd57XeSN9Bel89F6FVOMCLZUUATxbIANwAOM1aXRQcWYqQYGZOnOE5Jmn9nsS1os3qNeU+ziHEZhPdL9kjyemkYZWXy0biG2DxXG6b5/GSF+nKAPvYkoPHzO6wvSFJMs9FTeWL1kG5b2ZUWH+qpQpkX8xaAImzmiXUmNhsnseNylnvC2Az4MxG/Lc5fg9WBiRJlmtbFRvn6KKLLrr45/EGtEF+QdFuYuYAAAAASUVORK5CYII=", "/icon-512.png": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIAAQMAAADOtka5AAAABlBMVEVLLG7/4GZbBwI5AAAFf0lEQVR42u1aO3LjRhDtaU6tEGyZCBW4ijiCA+eEfZK9iecouokROHDoI6A2cghXKcBugWgHwo/i/JsfbVW/SKKgx/6+6RkMgEAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAjsKIJPoP/Pv3IJfue6QEwLdmB4BBpqZgyg4hEUUPIIynAhhFzQXAJmGqvwF4QeUGwXzGNjABAsxSBBlUnwEwAAtPkuKLMUYx72HQDAgajLjcFnAIAurIoughK5aVQGAHpOHdTcQqoAYAj3Mzr//ZlrgeYSIACMHALFs6C+QjsbLkENQOF+R8aiFCIouQRxmcDQeDPmE+gruMAjwCh61yPN7MWQb4G6QgyKsKq5CFoAMFAC5Mr62/99AXjJzM6OJjSZFoxpLWUbcif03ErMlfVFj3bsXjBcgi9cgpJLUHAJPnEJAk3pzNJawqrJKURFC9osFzA2DRiu4CKLoFiVReeNefMP/wYShaGV9edAHoN1cNpmNGdCKU2eKC1V0B388zaG6rfo/HnE0Me69+cx3Ezf/c9gqBCR/HnEsIqYyIHvDIe1GeHgXZ0iVLnzFgKGZ8Te29AYHJXrIeI4ylaIw9MkSIqGrBj8NX1vSRmjnCIa5kz0cKQcC17nQH6C1lcI6Pq0mwOpIKMb9XY2Mn38/mXGE9EqCc3OtzSgoxU2LVSNvkpChyZvpvxn8lWSKwvD+hcNRqcSVOePNJhuQb/VxzY5jfWZKBmfJvln5YmuS9Ykohae1gHhyaNJMY1WDh5NwoixqBiZuzZNnlJE54fF5ldTPGLfWG5C0ujMY6C5ktpEQ3dE3TohEDV7SrfgaWtMnx6DfX8eDsPLwuBWxSgCXylGEWjP9jGKAD21HJlgw3NBQVPwLDDuUS/ShZbZjXWHPIKKe45U9ootKIZFUAxcSRud3RRHoLlBRHIm4vYvaaZmMCXTAmc33aedAaDVKQTaN/7nWVB1+Ng0etrxXhYUgyuTt7Hgsuq0s5/vFQN3P9/LAq6ognKeiKF/wtsIAtMF49o33S2ItUtR7pfGDhMIqoQFPtqCnklQurZ+twlibR2XDcuCgh3EkUmgIeUchC4xKMf2N/oaiUvT2NcMQgSUw2yvOceQg5HZ44+6LlEMEQwRxWjb+S7o5x/Msc+yoA9tWhLaWUcTbJ/8jyuq7bptyiPA0KMYEI8mR+b2RO1xyt5yntXuxxQXLK3rmBTRKuGnpRkz7+a9ztEfM4ViSdmw9HDp0HW0BmDJfl/lWdBcmJJIsBjb1qG9p61DarL8mLrpevOdFPCa6Xve4k0jwB/zcex6jcB+RO//ipeo/bfVgulb9+viGG+Bgul99undPdcy2gW1GFwF53VHDJ6nNaHOTGPTTpJugtFG64J8tK6IRWoau/O7B/ETilkkPWI5RO96XIaGBjtBs6woVexh0DkORER/Es0dMb86HVIIxiON22sQTgJ0SOpYwxi1dKNjJhgAhvdOR4vDjohaom7Ti0RkDmOsBae3JHTwi32xCJtlAH4DaKPGa7RXENkaWEUT/AMjANQ7yLXgFV4RKK7yrAQn0wGM7+7K1ilz4kur1/fGOd34td68N/arIjp2CQW8KMPbfJvI81rXVvfbRRKGNAv+fq9nFaTieL7xa3fWjZ//ri4PxLSAeeHZ8pcxkYB96buIO4mJeWXqGS8iX5nmuXDtMqDOPmVhShmU1zxYCD6nuQTAJSi4BCWXoLo0ybBjUKQQ1FwXzKPTqODRFuAtLLBe5UBmL90uBsX1Lbj364Hy4UGMfhhj9QQcJ4r3deGuBPWP78IHJVA/vAudpFEIrkNgPqIL8Ye1O0qyoJE6+AAE7d0sEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIODif130ErMO8d6RAAAAAElFTkSuQmCC" };
const MANIFEST = JSON.stringify({
  name: "شطرنج الأصدقاء", short_name: "شطرنج", start_url: "/?app=1", scope: "/", display: "standalone", dir: "rtl", lang: "ar",
  background_color: "#3a1c71", theme_color: "#3a1c71",
  icons: [192, 512].map((n) => ({ src: "/icon-" + n + ".png", sizes: n + "x" + n, type: "image/png" })),
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/manifest.json") {
      return new Response(MANIFEST, { headers: { "Content-Type": "application/manifest+json; charset=utf-8" } });
    }
    if (ICONS[url.pathname]) {
      return new Response(Uint8Array.from(atob(ICONS[url.pathname]), (c) => c.charCodeAt(0)), { headers: { "Content-Type": "image/png" } });
    }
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

  timesNow(g) {
    if (!g.limit) return null;
    const t = { ...g.times }, turn = g.ply % 2 ? "b" : "w";
    if (g.last && !g.timeout) t[turn] = Math.max(0, t[turn] - (Date.now() - g.last));
    return t;
  }

  broadcast(g) {
    const players = (g.w ? 1 : 0) + (g.b ? 1 : 0);
    for (const ws of this.state.getWebSockets()) {
      this.send(ws, { type: "state", limit: g.limit || 0, times: this.timesNow(g), running: !!g.last && !g.timeout, timeout: g.timeout || null, pgn: g.pgn, chat: g.chat, players, names: g.names || {}, ratings: g.ratings || {}, photos: g.photos || {}, coins: g.coins || {}, points: g.points || {} });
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
      g.names = { ...g.names, [color]: String(m.name || "").slice(0, 30) };
      const rating = Math.round(Number(m.rating));
      if (rating >= 100 && rating <= 3500) g.ratings = { ...g.ratings, [color]: rating };
      if (Number.isInteger(m.coins) && m.coins >= 0 && m.coins <= 100000) g.coins = { ...g.coins, [color]: m.coins };
      if (Number.isInteger(m.points) && m.points >= 0 && m.points <= 100000) g.points = { ...g.points, [color]: m.points };
      const photo = String(m.photo || "");
      if (photo.length < 15000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(photo)) g.photos = { ...g.photos, [color]: photo };
      else if (m.photo === "" && g.photos) delete g.photos[color];
      await this.state.storage.put("game", g);
      return this.broadcast(g);
    }
    if (m.type === "chat") {
      const item = { name: String(m.name || "").slice(0, 30), text: String(m.text || "").slice(0, 300) };
      g.chat = [...g.chat, item].slice(-50);
      await this.state.storage.put("game", g);
      for (const s of this.state.getWebSockets()) this.send(s, { type: "chat", item });
      return;
    }
    const full = () => ({ w: g.limit * 60000, b: g.limit * 60000 });
    if (m.type === "move") {
      const turn = g.ply % 2 ? "b" : "w";
      if (turn !== color || m.ply !== g.ply || g.timeout) return this.broadcast(g);
      const t = this.timesNow(g);
      if (t && t[turn] <= 0) { g.times = t; g.timeout = turn; g.last = null; }
      else {
        g.pgn = String(m.pgn || "");
        g.ply += 1;
        if (t) { g.times = t; g.last = Date.now(); }
      }
    } else if (m.type === "flag") {
      const turn = g.ply % 2 ? "b" : "w", t = this.timesNow(g);
      if (!t || !g.last || g.timeout || t[turn] > 0) return this.broadcast(g);
      g.times = t; g.timeout = turn; g.last = null;
    } else if (m.type === "limit") {
      if (g.ply > 0 || ![0, 5, 10, 15, 30, 60, 90].includes(m.minutes)) return this.broadcast(g);
      g.limit = m.minutes; g.times = full(); g.last = null; g.timeout = null;
    } else if (m.type === "reset") {
      g.pgn = ""; g.ply = 0; g.last = null; g.timeout = null;
      if (g.limit) g.times = full();
    } else return;
    await this.state.storage.put("game", g);
    this.broadcast(g);
  }

  webSocketClose(ws) { try { ws.close(); } catch (_) {} }
}

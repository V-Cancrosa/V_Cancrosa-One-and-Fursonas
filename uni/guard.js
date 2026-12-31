/* ==========================================================================
   Strażnik uniwersum — utrudnia zabieranie artu i kopiowanie, nie przeszkadza ludziom.
   ŹRÓDŁO: repo V_Cancrosa-One-and-Fursonas, folder uni/ (ładuje go universe.js; nigdy w studiu).

   Pełnej blokady na stronie statycznej nie ma — kto się uprze, weźmie plik z sieci.
   Tu chodzi o tarcie i o to, żeby każdy dostał odpowiedź od tego, u kogo próbuje:
   - prawy klik / przytrzymanie / przeciągnięcie obrazka → zamiast „Zapisz obraz” odzywa się postać
     i mówi, gdzie jest autor artu;
   - Ctrl/Cmd+S (zapis strony) → postać odmawia;
   - kopiowanie dłuższego tekstu → do schowka dopisuje się podpis i adres strony;
   - druk / „zapisz jako PDF” → obrazki znikają, zostaje notka o artystach (style w universe.css);
   - przeglądarka sterowana automatem (navigator.webdriver, HeadlessChrome) → zamiast artu dostaje
     wabik z /archiwum/ (ten sam, który dostają boty łamiące robots.txt);
   - otwarta konsola → krótka wiadomość od postaci.
   Tekst da się zaznaczać, klawiatura i czytniki ekranu działają jak zawsze.

   Wyłącznik dla właściciela: wpisanie na klawiaturze hasła (poza polami formularzy) przełącza strażnika
   on/off na tym urządzeniu — zapamiętane w localStorage, więc obowiązuje na wszystkich stronach domeny.
   W kodzie jest tylko skrót hasła (FNV-1a), nie samo hasło.
   ========================================================================== */
(() => {
  const me = document.currentScript;
  const site = (me && me.dataset.site) || "";
  if (site === "studio") return;

  const root = document.documentElement;
  const lang = () => (/^en/i.test(root.dataset.lang || root.lang) ? "en" : "pl");
  const HOME = "v-cancrosa.github.io";
  const BASE = location.hostname === HOME ? "" : "https://" + HOME;
  const FURS = BASE + "/V_Cancrosa-One-and-Fursonas/";

  // Kto tu mieszka — po nazwie pliku strony postaci
  const page = (location.pathname.match(/([a-z]+)\.html$/i) || [])[1];
  const CAST = ["vince", "chip", "ragnar", "toro", "myr", "zarin"];
  let who = site === "entertainment" ? "kanaly" : CAST.includes(page) ? page : "dom";
  // Na stronie głównej mieszkają wszyscy — odpowiada ten, kto akurat jest w domu
  if (who === "dom") who = CAST[Math.floor(Math.random() * CAST.length)];

  const credits = () => site === "entertainment"
    ? BASE + "/V_Cancrosa_Entertainment/" + (lang() === "en" ? "en/" : "") + "credits/"
    : FURS + "#artysci";

  // Kwestie postaci: art (obrazek), save (zapis strony), sig (podpis przy kopiowaniu), dev (konsola)
  const V = {
    vince: { c: "#e3a43f",
      pl: { art: "Mury mają koniec. Ten obraz ma autora — podziękuj mu w „Narysowali”, nie zabieraj.",
            save: "Ten tunel jest zamknięty. Most ma powód: wyślij link, nie kopię.",
            sig: "Vince · The One Above Them", dev: "Szukasz plików? Mury mają koniec. Art kończy się na artyście — zapytaj jego, nie mnie." },
      en: { art: "Walls end. This picture has an author — thank them in “Drawn by”, don't take it.",
            save: "This tunnel is closed. A bridge has a reason: send the link, not a copy.",
            sig: "Vince · The One Above Them", dev: "Looking for files? Walls end. The art ends with its artist — ask them, not me." } },
    chip: { c: "#3fa2ff",
      pl: { art: "no co. to nie twoje. art ma autora — zajrzyj do „Narysowali”.",
            save: "zapisać? nie. dzwonek mówi nie.",
            sig: "Chip · The One Above Them", dev: "no co. grzebiesz w kodzie? ciasteczek tu nie ma." },
      en: { art: "what. not yours. the art has an author — check “Drawn by”.",
            save: "save it? no. the bell says no.",
            sig: "Chip · The One Above Them", dev: "what. digging through the code? there are no cookies in here." } },
    ragnar: { c: "#ff2e88",
      pl: { art: "Czytam salę: ktoś chce wynieść obraz pod kurtką. Nie dziś — autor jest w „Narysowali”.",
            save: "Nagrywasz cały set? Ten bit gra tylko na żywo.",
            sig: "Ragnar · The One Above Them", dev: "Za deckami nie ma nic dla ciebie. Wracaj na parkiet." },
      en: { art: "Reading the room: someone wants to sneak a picture out under their jacket. Not tonight — the artist is in “Drawn by”.",
            save: "Recording the whole set? This beat only plays live.",
            sig: "Ragnar · The One Above Them", dev: "Nothing for you behind the decks. Back to the dance floor." } },
    toro: { c: "#ffc864",
      pl: { art: "Ojej — ten obraz ma już dom. Jego autor jest w „Narysowali”, tam można mu podziękować!",
            save: "Latarnia świeci tutaj, nie w kopii. Wpadaj, kiedy chcesz — drzwi są otwarte.",
            sig: "Toro · The One Above Them", dev: "Cześć! Tu jest tylko kod i ciepła herbata. Obrazki zostają u artystów." },
      en: { art: "Oh — this picture already has a home. Its artist is in “Drawn by”; you can thank them there!",
            save: "The lantern shines here, not in a copy. Come by any time — the door's open.",
            sig: "Toro · The One Above Them", dev: "Hi! Only code and warm tea in here. The pictures stay with their artists." } },
    myr: { c: "#b5652b",
      pl: { art: "Ta jednostka odnotowała próbę pobrania obrazu. Wniosek odrzucony. Autor: patrz „Narysowali”.",
            save: "Ta jednostka nie zezwala na kopię zapasową tej strony. Protokół.",
            sig: "Myr-35 · Cancrosa Verse", dev: "Ta jednostka obserwuje konsolę. Ja… ta jednostka nie ma tu nic dla ciebie." },
      en: { art: "This unit has logged an attempt to extract an image. Request denied. Author: see “Drawn by”.",
            save: "This unit does not authorise a backup of this page. Protocol.",
            sig: "Myr-35 · Cancrosa Verse", dev: "This unit is monitoring the console. I… this unit has nothing here for you." } },
    zarin: { c: "#2fd46b",
      pl: { art: "Hej! To nie złom do wzięcia. Ja też nic nie sprzedałem — zostaw to tam, gdzie leży. Autor: „Narysowali”.",
            save: "Rozkręcasz stronę na części? Znam ten trik. Nie zadziała.",
            sig: "Zarin · Cancrosa Verse", dev: "Grzebiesz w bebechach? Szanuję. Ale obrazy zostają u artystów." },
      en: { art: "Hey! That's not scrap for the taking. I never sold any of it either — leave it where it lies. Author: “Drawn by”.",
            save: "Taking the page apart for parts? I know that trick. It won't work.",
            sig: "Zarin · Cancrosa Verse", dev: "Poking around in the guts? Respect. But the pictures stay with their artists." } },
    kanaly: { c: "#ff7a2f",
      pl: { art: "[norka] sygnał: zapis obrazu zablokowany. Grafiki należą do autorów — patrz napisy końcowe.",
            save: "[norka] nadajemy na żywo, nie na wynos. Wyślij link, podróżniku.",
            sig: "V Cancrosa Entertainment", dev: "[norka] rdzeń systemu online. Wykryto ciekawość. Obrazy zostają u autorów." },
      en: { art: "[den] signal: image save blocked. The artwork belongs to its authors — see the credits.",
            save: "[den] we broadcast live, not to go. Send the link, traveller.",
            sig: "V Cancrosa Entertainment", dev: "[den] core system online. Curiosity detected. The pictures stay with their authors." } },
  };
  const line = k => V[who][lang()][k];
  const UI = {
    pl: { guardOff: "Strażnik wyłączony na tym urządzeniu — prawy klik, zapis, druk i kopiowanie działają normalnie. To samo hasło włącza go z powrotem.",
          guardOn: "Strażnik włączony.", who: "Narysowali →", credits: "Napisy końcowe →", print: "Obrazy na tej stronie należą do ich artystów i nie są drukowane. Lista autorów: " },
    en: { guardOff: "Guard off on this device — right-click, saving, printing and copying work normally. The same password turns it back on.",
          guardOn: "Guard on.", who: "Drawn by →", credits: "Credits →", print: "The pictures on this page belong to their artists and are not printed. Artist list: " },
  };

  /* ---------- Wyłącznik (hasło wpisane na klawiaturze) ---------- */
  const OFF = "uni-guard-off", PASS_LEN = 11, PASS_HASH = 0x2aaa1ec1;
  const fnv = s => { let h = 0x811c9dc5; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h; };
  let on = true;
  try { on = localStorage.getItem(OFF) !== "1"; } catch (e) {}
  const bot = navigator.webdriver === true || /HeadlessChrome|PhantomJS|SlimerJS|Electron\//.test(navigator.userAgent);
  const apply = () => { if (on) root.dataset.guard = bot ? "bot" : "on"; else delete root.dataset.guard; };
  apply();

  /* ---------- Dymek z kwestią postaci ---------- */
  let tip, tipTimer;
  function say(text, withLink, color) {
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "uni-guard";
      tip.setAttribute("role", "status");
      document.body.append(tip);
    }
    tip.style.setProperty("--g", color || V[who].c);
    tip.textContent = text;
    if (withLink) {
      const a = document.createElement("a");
      a.href = credits();
      a.textContent = UI[lang()][site === "entertainment" ? "credits" : "who"];
      tip.append(" ", a);
    }
    tip.classList.remove("show"); void tip.offsetWidth; tip.classList.add("show");
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => tip.classList.remove("show"), 4200);
  }

  const isArt = el => el && el.closest && el.closest("img, picture, svg image, video, canvas, .zoom");
  const inField = el => el && el.closest && el.closest("input, textarea, select, [contenteditable]");

  // Prawy klik i przytrzymanie palcem (Android wysyła contextmenu); na iOS menu wyłącza CSS
  addEventListener("contextmenu", e => {
    if (!on || e.defaultPrevented || !isArt(e.target)) return;   // strona obsłużyła to sama (np. dzwonek Chipa)
    e.preventDefault();
    say(line("art"), true);
  });
  addEventListener("dragstart", e => {
    if (!on || !isArt(e.target)) return;
    e.preventDefault();
  });

  // Ctrl/Cmd+S — zapis całej strony
  let typed = "";
  addEventListener("keydown", e => {
    // wyłącznik: ostatnie znaki wpisane poza polami formularzy
    if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key && e.key.length === 1 && !inField(e.target)) {
      typed = (typed + e.key.toLowerCase()).slice(-PASS_LEN);
      if (typed.length === PASS_LEN && fnv(typed) === PASS_HASH) {
        typed = "";
        on = !on;
        try { on ? localStorage.removeItem(OFF) : localStorage.setItem(OFF, "1"); } catch (err) {}
        apply();
        say(UI[lang()][on ? "guardOn" : "guardOff"], false, "#e6ac60");
      }
      return;
    }
    if (on && (e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "s" || e.key === "S")) {
      e.preventDefault();
      say(line("save"), false);
    }
  });

  // Dłuższy kopiowany tekst dostaje podpis i adres
  addEventListener("copy", e => {
    const sel = getSelection && getSelection();
    const text = sel ? String(sel) : "";
    if (!on || text.trim().length < 120 || inField(e.target) || !e.clipboardData) return;
    const url = location.href.split("#")[0];
    e.clipboardData.setData("text/plain", text + "\n\n— " + line("sig") + " · " + url);
    e.preventDefault();
  });

  // Notka do druku (CSS chowa obrazki i wyświetla ją na górze)
  function note() { document.body && (document.body.dataset.guardNote = UI[lang()].print + credits()); }
  addEventListener("beforeprint", note);
  new MutationObserver(note).observe(root, { attributes: true, attributeFilter: ["lang", "data-lang"] });

  /* ---------- Automaty: zamiast artu — wabik ---------- */
  function decoy() {
    const fake = BASE + "/archiwum/plik/" + (who === "kanaly" ? "vince" : who) + ".webp";
    document.querySelectorAll("img").forEach(img => {
      img.removeAttribute("srcset");
      if (!img.src.includes("/archiwum/")) img.src = fake;
    });
    document.querySelectorAll("[data-full]").forEach(el => el.setAttribute("data-full", fake));
    document.querySelectorAll("picture source").forEach(s => s.remove());
  }

  function start() {
    note();
    if (!on) return;
    if (bot) decoy();
    try {
      console.log("%c" + line("dev"), "font: 600 13px/1.5 system-ui, sans-serif; color: " + V[who].c + "; padding: 6px 0;");
    } catch (e) {}
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

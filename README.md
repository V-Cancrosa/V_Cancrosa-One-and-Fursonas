# The One Above Them

Strona z postaciami (fursonami) i projektami. Statyczna, bez zależności z zewnątrz, hostowana na GitHub Pages.

- `index.html` + `styles.css` — strona główna: niebo z konstelacją postaci, ekran wyboru postaci (przebiera się
  w styl każdej z nich), projekty (radio z muzyką, terminal TTRPG, telewizor przyszłych kanałów) i kontakt z kodem QR do Telegrama
- `vince.html`, `chip.html`, `ragnar.html`, `toro.html` — strony postaci z Cancrosa Files
- `myr.html`, `zarin.html` — strony postaci z Cancrosa Verse (głęboki kosmos, kanon roboczy)
- `<postać>.css` — każda postać ma własny styl (np. `toro.css`); wspólna mechanika (też dla strony głównej) jest w `char.css`
- `char.js` — wspólny skrypt: przełącznik PL/EN (zapamiętywany, wspólny ze stroną główną), komunikaty,
  podgląd obrazków, pojawianie się sekcji przy przewijaniu, podświetlanie menu
- `img/` — portrety i arty (zawsze z podpisem autora)
- `fonts/` — czcionki (SIL Open Font License, pliki licencji obok); reguły `@font-face` są w `fonts/fonts.css`

Teksty są w dwóch językach: każdy fragment ma parę `<span lang="en">…</span><span lang="pl">…</span>`
(albo dwa akapity z `lang`), a CSS pokazuje tylko wybrany język. Teksty z JS idą przez `CHAR.t({ en, pl })`.

## Wspólny pas „V Cancrosa”

Trzy strony tworzą jedno uniwersum i mają ten sam cienki pas na górze: **Postacie** (The One Above Them — wejście główne),
**Kanały** (V Cancrosa Entertainment) i — ukryte — **Studio** (V_Cancrosa-YouTube-Create).

- Źródło pasa: folder `uni/` w repo **V_Cancrosa-One-and-Fursonas**. Kopie: `assets/uni/` w Entertainment i `site/uni/` w YouTube-Create.
  Zmieniasz tylko źródło.
- Na stronie: `<link rel="stylesheet" href="…/uni/universe.css">` i `<script src="…/uni/universe.js" data-site="fursony|entertainment|studio" defer></script>`.
- Pas chowa się przy przewijaniu w dół, wraca przy przewijaniu w górę i mówi językiem strony.
- Ukryte przejście do studia: pięć szybkich kliknięć w znak (punkt nad trzema kreskami) albo wpisanie na klawiaturze „studio”.
  Samo studio jest zamknięte: stoi na Cloudflare pod `https://studio.vulpescancrosa.workers.dev/` za Cloudflare Access
  (wpuszcza tylko właściciela, jednorazowym kodem z e-maila). Szczegóły w README repo V_Cancrosa-YouTube-Create.
- Licznik odwiedzin: pas sam dokłada skrypt Cloudflare Web Analytics (bez ciasteczek), ale tylko na `v-cancrosa.github.io`
  i nigdy w studiu. Bramka (repo `v-cancrosa.github.io`) ma ten sam skrypt wpisany na stałe.
  Wyniki: panel Cloudflare → Web Analytics → v-cancrosa.github.io.
- Kopie `uni/` w pozostałych repo aktualizują się same (workflow `sync-uni.yml` tam, co 3 godziny).

## Ochrona przed zabieraniem artu i scrapingiem

Pełnej blokady na stronie statycznej nie ma — kto się uprze, weźmie plik z sieci. Jest za to tarcie, a każdy,
kto próbuje, dostaje odpowiedź od postaci, **u której próbuje** (Vince, Chip, Ragnar, Toro, Myr, Zarin;
na stronie głównej odpowiada ten, kto akurat jest w domu; na Kanałach — „norka”).

- `uni/guard.js` (ładuje go `universe.js`; nie działa w studiu):
  prawy klik / przytrzymanie / przeciągnięcie obrazka → zamiast „Zapisz obraz” dymek z kwestią postaci i linkiem do „Narysowali”;
  Ctrl/Cmd+S → postać odmawia; kopiowanie dłuższego tekstu (120+ znaków) → podpis i adres strony w schowku;
  druk i „zapisz jako PDF” → obrazki znikają (w siatkach razem z miejscem, przy ref sheetach i portretach zostaje niska
  ramka „art: … — obraz tylko online”), na górze notka o artystach; przeglądarka sterowana automatem → wabik
  „TO NIE JEST ART” zamiast artu; konsola → krótka wiadomość od postaci.
  Tekst da się zaznaczać, klawiatura i czytniki ekranu działają jak dotąd.
- Wydruk to jasna „karta postaci”, nie zrzut ekranu: każda strona ma w swoim CSS blok `@media print` z papierową paletą
  (akcent postaci przyciemniony do kontrastu ≥ 4,5:1), a wspólne reguły są w `uni/universe.css`: nagłówek z pełnym adresem,
  bez pasków i nakładek, bez pustych stron, karty niepocięte, adresy linków zewnętrznych w nawiasie, paleta kolorów
  w kolorze. Przed drukiem rzeczy „do klikania” rozkładają się same: punkty ref sheetu Vince'a i notatki Toro jako lista,
  cała rozmowa Ragnara z 2:14, rozwinięte zasady Chipa i prezenty Zarin. Ekran się od tego nie zmienia.
- Wyłącznik dla właściciela: wpisanie hasła na klawiaturze (gdziekolwiek na stronie, poza polami formularzy)
  przełącza strażnika on/off. Stan zostaje zapamiętany na tym urządzeniu i obowiązuje na wszystkich stronach domeny
  (postacie i Kanały); to samo hasło włącza go z powrotem. Hasła nie ma w kodzie (jest tylko jego skrót) ani tutaj.
- Każda strona ma `<meta name="robots" content="noai, noimageai">`, `<meta name="tdm-reservation" content="1">`
  i niewidoczny link-pułapkę `.uni-trap` do `/archiwum/` (labirynt dla botów łamiących `robots.txt` — w repo bramy).
- Obrazy w `img/` mają w środku metadane XMP (bezstratnie, piksele bez zmian): prawa autorskie, warunki użycia,
  IPTC „Data Mining: prohibited” i link do listy artystów; wycinki w `img/art/` także nazwisko artysty.
  Zostają w pliku po pobraniu. Nowy obraz: `narzedzia/xmp.py` w prywatnym repo studia.
- `robots.txt` (boty AI, kopiarki stron, wyszukiwarka obrazów) i `.well-known/tdmrep.json` leżą w repo bramy
  `v-cancrosa.github.io` — działają dla całej domeny.

Efekty zaadaptowane z CodePen (MIT) i ich autorzy: `CREDITS.md`. W kodzie każda adaptacja ma komentarz ze źródłem.

Miejsca do uzupełnienia są oznaczone ✎ albo komentarzem w kodzie.

Własna domena: plik `CNAME` z nazwą domeny + rekordy DNS według
https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site

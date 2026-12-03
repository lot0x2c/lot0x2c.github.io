(function () {
  const directory = document.querySelector("nav.site");
  if (!directory || document.documentElement.dataset.js === "no") return;

  const root = new URL("../", document.currentScript.src);
  const url = (path) => new URL(path, root).href;

  directory.insertAdjacentHTML("beforebegin", `
<aside class="site-widgets" aria-label="Site widgets">
  <a class="widget-banner" href="${url("index.html")}">
    <img src="${url("art/chan/banner.png")}" width="300" height="100" alt="lot0x2c home">
  </a>
  <nav class="widget-sections" aria-label="Quick links">
    <a href="${url("writing/index.html")}"><img src="${url("art/clippings/diary.png")}" width="16" height="16" alt="">writing</a>
    <a href="${url("library/index.html")}"><img src="${url("art/clippings/shelf.png")}" width="16" height="16" alt="">library</a>
    <a href="${url("proj/index.html")}"><img src="${url("art/clippings/disk.png")}" width="16" height="16" alt="">proj</a>
    <a href="${url("log/news/index.html")}"><img src="${url("art/clippings/news.png")}" width="16" height="16" alt="">news</a>
  </nav>
  <div class="now-art" aria-hidden="true">
    <img class="now-mandala" src="${url("art/chan/mandala-disc.png")}" width="120" height="120" alt="">
    <img class="now-moth" src="${url("art/chan/moth.png")}" width="48" height="28" alt="">
  </div>
  <section class="music-rack" aria-labelledby="music-heading">
    <h2 id="music-heading">audio deck</h2>
    <div class="deck-display" role="status">choose audio files</div>
    <audio controls preload="metadata" aria-label="Local audio player"></audio>
    <div class="deck-tools">
      <label>load tracks <input type="file" accept="audio/*" multiple></label>
      <button type="button" data-step="-1" aria-label="Previous track" disabled>◀</button>
      <button type="button" data-step="1" aria-label="Next track" disabled>▶</button>
    </div>
    <fieldset class="deck-eq"><legend>equalizer</legend>
      <label>60<input type="range" min="-12" max="12" value="0" data-frequency="60" aria-label="60 Hz gain in decibels"></label>
      <label>120<input type="range" min="-12" max="12" value="0" data-frequency="120" aria-label="120 Hz gain in decibels"></label>
      <label>250<input type="range" min="-12" max="12" value="0" data-frequency="250" aria-label="250 Hz gain in decibels"></label>
      <label>500<input type="range" min="-12" max="12" value="0" data-frequency="500" aria-label="500 Hz gain in decibels"></label>
      <label>1k<input type="range" min="-12" max="12" value="0" data-frequency="1000" aria-label="1000 Hz gain in decibels"></label>
      <label>2k<input type="range" min="-12" max="12" value="0" data-frequency="2000" aria-label="2000 Hz gain in decibels"></label>
      <label>4k<input type="range" min="-12" max="12" value="0" data-frequency="4000" aria-label="4000 Hz gain in decibels"></label>
      <label>8k<input type="range" min="-12" max="12" value="0" data-frequency="8000" aria-label="8000 Hz gain in decibels"></label>
    </fieldset>
    <select class="deck-playlist" aria-label="Playlist" hidden></select>
    <h3>listening to</h3>
    <ol><li>aphex twin</li><li>daft punk</li><li>tv girl</li><li>crystal castles</li></ol>
  </section>
  <details class="irc-chat">
    <summary>chat <small>##lot0x2c</small></summary>
    <a href="https://web.libera.chat/gamja/##lot0x2c" target="_blank" rel="noopener noreferrer">open chat in a tab ↗</a>
  </details>
  <section class="home-now" aria-labelledby="now-heading">
    <header class="now-header" id="p44">
      <h2 id="now-heading"><a href="${url("home/now/index.html")}">now</a></h2>
      <time datetime="2026-12-01">1 dec 2026</time>
    </header>
    <ul class="now-list">
      <li>
        <label for="p-sisyphus"><cite>the myth of sisyphus</cite><small>2/11</small></label>
        <progress id="p-sisyphus" max="11" value="2">2 of 11</progress>
        <small class="now-note">an absurd reasoning / absurd walls</small>
      </li>
      <li>
        <label for="p-monster"><cite>monster</cite><small>~ep 5/74</small></label>
        <progress id="p-monster" max="74" value="5">about 5 of 74</progress>
      </li>
      <li>
        <label for="p-geass"><cite>code geass</cite><small>~ep 20/50</small></label>
        <progress id="p-geass" max="50" value="20">about 20 of 50</progress>
      </li>
    </ul>
    <dl class="now-notes">
      <dt id="p45">favourite book</dt>
      <dd><a href="${url("library/books/crime-and-punishment/index.html")}">crime and punishment</a></dd>
    </dl>
    <details class="n movie-poll" id="p46" hidden>
      <summary id="movie-question">favourite movie genre?</summary>
      <form>
        <fieldset aria-labelledby="movie-question">
          <label><input type="radio" name="genre" value="horror" required> horror</label>
          <label><input type="radio" name="genre" value="psychological thriller"> psychological thriller</label>
          <label><input type="radio" name="genre" value="sci-fi"> sci-fi</label>
          <label><input type="radio" name="genre" value="drama"> drama</label>
          <label><input type="radio" name="genre" value="comedy"> comedy</label>
          <label><input type="radio" name="genre" value="animation"> animation</label>
          <label><input type="radio" name="genre" value="documentary"> documentary</label>
        </fieldset>
        <button type="submit">save choice</button>
        <p class="poll-status" role="status"></p>
      </form>
    </details>
  </section>
  <div class="site-buttons">
    <a href="${url("etc/colophon/index.html")}"><img src="${url("art/buttons/EmacsNow.gif")}" width="88" height="31" alt="Colophon"></a>
    <a href="${url("etc/mirrors/index.html")}"><img src="${url("art/buttons/tor.gif")}" width="88" height="31" alt="Tor mirror"></a>
  </div>
</aside>
  `);

  const deck = document.querySelector(".music-rack");
  const audio = deck.querySelector("audio");
  const playlist = deck.querySelector("select");
  const display = deck.querySelector(".deck-display");
  const picker = deck.querySelector('[type="file"]');
  let trackUrl;
  let context;

  function selectTrack(index, play) {
    if (!picker.files.length) return;
    playlist.selectedIndex = (index + picker.files.length) % picker.files.length;
    const track = picker.files[playlist.selectedIndex];
    if (trackUrl) URL.revokeObjectURL(trackUrl);
    trackUrl = URL.createObjectURL(track);
    audio.src = trackUrl;
    display.textContent = track.name;
    if (play) audio.play().catch(() => { display.textContent = "press play to start"; });
  }

  picker.addEventListener("change", () => {
    if (!picker.files.length) return;
    playlist.replaceChildren(...Array.from(picker.files, file => new Option(file.name)));
    playlist.hidden = false;
    deck.querySelectorAll("[data-step]").forEach(button => { button.disabled = picker.files.length < 2; });
    selectTrack(0, false);
  });
  playlist.addEventListener("change", () => selectTrack(playlist.selectedIndex, true));
  deck.querySelectorAll("[data-step]").forEach(button => {
    button.onclick = () => selectTrack(playlist.selectedIndex + Number(button.dataset.step), true);
  });
  audio.onended = () => {
    if (playlist.selectedIndex + 1 < playlist.length) selectTrack(playlist.selectedIndex + 1, true);
  };
  audio.onerror = () => { display.textContent = "unable to play this file"; };
  audio.addEventListener("play", () => {
    if (!window.AudioContext) return;
    if (!context) {
      context = new AudioContext();
      let node = context.createMediaElementSource(audio);
      deck.querySelectorAll("[data-frequency]").forEach(slider => {
        const filter = context.createBiquadFilter();
        filter.type = "peaking";
        filter.frequency.value = Number(slider.dataset.frequency);
        filter.gain.value = Number(slider.value);
        slider.oninput = () => { filter.gain.value = Number(slider.value); };
        node.connect(filter);
        node = filter;
      });
      node.connect(context.destination);
    }
    if (context.state === "suspended") context.resume();
  });

  const poll = document.querySelector(".site-widgets .movie-poll");

  const chat = document.querySelector(".irc-chat");
  chat.addEventListener("toggle", () => {
    if (!chat.open || chat.querySelector("iframe")) return;
    const frame = document.createElement("iframe");
    frame.title = "Libera.Chat room ##lot0x2c";
    frame.referrerPolicy = "no-referrer";
    frame.src = chat.querySelector("a").href;
    chat.append(frame);
  });

  const form = poll.querySelector("form");
  const genre = form.elements.namedItem("genre");
  const status = form.querySelector(".poll-status");
  const key = "poll:movie-genre";

  try {
    genre.value = localStorage.getItem(key) || "";
    if (genre.value) {
      status.textContent = "saved on this device.";
    }
  } catch {
    // The poll is still usable for this visit.
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    try {
      localStorage.setItem(key, genre.value);
      status.textContent = "saved on this device.";
    } catch {
      status.textContent = "choice kept for this visit.";
    }
  });

  poll.hidden = false;
})();

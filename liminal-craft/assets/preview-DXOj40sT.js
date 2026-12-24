import{i as e,l as t,n,o as r,v as i}from"./look-Dmr8tLxJ.js";import{t as a}from"./format-t50osEaW.js";var{game:o,texts:s,theme:c}=e,l=(e,t=``)=>Object.entries(e).flatMap(([e,n])=>typeof n==`object`&&n?l(n,`${t}${e}.`):[[`${t}${e}`,String(n??``)]]),u=e=>e.replace(/[&<"]/g,e=>`&#${e.charCodeAt(0)};`),d=()=>{let e=c.favicon?.file??`data:,`;return e.startsWith(`data:`)?e:encodeURI(`/src/art/${e}`)},f=new DOMParser().parseFromString((f=>{let p=t(c.palette),m=Object.entries(n(e,p,r)),h=new Date().toISOString().slice(0,10),g=new Map([...l({game:o,texts:s,theme:c}),[`favicon`,d()],[`style`,m.map(([e,t])=>`${e}: ${t}`).join(`; `)],[`themeColor`,p.colors.background],[`titleClass`,c.showTitle?`title`:`screen-reader`],[`version`,a(s.version??``,{version:o.version,date:h})]]),_=i(c.styles,r,!1);return f.replace(/%([\w.]+)%/g,(e,t)=>t===`styles`?_:u(g.get(t)??``))})(`<!doctype html>
<html lang="%texts.language%" style="%style%" data-animations="%theme.animations%" data-buttons="%theme.buttons%" data-tint="%theme.photo.tint%">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="theme-color" content="%themeColor%" />
    <meta name="description" content="%texts.description%" />
    <title>%game.title%</title>
    <link rel="icon" href="%favicon%" />
    <link rel="stylesheet" href="/src/style.css" />
    <style id="styles">%styles%</style>
    <script type="module" src="/src/start.ts"><\/script>
  </head>
  <body>
    <div id="wallpaper" class="wallpaper"></div>
    <div class="sheet">
      <header class="brand">
        <span id="logo" class="icon"></span>
        <h1 class="%titleClass%">%game.title%</h1>
        <p id="save-error" role="status"></p>
      </header>

      <section class="topbar" aria-label="%texts.resources%">
        <dl id="resources" class="resources"></dl>

        <section id="offline" class="offline" role="status" hidden>
          <div class="offline-report">
            <h2 id="offline-title"></h2>
            <p id="offline-limit"></p>
            <span class="track" aria-hidden="true"><span id="offline-fill" class="fill"></span></span>
            <p id="offline-gains"></p>
          </div>
          <button id="offline-close" type="button">%texts.offline.close%</button>
        </section>
      </section>

      <main class="board">
        <section class="expeditions" data-entry="expeditions" aria-labelledby="expeditions-title">
          <div class="section-head">
            <h2 id="expeditions-title">%texts.expeditions.title%</h2>
            <p>
              <span id="queue" class="queue"></span>
              <span id="active-trips"></span>
              <span class="screen-reader">%texts.expeditions.active%</span>
            </p>
          </div>
          <div id="levels" class="levels"></div>
          <ol id="trips" class="trips" aria-label="%texts.expeditions.activeList%"></ol>
        </section>

        <section class="machines" data-entry="machines" aria-labelledby="machines-title">
          <div class="section-head">
            <h2 id="machines-title">%texts.machines.title%</h2>
          </div>
          <div id="machines" class="stack"></div>
        </section>

        <section id="upgrades-section" class="upgrades" data-entry="upgrades" aria-labelledby="upgrades-title">
          <div class="section-head">
            <h2 id="upgrades-title">%texts.upgrades.title%</h2>
            <div class="buy-modes" role="group" aria-label="Cuánto comprar">
              <button type="button" data-buy="1" aria-pressed="true">×1</button>
              <button type="button" data-buy="10" aria-pressed="false">×10</button>
              <button type="button" data-buy="max" aria-pressed="false">%texts.upgrades.maximum%</button>
            </div>
          </div>
          <div id="upgrades" class="stack"></div>
          <div id="achievements" class="achievements" hidden>
            <h3>%texts.achievements.title%</h3>
            <div id="achievements-list" class="achievements-list"></div>
          </div>
        </section>
      </main>

      <footer class="foot">
        <button id="reset" type="button" data-entry="reset">%texts.reset.open%</button>
        <button id="palette" type="button" data-entry="palette"></button>
        <button id="sound" type="button" data-entry="sound"></button>
        <button id="fullscreen" type="button" data-entry="fullscreen" hidden>%texts.fullscreen%</button>
        <a id="customize" href="%game.editor%" target="_blank" rel="noopener" data-entry="customize">%texts.customize%</a>
        <nav id="links" class="links" data-entry="links"></nav>
        <p data-entry="credits">%texts.credits%</p>
        <p data-entry="version">%version%</p>
      </footer>
    </div>

    <dialog id="reset-dialog" aria-labelledby="reset-title" aria-describedby="reset-text">
      <h2 id="reset-title">%texts.reset.title%</h2>
      <p id="reset-text">%texts.reset.warning%</p>
      <div class="choices">
        <button id="reset-cancel" type="button">%texts.reset.cancel%</button>
        <button id="reset-confirm" class="primary" type="button">%texts.reset.confirm%</button>
      </div>
    </dialog>

    <template id="resource-template">
      <div class="resource">
        <dt>
          <span class="narrow" data-role="short-name"></span>
          <span class="wide" data-role="name"></span>
          <span class="icon" data-role="icon"></span>
        </dt>
        <dd data-role="amount"></dd>
      </div>
    </template>

    <template id="level-template">
      <article class="level">
        <figure class="plate">
          <div class="art" data-role="art"></div>
          <figcaption><span data-role="sector"></span> <span data-role="short-name"></span></figcaption>
        </figure>
        <div class="level-head">
          <h3 data-role="name"></h3>
          <p class="description" data-role="description"></p>
        </div>
        <dl class="specs" data-role="specs">
          <div data-entry="amount">
            <dt data-role="resource"></dt>
            <dd data-role="reward"></dd>
          </div>
          <div data-entry="time">
            <dt>%texts.expeditions.time%</dt>
            <dd data-role="duration"></dd>
          </div>
          <div data-entry="risk">
            <dt>%texts.expeditions.risk%</dt>
            <dd data-role="risk"></dd>
          </div>
          <div data-entry="last" data-role="outcome">
            <dt data-role="outcome-label"></dt>
            <dd data-role="outcome-amount"></dd>
          </div>
          <div data-entry="cost" data-role="cost-row" hidden>
            <dt data-role="cost-label"></dt>
            <dd data-role="cost"></dd>
          </div>
        </dl>
        <button class="primary send" type="button" data-role="send">
          <span class="alert-fill" data-role="fill"></span>
          <span class="send-label" data-role="label"></span>
        </button>
      </article>
    </template>

    <template id="trip-template">
      <li class="trip">
        <span data-role="name"></span>
        <span class="track" aria-hidden="true"><span class="fill" data-role="fill"></span></span>
        <span class="trip-time" data-role="time"></span>
      </li>
    </template>

    <template id="machine-template">
      <article class="machine">
        <div class="plate art" data-role="art"></div>
        <div class="machine-head">
          <h3 data-role="name"></h3>
          <p data-role="status"></p>
        </div>
        <button type="button" data-role="toggle"></button>
        <p class="description" data-role="description"></p>
        <p class="conversion">
          <span data-role="input"></span>
          <span data-role="output"></span>
          <span class="track" aria-hidden="true"><span class="fill" data-role="fill"></span></span>
        </p>
        <p class="loot-line" data-role="loot" hidden></p>
        <div class="sale" role="group" data-role="sale">
          <p class="sale-info">
            <span data-role="stock"></span>
            <span class="unit-value">
              <span data-role="unit-value"></span>
              <span class="icon" role="img" data-role="currency"></span>
              %texts.machines.perUnit%
            </span>
          </p>
          <div class="choices" data-role="options"></div>
        </div>
        <div class="machine-upgrades" data-role="upgrades"></div>
      </article>
    </template>

    <template id="sell-template">
      <button class="sell" type="button" aria-disabled="true">
        <span data-role="percent"></span>
        <span class="price">
          <span data-role="gain"></span>
          <span class="icon" role="img" data-role="currency"></span>
        </span>
      </button>
    </template>

    <template id="upgrade-template">
      <button class="upgrade" type="button" aria-disabled="true">
        <span class="icon" data-role="icon"></span>
        <span class="upgrade-text">
          <span class="upgrade-name">
            <span data-role="name"></span>
            <span class="upgrade-level" data-role="level"></span>
          </span>
          <span class="upgrade-effect" data-role="effect"></span>
        </span>
        <span class="price">
          <span data-role="price"></span>
          <span class="icon" role="img" data-role="currency"></span>
        </span>
      </button>
    </template>

    <template id="achievement-template">
      <article class="achievement">
        <span class="achievement-icon" data-role="icon" hidden></span>
        <span class="achievement-text">
          <strong data-role="name"></strong>
          <span data-role="description"></span>
        </span>
        <span class="achievement-check" aria-hidden="true">✓</span>
      </article>
    </template>

    <template id="effect-template">
      <div class="effect" aria-hidden="true"></div>
    </template>

    <template id="extra-template">
      <a class="extra" target="_blank" rel="noopener">
        <span class="extra-art" data-role="art"></span>
        <span data-role="text"></span>
      </a>
    </template>

    <template id="link-template">
      <a target="_blank" rel="noopener"></a>
    </template>

    <template id="failure-template">
      <section class="failure" role="alert">
        <div class="section-head">
          <h2 data-role="title">No se puede iniciar la partida</h2>
        </div>
        <ul data-role="messages"></ul>
        <p data-role="message">
          Corrige el archivo y la página se recarga sola. La partida guardada no se ha tocado.
        </p>
      </section>
    </template>

    <template id="message-template">
      <li></li>
    </template>
  </body>
</html>
`),`text/html`);for(let{name:e,value:t}of f.documentElement.attributes)document.documentElement.setAttribute(e,t);document.title=f.title,document.body.replaceWith(f.body);
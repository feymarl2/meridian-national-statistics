import { HEADLINE, YEARS, SERIES, PYRAMID, SECTORS, REGIONS, RELEASES } from "./data.js";
import { esc, num, drawLine, drawBars, drawDonut, drawPyramid } from "./views.js";

const viewEl = document.getElementById("view");
let explorerKey = "population";
let regionSort = { key: "pop", dir: -1 };
let regionQuery = "";

function headlineCards() {
  return `<div class="grid grid-4">${HEADLINE.map((h) => `
    <div class="card"><p class="stat-label">${esc(h.label)}</p><p class="stat-value">${esc(h.value)}</p>
    <p class="stat-note">${esc(h.note)} · <span class="${h.dir}">${esc(h.delta)}</span></p></div>`).join("")}</div>`;
}

function renderOverview() {
  viewEl.innerHTML = `
  <h1>The nation in numbers</h1>
  <p class="lede">Headline indicators from the latest releases, with the charts and tables behind them one click away.</p>
  ${headlineCards()}
  <div class="grid grid-main" style="margin-top:16px">
    <div class="card">
      <div class="card-head"><h2>Population, 2016–2026</h2><a href="#/population">Population in detail →</a></div>
      <canvas class="chart" id="ov-pop" width="680" height="280"></canvas>
      <p class="small muted">The population passed 280 million in 2023 and grows by about 2.3 million a year.</p>
    </div>
    <div class="card">
      <div class="card-head"><h2>Latest releases</h2><a href="#/about">Release calendar →</a></div>
      ${RELEASES.map((r) => `<div class="kv"><span><b>${esc(r.title)}</b><br><span class="muted small">${esc(r.detail)}</span></span><span class="muted small" style="white-space:nowrap">${esc(r.date)}</span></div>`).join("")}
    </div>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <div class="card">
      <div class="card-head"><h2>Economic growth</h2><a href="#/economy">Economy →</a></div>
      <canvas class="chart" id="ov-gdp" width="520" height="240"></canvas>
      <p class="small muted">Real GDP growth recovered from the 2020 contraction and has held near 5% since 2022.</p>
    </div>
    <div class="card">
      <div class="card-head"><h2>Largest regions</h2><a href="#/regions">All regions →</a></div>
      ${REGIONS.slice(0, 5).map((r) => `<div class="bar-row"><span>${esc(r.name)}</span><span class="bar"><i style="width:${(r.pop / REGIONS[0].pop * 100).toFixed(1)}%"></i></span><span class="num">${(r.pop / 1000).toFixed(1)}m</span></div>`).join("")}
      <p class="small muted">More than half the population lives on Java: West, East and Central Java plus Banten and Jakarta.</p>
    </div>
  </div>`;
  drawLine(document.getElementById("ov-pop"), YEARS.map(String), SERIES.population.values);
  drawBars(document.getElementById("ov-gdp"), YEARS.map(String), SERIES.gdpGrowth.values);
}

function renderPopulation() {
  const totalM = PYRAMID.reduce((s, r) => s + r.male, 0);
  const totalF = PYRAMID.reduce((s, r) => s + r.female, 0);
  const under15 = PYRAMID.slice(0, 3).reduce((s, r) => s + r.male + r.female, 0);
  const over65 = PYRAMID.slice(13).reduce((s, r) => s + r.male + r.female, 0);
  const total = totalM + totalF;
  viewEl.innerHTML = `
  <h1>Population</h1>
  <p class="lede">Mid-2026 estimates: 286.4 million people, a median age of 30.4 years, and a young age structure that is slowly maturing.</p>
  <div class="grid grid-4">
    <div class="card"><p class="stat-label">Total population</p><p class="stat-value">286.4m</p><p class="stat-note">Mid-2026 estimate</p></div>
    <div class="card"><p class="stat-label">Median age</p><p class="stat-value">30.4 yrs</p><p class="stat-note">Up from 28.6 in 2016</p></div>
    <div class="card"><p class="stat-label">Under 15</p><p class="stat-value">${(under15 / total * 100).toFixed(1)}%</p><p class="stat-note">${(under15 / 1000).toFixed(1)} million children</p></div>
    <div class="card"><p class="stat-label">Aged 65+</p><p class="stat-value">${(over65 / total * 100).toFixed(1)}%</p><p class="stat-note">${(over65 / 1000).toFixed(1)} million people</p></div>
  </div>
  <div class="grid grid-main" style="margin-top:16px">
    <div class="card">
      <h2>Age pyramid, mid-2026</h2>
      <canvas class="chart" id="pyramid" width="680" height="430"></canvas>
      <p class="small muted">Thousands of people in each five-year age group. The wide base is narrowing as fertility falls.</p>
    </div>
    <div class="card">
      <h2>Population growth</h2>
      <canvas class="chart" id="pop-line" width="420" height="240"></canvas>
      <div class="kv" style="margin-top:10px"><span>Annual growth</span><b>0.8%</b></div>
      <div class="kv"><span>Life expectancy</span><b>73.4 years</b></div>
      <div class="kv"><span>Urban share</span><b>59%</b></div>
      <div class="kv"><span>Households</span><b>74.2 million</b></div>
      <div class="kv"><span>Average household size</span><b>3.8 people</b></div>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Age groups in full</h2>
    <table><thead><tr><th>Age group</th><th class="num">Men (000s)</th><th class="num">Women (000s)</th><th class="num">Total (000s)</th><th class="num">Share</th></tr></thead>
    <tbody>${PYRAMID.map((r) => `<tr><td>${r.group}</td><td class="num">${num(r.male)}</td><td class="num">${num(r.female)}</td><td class="num">${num(r.male + r.female)}</td><td class="num">${((r.male + r.female) / total * 100).toFixed(1)}%</td></tr>`).join("")}</tbody></table>
  </div>`;
  drawPyramid(document.getElementById("pyramid"), PYRAMID);
  drawLine(document.getElementById("pop-line"), YEARS.map(String), SERIES.population.values);
}

function renderEconomy() {
  viewEl.innerHTML = `
  <h1>Economy</h1>
  <p class="lede">Growth held at 5.1% in the year to Q3 2026, with inflation inside the target band and unemployment at a decade low.</p>
  ${headlineCards()}
  <div class="grid grid-2" style="margin-top:16px">
    <div class="card">
      <h2>Real GDP growth (%)</h2>
      <canvas class="chart" id="ec-gdp" width="520" height="260"></canvas>
      <p class="small muted">The 2020 contraction (−2.1%) remains the only fall in the decade.</p>
    </div>
    <div class="card">
      <h2>Inflation and unemployment (%)</h2>
      <canvas class="chart" id="ec-inf" width="520" height="260"></canvas>
      <div class="legend"><span><span class="dot" style="background:#c8542a"></span>Inflation</span><span><span class="dot" style="background:#17517c"></span>Unemployment</span></div>
    </div>
  </div>
  <div class="grid grid-main" style="margin-top:16px">
    <div class="card">
      <h2>GDP by sector, Q3 2026</h2>
      ${SECTORS.map((s) => `<div class="bar-row"><span>${esc(s.name)}</span><span class="bar"><i style="width:${(s.share / SECTORS[8].share * 100).toFixed(1)}%;background:${s.color}"></i></span><span class="num">${s.share.toFixed(1)}%</span></div>`).join("")}
    </div>
    <div class="card">
      <h2>Sector shares</h2>
      <canvas class="chart" id="ec-donut" width="280" height="280" style="max-width:240px;margin:0 auto"></canvas>
      <div class="legend">${SECTORS.slice(0, 5).map((s) => `<span><span class="dot" style="background:${s.color}"></span>${esc(s.name)}</span>`).join("")}</div>
    </div>
  </div>`;
  drawBars(document.getElementById("ec-gdp"), YEARS.map(String), SERIES.gdpGrowth.values);
  drawLine(document.getElementById("ec-inf"), YEARS.map(String), SERIES.inflation.values, "#c8542a");
  drawDonut(document.getElementById("ec-donut"), SECTORS.map((s) => ({ value: s.share, color: s.color })));
}

function renderRegions() {
  let list = REGIONS.filter((r) => r.name.toLowerCase().includes(regionQuery.toLowerCase()));
  list = [...list].sort((a, b) => (a[regionSort.key] > b[regionSort.key] ? 1 : -1) * regionSort.dir);
  const arrow = (k) => (regionSort.key === k ? (regionSort.dir === -1 ? " ▼" : " ▲") : "");
  viewEl.innerHTML = `
  <h1>Regions</h1>
  <p class="lede">Population, growth, density and income per person for the largest regions. Click a column heading to sort.</p>
  <div class="card">
    <div class="toolbar">
      <input type="search" id="region-search" placeholder="Search regions…" value="${esc(regionQuery)}" aria-label="Search regions" style="flex:1;min-width:180px">
      <button class="btn" id="region-csv" type="button">Export CSV</button>
    </div>
    <table><thead><tr>
      <th class="sortable" data-sort="name">Region${arrow("name")}</th>
      <th class="num sortable" data-sort="pop">Population (000s)${arrow("pop")}</th>
      <th class="num sortable" data-sort="growth">Growth %${arrow("growth")}</th>
      <th class="num sortable hide-phone" data-sort="density">Per km²${arrow("density")}</th>
      <th class="num sortable" data-sort="grdp">GRDP per person (USD)${arrow("grdp")}</th>
    </tr></thead>
    <tbody>${list.map((r) => `<tr><td><b>${esc(r.name)}</b></td><td class="num">${num(r.pop)}</td><td class="num">${r.growth.toFixed(1)}%</td><td class="num hide-phone">${num(r.density)}</td><td class="num">$${num(r.grdp)}</td></tr>`).join("") || `<tr><td colspan="5">No regions match.</td></tr>`}</tbody></table>
    <p class="small muted" style="margin-top:10px">Jakarta is by far the densest region at 16,158 people per km²; Papua is the sparsest at 3. Resource regions (East Kalimantan, Riau) lead income per person.</p>
  </div>`;
  document.getElementById("region-search").addEventListener("input", (e) => { regionQuery = e.target.value; renderRegions(); const s = document.getElementById("region-search"); s.focus(); s.setSelectionRange(s.value.length, s.value.length); });
  document.querySelectorAll("[data-sort]").forEach((th) => th.addEventListener("click", () => {
    const k = th.dataset.sort;
    regionSort = { key: k, dir: regionSort.key === k ? -regionSort.dir : -1 };
    renderRegions();
  }));
  document.getElementById("region-csv").addEventListener("click", () => {
    const rows = [["region", "population_thousands", "growth_pct", "density_per_km2", "grdp_per_capita_usd"], ...list.map((r) => [r.name, r.pop, r.growth, r.density, r.grdp])];
    download(rows.map((r) => r.join(",")).join("\n"), "meridian-regions.csv");
  });
}

function download(text, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function renderExplorer() {
  const s = SERIES[explorerKey];
  viewEl.innerHTML = `
  <h1>Data explorer</h1>
  <p class="lede">Pick an indicator to chart it from 2016 to 2026, read the figures, and download them.</p>
  <div class="card">
    <div class="toolbar">
      <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted)">Indicator
        <select id="explorer-select">${Object.entries(SERIES).map(([k, v]) => `<option value="${k}"${k === explorerKey ? " selected" : ""}>${esc(v.name)}</option>`).join("")}</select>
      </label>
      <button class="btn" id="explorer-csv" type="button">Download CSV</button>
    </div>
    <canvas class="chart" id="explorer-chart" width="900" height="320"></canvas>
    <table style="margin-top:14px"><thead><tr><th>Year</th>${YEARS.map((y) => `<th class="num">${y}</th>`).join("")}</tr></thead>
    <tbody><tr><td>${esc(s.name)}</td>${s.values.map((v) => `<td class="num">${v}</td>`).join("")}</tr></tbody></table>
    <p class="small muted">Latest: ${s.values[s.values.length - 1]} ${esc(s.unit)} (2026). Change since 2016: ${(s.values[s.values.length - 1] - s.values[0]).toFixed(1)} ${esc(s.unit)}.</p>
  </div>`;
  drawLine(document.getElementById("explorer-chart"), YEARS.map(String), s.values);
  document.getElementById("explorer-select").addEventListener("change", (e) => { explorerKey = e.target.value; renderExplorer(); });
  document.getElementById("explorer-csv").addEventListener("click", () => {
    download("year," + explorerKey + "\n" + YEARS.map((y, i) => `${y},${s.values[i]}`).join("\n"), `meridian-${explorerKey}.csv`);
  });
}

function renderAbout() {
  viewEl.innerHTML = `
  <h1>About the data</h1>
  <p class="lede">How Meridian Stats collects, checks and revises the nation's numbers.</p>
  <div class="grid grid-2">
    <div class="card">
      <h2>Release calendar</h2>
      ${RELEASES.map((r) => `<div class="kv"><span><b>${esc(r.title)}</b><br><span class="muted small">${esc(r.detail)}</span></span><span class="muted small" style="white-space:nowrap">${esc(r.date)}</span></div>`).join("")}
    </div>
    <div>
      <div class="card">
        <h2>Methods in brief</h2>
        <div class="kv"><span>Population</span><b>Census + register updates</b></div>
        <div class="kv"><span>GDP</span><b>Quarterly national accounts</b></div>
        <div class="kv"><span>Prices</span><b>Monthly basket of 850 items</b></div>
        <div class="kv"><span>Labour</span><b>Twice-yearly household survey</b></div>
        <div class="kv"><span>Revisions</span><b>Flagged for 12 months</b></div>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Quality notes</h2>
        <p class="small">Estimates carry sampling error; the labour survey's unemployment rate has a margin of ±0.3 points. Population figures are revised after each census. Every release states its reference period, and earlier vintages stay available in the explorer downloads.</p>
        <p class="small muted">Meridian Stats is independent of government departments and publishes on a pre-announced calendar, the same for everyone.</p>
      </div>
    </div>
  </div>`;
}

const ROUTES = { "": renderOverview, population: renderPopulation, economy: renderEconomy, regions: renderRegions, explorer: renderExplorer, about: renderAbout };
function render() {
  const route = location.hash.replace(/^#\//, "").split("?")[0];
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === (route || "overview")));
  (ROUTES[route] || renderOverview)();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();

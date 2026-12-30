const $ = (id) => document.getElementById(id);
const value = (id) => Number($(id).value);
const percent = (x) => (100 * x).toFixed(1) + "%";
const hero = (label, title, detail) =>
  '<div class="hero">' +
  label +
  "<strong>" +
  title +
  "</strong><span>" +
  detail +
  "</span></div>";
const bar = (label, ratio, amount) =>
  '<div class="line"><span>' +
  label +
  "</span><b>" +
  amount +
  '</b></div><div class="track"><div class="fill" style="width:' +
  Math.max(0, Math.min(100, 100 * ratio)) +
  '%"></div></div>';

function render() {
  const a = compare(
    ...[0, 1, 2, 3].map((i) => $("n" + i).valueAsNumber),
    value("minGain") / 100,
  );
  const pp = (x) => (100 * x).toFixed(2) + " pp";
  $("result").innerHTML = a.error
    ? hero("Check inputs", "No decision", a.error)
    : hero(
        "Decision",
        a.decision,
        "Change " +
          pp(a.d) +
          " · 95% interval from " +
          pp(a.low) +
          " to " +
          pp(a.high),
      ) +
      "<h2>Checkout conversion</h2>" +
      bar("Control", a.p, percent(a.p)) +
      bar("Variant", a.q, percent(a.q)) +
      "<h2>At 10,000 visits</h2><p>The point estimate implies " +
      Math.round(10000 * a.d) +
      " additional purchases at the same traffic mix. This is a scenario estimate.</p><p>Rollout review requires the entire interval to exceed " +
      value("minGain") +
      " percentage points (pp).</p>";
}
function update() {
  for (const el of document.querySelectorAll("input[type=range]"))
    $(el.id + "Out").textContent = el.value;
  render();
}
document.querySelector("aside").addEventListener("input", update);
$("reset").onclick = () => {
  for (const el of document.querySelectorAll("input,textarea"))
    el.value = el.defaultValue;
  for (const el of document.querySelectorAll("select")) el.selectedIndex = 0;
  update();
};
update();

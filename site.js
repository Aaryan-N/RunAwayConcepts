// Scrolling drives the lane markings in the logo towards you.
// Distances run from the vanishing point, y 505. Phase 0 is the logo as drawn.
const starts = [0, 0, 72, 147, 270, 465, 800];
const ends = [0, 55, 122, 230, 405, 685, 1160];
const lane = document.getElementById("lane");

function drawLane() {
  const phase = (Math.max(0, scrollY) / 160) % 1;
  const at = (stops, i) => stops[i] + (stops[i + 1] - stops[i]) * phase;
  const edge = (d) => [`${628 - d * 0.213} ${505 + d}`, `${628 + d * 0.13} ${505 + d}`];
  lane.setAttribute("d", starts.slice(1).map((_, i) => {
    const [topLeft, topRight] = edge(at(starts, i));
    const [bottomLeft, bottomRight] = edge(at(ends, i));
    return `M${topLeft}L${topRight}L${bottomRight}L${bottomLeft}Z`;
  }).join(""));
}

const van = document.getElementById("van");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  addEventListener("scroll", () => requestAnimationFrame(drawLane), { passive: true });
  // The van changes lane towards the mouse.
  document.querySelector(".hero").addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const side = (event.clientX / innerWidth) * 2 - 1;
    van.style.transform = `translateX(${side * 14}%) rotate(${side * 1.5}deg)`;
  });
}

// Payout chart. The numbers match ExtractionConfig, RoadConfig and ResultsConfig in the game.
const milestones = [[1, 1], [3, 1.2], [5, 1.45], [10, 1.9], [20, 2.25]];
const haul = 1000;
const keptAfterWreck = 0.2;

function multiplier(stop) {
  const next = milestones.findIndex(([at]) => at >= stop);
  if (next === 0) return 1;
  const [fromStop, from] = milestones[next - 1];
  const [toStop, to] = milestones[next];
  return from + ((to - from) * (stop - fromStop)) / (toStop - fromStop);
}

function kilometres(stop) {
  let studs = 0;
  for (let i = 0; i < stop; i++) studs += 18000 + 6000 * (1 - Math.exp(-studs / 80000));
  return (studs * 0.28) / 1000;
}

const byId = (id) => document.getElementById(id);
const dollars = (n) => "$" + Math.round(n).toLocaleString("en-US");
const chart = document.querySelector(".chart svg");
let chartWidth;
const chartX = (stop) => 65 + ((stop - 1) / 19) * (chartWidth - 130);
const chartY = (value) => 330 - (value / 2250) * 235;
const line = (value) =>
  "M" + Array.from({ length: 20 }, (_, i) => `${chartX(i + 1)} ${chartY(value(i + 1))}`).join("L");

function drawChart() {
  chartWidth = chart.clientWidth < 600 ? 520 : 1000;
  chart.setAttribute("viewBox", `0 0 ${chartWidth} 340`);
  byId("route").setAttribute("d", line((stop) => haul * multiplier(stop)));
  byId("route-lane").setAttribute("d", line((stop) => haul * multiplier(stop)));
  byId("kept").setAttribute("d", line((stop) => haul * multiplier(stop) * keptAfterWreck));
  showStop();
}

function showStop() {
  const stop = Number(byId("stop").value);
  const value = haul * multiplier(stop);
  byId("cash").value = dollars(value);
  byId("crash").value = dollars(value * keptAfterWreck);
  byId("stop-number").textContent = stop;
  byId("stop-km").textContent = Math.round(kilometres(stop));
  byId("stop").setAttribute("aria-valuetext", `Safehouse ${stop}, cash out ${dollars(value)}`);
  byId("marker").setAttribute("x", chartX(stop) - 65);
  byId("marker").setAttribute("y", chartY(value) - 82);
}
byId("stop").addEventListener("input", showStop);
addEventListener("resize", drawChart);
drawChart();

// Garage. Stats match Definitions.Vehicles in the game.
const vehicles = [
  { file: "CrewVan", name: "Cargo van", note: "Free from the start, with the biggest hold in the game.", speed: 110, cargo: 32, hull: 100 },
  { file: "SportSedan", name: "Sport sedan", note: "Quick and sharp to steer. The hull won't take much. Unlocks at level 8.", speed: 140, cargo: 14, hull: 85 },
  { file: "MuscleCar", name: "Muscle car", note: "Launches hard and turns wide. Unlocks at level 20.", speed: 125, cargo: 18, hull: 110 },
  { file: "CrewSUV", name: "Crew SUV", note: "Steady grip on rough routes. Unlocks at level 35.", speed: 115, cargo: 22, hull: 145 },
  { file: "ArmouredTruck", name: "Armoured truck", note: "Slow, and very hard to stop. Unlocks at level 50.", speed: 95, cargo: 26, hull: 220 },
  { file: "Nightshade", name: "Nightshade GT", note: "The fastest thing on the road, with nitrous built in. Premium.", speed: 170, cargo: 16, hull: 120 },
  { file: "RampRunner", name: "Ramp Runner", note: "A wedge on wheels, with nitrous built in. Premium.", speed: 150, cargo: 18, hull: 135 },
  { file: "Sandviper", name: "Sandviper", note: "Made for leaving the road, with nitrous built in. Premium.", speed: 142, cargo: 20, hull: 135 },
];
const stats = [["Top speed", "speed", 170], ["Cargo hold", "cargo", 32], ["Hull", "hull", 220]];

byId("ride-stats").innerHTML = stats
  .map(([label, key]) => `<div><dt>${label}</dt><dd><i id="bar-${key}"></i><span id="stat-${key}"></span></dd></div>`)
  .join("");
document.querySelector("fieldset").insertAdjacentHTML("beforeend", vehicles
  .map(({ name }, i) => `<label><input type="radio" name="ride" value="${i}"${i ? "" : " checked"}>${name}</label>`)
  .join(""));

function showRide(index) {
  const vehicle = vehicles[index];
  byId("ride").src = `img/${vehicle.file}.webp`;
  byId("ride").alt = vehicle.name;
  byId("ride-name").textContent = vehicle.name;
  byId("ride-note").textContent = vehicle.note;
  for (const [, key, most] of stats) {
    byId("bar-" + key).style.transform = `scaleX(${vehicle[key] / most})`;
    byId("stat-" + key).textContent = vehicle[key];
  }
}
showRide(0);
document.querySelector("fieldset").addEventListener("change", async (event) => {
  showRide(event.target.value);
  if (calm) return;
  await byId("ride").decode().catch(() => {});
  byId("ride").animate(
    [{ transform: "translateX(-14%)", opacity: 0 }, { transform: "none", opacity: 1 }],
    { duration: 320, easing: "cubic-bezier(.2, .8, .2, 1)" },
  );
});

// Screenshot viewer. Without scripts the links open the image itself.
const shots = [...document.querySelectorAll(".shots a")];
const viewer = byId("viewer");
let current = 0;

function showShot(index) {
  current = (index + shots.length) % shots.length;
  const source = shots[current].querySelector("img");
  viewer.querySelector("img").src = source.src;
  viewer.querySelector("img").alt = source.alt;
}
shots.forEach((shot, i) => shot.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  showShot(i);
  viewer.showModal();
}));
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
  if (event.target.dataset.step) showShot(current + Number(event.target.dataset.step));
});
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showShot(current - 1);
  if (event.key === "ArrowRight") showShot(current + 1);
});

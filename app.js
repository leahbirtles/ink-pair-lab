const controls = [...document.querySelectorAll("input")];
const results = document.querySelector("dl");
const preview = document.querySelector("#preview");
function update() {
  document.querySelector('[role="status"]').textContent = "";

  const [ink, paper] = controls.map((input) =>
    input.type === "color" ? input.value : input.valueAsNumber,
  );
  function luminance(hex) {
    const channels = hex
      .slice(1)
      .match(/../g)
      .map((pair) => {
        const value = parseInt(pair, 16) / 255;
        return value <= 0.04045
          ? value / 12.92
          : ((value + 0.055) / 1.055) ** 2.4;
      });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  const levels = [luminance(ink), luminance(paper)].sort((a, b) => a - b);
  const ratio = (levels[1] + 0.05) / (levels[0] + 0.05);
  results.replaceChildren();
  function row(label, value) {
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    results.append(term, definition);
  }
  row("Contrast", ratio.toFixed(3) + ":1");
  row("AA normal text", ratio >= 4.5 ? "Pass" : "Fail");
  row("AA large text", ratio >= 3 ? "Pass" : "Fail");
  row("AAA normal text", ratio >= 7 ? "Pass" : "Fail");
  row("AAA large text", ratio >= 4.5 ? "Pass" : "Fail");
  row("CSS", "color: " + ink + "; background: " + paper + ";");

  preview.style.background = paper;
  preview.style.color = ink;
  preview.innerHTML =
    "<strong>Morning edition</strong><p>Fresh stories from the coast.</p>";
}
for (const input of controls) input.addEventListener("input", update);
function apply(values) {
  controls.forEach((input, index) => (input.value = values[index]));
  update();
}
document.querySelector(".buttons").addEventListener("click", (event) => {
  const values = event.target.dataset.values;
  if (values) apply(values.split(","));
});
document.querySelector("#reset").onclick = () =>
  apply(controls.map((input) => input.defaultValue));
document.querySelector("#copy").onclick = async () => {
  const status = document.querySelector('[role="status"]');
  try {
    await navigator.clipboard.writeText(results.innerText);
    status.textContent = " Copied";
  } catch {
    status.textContent = " Select the results and copy manually.";
  }
};

update();

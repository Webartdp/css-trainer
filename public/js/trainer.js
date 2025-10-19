const params = new URLSearchParams(window.location.search);
const moduleName = params.get("module");

fetch(`/modules/${moduleName}.json`)
  .then((r) => r.json())
  .then((data) => initTrainer(data))
  .catch(() => {
    document.getElementById("moduleName").textContent = "Ошибка загрузки";
  });

function initTrainer(data) {
  const box = document.getElementById("box");
  const controls = document.getElementById("controls");
  const code = document.getElementById("code");
  const moduleTitle = document.getElementById("moduleName");

  moduleTitle.textContent = data.title;
  controls.innerHTML = "";

  data.properties.forEach((prop) => {
    const label = document.createElement("label");
    label.innerHTML = `${prop.name}: <input type="range" min="${prop.min}" max="${prop.max}" value="${prop.value}" data-prop="${prop.css}"> <span>${prop.value}${prop.unit || "px"}</span>`;
    controls.appendChild(label);
  });

  controls.addEventListener("input", (e) => {
    const input = e.target;
    const prop = input.dataset.prop;
    if (!prop) return;
    const val = input.value + (data.properties.find(p => p.css === prop)?.unit || "px");
    box.style[prop] = val;
    input.nextElementSibling.textContent = val;
    updateCode();
    localStorage.setItem(moduleName, JSON.stringify(box.style.cssText));
  });

  function updateCode() {
    code.textContent =
      `.box {\n` +
      Array.from(box.style)
        .map((p) => `  ${p}: ${box.style[p]};`)
        .join("\n") +
      `\n}`;
  }

  const saved = localStorage.getItem(moduleName);
  if (saved) box.style.cssText = saved;
  updateCode();
}
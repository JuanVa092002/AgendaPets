const versions = [
  { id: "A", name: "Control · GitHub", url: "control/index.html" },
  { id: "B", name: "Una cita en vivo", url: "variant.html?v=B" },
  { id: "C", name: "Del teléfono a la agenda", url: "variant.html?v=C" },
  { id: "D", name: "Un día en la peluquería", url: "variant.html?v=D" },
];
const test = new URLSearchParams(location.search).get("test") === "1";
const statusText = document.querySelector("#lab-status");
const grid = document.querySelector("#previews");
let assignment;

async function event(kind) {
  try {
    const response = await fetch("/__agendapets_ab/events", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...assignment, kind }), keepalive: true,
    });
    if (!response.ok) throw new Error("No se registró el evento");
    return true;
  } catch {
    statusText.textContent = "Vista de prueba. El servidor de métricas no está disponible.";
    return false;
  }
}

function preview(version) {
  const section = document.createElement("section");
  section.className = "preview";
  const label = document.createElement("div");
  label.className = "preview-label";
  const title = document.createElement("h2");
  title.textContent = version.name;
  const open = document.createElement("a");
  open.href = version.url;
  open.textContent = "Abrir";
  open.target = "_blank";
  open.rel = "noopener";
  const frame = document.createElement("iframe");
  frame.title = version.name;
  frame.src = version.url;
  if (test) {
    let exposed = false;
    frame.addEventListener("load", async () => {
      const doc = frame.contentDocument;
      if (!doc || exposed) return;
      exposed = true;
      const measured = event("view");
      doc.addEventListener("click", async click => {
        const action = click.target.closest(version.id === "A"
          ? '#reservar a[href="reservar.html"]' : "[data-intent]");
        if (!action) return;
        click.preventDefault();
        if (await measured) await event("intent");
        frame.src = "../reservar.html";
      });
    });
  } else {
    label.append(title, open);
    section.append(label);
  }
  section.append(frame);
  grid.append(section);
}

async function report() {
  try {
    const response = await fetch("/__agendapets_ab/results", { cache: "no-store" });
    if (!response.ok) return;
    const rows = await response.json();
    const table = document.querySelector("#metrics");
    table.replaceChildren(...rows.map(({ variant, views, intents }) => {
      const row = document.createElement("tr");
      for (const value of [variant, views, intents, views ? `${(100 * intents / views).toFixed(1)} %` : "—"]) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      }
      return row;
    }));
    document.querySelector("#results").hidden = false;
  } catch {
    // The four-way preview is also usable on a static server.
  }
}

if (test) {
  let saved;
  try { saved = JSON.parse(localStorage.getItem("agendapets-ab-v1")); } catch { saved = null; }
  if (!saved?.visitor || !versions.some(version => version.id === saved.variant)) {
    const random = crypto.getRandomValues(new Uint8Array(17));
    saved = {
      visitor: Array.from(random.subarray(1), value => value.toString(16).padStart(2, "0")).join(""),
      variant: versions[random[0] % versions.length].id,
    };
    try { localStorage.setItem("agendapets-ab-v1", JSON.stringify(saved)); } catch { /* storage disabled */ }
  }
  assignment = saved;
  document.body.classList.add("test-mode");
  statusText.textContent = "";
  preview(versions.find(version => version.id === saved.variant));
} else {
  statusText.textContent = "Vista comparativa. Las aperturas de este panel no cuentan en el experimento.";
  versions.forEach(preview);
  report();
  setInterval(report, 5000);
}

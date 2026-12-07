const requested = new URLSearchParams(location.search).get("v");
const version = ["B", "C", "D"].includes(requested) ? requested : "B";
const book = '<a class="pill intent" data-intent href="../reservar.html">Reservar ahora <span aria-hidden="true">↗</span></a>';
const services = [
  { name: "Baño y secado", price: "$45.000", time: "45 min" },
  { name: "Baño + corte", price: "$65.000", time: "75 min" },
  { name: "Corte de uñas", price: "$25.000", time: "20 min" },
];
const hours = ["9:30 a. m.", "11:00 a. m.", "3:00 p. m."];
const agenda = (content = "") => `<div class="agenda"><div class="agenda-bar"><strong>Agenda</strong><span>18–22 de enero</span></div><div class="agenda-days"><span>Lun 18</span><span>Mar 19</span><span>Mié 20</span><span>Jue 21</span><span>Vie 22</span></div><div class="agenda-grid"><div class="event event-one">Toby<br>Baño</div><div class="event event-two">Milo<br>Corte</div>${content}</div></div>`;
const b = `
  <section class="b-hero wrap" id="inicio">
    <div><p class="category">Agenda para peluquerías de mascotas</p><h1>Así de fácil reservan tus clientes.</h1>
    <p class="lead">Elige un servicio y confirma un turno de muestra. Mira cómo llega a la agenda del negocio.</p>${book}</div>
    <div class="workbench" id="demo">
      <div class="reservation"><p class="category">Demostración</p><h2>Nueva cita</h2>
      <fieldset><legend>Servicio</legend>${services.map((service, index) => `<label><input type="radio" name="service" value="${index}" ${index === 1 ? "checked" : ""}> ${service.name}</label>`).join("")}</fieldset>
      <fieldset class="times"><legend>Jueves 21</legend>${hours.map((hour, index) => `<label><input type="radio" name="hour" value="${index}" ${index === 2 ? "checked" : ""}><span>${hour}</span></label>`).join("")}</fieldset>
      <p id="estimate"></p><button class="pill" id="confirm">Confirmar cita de muestra</button><p class="demo-status" id="demo-status" role="status"></p></div>
      ${agenda('<div class="event event-new" id="sample-event" hidden></div>')}
    </div>
  </section>
  <section class="stripe"><div class="wrap"><h2>Los cambios llegan a la agenda.</h2><p>Servicio, horario y datos de la mascota quedan juntos para quien atiende la cita.</p></div></section>`;

const c = `
  <section class="c-hero wrap" id="inicio"><p class="category">Agenda para peluquerías de mascotas</p>
    <h1>Del celular de tu cliente a tu agenda.</h1><p class="lead">Sigue la cita de Luna desde el horario elegido hasta el calendario del negocio.</p>${book}
  </section>
  <section class="journey" id="demo" aria-label="Una reserva de ejemplo pasa a la agenda">
    <div class="journey-stage"><div class="journey-inner">
      <div class="phone"><div class="phone-top">AgendaPets</div><h2>Reserva confirmada</h2><p>Ya está listo el próximo baño de Luna.</p><div class="phone-placeholder"></div></div>
      <div class="arrival">${agenda('<div class="agenda-destination" aria-hidden="true"></div>')}</div>
      <div class="traveler"><strong>Luna</strong><span>Baño + corte · Jue. 3:00 p. m.</span></div>
    </div></div>
  </section>
  <section class="stripe"><div class="wrap"><h2>La reserva ya está en tu agenda.</h2><p>Al confirmar, la peluquería ve qué servicio debe prestar y a quién espera.</p>${book}</div></section>`;

const days = [
  { label: "Al abrir", title: "Sabes quién llega primero", text: "Consulta los turnos, los servicios y las horas del día.", name: "Luna", detail: "9:30 a. m. · Baño + corte", state: "Próxima cita" },
  { label: "Durante el día", title: "Tienes los datos a mano", text: "Revisa el tamaño de la mascota y sus notas de cuidado al atenderla.", name: "Toby", detail: "Perro mediano · Secado a baja temperatura", state: "Ficha de mascota" },
  { label: "Cuando cambia un turno", title: "El nuevo horario queda visible", text: "La agenda muestra la cita en la hora elegida después del cambio.", name: "Milo", detail: "3:00 p. m. → 4:30 p. m.", state: "Turno reprogramado" },
];
const d = `
  <section class="d-hero wrap" id="inicio"><div class="d-copy"><p class="category">Agenda para peluquerías de mascotas</p>
    <h1>Abres la peluquería. Tu día ya está organizado.</h1><p class="lead">Consulta las citas del día y los detalles de cada mascota desde una sola agenda.</p>${book}</div>
    <figure class="portrait"><img src="../assets/img/anthony-duran-xypTOFe_hqc-unsplash.jpg" alt=""><figcaption><strong>Luna</strong><span>Jueves · 9:30 a. m.</span></figcaption></figure>
  </section>
  <section class="d-story wrap" id="demo"><h2>Un día en la peluquería</h2>
    <div class="day-buttons" role="group" aria-label="Momento del día">${days.map((day, index) => `<button type="button" aria-pressed="${index === 0}" data-day="${index}">${day.label}</button>`).join("")}</div>
    <div id="day-detail" class="day-detail" aria-live="polite"></div>
  </section>`;

document.body.className = `variant variant-${version.toLowerCase()}`;
document.querySelector("#page").innerHTML = `<a class="skip" href="#inicio">Ir al contenido</a>
  <header class="site-header wrap"><a class="brand" href="#inicio">AgendaPets<span>.</span></a>
  <nav aria-label="Navegación principal"><a href="#demo">Cómo funciona</a>${book}</nav></header>
  <main>${{ B: b, C: c, D: d }[version]}</main>
  <footer class="site-footer"><div class="wrap"><a class="brand" href="#inicio">AgendaPets<span>.</span></a><a href="#inicio">Volver arriba ↑</a></div></footer>`;

if (version === "B") {
  const panel = document.querySelector(".reservation");
  const sample = document.querySelector("#sample-event");
  const status = document.querySelector("#demo-status");
  const read = name => Number(panel.querySelector(`input[name="${name}"]:checked`).value);
  function update() {
    const { price, time } = services[read("service")];
    document.querySelector("#estimate").textContent = `${price} · ${time}`;
    sample.hidden = true;
    status.textContent = "";
  }
  panel.addEventListener("change", update);
  document.querySelector("#confirm").addEventListener("click", () => {
    const service = services[read("service")];
    sample.textContent = `Luna · ${hours[read("hour")]} · ${service.name}`;
    sample.style.setProperty("--slot", String(read("hour")));
    sample.hidden = false;
    status.textContent = "La cita de muestra ya aparece en la agenda.";
  });
  update();
}

if (version === "C") {
  const scene = document.querySelector(".journey");
  const stage = scene.querySelector(".journey-inner");
  const traveler = scene.querySelector(".traveler");
  const origin = scene.querySelector(".phone-placeholder");
  const target = scene.querySelector(".agenda-destination");
  let frame;
  function update() {
    frame = 0;
    const progress = Math.max(0, Math.min(1, -scene.getBoundingClientRect().top / Math.max(1, scene.offsetHeight - innerHeight)));
    const from = origin.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const box = stage.getBoundingClientRect();
    const interpolate = (a, b) => a + (b - a) * progress;
    traveler.style.setProperty("--x", `${interpolate(from.left, to.left) - box.left}px`);
    traveler.style.setProperty("--y", `${interpolate(from.top, to.top) - box.top}px`);
    traveler.style.setProperty("--card-width", `${interpolate(from.width, to.width)}px`);
    stage.style.setProperty("--progress", progress.toFixed(3));
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  update();
}

if (version === "D") {
  const controls = [...document.querySelectorAll("[data-day]")];
  function select(index) {
    controls.forEach((control, position) => control.setAttribute("aria-pressed", String(position === index)));
    const day = days[index];
    document.querySelector("#day-detail").innerHTML = `<div><h3>${day.title}</h3><p>${day.text}</p></div><div class="day-ticket"><span>${day.state}</span><strong>${day.name}</strong><p>${day.detail}</p></div>`;
  }
  controls.forEach((control, index) => control.addEventListener("click", () => select(index)));
  select(0);
}

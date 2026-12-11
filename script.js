const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");

let tiempo = 0;

function dibujarEjes() {
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 1;
  // Eje X central
  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  // Eje Y
  ctx.moveTo(40, 0);
  ctx.lineTo(40, canvas.height);
  ctx.stroke();

  // etiquetas
  ctx.fillStyle = "#eee";
  ctx.font = "14px sans-serif";
  ctx.fillText("Eje X", canvas.width - 50, canvas.height / 2 - 10);
  ctx.fillText("Eje Y", 48, 22);
}

const listaOndas = document.getElementById("listaOndas");
const plantillaOnda = document.getElementById("plantillaOnda");
const botonAgregar = document.getElementById("agregarOnda");

const maximoOndas = 3;
const coloresIniciales = ["#00ffcc", "#ffb347", "#a78bfa"];
const ondas = [];

function agregarOnda() {
  if (ondas.length >= maximoOndas) return;

  const panel = document.createElement("section");
  const titulo = document.createElement("h2");
  titulo.textContent = "Onda " + (ondas.length + 1);

  panel.append(titulo, plantillaOnda.content.cloneNode(true));

  const onda = {};

  for (const parametro of ["amplitud", "longitud", "frecuencia", "fase"]) {
    const barra = panel.querySelector(`[name="${parametro}"]`);
    const numero = panel.querySelector(`[name="${parametro}Numero"]`);

    barra.addEventListener("input", () => {
      numero.value = barra.value;
    });

    numero.form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      barra.value = numero.value;
    });

    onda[parametro] = barra;
  }

  onda.color = panel.querySelector('[name="colorOnda"]');
  onda.color.value = coloresIniciales.find(
    (color) => !ondas.some((otraOnda) => otraOnda.color.value === color),
  );

  const botonQuitar = document.createElement("button");
  botonQuitar.type = "button";
  botonQuitar.className = "quitar-onda";
  botonQuitar.textContent = "Quitar onda";

  botonQuitar.addEventListener("click", () => {
    if (ondas.length <= 1) return;

    ondas.splice(ondas.indexOf(onda), 1);
    panel.remove();

    for (const [indice, seccion] of Array.from(listaOndas.children).entries()) {
      seccion.querySelector("h2").textContent = `Onda ${indice + 1}`;
    }

    actualizarBotonesOndas();
  });

  panel.append(botonQuitar);

  ondas.push(onda);
  listaOndas.append(panel);
  actualizarBotonesOndas();
}

function actualizarBotonesOndas() {
  botonAgregar.disabled = ondas.length >= maximoOndas;

  for (const boton of listaOndas.querySelectorAll(".quitar-onda")) {
    boton.disabled = ondas.length <= 1;
  }
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarEjes();

  // Leer parámetros actuales
  const grupos = new Map();

  for (const onda of ondas) {
    const amplitud = onda.amplitud.valueAsNumber;
    const longitud = onda.longitud.valueAsNumber;
    const frecuencia = onda.frecuencia.valueAsNumber;
    const fase = onda.fase.valueAsNumber % 360;
    const clave = [amplitud, longitud, frecuencia, fase].join("|");

    if (!grupos.has(clave)) {
      grupos.set(clave, { amplitud, longitud, frecuencia, fase, colores: [] });
    }

    grupos.get(clave).colores.push(onda.color.value);
  }

  const centroY = canvas.height / 2;
  const turnoColor = Math.floor(performance.now() / 600);
  // Dibujar la onda
  ctx.lineWidth = 2.5;

  for (const {
    amplitud,
    longitud,
    frecuencia,
    fase,
    colores,
  } of grupos.values()) {
    const k = (2 * Math.PI) / longitud;
    const omega = 2 * Math.PI * frecuencia;
    const faseRadianes = (fase * Math.PI) / 180;

    ctx.beginPath();

    for (let x = 0; x < canvas.width; x++) {
      const y = amplitud * Math.sin(k * x - omega * tiempo + faseRadianes);

      if (x === 0) {
        ctx.moveTo(x, centroY - y);
      } else {
        ctx.lineTo(x, centroY - y);
      }
    }

    ctx.strokeStyle = colores[turnoColor % colores.length];
    ctx.stroke();
  }

  // Avanzar el tiempo (asumiendo ~60 FPS -> dt ≈ 0.016s)
  tiempo += 0.016;
  requestAnimationFrame(animar);
}

botonAgregar.addEventListener("click", agregarOnda);
agregarOnda();
animar();

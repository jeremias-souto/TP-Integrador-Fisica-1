const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");

// Referencias a los inputs
const inputAmplitud = document.getElementById("amplitud");
const inputLambda = document.getElementById("longitud");
const inputFrecuencia = document.getElementById("frecuencia");
const inputColorOnda = document.getElementById("colorOnda");

// amplitud
const inputAmplitudNumero = document.getElementById("amplitudNumero");

inputAmplitud.addEventListener("input", () => {
  inputAmplitudNumero.value = inputAmplitud.value;
});

const formAmplitud = document.getElementById("formAmplitud");

formAmplitud.addEventListener("submit", (evento) => {
  evento.preventDefault();
  inputAmplitud.value = inputAmplitudNumero.value;
});

//longitud
const formLongitud = document.getElementById("formLongitud");
const inputLongitudNumero = document.getElementById("longitudNumero");

inputLambda.addEventListener("input", () => {
  inputLongitudNumero.value = inputLambda.value;
});

formLongitud.addEventListener("submit", (evento) => {
  evento.preventDefault();
  inputLambda.value = inputLongitudNumero.value;
});

// frecuencia
const formFrecuencia = document.getElementById("formFrecuencia");
const inputFrecuenciaNumero = document.getElementById("frecuenciaNumero");

inputFrecuencia.addEventListener("input", () => {
  inputFrecuenciaNumero.value = inputFrecuencia.value;
});

formFrecuencia.addEventListener("submit", (evento) => {
  evento.preventDefault();
  inputFrecuencia.value = inputFrecuenciaNumero.value;
});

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

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarEjes();

  // Leer parámetros actuales
  const A = parseFloat(inputAmplitud.value);
  const lambda = parseFloat(inputLambda.value);
  const f = parseFloat(inputFrecuencia.value);

  const k = (2 * Math.PI) / lambda;
  const omega = 2 * Math.PI * f;
  const centroY = canvas.height / 2;

  // Dibujar la onda
  ctx.strokeStyle = inputColorOnda.value;
  ctx.lineWidth = 2.5;
  ctx.beginPath();

  for (let x = 0; x < canvas.width; x++) {
    const y = A * Math.sin(k * x - omega * tiempo);
    if (x === 0) {
      ctx.moveTo(x, centroY - y);
    } else {
      ctx.lineTo(x, centroY - y);
    }
  }
  ctx.stroke();

  // Avanzar el tiempo (asumiendo ~60 FPS -> dt ≈ 0.016s)
  tiempo += 0.016;
  requestAnimationFrame(animar);
}

animar();

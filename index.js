const maxCapacidad = 5;
let pila = [];

const agua = document.getElementById("agua");
const personaje = document.getElementById("personaje");
const numeroInput = document.getElementById("numeroInput");
const pushBtn = document.getElementById("btnAG");
const popBtn = document.getElementById("btnQU");

function actualizarVaso() {
  const porcentaje = (pila.length / maxCapacidad) * 100;
  agua.style.height = porcentaje + "%";
  agua.innerHTML = pila.map(e => `<div>${e}</div>`).join("");

  const topeTexto = document.getElementById("topeTexto");
  topeTexto.textContent = pila.length > 0 
    ? `El tope de la pila es: ${pila[pila.length - 1]}`
    : "El tope de la pila es: —";
}

function animar(clase) {
  personaje.className = clase;
  setTimeout(() => personaje.className = "idle", 600);
}

pushBtn.addEventListener("click", () => {
  const val = numeroInput.value.trim();
  
  if (val === "") {
    alert("Ingresa un número");
    return;
  }

  if (pila.length >= maxCapacidad) {
    alert("Overflow — La pila está llena");
    animar("error");
    return;
  }

  pila.push(val);
  numeroInput.value = "";
  actualizarVaso();
  animar("llave");
});

popBtn.addEventListener("click", () => {
  if (pila.length === 0) {
    alert("Underflow — La pila está vacía");
    animar("error");
    return;
  }

  pila.pop();
  actualizarVaso();
  animar("quitar");
});

actualizarVaso();





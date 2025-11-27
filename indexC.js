// =====================
// COLA SIMPLE (FIFO)
// =====================

const queueSimple = [];
const queueContainerSimple = document.getElementById('queue');
const inputSimple = document.getElementById('valor');

// Renderizar cola con flecha
function renderQueueSimple() {
  queueContainerSimple.innerHTML = '';

  // ESTÁ VACÍA
  if (queueSimple.length === 0) {
    const msg = document.createElement('div');
    msg.className = 'empty';
    msg.textContent = 'Pila vacia';
    queueContainerSimple.appendChild(msg);
    return;
  }

  // MOSTRAR BLOQUES
  queueSimple.forEach((item, index) => {
    const block = document.createElement('div');
    block.classList.add('block');
    block.textContent = item;

    // FLECHA APUNTA AL ÚLTIMO
    if (index === queueSimple.length - 1) {
      const pointer = document.createElement('div');
      pointer.className = 'arrow';
      pointer.textContent = '↓';
      const label = document.createElement('div');
label.className = 'label';
label.textContent = 'Último: ' + item;

      const wrapper = document.createElement('div');
      wrapper.style.display = 'flex';
      wrapper.style.flexDirection = 'column';
      wrapper.style.alignItems = 'center';

     wrapper.appendChild(pointer);
wrapper.appendChild(label);
wrapper.appendChild(block);


      queueContainerSimple.appendChild(wrapper);
    } else {
      queueContainerSimple.appendChild(block);
    }
  });
}


// ENCOLAR
document.getElementById('encolar').addEventListener('click', () => {
  const value = inputSimple.value.trim();
  if (value === '') return alert('Ingresa un valor');
  
  queueSimple.push(value);
  inputSimple.value = '';

  renderQueueSimple();
});


// DESENCOLAR
document.getElementById('desencolar').addEventListener('click', () => {
  if (queueSimple.length === 0) {
    renderQueueSimple();
    return;
  }

  queueSimple.shift();
  renderQueueSimple();
});


// VACIAR
document.getElementById('vaciar').addEventListener('click', () => {
  queueSimple.length = 0;
  renderQueueSimple();
});


// RENDER INICIAL
renderQueueSimple();


// =====================
// COLA CIRCULAR
// =====================

const maxSize = 6;
let queueCircular = new Array(maxSize).fill(null);
let front = -1;
let rear = -1;

const queueContainerCircular = document.getElementById("queueCircular");
const inputCircular = document.getElementById("valorCircular");
const frontIndex = document.getElementById("frontIndex");
const rearIndex = document.getElementById("rearIndex");

document.getElementById("enqueueCircular").addEventListener("click", enqueueCircular);
document.getElementById("dequeueCircular").addEventListener("click", dequeueCircular);
document.getElementById("resetCircular").addEventListener("click", resetQueueCircular);

function renderQueueCircular() {
  queueContainerCircular.innerHTML = "";
  queueCircular.forEach((item, index) => {
    // Contenedor para la celda y el número
    const cellWrapper = document.createElement("div");
    cellWrapper.style.display = "flex";
    cellWrapper.style.flexDirection = "column";
    cellWrapper.style.alignItems = "center";
    cellWrapper.style.gap = "18px";
    
    const cell = document.createElement("div");
    cell.classList.add("cell");
    if (index === front) cell.classList.add("front");
    if (index === rear) cell.classList.add("rear");
    cell.textContent = item !== null ? item : "";
    
    // Número del índice debajo de la celda
    const indexLabel = document.createElement("div");
    indexLabel.textContent = index;
    indexLabel.style.color = "#ffffff";
    indexLabel.style.fontSize = "14px";
    indexLabel.style.fontWeight = "bold";
    
    cellWrapper.appendChild(cell);
    cellWrapper.appendChild(indexLabel);
    queueContainerCircular.appendChild(cellWrapper);
  });

  frontIndex.textContent = front;
  rearIndex.textContent = rear;
}

function enqueueCircular() {
  const value = inputCircular.value.trim();
  if (value === "") return alert("Ingrese un valor.");

  // Verificar si está llena
  if ((front === 0 && rear === maxSize - 1) || (rear + 1) % maxSize === front) {
    alert("Cola circular llena");
    return;
  }

  // Primera inserción
  if (front === -1) front = 0;

  rear = (rear + 1) % maxSize;
  queueCircular[rear] = value;
  inputCircular.value = "";
  renderQueueCircular();
}

function dequeueCircular() {
  if (front === -1) {
    alert("Cola vacía");
    return;
  }

  queueCircular[front] = null;

  // Si solo quedaba un elemento
  if (front === rear) {
    front = rear = -1;
  } else {
    front = (front + 1) % maxSize;
  }

  renderQueueCircular();
}

function resetQueueCircular() {
  queueCircular = new Array(maxSize).fill(null);
  front = rear = -1;
  renderQueueCircular();
}

renderQueueCircular();
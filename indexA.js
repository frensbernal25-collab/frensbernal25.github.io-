class Node {
  constructor(value, x, y) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = x;
    this.y = y;
  }
}

let root = null;
let count = 0;
const MAX = 8;
const svg = document.getElementById("svg");

function insertNode() {

  if (count >= MAX) {
    alert("Límite de 8 valores alcanzado");
    return;
  }

  let val = document.getElementById("value").value;

  if (val === "") return;

  val = parseInt(val);

  if (!root) {
    root = new Node(val, window.innerWidth / 2, 80);
    document.getElementById("raiz").textContent = val;
    count++;
  } else {
    insertRecursive(root, val, 1, window.innerWidth / 4);
    count++;
  }

  document.getElementById("value").value = "";
  redraw();
  updateInfo();
}

function insertRecursive(node, val, level, offset) {

  if (val < node.value) {

    if (!node.left) {
      node.left = new Node(val, node.x - offset, node.y + 80);
    } else {
      insertRecursive(node.left, val, level + 1, offset / 2);
    }

  } else {

    if (!node.right) {
      node.right = new Node(val, node.x + offset, node.y + 80);
    } else {
      insertRecursive(node.right, val, level + 1, offset / 2);
    }

  }

}

function redraw() {
  svg.innerHTML = "";
  drawTree(root);
}

function drawTree(node) {

  if (!node) return;

  // línea izquierda
  if (node.left) {
    drawLine(node, node.left);
  }

  // línea derecha
  if (node.right) {
    drawLine(node, node.right);
  }

  // nodo
  drawNode(node);

  drawTree(node.left);
  drawTree(node.right);
}

function drawLine(p, c) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", p.x);
  line.setAttribute("y1", p.y);
  line.setAttribute("x2", c.x);
  line.setAttribute("y2", c.y);
  line.setAttribute("class", "line");
  svg.appendChild(line);
}

function drawNode(node) {

  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", node.x);
  circle.setAttribute("cy", node.y);
  circle.setAttribute("r", 20);
  circle.setAttribute("class", "node");

  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", node.x);
  text.setAttribute("y", node.y);
  text.setAttribute("class", "node-text");
  text.textContent = node.value;

  svg.appendChild(circle);
  svg.appendChild(text);
}

function updateInfo() {

  let parents = [];
  let children = [];
  let leaves = [];
  let depth = 0;

  function walk(node, level) {
    if (!node) return;

    depth = Math.max(depth, level);

    if (node.left || node.right) {
      parents.push(node.value);
    }

    if (node.left) children.push(node.left.value);
    if (node.right) children.push(node.right.value);

    if (!node.left && !node.right) {
      leaves.push(node.value);
    }

    walk(node.left, level + 1);
    walk(node.right, level + 1);
  }

  walk(root, 0);

  document.getElementById("padres").textContent = parents.join(", ");
  document.getElementById("hijos").textContent = children.join(", ");
  document.getElementById("hojas").textContent = leaves.join(", ");
  document.getElementById("niveles").textContent = depth + 1;
}
function clearTree() {
  root = null;
  count = 0;
  svg.innerHTML = "";

  document.getElementById("raiz").textContent = "-";
  document.getElementById("padres").textContent = "-";
  document.getElementById("hijos").textContent = "-";
  document.getElementById("hojas").textContent = "-";
  document.getElementById("niveles").textContent = "-";
}

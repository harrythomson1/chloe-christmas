async function loadTree() {
  const response = await fetch("./tree.svg");
  const svg = await response.text();

  document.getElementById("tree-container").innerHTML = svg;
}

loadTree()

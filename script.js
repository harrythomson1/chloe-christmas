async function loadTree() {
  const response = await fetch("./tree.svg");
  const svg = await response.text();

  document.getElementById("tree-container").innerHTML = svg;

  document.querySelectorAll(".bauble").forEach((bauble) => {
    bauble.addEventListener("click", () => {
      const hue = Math.floor(Math.random() * 360);
      bauble.setAttribute("fill", `hsl(${hue}, 80%, 65%)`);
    });
  });
}

loadTree();

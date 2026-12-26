(() => {
  const params = new URLSearchParams(location.search);
  const requestedPath = params.get("path") || location.pathname;
  const filename = decodeURIComponent(requestedPath).split("/").filter(Boolean).pop();

  const image = document.getElementById("image");
  const error = document.getElementById("error");

  if (!filename || !filename.toLowerCase().endsWith(".png")) {
    image.hidden = true;
    error.hidden = false;
    error.textContent = "Use uma URL como /gato.png";
    return;
  }

  // Resolve relative to the app URL so this works both at a domain root
  // and under a GitHub Pages repository subpath.
  image.src = new URL("images/" + encodeURIComponent(filename), location.href).href;
  image.alt = filename;

  image.addEventListener("error", () => {
    image.hidden = true;
    error.hidden = false;
  });
})();

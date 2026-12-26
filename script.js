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

  // Preserve a GitHub Pages repository base path, if present.
  const basePath = location.pathname.endsWith("/")
    ? location.pathname
    : location.pathname.slice(0, location.pathname.lastIndexOf("/") + 1);
  image.src = basePath + "images/" + encodeURIComponent(filename);
  image.alt = filename;

  image.addEventListener("error", () => {
    image.hidden = true;
    error.hidden = false;
  });
})();

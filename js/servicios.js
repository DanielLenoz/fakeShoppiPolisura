const servicios = document.querySelectorAll(".list-group-item");

servicios.forEach((servicio, index) => {
  const titulo = servicio.querySelector("h3");
  if (titulo) {
    titulo.textContent = `Servicio #${index + 1}: ${titulo.textContent}`;

    titulo.style.color = "#56dfd9";
    titulo.style.fontWeight = "bold";
  }
});

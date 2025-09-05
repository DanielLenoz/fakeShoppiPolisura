document.addEventListener("DOMContentLoaded", function () {
  function validar(event) {
    event.preventDefault();

    const campoNombre = document.getElementById("name");
    const campoEmail = document.getElementById("email");
    const campoAsunto = document.getElementById("subject");

    const valorNombre = campoNombre.value.trim();
    const valorEmail = campoEmail.value.trim();
    const valorAsunto = campoAsunto.value.trim();

    if (valorNombre === "" || valorEmail === "" || valorAsunto === "") {
      if (valorNombre === "") {
        alert("Error: Por favor, ingresa tu nombre completo.");
      }
      if (valorEmail === "") {
        alert("Error: Por favor, ingresa tu correo electrónico.");
      }
      if (valorAsunto === "") {
        alert("Error: Por favor, ingresa el asunto de tu mensaje.");
      }
    } else {
      alert(`¡Hola, ${valorNombre}! Tu mensaje ha sido recibido.`);
    }
  }

  const botonEnviar = document.getElementById("submit-btn");
  if (botonEnviar) {
    botonEnviar.addEventListener("click", validar);
  }
});

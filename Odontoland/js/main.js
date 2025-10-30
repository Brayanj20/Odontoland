document.addEventListener("DOMContentLoaded", () => {
  // Mostrar el popup después de 2 segundos
  setTimeout(() => {
    const popup = document.getElementById("robot-popup");
    const text = document.getElementById("robot-text");

    if (popup && text) {
      popup.style.display = "flex";

      const message =
        "¿Sabías que más de 7 mil mujeres tienen caries cavitacional o periodontitis en Bogotá? Y hay muchas otras que no lo saben por falta de información. Bienvenida a Odontoland, acá te brindaremos todas las herramientas para mejorar tu salud bucal.";

      let index = 0;

      function typeWriter() {
        if (index < message.length) {
          text.textContent += message.charAt(index);
          index++;
          setTimeout(typeWriter, 35);
        }
      }

      typeWriter();

      document.getElementById("close-popup").addEventListener("click", () => {
        popup.style.display = "none";
      });
    } else {
      console.error("Popup del robot no encontrado.");
    }
  }, 2000);
});

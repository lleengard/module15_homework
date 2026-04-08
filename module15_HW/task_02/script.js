const btn = document.querySelector(".js-btn-screen");

btn.addEventListener("click", () => {
  const screenWidth = window.screen.width;
  const screenHeight = window.screen.height;

  alert(`Разрешение вашего экрана: ${screenWidth} x ${screenHeight} пикселей.`);
});

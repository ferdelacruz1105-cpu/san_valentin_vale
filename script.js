const musica = document.getElementById("musica");

function abrirPregunta() {
  musica.play();
  cambiarVentana("inicio", "pregunta");
}

function aceptar() {
  cambiarVentana("pregunta", "final");
  lluviaCorazones();
}

function rechazar() {
  document.getElementById("error").innerText =
    "Opción no correcta… tu lugar es conmigo😏💔";

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💔";
    heart.style.left = Math.random() * 90 + "vw";
    heart.style.top = Math.random() * 60 + "vh";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
  }
}

function cambiarVentana(actual, siguiente) {
  document.getElementById(actual).classList.remove("active");

  setTimeout(() => {
    document.getElementById(siguiente).classList.add("active");
  }, 400);
}

function lluviaCorazones() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 25 + 25 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 300);
}

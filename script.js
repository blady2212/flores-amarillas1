// Lista de mensajes aleatorios
const mensajes = [
     "🌼 Gracias por ser una amistad que florece cada día 🌼",
    "💛 Amiga, tu luz alegra mis días como las flores amarillas 💛",
    "✨ Que nuestra amistad siga creciendo tan linda como esta flor ✨",
    "🌻 Las verdaderas amigas son como flores amarillas: raras y hermosas 🌻",
    "💐 Un detallito amarillo para recordarte cuánto valoro tu amistad 💐",
    "🫂 Gracias por estar siempre, en los días nublados y soleados 🫂",
    "🌞 Tu amistad es un rayito de sol en mi jardín de la vida 🌞"
];

// Función principal al hacer clic en el botón
function accionFlor() {
    mostrarMensaje();
    crearFlor();
    cambiarFondo();
    reproducirMusica();
}

// Mostrar un mensaje aleatorio
function mostrarMensaje() {
    const mensaje = document.getElementById("mensajeEspecial");
    const randomIndex = Math.floor(Math.random() * mensajes.length);
    mensaje.innerText = mensajes[randomIndex];
}

// Crear una flor en una posición aleatoria
function crearFlor() {
    const flor = document.createElement("img");
    flor.src = "flor.png"; // Asegúrate de tener esta imagen en tu carpeta
    flor.classList.add("flor-img");

    // Posición aleatoria horizontal
    flor.style.left = Math.random() * window.innerWidth + "px";
    flor.style.top = (Math.random() * 300 + 100) + "px";

    document.getElementById("floresArea").appendChild(flor);

    // Desaparece después de unos segundos
    setTimeout(() => {
        flor.remove();
    }, 7000);
}

// Cambiar ligeramente el fondo para dar efecto dinámico
function cambiarFondo() {
    const colores = ["#fffbe6", "#fff0b3", "#ffeda1", "#ffdb4d"];
    const color = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.background = `linear-gradient(to top, ${color}, #ffe680)`;
}

// Reproducir música (solo si no está sonando)
function reproducirMusica() {
    const audio = document.getElementById("musica");
    if (audio.paused) {
        audio.play();
    }
}

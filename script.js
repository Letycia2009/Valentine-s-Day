const btnIniciar = document.getElementById("btnIniciar");
const inicio = document.getElementById("inicio");
const principal = document.getElementById("principal");

btnIniciar.addEventListener("click", () => {

    inicio.classList.remove("ativa");
    principal.classList.add("ativa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const dataNamoro = new Date("2025-09-24T00:00:00");

function atualizarContador() {

    const agora = new Date();

    const diferenca = agora - dataNamoro;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferenca % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const segundos = Math.floor(
        (diferenca % (1000 * 60))
        / 1000
    );

    const tempoJuntos = document.getElementById("tempoJuntos");

    if (tempoJuntos) {

        tempoJuntos.innerHTML =
            `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;

    }
}

setInterval(atualizarContador, 1000);
atualizarContador();


// CARTA
const abrirCarta = document.getElementById("abrirCarta");
const carta = document.getElementById("carta");

abrirCarta.addEventListener("click", () => {

    if (carta.style.display === "block") {

        carta.style.display = "none";
        abrirCarta.innerHTML = "💌 Abrir Carta";

    } else {

        carta.style.display = "block";
        abrirCarta.innerHTML = "❤️ Fechar Carta";

        setTimeout(() => {

            carta.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 200);

    }

});


// MÚSICA
const musica = document.getElementById("musica");

btnIniciar.addEventListener("click", () => {

    if (musica) {

        musica.play().catch(() => {
            console.log("Autoplay bloqueado pelo navegador.");
        });

    }

});
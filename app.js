console.log("🎮 ===== INICIO DEL PROGRAMA =====");

function iniciarJuego() {

    console.log("---- Nueva partida ----");

    let nombre = prompt("¿Cuál es tu nombre?");
    alert("Hola " + nombre + " 👋");

    // Elegir dificultad
    let dificultad = prompt("Elige dificultad:\n1️⃣ Fácil (1-10)\n2️⃣ Difícil (1-100)");

    let maxNumero;

    if (dificultad === "2") {
        maxNumero = 100;
    } else {
        maxNumero = 10;
    }

    let numeroSecreto = Math.floor(Math.random() * maxNumero) + 1;

    let intentos = 0;
    let maxIntentos = 3;
    let adivinado = false;

    while (intentos < maxIntentos && !adivinado) {

        let entrada = prompt("Ingresa un número entre 1 y " + maxNumero);

        if (entrada === null || entrada === "") {
            alert("⚠️ Debes ingresar un número.");
            continue;
        }

        let numeroUsuario = Number(entrada);

        if (isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > maxNumero) {
            alert("❌ Número inválido.");
            continue;
        }

        intentos++;

        console.log("Intento #" + intentos + " → " + numeroUsuario);

        if (numeroUsuario > numeroSecreto) {
            alert("📉 Demasiado alto");
        } 
        else if (numeroUsuario < numeroSecreto) {
            alert("📈 Demasiado bajo");
        } 
        else {
            alert("🎉 ¡Correcto " + nombre + "! Adivinaste en " + intentos + " intentos.");
            adivinado = true;
        }
    }

    if (!adivinado) {
        alert("😢 Perdiste " + nombre + ". El número era " + numeroSecreto);
    }

    console.log("Partida terminada. Intentos usados: " + intentos);

    // Preguntar si quiere jugar otra vez
    let jugarOtraVez = confirm("¿Quieres jugar otra vez?");

    if (jugarOtraVez) {
        iniciarJuego(); // 🔁 se reinicia solo
    } else {
        alert("Gracias por jugar 👋");
        console.log("🏁 ===== FIN DEL PROGRAMA =====");
    }
}

// Inicia el juego
iniciarJuego();
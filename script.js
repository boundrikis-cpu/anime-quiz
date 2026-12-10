let puntos = 0;
let numPregunta = 1;
let correcta = "naruto";

function verificarRespuesta() {
    let respuesta = document.getElementById("respuesta").value.toLowerCase();

    if (respuesta == correcta) {
        alert("Bien! respuesta correcta");
        puntos = puntos + 50;
        document.getElementById("resultado").textContent = "Correcto!";
        document.body.style.background = "lightgreen";
    } else {
        alert("Mal, la respuesta era " + correcta);
        document.getElementById("resultado").textContent = "Incorrecto";
        document.body.style.background = "lightcoral";
    }

    document.getElementById("puntos").textContent = puntos;

    // segunda pregunta segun como le fue en la primera
    if (numPregunta == 1) {
        numPregunta = 2;
        document.getElementById("respuesta").value = "";

        if (respuesta == correcta) {
            document.getElementById("pregunta").textContent = "¿Como se llama el mejor amigo de Naruto?";
            correcta = "sasuke";
        } else {
            document.getElementById("pregunta").textContent = "¿De que color es el pelo de Naruto?";
            correcta = "amarillo";
        }
    } else {
        document.getElementById("pregunta").textContent = "Fin del juego! Puntos: " + puntos;
    }
}

function comprobarRespuesta1() {
// guardamos la respuesta del usuario en una variable
    var respuestaUsuario = document.getElementById("respuesta1").value;
    
    // Comprobamos si la respuesta es correcta
    if (respuestaUsuario == "17") {
        document.getElementById("resultado").innerHTML = "¡Correcto! Leander tiene 17 años al inicio de la historia.";
        alert("¡Correcto! Leander tiene 17 años al inicio de la historia.");
    } else {
        document.getElementById("resultado").innerHTML = "Incorrecto. Intenta de nuevo.";
        alert("Pista: Más de 15.");
    }





}

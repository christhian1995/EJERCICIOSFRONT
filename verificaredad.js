function verificarEdad() {
    const edad = parseInt(prompt("¿Cuál es tu edad?"));
    const esMayorDeEdad = edad >= 18;
    if (esMayorDeEdad) {
        alert("Eres mayor de edad.");
    } else {
        alert("Eres menor de edad.");
    }
}
verificarEdad();
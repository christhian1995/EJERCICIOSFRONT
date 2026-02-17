function calcularPromedio() {
    const nota1 = parseFloat(prompt("Introduce la primera nota:"));
    const nota2 = parseFloat(prompt("Introduce la segunda nota:"));
    const nota3 = parseFloat(prompt("Introduce la tercera nota:"));
    const promedio = (nota1 + nota2 + nota3) / 3;
    alert("El promedio es: " + promedio);
}
calcularPromedio();
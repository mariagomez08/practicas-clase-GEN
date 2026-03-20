/*
Ejercicio 1 — Sistema de registro de notas
Construye un programa que pida al estudiante su nombre y luego 5 notas numéricas una por una. Al terminar de
ingresar las notas, el sistema debe calcular y mostrar el promedio, la nota más alta, la nota más baja y un mensaje de
estado: 'Aprobó el módulo' (promedio >= 60) o 'Debe recuperar' (promedio < 60).
• Usar prompt-sync para pedir nombre y cada nota
• Almacenar las notas en variables separadas (sin arrays aún)
• Calcular el promedio sumando las 5 notas y dividiendo entre 5
• Encontrar la nota más alta y más baja usando if
• Mostrar el resumen con template literals en formato legible

*/
const prompt = require('prompt-sync')() 

let nombre = prompt("Ingresa el nombre del estudiante: ");
let cont = 0; 
let suma = 0;

while ( cont < 5){
    let nota = parseFloat(prompt("Ingresa una nota: "));
    suma = suma + nota;
    cont ++;
}
console.log(suma / cont );







// 1. Declaramos constante segundos
var SEGUNDOS = 7200;

// 2. Inicializamo Variables para los cálculos
let minutos;
let horas;
let dias;

// 3. Cálculo de minutos
minutos = SEGUNDOS / 60;
// 4. Cáculo de horas 
horas = SEGUNDOS / 3600;
// 5. Cálculo de días 
dias = SEGUNDOS / 86400;

// 6. Mostramos resultados
alert("Conversión de tiempo:" +
      "\nSegundos: " + SEGUNDOS +
      "\nMinutos: " + minutos +
      "\nHoras: " + horas +
      "\nDías: " + dias);
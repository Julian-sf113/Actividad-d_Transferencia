// 1. Creamos Constantes
var NOTA1 = 4.5;
var NOTA2 = 3.8;
var NOTA3 = 2.9;
var NOTA4 = 4.0;

// 2. Inicializamos Variables
let suma;
let promedio;
let resultado;

// 4. Cálculo la suma de las notas
suma = NOTA1 + NOTA2 + NOTA3 + NOTA4;
// 5. Cálculo el promedio de las notas
promedio = suma / 4;
// 6.  Cálculo el resultado
resultado = (NOTA1 + NOTA2) * (NOTA3 + NOTA4) / 2;

// 7. Mostramos resultados
alert("ESTADÍSTICAS DE CALIFICACIONES\n\n" +
      "Notas: " + NOTA1 + ", " + NOTA2 + ", " + NOTA3 + ", " + NOTA4 +
      "\n--------------------------------------" +
      "\nSuma de notas: " + suma +
      "\nPromedio: " + promedio +
      "\nResultado de la expresión: " + resultado);
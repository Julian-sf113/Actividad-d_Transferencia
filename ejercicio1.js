// 1. Declaramos constantes 
var TRANSPORTE = 120000;
var ALOJAMIENTO = 200000;
var ALIMENTACION = 150000;
var PERSONAS = 4;

// 2. Inicializamos Variables
let total;
let aporteIndividual;
let sobrante;

// 3. Cálculo del total del viaje
total = TRANSPORTE + ALOJAMIENTO + ALIMENTACION;

// 4. Cálculo del aporte que debe hacer cada persona
aporteIndividual = total / PERSONAS;

// 5. Solicitar cuánto dinero entregó cada persona
var entrega = prompt("Cada persona entrega $130000. Ingresa el valor entregado por persona:");

// 6. Calculamos el sobrante total
sobrante = (entrega * PERSONAS) - total;

// 7. Mostramos resultados
alert(" Total del viaje: $" + total +
      "\n Aporte individual necesario: $" + aporteIndividual +
      "\nEntrega por persona: $" + entrega +
      "\nSobrante total: $" + sobrante);
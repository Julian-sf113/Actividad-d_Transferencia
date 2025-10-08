// 1. Creo las constantes Constantes 
var PRODUCCION_HORA = 250;
var HORAS_TRABAJO = 8;
var CAPACIDAD_CAJA = 12;

// 2. Inicializamos variables
let totalPiezas;
let cajasLlenas;
let piezasSobrantes;

// 3. Cálculamos el total de piezas
totalPiezas = PRODUCCION_HORA * HORAS_TRABAJO;
// 4. Cálculamos el total de cajas llenas
cajasLlenas = parseInt(totalPiezas / CAPACIDAD_CAJA);
// 5. Cálculamos las piezas sobrantes
piezasSobrantes = totalPiezas % CAPACIDAD_CAJA;

// 6. Mostramos resultados
alert("PRODUCCIÓN DE LA FÁBRICA\n\n" +
      "Producción por hora: " + PRODUCCION_HORA + " piezas" +
      "\nHoras trabajadas: " + HORAS_TRABAJO +
      "\n--------------------------------------" +
      "\nTotal de piezas: " + totalPiezas +
      "\nCajas llenas (12 piezas): " + cajasLlenas +
      "\nPiezas sobrantes: " + piezasSobrantes);
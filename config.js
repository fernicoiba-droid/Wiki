// Este archivo se puede editar con el Bloc de notas.

// Enlace para descargar el juego. Pegalo entre las comillas.
const DESCARGA = "";

// Guía de entrenamiento: para cada tramo, desde y hasta qué nivel,
// y entre cuánta y cuánta vida tienen las criaturas recomendadas.
// Son valores orientativos: cambialos según tu experiencia jugando.
const TRAMOS = [
  { titulo: "Primeros niveles", niveles: "1 a 12",  vidaMin: 1,     vidaMax: 150 },
  { titulo: "Aprendiz",         niveles: "13 a 24", vidaMin: 151,   vidaMax: 1000 },
  { titulo: "Guerrero formado", niveles: "25 a 34", vidaMin: 1001,  vidaMax: 5000 },
  { titulo: "Veterano",         niveles: "35 o más", vidaMin: 5001, vidaMax: 100000 }
];

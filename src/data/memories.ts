import type { MemoryItem } from '@/types/app';

/**
 * Los 10 recuerdos. Edita título, fecha y descripción.
 * Las fotos van en public/assets/images/recuerdos/ con el mismo nombre.
 */
const base: Array<[string, string, string, number, number, number]> = [
  // título, fecha, color, radio, velocidad, inclinación
  ['Infancia', 'Donde empezó todo', '#fbbf24', 7.5, 0.07, 0.12],
  ['Risas', 'Esa vez', '#fb7185', 8.8, 0.064, -0.25],
  ['Apoyo', 'Cuando hizo falta', '#38bdf8', 10.2, 0.059, 0.3],
  ['Aventura', 'Fuera de casa', '#34d399', 11.4, 0.054, -0.18],
  ['Consejo', 'No lo olvido', '#a78bfa', 12.8, 0.05, 0.22],
  ['Familia', 'En la mesa', '#f59e0b', 14.0, 0.046, -0.34],
  ['Juegos', 'Una partida más', '#2dd4bf', 15.2, 0.042, 0.15],
  ['Logro', 'Orgullo', '#f472b6', 16.4, 0.038, -0.12],
  ['Complicidad', 'Sin palabras', '#818cf8', 17.8, 0.034, 0.28],
  ['Hace años', String(new Date().getFullYear()), '#fef08a', 19.0, 0.03, -0.2],
];

/** Reemplaza cada texto entre corchetes por la anécdota real (mismo orden que arriba). */
const anecdotas: string[] = [
  'Ahí estás en el sillón de la casa con Argos encima, como si ese perro gigante siguiera creyendo que es un cachorro de bolsillo. Una de esas postales tranquilas que definen lo que es estar en casa: sin prisas, sin ruido y con el compañero más fiel que pudiste tener.',
  'Incluso frente a la laptop, entre cables, papeles y pendientes del día a día, Argos siempre encontraba la forma de colarse para acompañarte. No importaba qué tan ocupado estuvieras, ahí estaba su hocico feliz recordándote que siempre hay un momento para pausar y sonreír.',
  'Una pichanga con completos extraños donde igual le pusiste todas las ganas y concentración al balón. Así eres en la vida real: no importa si no conoces al equipo ni el terreno, tú entras a jugar en serio, te plantas firme y das la talla.',
  'Nosotros cuatro juntos en medio de la casa, con nuestras caras de siempre y sonriendo como si nada faltara. Aquí estamos mamá, Roberto, tú y yo; la familia que nos tocó, con todo y sus caos, pero siendo al final del día nuestro verdadero punto de apoyo.',
  'Tú y el pequeño Clayton posando con una sonrisa enorme frente a las luces y el escenario. Es bonito ver cómo siempre has estado ahí para compartir estos momentos con él, haciéndolo sentir acompañado y parte de cada aventura.',
  'Todos apretados dentro del carro de noche, con la luz del techo encendida y las sonrisas listas para la foto. No importa si vamos de ida, de vuelta o simplemente dando vueltas por ahí; cuando nos juntamos los hermanos siempre sale una buena anécdota que recordar',
  'Una de esas noches absurdas e inolvidables en la sala, todos armados de juguete posando como si fuéramos un escuadrón de acción mientras la tele seguía prendida de fondo. Puro caos, risas y hermandad en su estado más puro.',
  'Más allá de todo lo que estaba pasando ese día, lo primero que hicimos fue burlarnos un rato diciendo que te veías igualito a Snake de Metal gear solid V. Con la venda en la cabeza y esa postura seria en medio de la sala, te quedó perfecto el cosplay involuntario para la posteridad.',
  'Ni siquiera el primogénito se salva de tus maldades. Mientras Junior dormía profundamente envuelto en la manta de estrellas en el sillón, tú aprovechaste para inmortalizar el momento con una sonrisa burlona. Porque en esta casa nadie puede bajar la guardia ni para tomar una siesta.',
  'Las shalones, acurrucadas juntas como siempre solían estar. Aunque ya no estén aquí, y todavía duela cómo se fue la última, sé cuánto las quisiste y el espacio enorme que ocuparon en tu vida. Este rincón de la galaxia es para recordarlas con el cariño que siempre les tuviste.',
];

export const MEMORIES: MemoryItem[] = base.map(([title, dateLabel, colorHex, orbitRadius, orbitSpeed, orbitInclination], i) => ({
  id: i + 1,
  title,
  dateLabel,
  colorHex,
  orbitRadius,
  orbitSpeed,
  orbitInclination,
  initialAngle: i * 2.399963, // ángulo áureo: reparte sin solaparse
  imageSrc: `/assets/images/recuerdos/recuerdo-${String(i + 1).padStart(2, '0')}.jpeg`,
  description: anecdotas[i],
}));

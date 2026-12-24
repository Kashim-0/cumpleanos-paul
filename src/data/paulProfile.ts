import type { Achievement, MissionItem, PlayerStat } from '@/types/app';

/** Ajusta todo lo que quieras: son propuestas para que las hagas tuyas. */
export const PERFIL = {
  nombre: 'PAUL',
  clase: 'Hermano Mayor · Soporte Legendario',
  nivel: '∞',
  avatar: '/assets/images/paul-avatar.jpeg',
  habilidad: 'Aparecer justo cuando se le necesita.',
  debilidad: 'Su mamá, mi mamá. Es lo unico que nos queda.',
};

export const STATS: PlayerStat[] = [
  { key: 'paciencia', label: 'Paciencia', value: 99, color: '#22d3ee', flavorText: 'El punto que falta se lo gastó Kevin.' },
  { key: 'apoyo', label: 'Nivel de apoyo', value: 100, color: '#fbbf24', flavorText: 'Al máximo. El sistema no permite más.' },
  { key: 'consejos', label: 'Consejos épicos', value: 97, color: '#a78bfa', flavorText: 'A veces llegan sin pedirlos. Igual sirven.' },
  { key: 'humor', label: 'Carisma y humor', value: 95, color: '#fb7185', flavorText: 'Incluye chistes repetidos con orgullo.' },
  { key: 'estres', label: 'Resistencia al estrés', value: 97, color: '#34d399', flavorText: 'Sobrevivió a compartir casa con un hermano menor.' },
];

export const LOGROS: Achievement[] = [
  { id: 'l1', title: 'Guardián de la casa', rarity: 'LEGENDARIO', unlockedAt: 'Siempre', description: 'Cuidó de los suyos sin que nadie tuviera que pedirlo.' },
  { id: 'l2', title: 'Actos que definen', rarity: 'MÍTICO', unlockedAt: 'Este año', description: 'Demostró con hechos lo que otros solo prometen.' },
  { id: 'l3', title: 'Maestro del consejo', rarity: 'ÉPICO', unlockedAt: 'Este año', description: 'Dijo lo que había que oír, no lo que se quería oír.' },
  { id: 'l4', title: 'Un año más de leyenda', rarity: 'LEGENDARIO', unlockedAt: 'Hoy', description: 'Desbloqueado automáticamente al soplar las velas.' },
];

export const MISIONES: MissionItem[] = [
  { id: 'm1', codename: 'OPERACIÓN BAÑO', title: '[Un trabajo juntos]', imageSrc: '/assets/images/misiones/mision-01.jpeg', summary: 'Aquí están tú y Roberto metiéndole el hombro para levantar el baño de nuestra madre. Incluso en esos días en los que andabas angustiado y sin generar dinero, nunca dejaste de buscar la manera de apoyar en casa y poner el cuerpo donde hacía falta. Esta foto es la prueba exacta de que cuando se trata de la familia, tú siempre dices presente sin importar lo difícil que esté la situación.' },
  { id: 'm2', codename: 'JEFE FINAL', title: '[Una etapa difícil superada]', imageSrc: '/assets/images/misiones/mision-02.jpeg', summary: 'Tú y Palomino completamente rendidos en los sillones, una de esas escenas clásicas de una amistad que lleva toda la vida. Él te ha acompañado desde que tengo memoria y es de las pocas personas de fuera que conozco que realmente valen la pena y son agradables de verdad. Si algo queda claro con esta foto, es que sabes elegir muy bien a tus amigos.' },
  { id: 'm3', codename: 'BONUS STAGE', title: '[Un momento divertido]', imageSrc: '/assets/images/misiones/mision-03.jpeg', summary: 'El proceso de la gloriosa máscara de búho. Todavía recuerdo la emoción y la idea tan clara que tenías mientras la ibas armando paso a paso; fue increíble ver cómo tomaba forma hasta convertirse, sin duda, en tu mejor obra de arte manual. Fue un gusto poder presenciar de cerca cómo hacías realidad algo que te ilusionaba tanto.' },
];

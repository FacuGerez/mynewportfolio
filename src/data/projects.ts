/**
 * Los repositorios se traen de la API de GitHub. Este archivo solo los completa:
 * GitHub no tiene título "lindo" y casi ningún repo tiene descripción cargada.
 *
 * - Un repo nuevo aparece solo en el sitio, aunque no esté acá.
 * - `featured` lo pone primero y lo muestra en la home.
 * - Si la API falla durante el build, el sitio usa esta lista como respaldo.
 */
export interface ProjectOverride {
	title: string;
	description: string;
	tags?: string[];
	language?: string;
	featured?: boolean;
	/** Reemplaza al sitio web cargado en el repositorio de GitHub */
	demo?: string;
}

export const projectOverrides: Record<string, ProjectOverride> = {
	'Tp-Duck-Game-7': {
		title: 'Duck Game',
		description: 'Juego multijugador cliente-servidor inspirado en Duck Game, con editor de niveles. Hecho en equipo.',
		tags: ['SDL2', 'Qt', 'Sockets'],
		language: 'C++',
		featured: true,
	},
	sisop_filesystem: {
		title: 'Sistema de archivos',
		description: 'Sistema de archivos sobre FUSE con inodos, directorios, permisos y persistencia en disco.',
		tags: ['FUSE', 'Linux', 'Docker'],
		language: 'C',
		featured: true,
	},
	bdd_tp: {
		title: 'CRUD SQL + NoSQL',
		description: 'Aplicación web full stack que opera sobre una base relacional y una documental desde la misma API.',
		tags: ['Flask', 'Astro', 'React', 'SQLite', 'MongoDB'],
		language: 'Python',
		featured: true,
	},
	mynewportfolio: {
		title: 'Este portfolio',
		description: 'El sitio que estás viendo: páginas estáticas y proyectos sincronizados con la API de GitHub.',
		tags: ['Astro', 'React', 'Vercel'],
		language: 'Astro',
		demo: 'https://my-portfolio-lime-pi-27.vercel.app',
	},
	sisop_shell: {
		title: 'Shell de Unix',
		description: 'Intérprete de comandos con pipes, redirecciones, variables de entorno y procesos en segundo plano.',
		tags: ['Linux', 'Procesos'],
		language: 'C',
	},
	sisop_scheduler: {
		title: 'Planificador de procesos',
		description: 'Cambio de contexto y planificación round-robin y por prioridades en un kernel educativo.',
		tags: ['Kernel', 'Scheduling'],
		language: 'C',
	},
	taller_threads: {
		title: 'Servidor multicliente',
		description: 'Servidor concurrente para varios jugadores, con hilos, colas protegidas y un protocolo propio.',
		tags: ['Threads', 'Sockets'],
		language: 'C++',
	},
	taller_sockets: {
		title: 'Cliente-servidor con sockets',
		description: 'Comunicación entre un cliente y un servidor por TCP, con un protocolo propio.',
		tags: ['Sockets', 'TCP'],
		language: 'C++',
	},
	java_calendar: {
		title: 'Calendario de escritorio',
		description: 'Calendario con eventos, tareas, repeticiones y alarmas, y vistas diaria, semanal y mensual.',
		tags: ['JavaFX', 'POO'],
		language: 'Java',
	},
	TPG_Analisis_info: {
		title: 'API de soporte',
		description: 'API REST para gestionar productos, versiones, clientes, tickets y asignaciones. Hecha en equipo.',
		tags: ['FastAPI', 'SQLAlchemy'],
		language: 'Python',
	},
	turnos: {
		title: 'Reserva de turnos',
		description: 'Aplicación web para publicar eventos y reservar turnos, con usuarios y calendario.',
		tags: ['Ruby on Rails', 'SQLite'],
		language: 'Ruby',
	},
	modelacionNumerica: {
		title: 'Simulación de una inundación',
		description: 'Métodos numéricos para resolver ecuaciones diferenciales y dimensionar una bomba de desagote.',
		tags: ['Métodos numéricos'],
		language: 'Python',
	},
	Tda1: {
		title: 'Algoritmos',
		description: 'División y conquista, y triangulación mínima de polígonos con programación dinámica.',
		tags: ['Algoritmos'],
		language: 'Python',
	},
};

/** Repos públicos que no se muestran: perfil, apuntes y ejercicios. Sacalos de acá para verlos. */
export const hiddenRepos = [
	'FacuGerez',
	'Apunte_redes',
	'FullStackOpen',
	'recaps_taller',
	'Clases_juana_programacion',
];

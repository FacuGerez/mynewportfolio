import type { Text } from '../i18n';

/**
 * Los repositorios se traen de la API de GitHub. Este archivo solo los completa:
 * GitHub no tiene título "lindo" y casi ningún repo tiene descripción cargada.
 *
 * - Un repo nuevo aparece solo en el sitio, aunque no esté acá.
 * - `featured` lo pone primero y lo muestra en la home.
 * - Si la API falla durante el build, el sitio usa esta lista como respaldo.
 */
export interface ProjectOverride {
	title: Text;
	description: Text;
	tags?: string[];
	language?: string;
	featured?: boolean;
	/** Reemplaza al sitio web cargado en el repositorio de GitHub */
	demo?: string;
}

export const projectOverrides: Record<string, ProjectOverride> = {
	'Tp-Duck-Game-7': {
		title: { es: 'Duck Game', en: 'Duck Game' },
		description: {
			es: 'Juego multijugador cliente-servidor inspirado en Duck Game, con editor de niveles. Hecho en equipo.',
			en: 'Client-server multiplayer game inspired by Duck Game, with a level editor. Built in a team.',
		},
		tags: ['SDL2', 'Qt', 'Sockets'],
		language: 'C++',
		featured: true,
	},
	sisop_filesystem: {
		title: { es: 'Sistema de archivos', en: 'File system' },
		description: {
			es: 'Sistema de archivos sobre FUSE con inodos, directorios, permisos y persistencia en disco.',
			en: 'FUSE file system with inodes, directories, permissions and on-disk persistence.',
		},
		tags: ['FUSE', 'Linux', 'Docker'],
		language: 'C',
		featured: true,
	},
	bdd_tp: {
		title: { es: 'CRUD SQL + NoSQL', en: 'SQL + NoSQL CRUD' },
		description: {
			es: 'Aplicación web full stack que opera sobre una base relacional y una documental desde la misma API.',
			en: 'Full stack web app that works with a relational and a document database through the same API.',
		},
		tags: ['Flask', 'Astro', 'React', 'SQLite', 'MongoDB'],
		language: 'Python',
		featured: true,
	},
	mynewportfolio: {
		title: { es: 'Este portfolio', en: 'This portfolio' },
		description: {
			es: 'El sitio que estás viendo: páginas estáticas y proyectos sincronizados con la API de GitHub.',
			en: 'The site you are looking at: static pages and projects synced with the GitHub API.',
		},
		tags: ['Astro', 'React', 'Vercel'],
		language: 'Astro',
		demo: 'https://my-portfolio-lime-pi-27.vercel.app',
	},
	sisop_shell: {
		title: { es: 'Shell de Unix', en: 'Unix shell' },
		description: {
			es: 'Intérprete de comandos con pipes, redirecciones, variables de entorno y procesos en segundo plano.',
			en: 'Command interpreter with pipes, redirections, environment variables and background processes.',
		},
		tags: ['Linux', 'Unix'],
		language: 'C',
	},
	sisop_scheduler: {
		title: { es: 'Planificador de procesos', en: 'Process scheduler' },
		description: {
			es: 'Cambio de contexto y planificación round-robin y por prioridades en un kernel educativo.',
			en: 'Context switching plus round-robin and priority scheduling in a teaching kernel.',
		},
		tags: ['Kernel', 'Scheduling'],
		language: 'C',
	},
	taller_threads: {
		title: { es: 'Servidor multicliente', en: 'Multi-client server' },
		description: {
			es: 'Servidor concurrente para varios jugadores, con hilos, colas protegidas y un protocolo propio.',
			en: 'Concurrent server for several players, with threads, protected queues and a custom protocol.',
		},
		tags: ['Threads', 'Sockets'],
		language: 'C++',
	},
	taller_sockets: {
		title: { es: 'Cliente-servidor con sockets', en: 'Client-server with sockets' },
		description: {
			es: 'Comunicación entre un cliente y un servidor por TCP, con un protocolo propio.',
			en: 'Communication between a client and a server over TCP, with a custom protocol.',
		},
		tags: ['Sockets', 'TCP'],
		language: 'C++',
	},
	java_calendar: {
		title: { es: 'Calendario de escritorio', en: 'Desktop calendar' },
		description: {
			es: 'Calendario con eventos, tareas, repeticiones y alarmas, y vistas diaria, semanal y mensual.',
			en: 'Calendar with events, tasks, repetitions and alarms, plus daily, weekly and monthly views.',
		},
		tags: ['JavaFX', 'Maven'],
		language: 'Java',
	},
	TPG_Analisis_info: {
		title: { es: 'API de soporte', en: 'Support API' },
		description: {
			es: 'API REST para gestionar productos, versiones, clientes, tickets y asignaciones. Hecha en equipo.',
			en: 'REST API to manage products, versions, customers, tickets and assignments. Built in a team.',
		},
		tags: ['FastAPI', 'SQLAlchemy'],
		language: 'Python',
	},
	turnos: {
		title: { es: 'Reserva de turnos', en: 'Appointment booking' },
		description: {
			es: 'Aplicación web para publicar eventos y reservar turnos, con usuarios y calendario.',
			en: 'Web app to publish events and book appointments, with users and a calendar.',
		},
		tags: ['Ruby on Rails', 'SQLite'],
		language: 'Ruby',
	},
	modelacionNumerica: {
		title: { es: 'Simulación de una inundación', en: 'Flood simulation' },
		description: {
			es: 'Métodos numéricos para resolver ecuaciones diferenciales y dimensionar una bomba de desagote.',
			en: 'Numerical methods to solve differential equations and size a drainage pump.',
		},
		tags: ['Runge-Kutta'],
		language: 'Python',
	},
	Tda1: {
		title: { es: 'Algoritmos', en: 'Algorithms' },
		description: {
			es: 'División y conquista, y triangulación mínima de polígonos con programación dinámica.',
			en: 'Divide and conquer, and minimum polygon triangulation with dynamic programming.',
		},
		tags: ['Mergesort'],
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

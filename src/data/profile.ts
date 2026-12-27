/**
 * Todo el contenido personal del sitio sale de acá.
 * Editá este archivo para cambiar textos, links o experiencia.
 */

export interface Job {
	role: string;
	company: string;
	/** Texto libre, por ejemplo "Mar 2025 – Hoy" */
	period: string;
	description: string;
	stack?: string[];
}

export interface AcademicWork {
	/** Nombre exacto del repositorio en GitHub */
	repo: string;
	title: string;
	period: string;
	description: string;
}

export const profile = {
	name: 'Facundo Gerez',
	role: 'Desarrollador Full Stack',
	location: 'Buenos Aires, Argentina',
	githubUser: 'FacuGerez',
	tagline:
		'Hago aplicaciones web de punta a punta y me gusta entender qué pasa por debajo: de la interfaz al sistema operativo.',
	about: [
		'Soy Facu, desarrollador Full Stack de Buenos Aires, Argentina.',
		'Hoy mi especialidad es TypeScript, y Java con Spring Boot en el backend. También manejo JavaScript, React, Python, C, C++ y C#.',
		'Muchos de mis proyectos públicos son trabajos de la Facultad de Ingeniería de la UBA: un juego multijugador en C++, una shell, un sistema de archivos y varias aplicaciones web. La mayoría los hice en equipo.',
	],
	skills: [
		{ group: 'Lenguajes', items: ['TypeScript', 'Java', 'JavaScript', 'Python', 'C', 'C++', 'C#'] },
		{ group: 'Web', items: ['Spring Boot', 'React', 'Astro', 'Flask', 'FastAPI', 'Ruby on Rails'] },
		{ group: 'Datos', items: ['SQLite', 'MongoDB', 'SQLAlchemy'] },
		{ group: 'Herramientas', items: ['Git', 'Docker', 'Linux', 'CMake'] },
	],
	links: {
		github: 'https://github.com/FacuGerez',
		linkedin: 'https://www.linkedin.com/in/facu-gerez-dev',
		email: 'facundogerezuba@gmail.com',
		/** Poné el PDF en public/ y su ruta acá ('/cv.pdf'). Con null, el ícono no se muestra. */
		cv: null as string | null,
	},
};

/**
 * Experiencia laboral. Mientras esté vacío, la sección no aparece en el sitio.
 * Ejemplo:
 * { role: 'Frontend Developer', company: 'Empresa', period: 'Mar 2025 – Hoy',
 *   description: 'Qué hiciste y qué resultado tuvo.', stack: ['React', 'TypeScript'] },
 */
export const jobs: Job[] = [];

export const academicWork: AcademicWork[] = [
	{
		repo: 'sisop_filesystem',
		title: 'Sistema de archivos con FUSE',
		period: '2025',
		description: 'Diseño de la estructura de inodos y directorios, operaciones de archivos y persistencia en disco.',
	},
	{
		repo: 'sisop_scheduler',
		title: 'Planificador de procesos',
		period: '2025',
		description: 'Planificación round-robin y por prioridades en un kernel educativo. Trabajé en la parte de prioridades.',
	},
	{
		repo: 'sisop_shell',
		title: 'Shell de Unix',
		period: '2025',
		description: 'Intérprete de comandos en C. Me ocupé de los pipes simples y múltiples y de la expansión de variables.',
	},
	{
		repo: 'Tp-Duck-Game-7',
		title: 'Duck Game multijugador',
		period: '2024',
		description: 'Juego cliente-servidor en C++ hecho entre cuatro, con SDL2 para el juego y Qt para las ventanas.',
	},
	{
		repo: 'TPG_Analisis_info',
		title: 'API de tickets de soporte',
		period: '2023',
		description: 'Backend en FastAPI para productos, clientes y tickets, desarrollado en un equipo de cuatro.',
	},
];

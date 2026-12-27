import type { Text } from '../i18n';

/**
 * Todo el contenido personal del sitio sale de acá, en español (es) e inglés (en).
 * Los textos de la interfaz (botones, títulos de sección) están en src/i18n.ts.
 */

export interface Job {
	role: Text;
	company: string;
	period: Text;
	description: Text;
	stack: string[];
}

export interface AcademicWork {
	/** Nombre exacto del repositorio en GitHub */
	repo: string;
	title: Text;
	period: string;
	description: Text;
}

export const profile = {
	name: 'Facundo Gerez',
	role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' } as Text,
	location: 'Buenos Aires, Argentina',
	githubUser: 'FacuGerez',
	tagline: {
		es: 'Hago aplicaciones web de punta a punta con TypeScript y Java con Spring Boot, e integro agentes de IA en mi forma de trabajar.',
		en: 'I build end-to-end web applications with TypeScript and Java with Spring Boot, and I integrate AI agents into the way I work.',
	} as Text,
	/** Se muestra en la tarjeta "Sobre mí" de la home */
	summary: {
		es: 'Hoy mi especialidad es TypeScript, y Java con Spring Boot en el backend. También manejo JavaScript, React, Python, C, C++ y C#.',
		en: 'Today I specialize in TypeScript, and in Java with Spring Boot on the backend. I also work with JavaScript, React, Python, C, C++ and C#.',
	} as Text,
	about: [
		{
			es: 'Soy Facu, desarrollador Full Stack de Buenos Aires, Argentina. Trabajo en Primary y estudio Ingeniería en Informática en la Universidad de Buenos Aires.',
			en: "I'm Facu, a Full Stack Developer from Buenos Aires, Argentina. I work at Primary and study Informatics Engineering at the University of Buenos Aires.",
		},
		{
			es: 'Hoy mi especialidad es TypeScript, y Java con Spring Boot en el backend. También manejo JavaScript, React, Python, C, C++ y C#.',
			en: 'Today I specialize in TypeScript, and in Java with Spring Boot on the backend. I also work with JavaScript, React, Python, C, C++ and C#.',
		},
		{
			es: 'Muchos de mis proyectos públicos son trabajos de la facultad: un juego multijugador en C++, una shell, un sistema de archivos y varias aplicaciones web. La mayoría los hice en equipo.',
			en: 'Many of my public projects are university work: a multiplayer game in C++, a shell, a file system and several web applications. I built most of them in a team.',
		},
	] as Text[],
	strengths: [
		{
			title: { es: 'Agentes de IA', en: 'AI agents' },
			description: {
				es: 'Innovo de forma constante e integro agentes en el desarrollo.',
				en: 'I keep innovating and integrating agents into development.',
			},
		},
		{
			title: { es: 'Buenas prácticas', en: 'Best practices' },
			description: {
				es: 'Aplico estándares conocidos, como el paginado, para que el código escale y se entienda.',
				en: 'I apply well-known standards, such as pagination, so the code scales and stays easy to follow.',
			},
		},
		{
			title: { es: 'Microservicios', en: 'Microservices' },
			description: {
				es: 'Conecto servicios entre sí cuidando el rendimiento.',
				en: 'I connect services to each other with performance in mind.',
			},
		},
	] as { title: Text; description: Text }[],
	skills: [
		{ group: { es: 'Lenguajes', en: 'Languages' }, items: ['TypeScript', 'Java', 'JavaScript', 'Python', 'C', 'C++', 'C#'] },
		{ group: { es: 'Frontend', en: 'Frontend' }, items: ['React', 'Next.js', 'Astro', 'DevExtreme', 'Bootstrap', 'Tailwind CSS'] },
		{ group: { es: 'Backend', en: 'Backend' }, items: ['Spring Boot', 'NestJS', 'FastAPI', 'Flask', 'Django', 'Ruby on Rails', 'JasperReports'] },
		{ group: { es: 'Datos', en: 'Data' }, items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB'] },
		{ group: { es: 'Herramientas', en: 'Tools' }, items: ['Git', 'Docker', 'Linux'] },
	] as { group: Text; items: string[] }[],
	links: {
		github: 'https://github.com/FacuGerez',
		linkedin: 'https://www.linkedin.com/in/facu-gerez-dev',
		email: 'facundogerezuba@gmail.com',
		whatsapp: 'https://wa.me/5491136539260',
		/** Links públicos de Drive (solo lectura). Para actualizar un CV sin cambiar el link, subí una versión nueva del mismo archivo. Con null, el ícono no se muestra. */
		cv: {
			es: 'https://drive.google.com/file/d/1GXQInugOLGc23QkFglxrzbLcB1m272He/view',
			en: 'https://drive.google.com/file/d/11DfobwJcAq9BYSZP_iRKBGjFhJluZMjV/view',
		} as Record<'es' | 'en', string | null>,
	},
};

/** Experiencia laboral, de la más reciente a la más vieja. */
export const jobs: Job[] = [
	{
		role: { es: 'Desarrollador Full Stack Junior', en: 'Junior Full Stack Developer' },
		company: 'Primary (A3 Mercados)',
		period: { es: 'Oct 2026 – Hoy', en: 'Oct 2026 – Present' },
		description: {
			es: 'Desarrollo full stack con React en el frontend y Java con Spring Boot en el backend.',
			en: 'Full stack development with React on the frontend and Java with Spring Boot on the backend.',
		},
		stack: ['React', 'DevExtreme', 'Bootstrap', 'Java', 'Spring Boot', 'JasperReports'],
	},
	{
		role: { es: 'Desarrollador Full Stack Junior', en: 'Junior Full Stack Developer' },
		company: 'Lumina Américas',
		period: { es: 'Sep 2025 – Sep 2026', en: 'Sep 2025 – Sep 2026' },
		description: {
			es: 'Desarrollo de aplicaciones web y reportes con React, Java y Spring Boot.',
			en: 'Development of web applications and reports with React, Java and Spring Boot.',
		},
		stack: ['React', 'DevExtreme', 'Bootstrap', 'Java', 'Spring Boot', 'JasperReports'],
	},
	{
		role: { es: 'Profesor de programación freelance', en: 'Freelance programming instructor' },
		company: 'Coding Giants',
		period: { es: 'Ago 2024 – Sep 2025', en: 'Aug 2024 – Sep 2025' },
		description: {
			es: 'Trabajo temporal: clases de programación para chicos de 6 a 18 años, con bloques para los más chicos y Python o C# para los más grandes.',
			en: 'Temporary job: programming lessons for students aged 6 to 18, with block-based tools for the youngest and Python or C# for the oldest.',
		},
		stack: ['Python', 'C#', 'Unity', 'Scratch'],
	},
];

export const education = {
	title: { es: 'Ingeniería en Informática', en: 'Informatics Engineering' } as Text,
	school: { es: 'Facultad de Ingeniería, Universidad de Buenos Aires', en: 'School of Engineering, University of Buenos Aires' } as Text,
	period: { es: 'Mar 2021 – Hoy', en: 'Mar 2021 – Present' } as Text,
	description: { es: 'Graduación prevista en 2027.', en: 'Expected graduation in 2027.' } as Text,
};

export const academicWork: AcademicWork[] = [
	{
		repo: 'sisop_filesystem',
		title: { es: 'Sistema de archivos con FUSE', en: 'FUSE file system' },
		period: '2025',
		description: {
			es: 'Diseño de la estructura de inodos y directorios, operaciones de archivos y persistencia en disco.',
			en: 'Design of the inode and directory structure, file operations and on-disk persistence.',
		},
	},
	{
		repo: 'sisop_scheduler',
		title: { es: 'Planificador de procesos', en: 'Process scheduler' },
		period: '2025',
		description: {
			es: 'Planificación round-robin y por prioridades en un kernel educativo. Trabajé en la parte de prioridades.',
			en: 'Round-robin and priority scheduling in a teaching kernel. I worked on the priority scheduler.',
		},
	},
	{
		repo: 'sisop_shell',
		title: { es: 'Shell de Unix', en: 'Unix shell' },
		period: '2025',
		description: {
			es: 'Intérprete de comandos en C. Me ocupé de los pipes simples y múltiples y de la expansión de variables.',
			en: 'Command interpreter in C. I handled single and multiple pipes and variable expansion.',
		},
	},
	{
		repo: 'Tp-Duck-Game-7',
		title: { es: 'Duck Game multijugador', en: 'Multiplayer Duck Game' },
		period: '2024',
		description: {
			es: 'Juego cliente-servidor en C++ hecho entre cuatro, con SDL2 para el juego y Qt para las ventanas.',
			en: 'Client-server game in C++ built by a team of four, with SDL2 for the game and Qt for the windows.',
		},
	},
	{
		repo: 'TPG_Analisis_info',
		title: { es: 'API de tickets de soporte', en: 'Support ticket API' },
		period: '2023',
		description: {
			es: 'Backend en FastAPI para productos, clientes y tickets, desarrollado en un equipo de cuatro.',
			en: 'FastAPI backend for products, customers and tickets, developed by a team of four.',
		},
	},
];

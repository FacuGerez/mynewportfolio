import { useEffect, useState } from 'react';
import { fetchProjects, type Project } from '../lib/github';
import { ui, type Lang } from '../i18n';
import styles from './ProjectsGrid.module.css';

const CACHE_KEY = 'github-projects-v2';
const CACHE_TIME = 10 * 60 * 1000;

const LANGUAGE_COLORS: Record<string, string> = {
	Astro: '#ff5a03',
	C: '#8a8a8a',
	'C++': '#f34b7d',
	'C#': '#178600',
	CSS: '#663399',
	HTML: '#e34c26',
	Java: '#b07219',
	JavaScript: '#f1e05a',
	Python: '#3572a5',
	Ruby: '#cc342d',
	TypeScript: '#3178c6',
};

// Zona fija para que el HTML del build y el del navegador coincidan
const dateOptions = { month: 'long', year: 'numeric', timeZone: 'UTC' } as const;
const dateFormats = {
	es: new Intl.DateTimeFormat('es-AR', dateOptions),
	en: new Intl.DateTimeFormat('en-US', dateOptions),
};

/** Sin token, GitHub permite 60 consultas por hora por IP: guardamos la respuesta un rato. */
async function loadProjects(): Promise<Project[]> {
	try {
		const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null');
		if (cached && Date.now() - cached.time < CACHE_TIME) return cached.projects;
	} catch {
		// Caché ilegible o almacenamiento bloqueado: consultamos igual
	}
	const projects = await fetchProjects();
	try {
		sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), projects }));
	} catch {
		// Sin almacenamiento la página funciona igual
	}
	return projects;
}

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
	const t = ui[lang];
	const title = project.title[lang];
	return (
		<li className={`card ${styles.card}`}>
			<h2>{title}</h2>
			{project.description && <p className="muted">{project.description[lang]}</p>}
			{project.tags.length > 0 && (
				<ul className="tags" aria-label={t.technologies}>
					{project.tags.map((tag) => <li key={tag}>{tag}</li>)}
				</ul>
			)}
			<div className={styles.footer}>
				<p className={styles.meta}>
					{project.language && (
						<span>
							<i className={styles.dot} style={{ background: LANGUAGE_COLORS[project.language] ?? 'var(--accent)' }} />
							{project.language}
						</span>
					)}
					{project.stars > 0 && <span title={t.stars}>★ {project.stars}</span>}
					{project.updatedAt && <span className="muted" title={t.updated}>{dateFormats[lang].format(new Date(project.updatedAt))}</span>}
				</p>
				<p className={styles.links}>
					<a href={project.url} target="_blank" rel="noopener" aria-label={`${t.codeOf} ${title}`}>{t.code}</a>
					{project.demo && (
						<a href={project.demo} target="_blank" rel="noopener" aria-label={`${t.demoOf} ${title}`}>{t.demo}</a>
					)}
				</p>
			</div>
		</li>
	);
}

/** Muestra los proyectos del build y los actualiza desde GitHub al cargar la página. */
export default function ProjectsGrid({ initialProjects, lang }: { initialProjects: Project[]; lang: Lang }) {
	const t = ui[lang];
	const [projects, setProjects] = useState(initialProjects);
	const [language, setLanguage] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		loadProjects()
			.then((fresh) => active && fresh.length > 0 && setProjects(fresh))
			// Si GitHub no responde, quedan los datos del build
			.catch((error) => console.warn('No se pudieron actualizar los proyectos:', error));
		return () => {
			active = false;
		};
	}, []);

	const languages = [...new Set(projects.flatMap((project) => project.language ?? []))].sort();
	const selected = language && languages.includes(language) ? language : null;
	const visible = selected ? projects.filter((project) => project.language === selected) : projects;

	return (
		<>
			<div className={styles.filters} role="group" aria-label={t.filter}>
				<button className="pill" type="button" aria-pressed={!selected} onClick={() => setLanguage(null)}>
					{t.all}
				</button>
				{languages.map((name) => (
					<button key={name} className="pill" type="button" aria-pressed={selected === name} onClick={() => setLanguage(name)}>
						{name}
					</button>
				))}
			</div>
			<p className={`muted ${styles.count}`} role="status">
				{visible.length} {visible.length === 1 ? t.projectOne : t.projectMany}
			</p>
			<ul className={styles.grid}>
				{visible.map((project) => <ProjectCard key={project.name} project={project} lang={lang} />)}
			</ul>
		</>
	);
}

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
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

const GithubMark = () => (
	<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
		<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
	</svg>
);

const ExternalArrow = () => (
	<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M7 17 17 7M8 7h9v9" />
	</svg>
);

/** Nombre válido para view-transition-name a partir del nombre del repo */
const transitionName = (name: string) => `project-${name.replace(/[^a-zA-Z0-9_-]/g, '-')}`;

/** Cambia el filtro con una transición suave si el navegador la soporta y la persona no pidió reducir el movimiento. */
function withTransition(update: () => void) {
	const doc = document as Document & { startViewTransition?: (callback: () => void) => unknown };
	if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
		update();
		return;
	}
	doc.startViewTransition(() => flushSync(update));
}

function ProjectCard({ project, lang, featured = false, Heading = 'h2' }: { project: Project; lang: Lang; featured?: boolean; Heading?: 'h2' | 'h3' }) {
	const t = ui[lang];
	const title = project.title[lang];
	return (
		<li className={`card reveal ${styles.card} ${featured ? styles.featured : ''}`} style={{ viewTransitionName: transitionName(project.name) }}>
			<Heading className={styles.title}>{title}</Heading>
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
					<a className="pill" href={project.url} target="_blank" rel="noopener" aria-label={`${t.codeOf} ${title} ${t.newTab}`}>
						<GithubMark /> {t.code}
					</a>
					{project.demo && (
						<a className="pill" href={project.demo} target="_blank" rel="noopener" aria-label={`${t.demoOf} ${title} ${t.newTab}`}>
							{t.demo} <ExternalArrow />
						</a>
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
	// Sin filtro, los destacados van arriba y más grandes; con un filtro, todos en la misma grilla
	const featured = selected ? [] : visible.filter((project) => project.featured);
	const rest = selected ? visible : visible.filter((project) => !project.featured);

	return (
		<>
			<div className={styles.filters} role="group" aria-label={t.filter}>
				<button className="pill" type="button" aria-pressed={!selected} onClick={() => withTransition(() => setLanguage(null))}>
					{t.all}
				</button>
				{languages.map((name) => (
					<button key={name} className="pill" type="button" aria-pressed={selected === name} onClick={() => withTransition(() => setLanguage(name))}>
						{name}
					</button>
				))}
			</div>
			<p className={`muted ${styles.count}`} role="status">
				{visible.length} {visible.length === 1 ? t.projectOne : t.projectMany}
			</p>
			{featured.length > 0 ? (
				<>
					<section className={styles.block} aria-labelledby="destacados">
						<h2 id="destacados" className={styles.section}>{t.featuredTitle}</h2>
						<ul className={`${styles.grid} ${styles.featuredGrid}`}>
							{featured.map((project) => <ProjectCard key={project.name} project={project} lang={lang} featured Heading="h3" />)}
						</ul>
					</section>
					{rest.length > 0 && (
						<section className={styles.block} aria-labelledby="mas-proyectos">
							<h2 id="mas-proyectos" className={styles.section}>{t.moreProjects}</h2>
							<ul className={styles.grid}>
								{rest.map((project) => <ProjectCard key={project.name} project={project} lang={lang} Heading="h3" />)}
							</ul>
						</section>
					)}
				</>
			) : (
				<ul className={styles.grid}>
					{visible.map((project) => <ProjectCard key={project.name} project={project} lang={lang} />)}
				</ul>
			)}
		</>
	);
}

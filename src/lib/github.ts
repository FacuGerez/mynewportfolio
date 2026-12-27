import type { Text } from '../i18n';
import { profile } from '../data/profile';
import { hiddenRepos, projectOverrides } from '../data/projects';

/** Campos que usamos de GET /users/{username}/repos */
interface GithubRepo {
	name: string;
	description: string | null;
	html_url: string;
	homepage: string | null;
	language: string | null;
	topics?: string[];
	stargazers_count: number;
	fork: boolean;
	private: boolean;
	pushed_at: string | null;
}

export interface Project {
	name: string;
	title: Text;
	description: Text | null;
	url: string;
	demo: string | null;
	language: string | null;
	tags: string[];
	stars: number;
	updatedAt: string | null;
	featured: boolean;
}

function toProject(repo: GithubRepo): Project {
	const override = projectOverrides[repo.name];
	const name = repo.name.replace(/[-_]+/g, ' ');
	const demo = override?.demo ?? repo.homepage;
	return {
		name: repo.name,
		title: override?.title ?? { es: name, en: name },
		description: override?.description ?? (repo.description ? { es: repo.description, en: repo.description } : null),
		url: repo.html_url,
		// "homepage" es texto libre en GitHub: solo aceptamos URLs web
		demo: demo && /^https?:\/\//.test(demo) ? demo : null,
		language: repo.language ?? override?.language ?? null,
		tags: override?.tags ?? repo.topics ?? [],
		stars: repo.stargazers_count,
		updatedAt: repo.pushed_at,
		featured: override?.featured ?? false,
	};
}

function sortProjects(projects: Project[]): Project[] {
	return projects.sort(
		(a, b) =>
			Number(b.featured) - Number(a.featured) || (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''),
	);
}

/** Corre en el build (con token opcional) y en el navegador (siempre sin token). */
export async function fetchProjects(token?: string): Promise<Project[]> {
	const repos: GithubRepo[] = [];
	for (let page = 1; ; page++) {
		const response = await fetch(
			`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed&page=${page}`,
			{
				headers: {
					Accept: 'application/vnd.github+json',
					...(token ? { Authorization: `Bearer ${token}` } : {}),
				},
				signal: AbortSignal.timeout(8000),
			},
		);
		if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);
		const batch: GithubRepo[] = await response.json();
		repos.push(...batch);
		if (batch.length < 100) break;
	}
	return sortProjects(
		repos.filter((repo) => !repo.fork && !repo.private && !hiddenRepos.includes(repo.name)).map(toProject),
	);
}

/** Lista local para cuando GitHub no responde. */
export function fallbackProjects(): Project[] {
	return sortProjects(
		Object.entries(projectOverrides).map(([name, override]) => ({
			name,
			title: override.title,
			description: override.description,
			url: `${profile.links.github}/${name}`,
			demo: override.demo ?? null,
			language: override.language ?? null,
			tags: override.tags ?? [],
			stars: 0,
			updatedAt: null,
			featured: override.featured ?? false,
		})),
	);
}

import { fallbackProjects, fetchProjects, type Project } from './github';

let cached: Promise<Project[]> | undefined;

/** Solo para archivos .astro: una única consulta a GitHub por build, compartida entre páginas. */
export function getProjects(): Promise<Project[]> {
	cached ??= fetchProjects(import.meta.env.GITHUB_TOKEN).catch((error) => {
		console.warn(`[github] ${error.message}. Uso la lista local de src/data/projects.ts.`);
		return fallbackProjects();
	});
	return cached;
}

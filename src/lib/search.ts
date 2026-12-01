/** Normaliza texto para buscar: minúsculas, sin tildes y espacios colapsados. */
export function normalizeSearch(text: string) {
	return text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/\s+/g, ' ')
		.trim();
}

/** Palabras de la consulta; todas deben aparecer (búsqueda AND). */
export function searchTokens(query: string) {
	return normalizeSearch(query).split(' ').filter(Boolean);
}

// ABOUTME: Formats page frontmatter metadata for the article header in Starlight.
// ABOUTME: Keeps status emoji, author label, and date rendering logic small, predictable, and testable.

const STATUS_EMOJI = {
	seed: '🌱',
	growing: '🌿',
	evergreen: '🌳',
};

/**
 * @param {string | undefined} status
 * @returns {string}
 */
export function getStatusEmoji(status) {
	return STATUS_EMOJI[status] ?? '';
}

/**
 * @param {Date | undefined} value
 * @returns {string | null}
 */
export function formatPageDate(value) {
	if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
		return null;
	}

	const year = value.getUTCFullYear();
	const month = String(value.getUTCMonth() + 1).padStart(2, '0');
	const day = String(value.getUTCDate()).padStart(2, '0');

	return `${year}-${month}-${day}`;
}

/**
 * @template T
 * @param {{ date?: T; updated?: T }} data
 * @returns {T | undefined}
 */
export function getLastModified(data) {
	return data.updated ?? data.date;
}

/**
 * @param {{ status?: string; date?: Date; updated?: Date; author?: 'ai' | 'human' }} data
 * @returns {Array<{ label: string; value: string }>}
 */
export function getPageMetadata(data) {
	const metadata = [];

	if (data.status) {
		const emoji = getStatusEmoji(data.status);
		metadata.push({ label: 'status', value: `${emoji} ${data.status}` });
	}

	if (data.author === 'ai') {
		metadata.push({ label: 'author', value: '🤖 AI draft' });
	}

	const formattedDate = formatPageDate(data.date);

	if (formattedDate) {
		metadata.push({ label: 'date', value: formattedDate });
	}

	const formattedUpdate = formatPageDate(data.updated);

	if (formattedUpdate) {
		metadata.push({ label: 'updated', value: formattedUpdate });
	}

	return metadata;
}

export const AVATAR_BASE_URL = 'https://www.velomobilforum.de/forum/data/avatars';
export const AVATAR_SIZES = ['s', 'm', 'l', 'o', 'h'];

const DEFAULT_AVATAR_SIZE = 'm';

export function avatarUrl(uid, size = DEFAULT_AVATAR_SIZE) {
	const id = String(uid == null ? '' : uid).trim();
	if (!/^[1-9]\d*$/.test(id))
		return null;
	if (!AVATAR_SIZES.includes(size))
		return null;

	const numericId = Number(id);
	if (!Number.isSafeInteger(numericId))
		return null;

	return `${AVATAR_BASE_URL}/${size}/${Math.floor(numericId / 1000)}/${id}.jpg`;
}

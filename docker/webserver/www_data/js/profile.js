export const FORUM_PROFILE_BASE_URL = 'https://www.velomobilforum.de/forum/index.php?members/';

export function forumProfileUrl(uid) {
	const id = String(uid == null ? '' : uid).trim();
	if (!/^[1-9]\d*$/.test(id))
		return null;

	const numericId = Number(id);
	if (!Number.isSafeInteger(numericId))
		return null;

	return `${FORUM_PROFILE_BASE_URL}${id}/`;
}

import test from 'node:test';
import assert from 'node:assert/strict';

import {
	FORUM_PROFILE_BASE_URL,
	forumProfileUrl,
} from '../../docker/webserver/www_data/js/profile.js';

test('forumProfileUrl builds the XenForo member profile URL', () => {
	assert.equal(forumProfileUrl('1'), `${FORUM_PROFILE_BASE_URL}1/`);
	assert.equal(forumProfileUrl(1742), `${FORUM_PROFILE_BASE_URL}1742/`);
	assert.equal(forumProfileUrl(' 16884 '), `${FORUM_PROFILE_BASE_URL}16884/`);
});

test('forumProfileUrl rejects invalid user ids', () => {
	for (const uid of [null, undefined, '', ' ', 'abc', '12.5', '-1', '0', '007', 12.5, NaN])
		assert.equal(forumProfileUrl(uid), null);
});

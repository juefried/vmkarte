import test from 'node:test';
import assert from 'node:assert/strict';

import {
	AVATAR_BASE_URL,
	AVATAR_SIZES,
	avatarUrl,
} from '../../docker/webserver/www_data/js/avatar.js';

test('avatarUrl derives the XenForo avatar path from the user id', () => {
	assert.equal(
		avatarUrl('1'),
		`${AVATAR_BASE_URL}/m/0/1.jpg`,
	);
	assert.equal(
		avatarUrl(1742),
		`${AVATAR_BASE_URL}/m/1/1742.jpg`,
	);
	assert.equal(
		avatarUrl('16884'),
		`${AVATAR_BASE_URL}/m/16/16884.jpg`,
	);
	assert.equal(
		avatarUrl('1000'),
		`${AVATAR_BASE_URL}/m/1/1000.jpg`,
	);
	assert.equal(
		avatarUrl('999'),
		`${AVATAR_BASE_URL}/m/0/999.jpg`,
	);
});

test('avatarUrl supports all XenForo avatar sizes', () => {
	assert.deepEqual(AVATAR_SIZES, ['s', 'm', 'l', 'o', 'h']);
	for (const size of AVATAR_SIZES) {
		assert.equal(
			avatarUrl('1742', size),
			`${AVATAR_BASE_URL}/${size}/1/1742.jpg`,
		);
	}
});

test('avatarUrl rejects invalid user ids', () => {
	for (const uid of [null, undefined, '', ' ', 'abc', '12.5', '-1', '0', '007', 12.5, NaN]) {
		assert.equal(avatarUrl(uid), null);
	}
});

test('avatarUrl rejects unknown sizes', () => {
	assert.equal(avatarUrl('1742', 'x'), null);
	assert.equal(avatarUrl('1742', ''), null);
	assert.equal(avatarUrl('1742', null), null);
});

const encoder = new TextEncoder();
const PBKDF2_PREFIX = 'pbkdf2_sha256';
// Cloudflare Workers Web Crypto PBKDF2 supports up to 100,000 iterations.
const PBKDF2_ITERATIONS = 100000;
const PBKDF2_KEY_BITS = 256;

function toBase64(bytes) {
	return btoa(String.fromCharCode(...bytes));
}

function timingSafeEqual(a, b) {
	if (typeof a !== 'string' || typeof b !== 'string') {
		return false;
	}
	const aBytes = encoder.encode(a);
	const bBytes = encoder.encode(b);
	if (aBytes.length !== bBytes.length) {
		return false;
	}
	let diff = 0;
	for (let i = 0; i < aBytes.length; i++) {
		diff |= aBytes[i] ^ bBytes[i];
	}
	return diff === 0;
}

const saltHashUtils = {

	generateSalt(length = 16) {
		const array = new Uint8Array(length);
		crypto.getRandomValues(array);
		return toBase64(array);
	},

	async hashPassword(password) {
		const salt = this.generateSalt();
		const hash = await this.genHashPassword(password, salt);
		return { salt, hash };
	},

	async genLegacySha256(password, salt) {
		const data = encoder.encode(salt + password);
		const hashBuffer = await crypto.subtle.digest('SHA-256', data);
		return toBase64(new Uint8Array(hashBuffer));
	},

	async genPbkdf2Hash(password, salt, iterations = PBKDF2_ITERATIONS) {
		const keyMaterial = await crypto.subtle.importKey(
			'raw',
			encoder.encode(password),
			{ name: 'PBKDF2' },
			false,
			['deriveBits']
		);
		const derivedBits = await crypto.subtle.deriveBits(
			{
				name: 'PBKDF2',
				salt: encoder.encode(salt),
				iterations,
				hash: 'SHA-256'
			},
			keyMaterial,
			PBKDF2_KEY_BITS
		);
		const digest = toBase64(new Uint8Array(derivedBits));
		return `${PBKDF2_PREFIX}$${iterations}$${digest}`;
	},

	async genHashPassword(password, salt) {
		return this.genPbkdf2Hash(password, salt, PBKDF2_ITERATIONS);
	},

	needsRehash(storedHash) {
		if (typeof storedHash !== 'string' || !storedHash.startsWith(`${PBKDF2_PREFIX}$`)) {
			return true;
		}
		const parts = storedHash.split('$');
		if (parts.length !== 3) {
			return true;
		}
		const iterations = Number(parts[1]);
		return !Number.isInteger(iterations) || iterations < PBKDF2_ITERATIONS;
	},

	async verifyPassword(inputPassword, salt, storedHash) {
		if (typeof inputPassword !== 'string' || typeof storedHash !== 'string' || !storedHash) {
			return false;
		}
		if (storedHash.startsWith(`${PBKDF2_PREFIX}$`)) {
			const parts = storedHash.split('$');
			if (parts.length !== 3) {
				return false;
			}
			const iterations = Number(parts[1]);
			if (!Number.isInteger(iterations) || iterations < 1 || iterations > PBKDF2_ITERATIONS) {
				return false;
			}
			const computed = await this.genPbkdf2Hash(inputPassword, salt, iterations);
			return timingSafeEqual(computed, storedHash);
		}
		// Backward-compatible verification for legacy single-round SHA-256 hashes
		const legacyHash = await this.genLegacySha256(inputPassword, salt);
		return timingSafeEqual(legacyHash, storedHash);
	},

	genRandomPwd(length = 8) {
		const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		const randomBytes = new Uint8Array(length);
		crypto.getRandomValues(randomBytes);
		let result = '';
		for (let i = 0; i < length; i++) {
			result += chars.charAt(randomBytes[i] % chars.length);
		}
		return result;
	}
};

export default saltHashUtils;

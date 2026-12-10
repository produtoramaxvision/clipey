/**
 * Checks that a CI log artifact is CMS/DER encrypted, not a clear tar archive.
 */

/** PKCS#7 / CMS ContentInfo in DER form begins with a SEQUENCE tag (0x30). */
export function isDerEncodedCms(bytes) {
	if (!bytes || bytes.length < 2) {
		return false;
	}
	return bytes[0] === 0x30;
}

/** True when the buffer looks like gzip or ustar tar (must not ship in public CI). */
export function looksLikeClearTarOrGzip(bytes) {
	if (!bytes || bytes.length < 2) {
		return false;
	}
	if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
		return true;
	}
	if (bytes.length >= 262) {
		const ustar = bytes.slice(257, 262).toString("ascii");
		return ustar === "ustar";
	}
	return false;
}

/**
 * @param {Buffer} bytes
 * @returns {void}
 */
export function assertEncryptedLogArtifact(bytes) {
	if (!isDerEncodedCms(bytes)) {
		throw new Error("encrypted log artifact must start with DER CMS (0x30)");
	}
	if (looksLikeClearTarOrGzip(bytes)) {
		throw new Error("encrypted log artifact must not look like tar or gzip");
	}
}

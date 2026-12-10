import { readFileSync } from "node:fs";
import { assertEncryptedLogArtifact } from "./encrypted-log-artifact.mjs";

const path = process.argv[2];
if (!path) {
	console.error("usage: assert-encrypted-log-file.mjs <path.cms>");
	process.exit(2);
}

assertEncryptedLogArtifact(readFileSync(path));

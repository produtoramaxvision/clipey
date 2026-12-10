#!/usr/bin/env node
/**
 * Strip compiler/test log output down to error codes and file locations safe for
 * public CI logs. Full logs stay on the runner under RUNNER_TEMP/private-logs/.
 */
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const RUST_LOCATION = /^\s*-->\s+[^:]+:\d+:\d+/;
const VITEST_FAIL = /^ FAIL\s+/;

/**
 * @param {string} text
 * @param {"rustc"|"tsc"|"vitest"|"generic"} tool
 * @returns {string[]}
 */
export function filterPrivateLog(text, tool) {
	const lines = text.replace(/\r\n/g, "\n").split("\n");
	/** @type {string[]} */
	const out = [];

	if (tool === "rustc") {
		for (const line of lines) {
			const code = line.match(/^(?:error|warning)(?:\[[A-Z0-9]+\])?/);
			if (code) {
				out.push(code[0]);
				continue;
			}
			if (RUST_LOCATION.test(line)) out.push(line);
		}
		return out;
	}

	if (tool === "tsc") {
		for (const line of lines) {
			const code = line.match(/^[^\s(]+\(\d+,\d+\): error TS\d+:/);
			if (code) out.push(code[0]);
		}
		return out;
	}

	if (tool === "vitest") {
		for (const line of lines) {
			if (!VITEST_FAIL.test(line)) continue;
			const file = line.match(/^ FAIL\s+(\S+)/);
			if (file) out.push(` FAIL  ${file[1]}`);
		}
		return out;
	}

	// generic: npm/swift/electron-builder — only GitHub workflow error annotations we control
	for (const line of lines) {
		if (line.startsWith("::error::")) {
			out.push(line);
		}
	}
	return out;
}

function main() {
	const args = process.argv.slice(2);
	let tool = "generic";
	/** @type {string | undefined} */
	let logPath;
	for (let i = 0; i < args.length; i++) {
		if (args[i] === "--tool" && args[i + 1]) {
			tool = args[++i];
		} else if (!logPath) {
			logPath = args[i];
		}
	}
	if (!logPath) {
		process.stderr.write(
			"usage: filter-private-log.mjs --tool rustc|tsc|vitest|generic <logfile>\n",
		);
		process.exit(2);
	}
	const allowed = ["rustc", "tsc", "vitest", "generic"];
	if (!allowed.includes(tool)) {
		process.stderr.write(`unknown tool: ${tool}\n`);
		process.exit(2);
	}
	const text = fs.readFileSync(logPath, "utf8");
	const filtered = filterPrivateLog(text, /** @type {typeof tool} */ (tool));
	for (const line of filtered) {
		process.stdout.write(`${line}\n`);
	}
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
	main();
}

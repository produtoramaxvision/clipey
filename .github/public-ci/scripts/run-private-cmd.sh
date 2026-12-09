#!/usr/bin/env bash
# Run a command with stdout/stderr in RUNNER_TEMP/private-logs/; on failure print a filtered summary.
set -euo pipefail

if [[ $# -lt 3 ]]; then
	echo "usage: run-private-cmd.sh <log-basename> <rustc|tsc|vitest|generic> -- <command...>" >&2
	exit 2
fi

LOG_BASENAME="$1"
TOOL="$2"
shift 2
if [[ "${1:-}" != "--" ]]; then
	echo "run-private-cmd.sh: expected -- before command" >&2
	exit 2
fi
shift

LOG_DIR="${RUNNER_TEMP}/private-logs"
mkdir -p "$LOG_DIR"
LOG_FILE="${LOG_DIR}/${LOG_BASENAME}.log"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

set +e
"$@" >"$LOG_FILE" 2>&1
CODE=$?
set -e

if [[ "$CODE" -eq 0 ]]; then
	exit 0
fi

echo "::error::${LOG_BASENAME} failed (exit ${CODE})"
if command -v node >/dev/null 2>&1; then
	node "${SCRIPT_DIR}/filter-private-log.mjs" --tool "$TOOL" "$LOG_FILE" || true
fi
exit "$CODE"
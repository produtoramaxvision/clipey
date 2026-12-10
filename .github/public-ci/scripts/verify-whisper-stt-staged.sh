#!/usr/bin/env bash
# Load-check a whisper-stt-server tree staged under electron/native/bin/<tag>/.
# Same boot-line and compiled-backend rules as scripts/stage-whisper-stt.sh.
# Usage: verify-whisper-stt-staged.sh <tag> <dest-dir>

set -euo pipefail

TAG="${1:?usage: verify-whisper-stt-staged.sh <tag> <dest-dir>}"
DEST="${2:?usage: verify-whisper-stt-staged.sh <tag> <dest-dir>}"

BIN="$(find "${DEST}" -maxdepth 1 -name 'whisper-stt-server*' -print -quit)"
[ -n "${BIN}" ] || {
	echo "::error::no whisper-stt-server in ${DEST}"
	exit 1
}
[[ "${TAG}" == win32-* ]] || chmod +x "${BIN}"

case "${TAG}" in
	linux-*)
		if [[ ! -f "${DEST}/libgomp.so.1" ]]; then
			echo "::error::libgomp.so.1 missing from ${DEST}"
			exit 1
		fi
		;;
esac

if [[ "${TAG}" == win32-* ]]; then
	MINIMAL_PATH="/c/Windows/System32"
else
	MINIMAL_PATH="/usr/bin:/bin"
fi

if command -v timeout >/dev/null 2>&1; then
	TIMEOUT_CMD="timeout 60"
else
	TIMEOUT_CMD=""
fi

set +e
# shellcheck disable=SC2086
LOAD_OUT="$(cd "${DEST}" && ${TIMEOUT_CMD} env PATH="${MINIMAL_PATH}" \
	"./$(basename "${BIN}")" --model "__staging_load_check__" 2>&1)"
LOAD_CODE=$?
set -e

if [[ -z "${LOAD_OUT}" ]]; then
	echo "::error::$(basename "${BIN}") produced no output (exit ${LOAD_CODE})"
	exit 1
fi

case "${LOAD_OUT}" in
	*"[whisper-stt] boot:"*) ;;
	*)
		echo "::error::$(basename "${BIN}") never reached main() (exit ${LOAD_CODE})"
		exit 1
		;;
esac

case "${TAG}" in
	win32-x64 | linux-x64 | linux-arm64)
		case "${LOAD_OUT}" in
			*"[whisper-stt] compiled backend=whispercpp-vulkan"*) ;;
			*)
				echo "::error::expected Vulkan backend for ${TAG}"
				exit 1
				;;
		esac
		;;
	darwin-arm64)
		case "${LOAD_OUT}" in
			*"[whisper-stt] compiled backend=whispercpp-metal"*) ;;
			*)
				echo "::error::expected Metal backend for ${TAG}"
				exit 1
				;;
		esac
		;;
	darwin-x64 | win32-arm64)
		case "${LOAD_OUT}" in
			*"[whisper-stt] compiled backend=whispercpp-cpu"*) ;;
			*)
				echo "::error::expected CPU backend for ${TAG}"
				exit 1
				;;
		esac
		;;
esac
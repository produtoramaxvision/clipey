#!/usr/bin/env bash
# Tar RUNNER_TEMP/private-logs, CMS-encrypt to DER, verify, delete the clear tar.
set -euo pipefail

RECIP_CERT="${1:?usage: pack-encrypted-private-logs.sh <log-recipient.pem> <output.cms>}"
OUT_CMS="${2:?usage: pack-encrypted-private-logs.sh <log-recipient.pem> <output.cms>}"

LOG_DIR="${RUNNER_TEMP}/private-logs"
CLEAR_TAR="${RUNNER_TEMP}/private-logs-clear.tar"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

mkdir -p "$LOG_DIR"
touch "${LOG_DIR}/.gitkeep"

# Relative names only: GNU tar on Windows reads "D:\a\..." as host:path (remote archive).
(cd "$RUNNER_TEMP" && tar -cf private-logs-clear.tar private-logs)

openssl cms -encrypt -binary -aes256 -outform DER \
	-in "$CLEAR_TAR" -out "$OUT_CMS" -recip "$RECIP_CERT"

rm -f "$CLEAR_TAR"

FIRST_BYTE="$(od -An -t x1 -N 1 "$OUT_CMS" | tr -d ' \n')"
if [[ "$FIRST_BYTE" != "30" ]]; then
	echo "::error::encrypted log artifact must begin with DER tag 0x30 (got 0x${FIRST_BYTE})"
	exit 1
fi

if tar -tf - <"$OUT_CMS" >/dev/null 2>&1; then
	echo "::error::encrypted log artifact must not be readable as tar"
	exit 1
fi

if command -v node >/dev/null 2>&1; then
	node "${SCRIPT_DIR}/assert-encrypted-log-file.mjs" "$OUT_CMS"
else
	echo "::error::node is required to verify encrypted log artifacts"
	exit 1
fi

echo "packed encrypted private logs at ${OUT_CMS}"
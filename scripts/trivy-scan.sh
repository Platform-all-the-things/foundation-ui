#!/usr/bin/env bash
# Capability 3.4 / S4.4: Trivy dependency vulnerability scan for foundation-ui.
# Usage:
#   scripts/trivy-scan.sh --mode report   # Report-only (HIGH,CRITICAL; exit 0)
#   scripts/trivy-scan.sh --mode gate     # Failing gate on unignored CRITICAL using .trivyignore.yaml
set -euo pipefail
cd "$(dirname "$0")/.."

TRIVY_IMAGE="docker.io/aquasec/trivy:0.69.3@sha256:bcc376de8d77cfe086a917230e818dc9f8528e3c852f7b1aff648949b6258d1c"
MODE="gate"
IGNORE_FILE=".trivyignore.yaml"
REPORT_DIR="${REPORT_DIR:-}"
CACHE_DIR="${TRIVY_CACHE_DIR:-$HOME/.cache/trivy}"

while [ "$#" -gt 0 ]; do
  case "$1" in
    --mode) MODE="$2"; shift 2 ;;
    --ignorefile) IGNORE_FILE="$2"; shift 2 ;;
    --report-dir) REPORT_DIR="$2"; shift 2 ;;
    *) echo "Unknown argument: $1" >&2; exit 2 ;;
  esac
done

mkdir -p "$CACHE_DIR"

run_trivy() {
  docker run --rm \
    -v "$PWD:/work:ro" \
    -v "$CACHE_DIR:/root/.cache" \
    "$TRIVY_IMAGE" "$@"
}

if [ "$MODE" = "report" ]; then
  echo "== Trivy report-only filesystem/dependency scan (HIGH,CRITICAL, including dev deps) =="
  run_trivy fs --skip-version-check --scanners vuln --include-dev-deps --severity HIGH,CRITICAL --exit-code 0 /work
  if [ -n "$REPORT_DIR" ]; then
    mkdir -p "$REPORT_DIR"
    run_trivy fs --skip-version-check --scanners vuln --include-dev-deps --severity HIGH,CRITICAL --format json --exit-code 0 /work \
      > "$REPORT_DIR/trivy-fs-report.json"
  fi
  echo "trivy-scan (report): ok"
elif [ "$MODE" = "gate" ]; then
  python3 scripts/validate_trivyignore.py "$IGNORE_FILE"
  echo "== Trivy CRITICAL gate: filesystem/dependency scan =="
  run_trivy fs --skip-version-check --scanners vuln --include-dev-deps --severity CRITICAL --exit-code 1 \
    --ignorefile "/work/$IGNORE_FILE" /work
  echo "trivy-scan (gate): ok"
else
  echo "Invalid --mode '$MODE' (expected report or gate)" >&2
  exit 2
fi

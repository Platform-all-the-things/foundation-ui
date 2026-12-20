#!/usr/bin/env bash
# Capability 3.4 negative and policy tests for foundation-ui:
#  1. Positive: documented .trivyignore.yaml passes policy check and CRITICAL gate passes.
#  2. Negative: unignored CRITICAL vulnerability in dependency lockfile fails Trivy CRITICAL gate
#     even when scoped .trivyignore.yaml is active.
#  3. Negative: running the repo CRITICAL gate with an empty ignore file fails on documented CVEs.
#  4. Negative: undocumented, unscoped, wildcard, or expired .trivyignore.yaml entries are refused.
set -euo pipefail
cd "$(dirname "$0")/.."

TRIVY_IMAGE="docker.io/aquasec/trivy:0.69.3@sha256:bcc376de8d77cfe086a917230e818dc9f8528e3c852f7b1aff648949b6258d1c"
CACHE_DIR="${TRIVY_CACHE_DIR:-$HOME/.cache/trivy}"
mkdir -p "$CACHE_DIR"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "=== 1. Positive: report-only scan + CRITICAL gate with documented .trivyignore.yaml ==="
scripts/trivy-scan.sh --mode report
scripts/trivy-scan.sh --mode gate

echo "=== 2. Negative: unignored CRITICAL dependency CVE fails gate ==="
mkdir -p "$WORK/vuln-app"
cat > "$WORK/vuln-app/package.json" <<'JSON'
{
  "name": "trivy-negative-fixture",
  "version": "0.1.0",
  "dependencies": {
    "cross-spawn": "7.0.6"
  }
}
JSON
cat > "$WORK/vuln-app/package-lock.json" <<'JSON'
{
  "name": "trivy-negative-fixture",
  "version": "0.1.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "trivy-negative-fixture",
      "version": "0.1.0",
      "dependencies": {
        "cross-spawn": "7.0.6"
      }
    },
    "node_modules/cross-spawn": {
      "version": "7.0.6",
      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.0.6.tgz",
      "integrity": "sha512-uV2QOWP2nWzsy2aMp8aRibhi9dlzF5Hgh5SHaB9OiTGEyDTiJJyx0uy51QXdyWbtAHNua4XJzUKca3OzKUd3vA=="
    }
  }
}
JSON

if docker run --rm \
  -v "$WORK/vuln-app:/fixture:ro" \
  -v "$PWD/.trivyignore.yaml:/etc/trivyignore.yaml:ro" \
  -v "$CACHE_DIR:/root/.cache" \
  "$TRIVY_IMAGE" fs --skip-version-check --scanners vuln --include-dev-deps --severity CRITICAL --exit-code 1 \
  --ignorefile /etc/trivyignore.yaml /fixture >"$WORK/neg-dep.out" 2>&1; then
  cat "$WORK/neg-dep.out"
  echo "FAIL negative test: unignored CRITICAL dependency CVE was NOT rejected"
  exit 1
fi
grep -q "CVE-2026-137199" "$WORK/neg-dep.out"
echo "ok   negative test (unignored CRITICAL dependency CVE refused)"

echo "=== 3. Negative: repo CRITICAL gate without ignore entries fails on unignored CRITICAL CVEs ==="
echo "vulnerabilities: []" > "$WORK/empty-ignore.yaml"
if docker run --rm \
  -v "$PWD:/work:ro" \
  -v "$WORK:/cfg:ro" \
  -v "$CACHE_DIR:/root/.cache" \
  "$TRIVY_IMAGE" fs --skip-version-check --scanners vuln --include-dev-deps --severity CRITICAL --exit-code 1 \
  --ignorefile /cfg/empty-ignore.yaml /work >"$WORK/neg-repo.out" 2>&1; then
  cat "$WORK/neg-repo.out"
  echo "FAIL negative test: repo CRITICAL gate with empty ignore file did NOT fail"
  exit 1
fi
grep -q "CVE-2026-104848" "$WORK/neg-repo.out"
echo "ok   negative test (repo CRITICAL gate fails when CVEs are not documented in ignore file)"

echo "=== 4. Negative: undocumented, unscoped, wildcard, and expired ignore entries are refused ==="
cat > "$WORK/bad-ignore.yaml" <<'YAML'
vulnerabilities:
  - id: CVE-2026-104848
    statement: "too short"
    expired_at: 2020-01-01
  - id: CVE-2026-104849
    statement: "valid statement length but wildcard path must fail"
    expired_at: 2027-03-20
    paths:
      - "*"
YAML
if python3 scripts/validate_trivyignore.py "$WORK/bad-ignore.yaml" >"$WORK/neg-policy.out" 2>&1; then
  cat "$WORK/neg-policy.out"
  echo "FAIL negative test: invalid ignore file was NOT rejected"
  exit 1
fi
grep -q "expired" "$WORK/neg-policy.out"
grep -q "statement" "$WORK/neg-policy.out"
grep -q "paths" "$WORK/neg-policy.out"
grep -q "wildcard" "$WORK/neg-policy.out"
echo "ok   negative test (expired, undocumented, unscoped, and wildcard ignore entries refused)"

echo "trivy-scan-test: ok"

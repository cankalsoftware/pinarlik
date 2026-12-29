Run ZAP only against an isolated local build (http://127.0.0.1:3000), never against live production:

#### Terminal 1 — start the local production server:
> powershell
$ pnpm run build; pnpm run start

##### Terminal 2 — run the OWASP ZAP web baseline scan via Docker:
> powershell
$ docker run --rm ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:3000

#### (Optional) OpenAPI REST scan against your contract:
> powershell
$ docker run --rm -v "${PWD}/docs/architecture/contracts:/zap/wrk:ro" ghcr.io/zaproxy/zaproxy:stable zap-api-scan.py -t /zap/wrk/openapi.yaml -f openapi -z "-config api.targeturl=http://host.docker.internal:3000"
### (On Windows Docker Desktop, use host.docker.internal:3000 instead of --network=host.)

##### if any error run this 

### Terminal 2 — add --add-host=host.docker.internal:host-gateway (and optionally save an HTML report directly into your gitignored docs/security-results/ folder):

> powershell
$ docker run --rm --add-host=host.docker.internal:host-gateway -v "${PWD}\docs\security-results:/zap/wrk:rw" ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:3000 -r zap-baseline-2026-12-29.html

## (If host-gateway still cannot connect on your Docker setup, try --network=host targeting http://127.0.0.1:3000 instead.)
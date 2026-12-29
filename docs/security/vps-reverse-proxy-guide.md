# VPS Reverse-Proxy Hardening Guide (`Nginx` & `Caddy`)

Reference configuration for the planned Vercel → self-managed commercial VPS migration of `pinarlik.com` (Next.js 16 listening locally on `127.0.0.1:3000`). Addresses EGM review item **`M-07`** in [threat-model.md](./threat-model.md).

> **Legal / Compliance Notice**: Access-log retention windows and IP-masking choices referenced below (`KVKK`, `UK GDPR`, `ICO` data-minimization principles) are engineering defaults only. Confirm final retention periods and lawful basis with qualified human legal review before commercial launch.

---

## 1. Why Reverse-Proxy Header Stripping Is Mandatory

Two runtime controls in `pinarlik.com` read client-identity and country headers:

- **`src/lib/rateLimit.ts` (`getClientIp`)**: Prefers `x-vercel-forwarded-for`, `cf-connecting-ip`, and `x-real-ip` before falling back to `x-forwarded-for`.
- **`src/proxy.ts` (`resolvePrivacyRegion`)**: Reads `x-vercel-ip-country` and `cf-ipcountry` to set the non-PII `pinarlik_region` (`tr` | `uk`) cookie.

On Vercel's edge network, those headers are overwritten by the platform before reaching Next.js. On a bare VPS, a malicious client can send forged `X-Forwarded-For`, `X-Real-IP`, `X-Vercel-Forwarded-For`, or `X-Vercel-IP-Country` headers directly unless your reverse proxy strips and overwrites them first.

**Core rule**: Bind Next.js strictly to loopback (`127.0.0.1:3000`), never expose port `3000` publicly, and strip/overwrite every proxy-identity header at the edge proxy.

---

## 2. Nginx Reference Configuration

Save under `/etc/nginx/sites-available/pinarlik.com.conf`:

```nginx
# Privacy-minimized IP masking (/24 IPv4, /48-style prefix IPv6) for access logs
map $remote_addr $masked_ip {
    ~^(?P<ipv4>\d+\.\d+\.\d+)\.\d+$  "${ipv4}.0";
    ~^(?P<ipv6>[0-9a-fA-F:]+):[0-9a-fA-F:]*$  "${ipv6}::";
    default  "0.0.0.0";
}

log_format pinarlik_masked '$masked_ip - [$time_local] "$request_method $uri $server_protocol" '
                           '$status $body_bytes_sent "$http_referer" "$http_user_agent"';

# Baseline edge rate limit ahead of Next.js src/proxy.ts in-memory buckets
limit_req_zone $binary_remote_addr zone=pinarlik_api:10m rate=10r/m;

# Redirect apex pinarlik.com -> canonical www.pinarlik.com (HTTP 308)
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name pinarlik.com;

    ssl_certificate     /etc/letsencrypt/live/pinarlik.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pinarlik.com/privkey.pem;

    return 308 https://www.pinarlik.com$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.pinarlik.com;

    ssl_certificate     /etc/letsencrypt/live/pinarlik.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pinarlik.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # HSTS (matches next.config.ts production baseline)
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;

    # Tight global cap (API routes also enforce 16 KB / 32 KB in Node.js)
    client_max_body_size 64k;

    # Masked, short-retention access logging (pair with logrotate rotate 7)
    access_log /var/log/nginx/pinarlik_access.log pinarlik_masked;
    error_log  /var/log/nginx/pinarlik_error.log warn;

    # Optional: If behind Cloudflare ONLY, uncomment and keep official Cloudflare IP ranges updated:
    # set_real_ip_from 173.245.48.0/20;  # (add full list from cloudflare.com/ips/)
    # real_ip_header CF-Connecting-IP;

    location /api/ {
        limit_req zone=pinarlik_api burst=10 nodelay;
        proxy_pass http://127.0.0.1:3000;
        include /etc/nginx/snippets/pinarlik-proxy-headers.conf;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        include /etc/nginx/snippets/pinarlik-proxy-headers.conf;
    }
}
```

Create `/etc/nginx/snippets/pinarlik-proxy-headers.conf`:

```nginx
proxy_http_version 1.1;
proxy_set_header Host              $host;
proxy_set_header X-Forwarded-Proto $scheme;

# Deliberately OVERWRITE with $remote_addr (never $proxy_add_x_forwarded_for)
# so client-supplied spoofed IPs cannot survive to Next.js.
proxy_set_header X-Real-IP         $remote_addr;
proxy_set_header X-Forwarded-For   $remote_addr;

# Strip platform-specific headers on a standalone VPS
proxy_set_header X-Vercel-Forwarded-For "";
proxy_set_header X-Vercel-IP-Country    "";
proxy_set_header CF-Connecting-IP       "";
proxy_set_header CF-IPCountry           "";

# Optional: If ngx_http_geoip2_module is installed, replace the empty line above with:
# proxy_set_header X-Vercel-IP-Country $geoip2_data_country_iso_code;
```

Short log retention (`/etc/logrotate.d/pinarlik-nginx`):

```text
/var/log/nginx/pinarlik_access.log {
    daily
    rotate 7
    missingok
    notifempty
    compress
    delaycompress
    sharedscripts
    postrotate
        [ -f /var/run/nginx.pid ] && kill -USR1 $(cat /var/run/nginx.pid)
    endscript
}
```

---

## 3. Caddy (`Caddyfile`) Reference Configuration

Caddy provisions TLS automatically and supports native header deletion, IP masking, and rolling retention out of the box:

```caddyfile
pinarlik.com {
    redir https://www.pinarlik.com{uri} permanent
}

www.pinarlik.com {
    header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"

    request_body {
        max_size 64KB
    }

    log {
        output file /var/log/caddy/pinarlik_access.log {
            roll_size     20mb
            roll_keep     7
            roll_keep_for 168h
        }
        format filter {
            wrap json
            fields {
                remote_ip ip_mask {
                    ipv4 24
                    ipv6 48
                }
                client_ip ip_mask {
                    ipv4 24
                    ipv6 48
                }
                request>headers>X-Forwarded-For delete
                request>headers>X-Real-Ip       delete
                request>headers>Cookie          delete
            }
        }
    }

    reverse_proxy 127.0.0.1:3000 {
        # Strip platform-specific headers so clients cannot spoof rate-limit IP or region
        header_up -X-Vercel-Forwarded-For
        header_up -X-Vercel-IP-Country
        header_up -CF-Connecting-IP
        header_up -CF-IPCountry

        # Overwrite forwarding headers strictly with the peer socket address
        header_up X-Real-IP         {remote_host}
        header_up X-Forwarded-For   {remote_host}
        header_up X-Forwarded-Proto {scheme}
    }
}
```

> **Cloudflare-fronted VPS note**: Only trust `CF-Connecting-IP` or `CF-IPCountry` after configuring Caddy `trusted_proxies` (or Nginx `set_real_ip_from`) with the official Cloudflare IP ranges and blocking direct port `80`/`443` ingress from non-Cloudflare IPs at your VPS firewall.

---

## 4. Pre-Launch Verification Checks

Run against your staging VPS before switching DNS:

```powershell
# 1. Verify spoofed X-Vercel-IP-Country header cannot force UK cookie on a non-UK client
curl.exe -sI -H "X-Vercel-IP-Country: GB" https://www.pinarlik.com/ | Select-String -Pattern "set-cookie|pinarlik_region"

# 2. Verify repeated requests with spoofed X-Forwarded-For still hit the 5/10m limit on /api/contact
1..6 | ForEach-Object {
  $ip = "203.0.113.$_"
  curl.exe -s -o NUL -w "%{http_code}\n" -X POST -H "Content-Type: application/json" -H "X-Forwarded-For: $ip" -d "{}" https://www.pinarlik.com/api/contact
}
```

Expected results:
- Check 1 returns `pinarlik_region=tr` (or your real GeoIP country, never the spoofed `GB`).
- Check 2 triggers HTTP `429` on the 6th request despite rotating `X-Forwarded-For` values.

---

## Related Documentation
- [threat-model.md](./threat-model.md) (`M-07`, `TB0 → TB1`)
- [ADR-0001](../adrs/0001-proxy-redirects-and-api-rate-limiting.md)
- [project-log.md](../project-log.md)

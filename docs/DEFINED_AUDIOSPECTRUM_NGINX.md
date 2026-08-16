# Audio Spectrum — Nginx CORS + uploads (VPS)

API host: **`https://www.discart.me`** (same as other Defined clients).

Frontend hosts to allow:

| Origin | Purpose |
|--------|---------|
| `https://www.audiospectrum.com` | Production |
| `https://audiospectrum.com` | Production (apex) |
| `https://audiospectrum-next*.vercel.app` | Vercel previews (incl. branch deploys) |

Example preview URL:

`https://audiospectrum-next-vdtw-git-redesign-v2-carlosgattis-projects.vercel.app`

---

## 1. Update CORS origin regex

In `/etc/nginx/sites-available/discart.me`, find the `set $cors_origin` block at the top of the `server { }` and replace the `if ($http_origin ~* ...)` line with:

```nginx
set $cors_origin "";
if ($http_origin ~* ^(https://jucampos\.vercel\.app|https://([a-z0-9-]+\.)?jucampos\.vercel\.app|https://audiospectrum\.com|https://www\.audiospectrum\.com|https://audiospectrum-next[a-z0-9-]*\.vercel\.app|https://request-academy\.vercel\.app|https://([a-z0-9-]+\.)?defined-lab\.com|https://defined\.one|http://localhost(:[0-9]+)?)$) {
    set $cors_origin $http_origin;
}
```

Key addition: `https://audiospectrum-next[a-z0-9-]*\.vercel\.app` matches **all** Vercel preview URLs for that project (not only `audiospectrum-next.vercel.app`).

---

## 2. Add `/v1/` location (required)

Audio Spectrum uses REST under `/v1/` (gallery, forms, geo). Without this block, browser calls from Vercel/production get **no CORS headers** because they fall through generic `location /`.

Add **before** `location / {` (order matters for specificity):

```nginx
    # Audio Spectrum + org site REST
    location /v1/ {
        client_max_body_size 50m;

        if ($request_method = OPTIONS) {
            add_header Access-Control-Allow-Origin "$cors_origin" always;
            add_header Access-Control-Allow-Credentials "true" always;
            add_header Access-Control-Allow-Methods "GET,POST,PUT,PATCH,DELETE,OPTIONS" always;
            add_header Access-Control-Allow-Headers "Authorization,Content-Type,X-Requested-With,X-App,X-App-Code,X-App-Name,X-Defined-Organization-Id" always;
            add_header Access-Control-Max-Age 86400 always;
            return 204;
        }

        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120s;
        proxy_send_timeout 120s;

        add_header Access-Control-Allow-Origin "$cors_origin" always;
        add_header Access-Control-Allow-Credentials "true" always;
        add_header Access-Control-Allow-Methods "GET,POST,PUT,PATCH,DELETE,OPTIONS" always;
        add_header Access-Control-Allow-Headers "Authorization,Content-Type,X-Requested-With,X-App,X-App-Code,X-App-Name,X-Defined-Organization-Id" always;
    }
```

### Why `client_max_body_size 50m`?

Gallery admin upload: `POST /v1/admin/organizations/audiospectrum/gallery/posts/:id/media` (multipart, up to 20 images × ~12MB). Default nginx limit is 1MB — uploads fail without this.

---

## 3. GraphQL (login) — verify header

`/graphql` block must include `X-Defined-Organization-Id` in allowed headers (you likely already have this from jucampos):

```nginx
add_header Access-Control-Allow-Headers "Authorization,Content-Type,...,X-Defined-Organization-Id" always;
```

---

## 4. Static uploads (gallery images) — already OK

Your existing block serves files from disk:

```nginx
location ~ ^/uploads/(.*)$ {
    alias /home/boxhub/boxhub-api/uploads/$1;
    add_header Access-Control-Allow-Origin "$cors_origin" always;
    ...
}
```

Gallery images land in `uploads/org-gallery/{orgId}/{postId}/`. **No new location needed** — only GET from browser/CDN.

---

## 5. Apply and test

```bash
nginx -t
systemctl reload nginx
```

**No PM2 restart** needed for CORS-only nginx changes.

### Quick CORS test from your machine

```bash
ORIGIN="https://audiospectrum-next-vdtw-git-redesign-v2-carlosgattis-projects.vercel.app"

curl -sI -X OPTIONS "https://www.discart.me/v1/geo/us-states" \
  -H "Origin: $ORIGIN" \
  -H "Access-Control-Request-Method: GET" | grep -i access-control
```

Expected: `Access-Control-Allow-Origin: https://audiospectrum-next-vdtw-...`

---

## 6. Frontend env (Vercel + production)

```env
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum
NEXT_PUBLIC_SITE_URL=https://www.audiospectrum.com
```

On Vercel preview, `NEXT_PUBLIC_SITE_URL` can stay production or use the preview URL — only affects "view on site" links.

---

## Checklist

- [ ] CORS regex includes `audiospectrum.com`, `www.audiospectrum.com`, `audiospectrum-next*.vercel.app`
- [ ] `location /v1/` with CORS + 50m body size
- [ ] `/graphql` allows `Authorization` + `X-Defined-Organization-Id`
- [ ] `nginx -t` + `reload`
- [ ] Deploy latest API code (`defined-org-site` module) on VPS if not yet deployed

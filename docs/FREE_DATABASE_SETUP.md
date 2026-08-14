# Free Database Setup (MongoDB Atlas M0)

Zeni runs on MongoDB via Mongoose. The **Atlas M0 shared tier is free forever** — no card,
no trial clock — and it is enough to launch on. Nothing in the code needs to change to use
it; this is purely configuration.

---

## 1. What is actually wrong right now

As of the last check, `https://zeniapp.space/api/health` returns:

```json
{ "code": "SERVICE_UNAVAILABLE", "message": "Database reconnect in progress.", "dbState": 0 }
```

What that tells us:

| Signal | Meaning |
|---|---|
| The API replies with JSON at all | The Node server is **running**. This is not a hosting outage. |
| The server booted successfully | `MONGO_URI`, `CORS_ORIGIN`, and `JWT_SECRET` are **set**, or `validateEnv()` would have thrown on startup and the process would not serve requests. |
| `dbState: 0` | Mongoose is **disconnected**. The connection string points somewhere it cannot reach. |

So the fault is the **cluster**, not the code and not the env wiring. The three causes, in
order of likelihood:

1. **The M0 cluster is paused.** Atlas auto-pauses free clusters after ~60 days of
   inactivity. A paused cluster refuses connections exactly like this.
2. **Network Access no longer allows the host.** Render's egress IPs are not static; if the
   allowlist has specific IPs rather than `0.0.0.0/0`, it will break on redeploy.
3. **The database user or password changed** (or the password contains unescaped characters).

Work through section 2 and one of these will be it.

---

## 2. Create (or revive) the free cluster

1. Sign in at <https://cloud.mongodb.com>.
2. **If you already have a cluster:** open it. If it shows **Paused**, click **Resume**.
   Resuming takes a few minutes. Then skip to step 6.
3. **If you need a new one:** *Build a Database* → choose **M0 / Free**. Pick the region
   closest to your users — `AWS / eu-west-1 (Ireland)` is the usual best latency for Kenya
   among the free regions.
4. **Database Access** → *Add New Database User*:
   - Authentication: **Password**
   - Username: `zeni`
   - Password: use **Autogenerate Secure Password** and copy it somewhere safe
   - Role: **Read and write to any database**
5. **Network Access** → *Add IP Address* → **Allow Access From Anywhere** (`0.0.0.0/0`).
   This is required because Render does not give free services a fixed egress IP. Access is
   still protected by the database username and password.
6. **Connect** → *Drivers* → copy the connection string. It looks like:

   ```
   mongodb+srv://zeni:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

7. Turn it into the value you will actually set — replace `<db_password>` with the real
   password and add the database name `zeni` before the `?`:

   ```
   mongodb+srv://zeni:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/zeni?retryWrites=true&w=majority
   ```

> **If the password contains `@`, `:`, `/`, or `#`**, percent-encode it or the URI will parse
> wrongly and fail with an opaque error. Easiest fix: regenerate a password without them.

---

## 3. Point the server at it

In your hosting dashboard (Render → your service → **Environment**), set:

| Variable | Value |
|---|---|
| `MONGO_URI` | the full string from step 7 |
| `CORS_ORIGIN` | `https://zeniapp.space` |
| `JWT_SECRET` | a random string, 24+ characters |
| `VERIFICATION_DOCUMENT_ENCRYPTION_KEY` | a random string, 32+ characters |
| `NODE_ENV` | `production` |

Generate the two secrets with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Save, then **Manual Deploy → Clear build cache & deploy** so the new env is picked up.

---

## 4. Verify it worked

```bash
curl -s https://zeniapp.space/api/health
```

Healthy looks like `dbState: 1` and a 200. If it still returns 503, check the service logs —
`server/src/config/db.ts` prints the precise reason, and prints an explicit banner telling
you to allow `0.0.0.0/0` when it is a server-selection timeout.

Then seed the starter data (agents, demo listings) so the site is not empty:

```bash
npm --prefix server run seed
```

---

## 5. Staying free, and staying up

- **M0 gives 512 MB storage and 500 connections.** The app's pool is capped well under that
  (`maxPoolSize: 20` in production), so a single instance is comfortable.
- **Free clusters pause after ~60 days idle.** Real traffic prevents this. If you go quiet
  before launch, log in once a month and resume.
- **Render's free web services sleep after 15 minutes of inactivity** and take ~50 seconds to
  wake. That is a separate limit from the database. If first-load latency matters at launch,
  this is the one thing worth paying for later — the database can stay free.
- **Back up before any risky change:** `npm --prefix server run backup` (see
  `server/scripts/backup.ts`).

---

## 6. Why the site looked broken while the database was down

Every `/api/*` call returned 503, so the landing page showed "Listings temporarily
unavailable" everywhere and the hero counters had nothing to render. Two changes reduce the
blast radius of a future outage:

- The hero stat tiles now render only when the API returns real numbers, instead of showing
  em-dash placeholders, so an outage degrades to the static trust claims.
- The landing page's fallback poll went from every 8s to every 120s. At 8s each open tab
  fired five database-backed queries per tick — on a free cluster that is a meaningful share
  of your budget, and during an outage it produced a retry storm. Real-time freshness still
  comes from the `listing:changed` socket event, which is unaffected.

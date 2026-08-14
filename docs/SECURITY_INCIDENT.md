# Security incident — committed user data

**Status: action required by the repository owner. This is not fixed by the code change alone.**

## What was found

`server/db_dump.json` was tracked in git and present in `origin/main`. It contains real user
records — names, email addresses, roles, and **bcrypt password hashes** (`$2a$` prefixed) — for
five accounts, including the repository owner's own account.

Also tracked alongside it:

| File | Why it matters |
|---|---|
| `server/db_dump.json` | Real users incl. bcrypt password hashes |
| `server/listings.json`, `server/listings_out*.txt` | Database exports |
| `server/fix_admin_pw.{js,ts}` | Admin password reset script |
| `server/reset_passwords.ts` | Bulk password reset |
| `server/restore_admin_agent.ts` | Recreates privileged accounts |
| `server/check_users.ts`, `server/check_listings.ts` | Ad-hoc data dump scripts |

The repository is public, so treat every credential in that file as compromised.

## What this change did

Untracked all of the above and added them to `.gitignore`. The files remain on your disk; they
are simply no longer committed.

**This does not remove them from history.** Anyone who has cloned the repository, and anyone
browsing the commit history on GitHub, can still read the old contents.

## What you must do

### 1. Rotate credentials now (highest priority)

- Reset the password of every account in the dump, starting with `mauyabevan@gmail.com`.
- Rotate `JWT_SECRET`. This invalidates all existing sessions, which is the point — any token
  minted with the old secret must stop working.
- Rotate `VERIFICATION_DOCUMENT_ENCRYPTION_KEY`, `ADMIN_STEP_UP_CODE`, and `PAY_STEP_UP_CODE`.
- Rotate the MongoDB user password in Atlas and update `MONGO_URI`.

Bcrypt hashes are slow to crack, which buys time — it does not make them safe to leave public.

### 2. Purge the files from published history

This rewrites history, so every collaborator must re-clone afterwards. Back up the repository
first.

```bash
git clone --mirror https://github.com/mauyaa/zeniapp.space.git zeni-mirror
```

Then, using [git-filter-repo](https://github.com/newren/git-filter-repo):

```bash
cd zeni-mirror && git filter-repo --invert-paths --path server/db_dump.json --path server/listings.json --path server/fix_admin_pw.js --path server/fix_admin_pw.ts --path server/reset_passwords.ts --path server/restore_admin_agent.ts
```

```bash
cd zeni-mirror && git push --force
```

Ask GitHub Support to expire cached views of the old objects, and delete any forks.

### 3. Audit exposure

Check the Atlas access logs for connections you do not recognise, and review the audit log for
privileged actions you did not perform.

## Preventing recurrence

- `.gitignore` now covers dumps and the recovery scripts.
- Never commit a database export. If you need sample data, use `server/scripts/seed.ts`, which
  generates records rather than copying real ones.
- Consider a pre-commit secret scanner (gitleaks) in `.husky/pre-commit`.

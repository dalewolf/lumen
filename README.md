# Lumen

A static demo site for a small home goods shop: sign-in, a home page, an analytics page and an inventory page (both with sample data), shop notes (a rich text editor), and an account page. No build step, no backend, about 15 KB in total.

**Run it:** open `index.html`, or serve the folder (`npx serve`). Demo password: `portfolio`.

**Host on GitHub Pages:** push the files to a repo, then Settings > Pages > deploy from the main branch, root folder.

**Set your own password.** Run this, then paste the printed object over `var D = {...}` in `auth.js`:

```
node -e "const c=require('crypto'),s=c.randomBytes(16).toString('hex');console.log(JSON.stringify({salt:s,hash:c.pbkdf2Sync(process.argv[1],Buffer.from(s,'hex'),150000,32,'sha256').toString('hex'),it:150000}))" "your password"
```

Also delete the `Demo password` line in `index.html`.

**What the password does:** it keeps casual visitors out of the demo. It is not security. The code and hash are public in your repo, and a short password can be guessed offline, so never put real data in the site.

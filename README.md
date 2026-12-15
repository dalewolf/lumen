# Lumen

A small back-office demo for an imaginary home goods shop. It has a password screen, a home page, sales analytics, an inventory view, shop notes and an account page. Everything runs in the browser: plain HTML, CSS and JavaScript, no build step, no backend, no dependencies, about 25 KB in total.

> **Live demo:** `https://<your-username>.github.io/<repo-name>/`  
> **Demo password:** `portfolio`

## Pages

| Page | What it shows |
|---|---|
| **Home** | A short intro to the shop and links to each tool |
| **Analytics** | Revenue, orders, conversion and average order for 3, 6 or 12 months, with a revenue chart, channel split and top products. Generated sample data |
| **Inventory** | Eight sample items with search. Select one to open a card with SKU, stock, reorder level, price, cost, margin, supplier and more |
| **Notes** | A rich text editor (headings, bold, italic, quotes, lists) that saves as you type and downloads as `.txt` |
| **Account** | Display name, light or dark theme, change password, and clear your data |

## Run it locally

Serve the folder rather than opening the files directly. Browsers treat `file://` pages as separate sites, which can break the sign-in (Firefox in particular).

```bash
npx serve            # or: python -m http.server 8000
```

## Deploy to GitHub Pages

1. Push the files to a repository.
2. Go to **Settings > Pages**.
3. Choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.

## Set your own password

The password is stored as a salted PBKDF2-SHA-256 hash (150,000 rounds) in `auth.js`. To replace it, run this with your password:

```bash
node -e "const c=require('crypto'),s=c.randomBytes(16).toString('hex');console.log(JSON.stringify({salt:s,hash:c.pbkdf2Sync(process.argv[1],Buffer.from(s,'hex'),150000,32,'sha256').toString('hex'),it:150000}))" "your password"
```

Paste the printed object over `var D = {...}` in `auth.js`, then delete the **Demo password** line in `index.html`.

## What the password does, and does not

It keeps casual visitors out of the demo and nothing more. The site is static, so the code and the hash are public in your repo, and a short password can be guessed offline. Use a long passphrase if you change it, and **never put real data in this site**.

## Project layout

```
index.html       sign-in
home.html        home page
analytics.html   sales analytics (sample data)
inventory.html   inventory list and item cards (sample data)
notes.html       rich text notes
account.html     account settings
auth.js          sign-in, theme and the shared menu
style.css        all styles, with light and dark themes
```

## Saved in your browser

Nothing is sent anywhere. These keys live in `localStorage`, except the sign-in flag, which clears when you close the tab.

| Key | Holds |
|---|---|
| `lumen_note` | Your note |
| `lumen_name` | Display name |
| `lumen_theme` | `system`, `light` or `dark` |
| `lumen_pw` | A password you changed on the Account page (hash only) |
| `lumen_ok` | Signed-in flag (`sessionStorage`) |

## Make it yours

- **Name and wording:** search for "Lumen" across the HTML files and `auth.js`.
- **Colours:** change the variables at the top of `style.css`.
- **Sample data:** edit the `items` list in `inventory.html` and the numbers near the top of the script in `analytics.html`.

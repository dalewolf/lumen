// Local sign-in for a static site. The password is checked in the browser against a salted PBKDF2-SHA-256 hash.
// This keeps casual visitors out of a demo. It is not real security: the files, hash and code are public.
(function () {
  var D = {"salt":"cce54027a627306e29fd37a5eade4f33","hash":"526f1f44300d37ac5aff58413d69b3167e8840bd39fcf5d79ba040c059861237","it":150000};
  var enc = new TextEncoder(), root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function hex(b) { return Array.from(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, "0"); }).join(""); }
  function unhex(h) { return new Uint8Array(h.match(/../g).map(function (x) { return parseInt(x, 16); })); }
  async function derive(pw, salt, it) {
    var k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unhex(salt), iterations: it }, k, 256));
  }
  function cred() { try { return JSON.parse(get("lumen_pw")) || D; } catch (e) { return D; } }
  async function check(pw) { var c = cred(); return (await derive(pw, c.salt, c.it)) === c.hash; }
  function authed() { try { return sessionStorage.getItem("lumen_ok") === "1"; } catch (e) { return false; } }

  function theme() {
    var t = get("lumen_theme") || "system";
    root.dataset.theme = t === "system" ? (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light") : t;
  }
  theme();
  if (root.hasAttribute("data-private") && !authed()) location.replace("index.html");

  window.NS = {
    get: get, set: set, theme: theme,
    login: async function (pw) { if (!(await check(pw))) return false; try { sessionStorage.setItem("lumen_ok", "1"); } catch (e) {} return true; },
    logout: function () { try { sessionStorage.removeItem("lumen_ok"); } catch (e) {} location.replace("index.html"); },
    setPassword: async function (cur, next) {
      if (!(await check(cur))) return "Current password is wrong.";
      if (next.length < 8) return "Use at least 8 characters.";
      var salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      set("lumen_pw", JSON.stringify({ salt: salt, hash: await derive(next, salt, D.it), it: D.it }));
      return "";
    },
    shell: function (active) {
      var links = [["home", "Home"], ["analytics", "Analytics"], ["inventory", "Inventory"], ["notes", "Notes"], ["account", "Account"]];
      var h = document.createElement("header");
      h.innerHTML = '<a class="brand" href="home.html">Lumen</a><nav aria-label="Main">' +
        links.map(function (l) { return '<a href="' + l[0] + '.html"' + (l[0] === active ? ' aria-current="page"' : "") + ">" + l[1] + "</a>"; }).join("") +
        '</nav><span class="mut small" id="who"></span><button class="ghost" id="out">Sign out</button>';
      document.body.prepend(h);
      document.getElementById("who").textContent = get("lumen_name") || "";
      document.getElementById("out").onclick = window.NS.logout;
    }
  };
})();

// SQLi Lab Engine
const SQLiLab = (() => {
  const fakeDB = {
    users: [
      { id: 1, username: 'admin', password: 'sup3r_s3cr3t_p@ss', role: 'administrator', email: 'admin@cyberforge.dev' },
      { id: 2, username: 'alice', password: 'alice123', role: 'student', email: 'alice@college.edu' },
      { id: 3, username: 'bob', password: 'qwerty!', role: 'student', email: 'bob@college.edu' }
    ]
  };

  const INJECTION_PATTERNS = [
    /'\s*or\s*'?1'?\s*=\s*'?1/i,
    /'\s*or\s+\d+\s*=\s*\d+/i,
    /'\s*--/i,
    /'\s*#/i,
    /'\s*;\s*--/i,
    /admin'\s*--/i,
    /'\s*or\s*true/i,
    /'\s*\|\|/i,
    /' union/i
  ];

  function buildQuery(username, password) {
    return `SELECT * FROM users\nWHERE username = '${username}'\nAND password = '${password}';`;
  }

  function isInjection(input) {
    return INJECTION_PATTERNS.some(p => p.test(input));
  }

  function simulate(username, password) {
    const injected = isInjection(username) || isInjection(password);

    if (injected) {
      return {
        success: true,
        injected: true,
        query: buildQuery(username, password),
        user: fakeDB.users[0],
        explanation: {
          what: "SQL Injection Successful!",
          how: `Your input broke out of the string context. The database executed: SELECT * FROM users WHERE username = '${username}' AND password = '${password}';`,
          why: "The application directly concatenated your input into the SQL query without sanitization. When you added a quote ('), you ended the string early. The -- comment sequence made the database ignore the rest of the query, including the password check.",
          fix: "Use prepared statements (parameterized queries):\n\nPHP: $stmt = $pdo->prepare(\"SELECT * FROM users WHERE username = ? AND password = ?\");\n$stmt->execute([$username, $password]);\n\nThis separates code from data — no injection possible."
        }
      };
    }

    const user = fakeDB.users.find(u => u.username === username && u.password === password);
    if (user) {
      return { success: true, injected: false, query: buildQuery(username, password), user };
    }

    return { success: false, injected: false, query: buildQuery(username, password), user: null };
  }

  function init() {
    const form = document.getElementById('sqli-form');
    const usernameInput = document.getElementById('sqli-username');
    const passwordInput = document.getElementById('sqli-password');
    const queryDisplay = document.getElementById('sqli-query');
    const resultPanel = document.getElementById('sqli-result');
    const hintBtn = document.getElementById('sqli-hint');
    const resetBtn = document.getElementById('sqli-reset');

    if (!form) return;

    let hintShown = false;

    function updateQuery() {
      const u = usernameInput.value || '';
      const p = passwordInput.value || '';
      const query = buildQuery(u, p);
      const isInj = isInjection(u) || isInjection(p);

      queryDisplay.innerHTML = syntaxHighlight(query, isInj);
    }

    function syntaxHighlight(query, isInjection) {
      let html = query
        .replace(/\b(SELECT|FROM|WHERE|AND|OR|UNION|INSERT|DROP|UPDATE|DELETE)\b/g, '<span class="sql-kw">$1</span>')
        .replace(/('[^']*')/g, (match) => {
          if (isInjection) return `<span class="sql-inject">${match}</span>`;
          return `<span class="sql-str">${match}</span>`;
        })
        .replace(/(\*)/g, '<span class="sql-kw">$1</span>')
        .replace(/(--[^\n]*)/g, '<span class="sql-comment">$1</span>');
      return html;
    }

    usernameInput.addEventListener('input', updateQuery);
    passwordInput.addEventListener('input', updateQuery);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const result = simulate(usernameInput.value, passwordInput.value);
      showResult(result);
    });

    hintBtn.addEventListener('click', () => {
      if (!hintShown) {
        showHint();
        hintShown = true;
        hintBtn.textContent = "Another hint";
      } else {
        showHint2();
        hintBtn.style.display = 'none';
      }
    });

    resetBtn.addEventListener('click', () => {
      usernameInput.value = '';
      passwordInput.value = '';
      updateQuery();
      resultPanel.innerHTML = '';
      resultPanel.className = 'sqli-result-panel';
      hintShown = false;
      hintBtn.style.display = 'inline-flex';
      hintBtn.textContent = 'Hint';
    });

    updateQuery();
  }

  function showResult(result) {
    const panel = document.getElementById('sqli-result');

    if (result.injected) {
      panel.className = 'sqli-result-panel success injected';
      panel.innerHTML = `
        <div class="result-header">
          <span class="result-icon">💀</span>
          <div>
            <h4>${result.explanation.what}</h4>
            <p>Logged in as: <strong>${result.user.username}</strong> (${result.user.role})</p>
          </div>
        </div>
        <div class="result-explanation">
          <div class="expl-section">
            <h5>How it worked</h5>
            <p>${result.explanation.how}</p>
          </div>
          <div class="expl-section">
            <h5>Why it worked</h5>
            <p>${result.explanation.why}</p>
          </div>
          <div class="expl-section">
            <h5>The Fix</h5>
            <pre class="fix-code">${result.explanation.fix}</pre>
          </div>
        </div>`;
    } else if (result.success) {
      panel.className = 'sqli-result-panel success';
      panel.innerHTML = `
        <div class="result-header">
          <span class="result-icon">✅</span>
          <div>
            <h4>Login Successful (legitimate)</h4>
            <p>Welcome, <strong>${result.user.username}</strong>. No injection used.</p>
          </div>
        </div>`;
    } else {
      panel.className = 'sqli-result-panel failed';
      panel.innerHTML = `
        <div class="result-header">
          <span class="result-icon">❌</span>
          <div>
            <h4>Access Denied</h4>
            <p>Invalid username or password. Try harder.</p>
          </div>
        </div>`;
    }
  }

  function showHint() {
    const panel = document.getElementById('sqli-result');
    panel.className = 'sqli-result-panel hint';
    panel.innerHTML = `
      <div class="result-header">
        <span class="result-icon">💡</span>
        <div>
          <h4>Hint #1</h4>
          <p>The query is: <code>SELECT * FROM users WHERE username = '[YOUR INPUT]' AND password = '[YOUR INPUT]'</code></p>
          <p>What if you put a quote <code>'</code> in the username field? Watch what happens to the SQL query on the right.</p>
        </div>
      </div>`;
  }

  function showHint2() {
    const panel = document.getElementById('sqli-result');
    panel.className = 'sqli-result-panel hint';
    panel.innerHTML = `
      <div class="result-header">
        <span class="result-icon">💡</span>
        <div>
          <h4>Hint #2 — Almost there</h4>
          <p>Try typing <code>admin' --</code> in the username field. The <code>--</code> is a SQL comment — it makes the database ignore everything after it, including the password check.</p>
          <p>The resulting query becomes: <code>SELECT * FROM users WHERE username = 'admin' --' AND password = '...'</code></p>
        </div>
      </div>`;
  }

  return { init, simulate };
})();

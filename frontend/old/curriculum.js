const curriculum = {
  meta: {
    name: "CyberForge",
    version: "1.0",
    tagline: "Your structured path from CS student to ethical hacker."
  },
  phases: [
    {
      id: "phase-1",
      title: "Foundations",
      subtitle: "Master the ground before you exploit it",
      icon: "⚡",
      difficulty: "beginner",
      color: "#00ff88",
      available: true,
      topics: [
        {
          id: "linux-basics",
          title: "Linux CLI Basics",
          duration: "3 hrs",
          summary: "All hacking happens in the terminal. Learn to navigate, control files, manage processes, and pipe commands like a pro. This is non-negotiable.",
          keyPoints: [
            "Navigation: cd, ls, pwd, find, locate",
            "File permissions: chmod, chown, rwx model",
            "Process management: ps, top, kill, jobs",
            "Power tools: grep, awk, sed, cut, sort",
            "SSH: remote access and key-based auth",
            "Shell scripting fundamentals"
          ],
          resources: [
            { name: "OverTheWire: Bandit", url: "https://overthewire.org/wargames/bandit/", type: "lab", label: "Wargame" },
            { name: "TryHackMe: Linux Fundamentals", url: "https://tryhackme.com/module/linux-fundamentals", type: "course", label: "Free" },
            { name: "linuxcommand.org", url: "https://linuxcommand.org/lc3_learning_the_shell.php", type: "reading", label: "Reading" },
            { name: "explainshell.com", url: "https://explainshell.com/", type: "tool", label: "Tool" }
          ],
          lab: null
        },
        {
          id: "networking",
          title: "Networking Fundamentals",
          duration: "3 hrs",
          summary: "You can't hack what you don't understand. Learn how data moves across networks — from your laptop to a server and back.",
          keyPoints: [
            "OSI model — which layer does what",
            "TCP/IP, UDP — how packets travel",
            "IP addressing and subnetting (CIDR)",
            "DNS — from domain to IP",
            "HTTP/HTTPS — request/response cycle",
            "Common ports: 22, 80, 443, 3306, 3389"
          ],
          resources: [
            { name: "TryHackMe: Pre-Security", url: "https://tryhackme.com/path/outline/presecurity", type: "course", label: "Free" },
            { name: "Professor Messer Networking", url: "https://www.professormesser.com/network-plus/n10-008/n10-008-training-course/", type: "video", label: "Video" },
            { name: "Subnet Calculator", url: "https://www.subnet-calculator.com/", type: "tool", label: "Tool" }
          ],
          lab: null
        },
        {
          id: "python-hacking",
          title: "Python for Hackers",
          duration: "4 hrs",
          summary: "You already know Python. Now use it offensively. Automate recon, write scanners, build exploits, parse data — Python is the hacker's Swiss Army knife.",
          keyPoints: [
            "Socket programming — raw TCP/UDP connections",
            "requests library — web scraping and API calls",
            "subprocess — run shell commands from Python",
            "argparse — build proper CLI tools",
            "scapy — craft and send network packets",
            "Pattern: script structure for pentest automation"
          ],
          resources: [
            { name: "Black Hat Python (book)", url: "https://nostarch.com/black-hat-python2E", type: "book", label: "Book" },
            { name: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com/", type: "reading", label: "Free" },
            { name: "TryHackMe: Python Basics", url: "https://tryhackme.com/room/pythonbasics", type: "course", label: "Free" }
          ],
          lab: null
        },
        {
          id: "cryptography",
          title: "Cryptography Basics",
          duration: "2 hrs",
          summary: "Understand what you're breaking. Hashing, symmetric/asymmetric encryption, PKI — without this, you won't understand 80% of modern attacks.",
          keyPoints: [
            "Hashing: MD5, SHA-1, SHA-256 — one-way, not encryption",
            "Symmetric encryption: AES — same key for encrypt/decrypt",
            "Asymmetric: RSA — public key encrypts, private decrypts",
            "PKI and SSL/TLS — how HTTPS works",
            "Common attacks: hash collision, padding oracle, weak keys",
            "CryptoHack challenges"
          ],
          resources: [
            { name: "CryptoHack Platform", url: "https://cryptohack.org/", type: "lab", label: "Free" },
            { name: "Computerphile: Encryption", url: "https://www.youtube.com/user/Computerphile", type: "video", label: "YouTube" },
            { name: "Khan Academy: Cryptography", url: "https://www.khanacademy.org/computing/computer-science/cryptography", type: "course", label: "Free" }
          ],
          lab: null
        },
        {
          id: "lab-setup",
          title: "Lab Environment Setup",
          duration: "1 hr",
          summary: "Never hack from your main machine. Set up an isolated lab with Kali Linux. This is your legal, safe sandbox for everything that follows.",
          keyPoints: [
            "VirtualBox or VMware — hypervisor setup",
            "Kali Linux — the hacker OS: install + configure",
            "Snapshot workflow — always snapshot before attacking",
            "Network modes: NAT vs Host-Only vs Bridged",
            "Alternative: TryHackMe AttackBox (no install needed)",
            "Essential tools pre-installed in Kali"
          ],
          resources: [
            { name: "Kali Linux Official Docs", url: "https://www.kali.org/docs/", type: "reading", label: "Official" },
            { name: "TryHackMe AttackBox", url: "https://tryhackme.com/", type: "tool", label: "No Install" },
            { name: "VirtualBox Download", url: "https://www.virtualbox.org/", type: "tool", label: "Free" }
          ],
          lab: null
        }
      ]
    },
    {
      id: "phase-2",
      title: "Web Hacking",
      subtitle: "Break the web before you build it",
      icon: "🕸",
      difficulty: "intermediate",
      color: "#ffd32a",
      available: true,
      topics: [
        {
          id: "how-web-works",
          title: "How Web Apps Work",
          duration: "2 hrs",
          summary: "Before breaking a web app, understand how it breathes. HTTP, cookies, sessions, CORS — you need to see the invisible scaffolding of every website.",
          keyPoints: [
            "HTTP methods: GET, POST, PUT, DELETE, OPTIONS",
            "Request/response anatomy — headers, body, status codes",
            "Cookies vs localStorage vs sessionStorage",
            "Sessions and JWTs — how auth state is maintained",
            "Same-Origin Policy and CORS",
            "Browser DevTools — your first hacking tool"
          ],
          resources: [
            { name: "MDN: HTTP Overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "reading", label: "Free" },
            { name: "TryHackMe: How the Web Works", url: "https://tryhackme.com/module/how-the-web-works", type: "course", label: "Free" },
            { name: "Burp Suite Community", url: "https://portswigger.net/burp/communitydownload", type: "tool", label: "Free Tool" }
          ],
          lab: null
        },
        {
          id: "owasp-top10",
          title: "OWASP Top 10",
          duration: "2 hrs",
          summary: "The bible of web vulnerabilities. Every penetration tester and every developer needs to know this list. Learn what each vulnerability means and why it exists.",
          keyPoints: [
            "A01: Broken Access Control",
            "A02: Cryptographic Failures",
            "A03: Injection (SQLi, XSS, etc.)",
            "A04: Insecure Design",
            "A05: Security Misconfiguration",
            "A06–A10: Vulnerable Components, Auth Failures, Integrity Failures, Logging Failures, SSRF"
          ],
          resources: [
            { name: "OWASP Official Top 10", url: "https://owasp.org/Top10/", type: "reading", label: "Official" },
            { name: "TryHackMe: OWASP Top 10", url: "https://tryhackme.com/room/owasptop10", type: "lab", label: "Free" },
            { name: "PortSwigger: Web Security Overview", url: "https://portswigger.net/web-security", type: "course", label: "Free" }
          ],
          lab: null
        },
        {
          id: "sql-injection",
          title: "SQL Injection",
          duration: "3 hrs",
          summary: "The most famous web vulnerability. Still found in real apps. As a CS student who knows SQL, you already have 80% of the knowledge — now weaponize it.",
          keyPoints: [
            "Classic SQLi: breaking out of string context with ' OR 1=1 --",
            "Union-based: extract data from other tables",
            "Error-based: get info from database error messages",
            "Blind SQLi: boolean and time-based when no output shown",
            "SQLMap — automate detection and exploitation",
            "Prevention: prepared statements, parameterized queries"
          ],
          resources: [
            { name: "PortSwigger: SQL Injection Labs", url: "https://portswigger.net/web-security/sql-injection", type: "lab", label: "Free" },
            { name: "TryHackMe: SQL Injection", url: "https://tryhackme.com/room/sqlinjectionlm", type: "lab", label: "Free" },
            { name: "HackTheBox: SQL Injection Fundamentals", url: "https://academy.hackthebox.com/module/details/33", type: "course", label: "Paid" }
          ],
          lab: "sqli"
        },
        {
          id: "xss",
          title: "Cross-Site Scripting (XSS)",
          duration: "3 hrs",
          summary: "Inject JavaScript into a victim's browser. Steal sessions, redirect users, log keystrokes. XSS is everywhere and still #3 on OWASP.",
          keyPoints: [
            "Reflected XSS: payload in URL, executed immediately",
            "Stored XSS: payload saved in DB, hits every visitor",
            "DOM-based XSS: client-side JavaScript processes attacker input",
            "Payloads: <script>alert(1)</script>, event handlers, SVG",
            "Real impact: session hijacking via document.cookie",
            "Prevention: output encoding, CSP headers, DOMPurify"
          ],
          resources: [
            { name: "PortSwigger: XSS Labs", url: "https://portswigger.net/web-security/cross-site-scripting", type: "lab", label: "Free" },
            { name: "TryHackMe: XSS", url: "https://tryhackme.com/room/xssgi", type: "lab", label: "Free" },
            { name: "XSS Game by Google", url: "https://xss-game.appspot.com/", type: "lab", label: "Free" }
          ],
          lab: null
        },
        {
          id: "broken-auth",
          title: "Broken Authentication",
          duration: "2 hrs",
          summary: "When login systems fail. Brute force, credential stuffing, weak tokens — authentication is the front door and it's often unlocked.",
          keyPoints: [
            "Brute force attacks — Hydra, Burp Intruder",
            "Credential stuffing — reusing leaked passwords",
            "Default credentials — admin/admin still works in 2025",
            "Weak session tokens — predictable or short JWTs",
            "Password reset flaws — guessable tokens",
            "MFA bypass techniques"
          ],
          resources: [
            { name: "PortSwigger: Authentication Labs", url: "https://portswigger.net/web-security/authentication", type: "lab", label: "Free" },
            { name: "TryHackMe: Authentication Bypass", url: "https://tryhackme.com/room/authenticationbypass", type: "lab", label: "Free" }
          ],
          lab: null
        },
        {
          id: "idor",
          title: "IDOR & Broken Access Control",
          duration: "2 hrs",
          summary: "Access data you shouldn't. Change /user/1234 to /user/1235 — that's IDOR. The most common API vulnerability and stupidly easy to find.",
          keyPoints: [
            "Insecure Direct Object References — changing IDs in URLs",
            "Horizontal privilege escalation — accessing other users' data",
            "Vertical privilege escalation — accessing admin functions",
            "API fuzzing — cycling through IDs programmatically",
            "Mass assignment — sending extra fields in JSON",
            "Prevention: server-side authorization on every request"
          ],
          resources: [
            { name: "PortSwigger: Access Control Labs", url: "https://portswigger.net/web-security/access-control", type: "lab", label: "Free" },
            { name: "TryHackMe: IDOR", url: "https://tryhackme.com/room/idor", type: "lab", label: "Free" }
          ],
          lab: null
        },
        {
          id: "file-inclusion",
          title: "File Inclusion & Path Traversal",
          duration: "2 hrs",
          summary: "Read files on the server you're not supposed to. From config files to /etc/passwd to full RCE — LFI is underrated and powerful.",
          keyPoints: [
            "Path traversal: ../../etc/passwd in file parameters",
            "LFI: Local File Inclusion — include server-side files",
            "LFI to RCE: via log poisoning, PHP wrappers",
            "RFI: Remote File Inclusion — include attacker-hosted files",
            "Null byte bypass: filename.php%00.jpg",
            "Prevention: whitelist allowed files, never trust user path input"
          ],
          resources: [
            { name: "PortSwigger: File Path Traversal", url: "https://portswigger.net/web-security/file-path-traversal", type: "lab", label: "Free" },
            { name: "TryHackMe: File Inclusion", url: "https://tryhackme.com/room/fileinc", type: "lab", label: "Free" }
          ],
          lab: null
        }
      ]
    },
    {
      id: "phase-3",
      title: "Network Attacks",
      subtitle: "Own the network, own the machine",
      icon: "📡",
      difficulty: "intermediate",
      color: "#ff9f43",
      available: false,
      topics: [
        { id: "nmap", title: "Nmap & Scanning", duration: "3 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null },
        { id: "wireshark", title: "Wireshark & Traffic Analysis", duration: "3 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null },
        { id: "mitm", title: "ARP Poisoning & MitM", duration: "3 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null }
      ]
    },
    {
      id: "phase-4",
      title: "Exploitation",
      subtitle: "Turn vulnerabilities into access",
      icon: "💥",
      difficulty: "advanced",
      color: "#ff4757",
      available: false,
      topics: [
        { id: "metasploit", title: "Metasploit Basics", duration: "4 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null },
        { id: "bof", title: "Buffer Overflow Concepts", duration: "4 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null }
      ]
    },
    {
      id: "phase-5",
      title: "Post Exploitation",
      subtitle: "You're in. Now what?",
      icon: "🎯",
      difficulty: "advanced",
      color: "#ff4757",
      available: false,
      topics: [
        { id: "privesc", title: "Privilege Escalation", duration: "5 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null }
      ]
    },
    {
      id: "phase-6",
      title: "Red Team Ops",
      subtitle: "Think like an adversary",
      icon: "🔴",
      difficulty: "advanced",
      color: "#a29bfe",
      available: false,
      topics: [
        { id: "social-eng", title: "Social Engineering", duration: "3 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null }
      ]
    },
    {
      id: "phase-7",
      title: "Defense & Blue Team",
      subtitle: "Protect what you can break",
      icon: "🛡",
      difficulty: "intermediate",
      color: "#74b9ff",
      available: false,
      topics: [
        { id: "siem", title: "SIEM & Log Analysis", duration: "3 hrs", summary: "Coming soon.", keyPoints: [], resources: [], lab: null }
      ]
    }
  ],
  resources: [
    { name: "TryHackMe", desc: "Best beginner-friendly hacking platform. Browser-based labs.", url: "https://tryhackme.com", icon: "🟢", badge: "Recommended" },
    { name: "HackTheBox", desc: "More advanced CTF-style machines. Great for intermediate+.", url: "https://hackthebox.com", icon: "⬛", badge: "Intermediate" },
    { name: "PortSwigger Web Academy", desc: "The best free resource for web hacking. 100% free labs.", url: "https://portswigger.net/web-security", icon: "🔵", badge: "Free" },
    { name: "OverTheWire", desc: "Classic Linux wargames. Start with Bandit.", url: "https://overthewire.org", icon: "🟡", badge: "Free" },
    { name: "PentesterLab", desc: "Hands-on web exploitation exercises.", url: "https://pentesterlab.com", icon: "🔴", badge: "Freemium" },
    { name: "CryptoHack", desc: "Learn cryptography by breaking challenges.", url: "https://cryptohack.org", icon: "🟣", badge: "Free" },
    { name: "OWASP Top 10", desc: "The official web vulnerability reference.", url: "https://owasp.org/Top10/", icon: "🌐", badge: "Reference" },
    { name: "GTFOBins", desc: "Unix binaries that can be used to bypass security.", url: "https://gtfobins.github.io/", icon: "🔧", badge: "Reference" }
  ]
};

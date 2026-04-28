// Fake Bash Terminal Simulator
const Terminal = (() => {
  const fs = {
    '/': { type: 'dir', children: ['home', 'etc', 'var', 'tmp'] },
    '/home': { type: 'dir', children: ['hacker'] },
    '/home/hacker': { type: 'dir', children: ['notes.txt', 'tools', 'targets.txt'] },
    '/home/hacker/tools': { type: 'dir', children: ['scanner.py', 'exploit.py'] },
    '/home/hacker/notes.txt': {
      type: 'file', content: `# Recon Notes
Target: 192.168.1.105
Open ports: 22, 80, 3306
OS: Ubuntu 20.04

Next steps:
- Check MySQL (port 3306)
- Look for SQLi on login page
- Enumerate hidden directories` },
    '/home/hacker/targets.txt': {
      type: 'file', content: `# Practice Targets (Legal)
1. TryHackMe machines - https://tryhackme.com
2. HackTheBox - https://hackthebox.com
3. VulnHub VMs - https://vulnhub.com
4. DVWA (local) - http://localhost/dvwa

!! Never test on systems you don't own !!` },
    '/home/hacker/tools/scanner.py': {
      type: 'file', content: `#!/usr/bin/env python3
import socket
import sys

def scan(host, ports):
    open_ports = []
    for port in ports:
        s = socket.socket()
        s.settimeout(1)
        if s.connect_ex((host, port)) == 0:
            open_ports.append(port)
        s.close()
    return open_ports

if __name__ == '__main__':
    host = sys.argv[1] if len(sys.argv) > 1 else '127.0.0.1'
    ports = range(1, 1025)
    print(f"Scanning {host}...")
    results = scan(host, ports)
    for p in results:
        print(f"[OPEN] {p}")` },
    '/etc': { type: 'dir', children: ['passwd', 'hosts', 'shadow'] },
    '/etc/passwd': {
      type: 'file', content: `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
hacker:x:1000:1000:hacker,,,:/home/hacker:/bin/bash
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin` },
    '/etc/hosts': {
      type: 'file', content: `127.0.0.1   localhost
127.0.1.1   cyberforge
192.168.1.105  target.lab` },
    '/etc/shadow': { type: 'file', content: 'Permission denied.' },
    '/var': { type: 'dir', children: ['log', 'www'] },
    '/var/log': { type: 'dir', children: ['auth.log'] },
    '/var/log/auth.log': {
      type: 'file', content: `Apr 27 14:22:01 cyberforge sshd[1234]: Failed password for root from 192.168.1.1 port 22 ssh2
Apr 27 14:22:03 cyberforge sshd[1234]: Failed password for root from 192.168.1.1 port 22 ssh2
Apr 27 14:22:31 cyberforge sshd[1235]: Accepted password for hacker from 192.168.1.10 port 44321 ssh2
Apr 27 14:23:01 cyberforge sudo[1240]: hacker : TTY=pts/0 ; CWD=/home/hacker ; USER=root ; COMMAND=/usr/bin/nmap` },
    '/tmp': { type: 'dir', children: [] }
  };

  let cwd = '/home/hacker';
  let history = [];
  let histIndex = -1;

  function resolvePath(path) {
    if (path.startsWith('/')) return path.replace(/\/+$/, '') || '/';
    const parts = cwd.split('/').filter(Boolean);
    const newParts = path.split('/').filter(Boolean);
    for (const p of newParts) {
      if (p === '..') parts.pop();
      else if (p !== '.') parts.push(p);
    }
    return '/' + parts.join('/') || '/';
  }

  function getNode(path) {
    const resolved = resolvePath(path);
    return fs[resolved] || null;
  }

  const commands = {
    help: () => `Available commands:
  <span class="t-kw">ls</span>          list directory contents
  <span class="t-kw">cd</span> [dir]    change directory
  <span class="t-kw">pwd</span>         print working directory
  <span class="t-kw">cat</span> [file]  print file contents
  <span class="t-kw">whoami</span>      current user
  <span class="t-kw">id</span>          user identity
  <span class="t-kw">uname</span>       system info
  <span class="t-kw">nmap</span>        simulated port scanner
  <span class="t-kw">clear</span>       clear terminal
  <span class="t-kw">echo</span>        print text`,

    pwd: () => `<span class="t-path">${cwd}</span>`,

    whoami: () => `<span class="t-user">hacker</span>`,

    id: () => `uid=1000(<span class="t-user">hacker</span>) gid=1000(hacker) groups=1000(hacker),4(adm),24(cdrom),27(sudo)`,

    uname: (args) => {
      if (args.includes('-a')) return `Linux cyberforge 5.15.0-91-generic #101-Ubuntu SMP Tue Nov 14 13:30:08 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux`;
      return `Linux`;
    },

    ls: (args) => {
      let path = cwd;
      const flags = args.filter(a => a.startsWith('-'));
      const pathArg = args.find(a => !a.startsWith('-'));
      if (pathArg) path = resolvePath(pathArg);

      const node = getNode(path);
      if (!node) return `<span class="t-err">ls: cannot access '${pathArg}': No such file or directory</span>`;
      if (node.type === 'file') return path.split('/').pop();
      const resolved = resolvePath(path);

      return node.children.map(name => {
        const child = fs[resolved + '/' + name] || fs[(resolved === '/' ? '' : resolved) + '/' + name];
        if (child && child.type === 'dir') return `<span class="t-dir">${name}/</span>`;
        if (name.endsWith('.py')) return `<span class="t-exec">${name}</span>`;
        return `<span class="t-file">${name}</span>`;
      }).join('  ');
    },

    cd: (args) => {
      const target = args[0];
      if (!target || target === '~') { cwd = '/home/hacker'; return ''; }
      const resolved = resolvePath(target);
      const node = fs[resolved];
      if (!node) return `<span class="t-err">cd: ${target}: No such file or directory</span>`;
      if (node.type !== 'dir') return `<span class="t-err">cd: ${target}: Not a directory</span>`;
      cwd = resolved;
      return '';
    },

    cat: (args) => {
      if (!args[0]) return `<span class="t-err">cat: missing operand</span>`;
      const resolved = resolvePath(args[0]);
      const node = fs[resolved];
      if (!node) return `<span class="t-err">cat: ${args[0]}: No such file or directory</span>`;
      if (node.type === 'dir') return `<span class="t-err">cat: ${args[0]}: Is a directory</span>`;
      if (node.content === 'Permission denied.') return `<span class="t-err">cat: ${args[0]}: Permission denied</span>`;
      return `<span class="t-output">${node.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span>`;
    },

    echo: (args) => args.join(' '),

    nmap: (args) => {
      const target = args.find(a => !a.startsWith('-')) || '127.0.0.1';
      return `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for <span class="t-highlight">${target}</span>
Host is up (0.0021s latency).
Not shown: 994 closed tcp ports (conn-refused)
PORT     STATE SERVICE    VERSION
<span class="t-open">22/tcp   open  ssh        OpenSSH 8.9p1</span>
<span class="t-open">80/tcp   open  http       Apache httpd 2.4.52</span>
<span class="t-open">3306/tcp open  mysql      MySQL 8.0.31</span>
443/tcp  closed https
8080/tcp closed http-proxy

Nmap done: 1 IP address (1 host up) scanned in 2.43 seconds`;
    },

    clear: () => { clearTerminal(); return null; },
    exit: () => `<span class="t-err">Can't exit. You're already in the matrix.</span>`
  };

  function clearTerminal() {
    const output = document.getElementById('terminal-output');
    if (output) output.innerHTML = '';
  }

  function run(input) {
    input = input.trim();
    if (!input) return '';
    history.unshift(input);
    histIndex = -1;

    const parts = input.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (commands[cmd]) {
      const result = commands[cmd](args);
      return result === null ? null : (result || '');
    }

    if (cmd === 'sudo') {
      if (args[0] === 'su' || (args[0] === '-' && args[1] === 'root')) {
        return `<span class="t-err">[sudo] password for hacker: 
hacker is not in the sudoers file. This incident will be reported.</span>`;
      }
      return `<span class="t-warn">sudo: ${args.join(' ')}: command not found</span>`;
    }

    return `<span class="t-err">${cmd}: command not found. Type <span class="t-kw">help</span> for available commands.</span>`;
  }

  function getPrompt() {
    const dir = cwd === '/home/hacker' ? '~' : cwd.split('/').pop();
    return `<span class="t-user">hacker</span><span class="t-at">@</span><span class="t-host">cyberforge</span><span class="t-sep">:</span><span class="t-path">${dir}</span><span class="t-dollar">$</span>`;
  }

  function init() {
    const termInput = document.getElementById('terminal-input');
    const termOutput = document.getElementById('terminal-output');
    const termForm = document.getElementById('terminal-form');

    if (!termInput || !termOutput) return;

    function appendLine(html, type = 'output') {
      const line = document.createElement('div');
      line.className = `t-line t-${type}`;
      line.innerHTML = html;
      termOutput.appendChild(line);
      termOutput.scrollTop = termOutput.scrollHeight;
    }

    function appendCommand(cmd) {
      appendLine(`${getPrompt()} <span class="t-cmd">${cmd}</span>`, 'prompt');
    }

    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = termInput.value;
      termInput.value = '';

      appendCommand(input);

      if (!input.trim()) return;

      const result = run(input);
      if (result !== null && result !== '') {
        appendLine(result);
      }
    });

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (histIndex < history.length - 1) {
          histIndex++;
          termInput.value = history[histIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIndex > 0) {
          histIndex--;
          termInput.value = history[histIndex];
        } else {
          histIndex = -1;
          termInput.value = '';
        }
      }
    });

    // Welcome message
    appendLine(`<span class="t-green">CyberForge Terminal v1.0</span> — Simulated Linux Environment`);
    appendLine(`Type <span class="t-kw">help</span> for commands. Type <span class="t-kw">ls</span> to start exploring.`);
    appendLine('');
  }

  return { init, getPrompt };
})();

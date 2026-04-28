/**
 * CyberForge Academy — Questions Bank
 * Each module has 2-3 questions. Answers are case-insensitive.
 * XP is awarded per-question upon module completion.
 */
const questionsBank = {
  "linux-basics": {
    questions: [
      { id: "lb1", text: "What command lists all files (including hidden ones) in a Linux directory?", answer: "ls -la", hint: "Two flags: long format + all" },
      { id: "lb2", text: "What does the 'chmod 777' command do to a file's permissions?", answer: "gives read write execute to all", hint: "Owner, Group, Others — all get everything" },
      { id: "lb3", text: "What command is used to securely connect to a remote server via command line?", answer: "ssh", hint: "Secure _____ ____" }
    ],
    xpPerQuestion: 10
  },
  "networking": {
    questions: [
      { id: "net1", text: "How many layers does the OSI model have?", answer: "7", hint: "Think: Please Do Not Throw Sausage Pizza Away" },
      { id: "net2", text: "What protocol resolves domain names to IP addresses?", answer: "dns", hint: "Domain Name _____" },
      { id: "net3", text: "What is the default port number for HTTPS?", answer: "443", hint: "Not 80" }
    ],
    xpPerQuestion: 10
  },
  "python-hacking": {
    questions: [
      { id: "py1", text: "What Python library is used to craft and send raw network packets?", answer: "scapy", hint: "Not Scrapy — similar name though" },
      { id: "py2", text: "What Python module lets you create raw TCP/UDP connections?", answer: "socket", hint: "Low-level networking interface" }
    ],
    xpPerQuestion: 15
  },
  "cryptography": {
    questions: [
      { id: "cry1", text: "Is hashing a form of encryption? (yes/no)", answer: "no", hint: "Hashing is a one-way function" },
      { id: "cry2", text: "What type of encryption uses the SAME key for both encrypting and decrypting?", answer: "symmetric", hint: "sym = same" },
      { id: "cry3", text: "What algorithm is commonly used for asymmetric encryption?", answer: "rsa", hint: "Named after three people" }
    ],
    xpPerQuestion: 10
  },
  "lab-setup": {
    questions: [
      { id: "lab1", text: "What is the name of the most popular Linux distribution used for penetration testing?", answer: "kali", hint: "Named after a Hindu goddess" },
      { id: "lab2", text: "In VirtualBox, what network mode isolates the VM from external networks but allows it to talk to the host?", answer: "host-only", hint: "Host-____" }
    ],
    xpPerQuestion: 10
  },
  "how-web-works": {
    questions: [
      { id: "web1", text: "What HTTP method is typically used to submit form data to a server?", answer: "post", hint: "Not GET" },
      { id: "web2", text: "What browser security policy prevents a page from making requests to a different domain?", answer: "same-origin policy", hint: "Same-______ ______" },
      { id: "web3", text: "What is the HTTP status code for 'Not Found'?", answer: "404", hint: "The most famous error code" }
    ],
    xpPerQuestion: 10
  },
  "owasp-top10": {
    questions: [
      { id: "ow1", text: "What is the #1 vulnerability category in the OWASP Top 10 (2021)?", answer: "broken access control", hint: "A01: Broken ______ _______" },
      { id: "ow2", text: "What OWASP category covers SQL Injection and XSS?", answer: "injection", hint: "A03" }
    ],
    xpPerQuestion: 15
  },
  "sql-injection": {
    questions: [
      { id: "sq1", text: "What classic SQL injection payload bypasses a login form? (format: ' OR ___)", answer: "' or 1=1 --", hint: "Something that's always true" },
      { id: "sq2", text: "What automated tool is used to detect and exploit SQL injection vulnerabilities?", answer: "sqlmap", hint: "SQL + map" },
      { id: "sq3", text: "What type of SQL injection extracts data by appending results from another table?", answer: "union-based", hint: "Uses the SQL UNION keyword" }
    ],
    xpPerQuestion: 15
  },
  "xss": {
    questions: [
      { id: "xss1", text: "What type of XSS stores the malicious payload in the database, affecting all visitors?", answer: "stored", hint: "Also called persistent XSS" },
      { id: "xss2", text: "What JavaScript property can an attacker use via XSS to steal session cookies?", answer: "document.cookie", hint: "document.______" }
    ],
    xpPerQuestion: 15
  },
  "broken-auth": {
    questions: [
      { id: "ba1", text: "What attack tries leaked username/password pairs from other breaches against your site?", answer: "credential stuffing", hint: "Not brute force — uses KNOWN credentials" },
      { id: "ba2", text: "What is the name of the popular wordlist from a 2009 breach, often used in password attacks?", answer: "rockyou", hint: "A social media gaming company" }
    ],
    xpPerQuestion: 15
  },
  "idor": {
    questions: [
      { id: "id1", text: "What does IDOR stand for?", answer: "insecure direct object reference", hint: "Insecure Direct ______ ________" },
      { id: "id2", text: "Accessing another user's data at the SAME privilege level is called _______ privilege escalation.", answer: "horizontal", hint: "Not vertical" }
    ],
    xpPerQuestion: 15
  },
  "file-inclusion": {
    questions: [
      { id: "fi1", text: "What sequence of characters is used in a path traversal attack to move up directories?", answer: "../", hint: "dot dot slash" },
      { id: "fi2", text: "What technique poisons server log files with PHP code to escalate LFI to RCE?", answer: "log poisoning", hint: "_____ poisoning" }
    ],
    xpPerQuestion: 15
  },
  "nmap": {
    questions: [
      { id: "nm1", text: "What Nmap flag performs a SYN (stealth) scan?", answer: "-ss", hint: "Dash lowercase-s uppercase-S" },
      { id: "nm2", text: "What Nmap flag detects the version of services running on open ports?", answer: "-sv", hint: "Service Version" },
      { id: "nm3", text: "What is the Nmap feature that allows running Lua scripts for vulnerability detection called?", answer: "nse", hint: "Nmap Scripting ______" }
    ],
    xpPerQuestion: 15
  },
  "wireshark": {
    questions: [
      { id: "ws1", text: "What file format does Wireshark save captured packets in?", answer: "pcap", hint: "Packet CAPture" },
      { id: "ws2", text: "What Wireshark feature reassembles all packets in a connection to show the full data exchanged?", answer: "follow tcp stream", hint: "Follow ___ ______" }
    ],
    xpPerQuestion: 15
  },
  "mitm": {
    questions: [
      { id: "mt1", text: "What protocol does ARP spoofing exploit to intercept network traffic?", answer: "arp", hint: "Address Resolution ________" },
      { id: "mt2", text: "What must be enabled on the attacker's machine to forward intercepted traffic to the real destination?", answer: "ip forwarding", hint: "IP _________" }
    ],
    xpPerQuestion: 15
  },
  "metasploit": {
    questions: [
      { id: "ms1", text: "What is the name of Metasploit's advanced in-memory payload that provides a rich command shell?", answer: "meterpreter", hint: "Meter + interpreter" },
      { id: "ms2", text: "In Metasploit, a _______ shell makes the TARGET connect back to the ATTACKER's machine.", answer: "reverse", hint: "Opposite of 'bind'" },
      { id: "ms3", text: "What tool generates custom payloads for Metasploit? (format: msf______)", answer: "msfvenom", hint: "msf + venom" }
    ],
    xpPerQuestion: 20
  },
  "bof": {
    questions: [
      { id: "bf1", text: "In a buffer overflow, what register holds the return address that the attacker tries to overwrite? (x86)", answer: "eip", hint: "Extended Instruction Pointer" },
      { id: "bf2", text: "What is the first phase of a buffer overflow exploit, where you send increasing data to crash the app?", answer: "fuzzing", hint: "Fuzz + ing" }
    ],
    xpPerQuestion: 20
  },
  "privesc": {
    questions: [
      { id: "pe1", text: "What Linux file permission bit allows a program to execute with the owner's privileges (usually root)?", answer: "suid", hint: "Set User ID" },
      { id: "pe2", text: "What automated enumeration script is commonly used for Linux privilege escalation?", answer: "linpeas", hint: "Lin + PEAS" },
      { id: "pe3", text: "What website is the go-to reference for abusing Linux binaries with SUID/sudo for privilege escalation?", answer: "gtfobins", hint: "GTFOBins.github.io" }
    ],
    xpPerQuestion: 20
  },
  "social-eng": {
    questions: [
      { id: "se1", text: "What type of phishing targets a specific high-value individual like a CEO?", answer: "whaling", hint: "Big fish = whale" },
      { id: "se2", text: "What open-source tool is used by red teams to run simulated phishing campaigns?", answer: "gophish", hint: "Go + Phish" }
    ],
    xpPerQuestion: 15
  },
  "siem": {
    questions: [
      { id: "sm1", text: "What does SIEM stand for?", answer: "security information and event management", hint: "Security Information and ______ ___________" },
      { id: "sm2", text: "What Windows Event Log ID indicates a successful logon?", answer: "4624", hint: "46__" },
      { id: "sm3", text: "What generic detection rule format can be used across different SIEM platforms?", answer: "sigma", hint: "Like the Greek letter" }
    ],
    xpPerQuestion: 20
  }
};

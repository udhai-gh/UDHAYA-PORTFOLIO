/**
 * Udhayakrishna D — Interactive Developer CLI
 * Powered by verified resume data
 */

document.addEventListener('DOMContentLoaded', () => {
    const terminalInput = document.getElementById('terminal-input');
    const terminalHistory = document.getElementById('terminal-history');
    const terminalPills = document.querySelectorAll('.terminal-pill-btn');

    if (!terminalInput || !terminalHistory) return;

    const commandHistory = [];
    let historyIndex = -1;

    const COMMANDS = {
        help: () => `
<div class="terminal-output-line info">Available Commands:</div>
<div class="terminal-output-line">  whoami     - Profile, education &amp; CGPA summary</div>
<div class="terminal-output-line">  skills     - Technical stack &amp; core concepts</div>
<div class="terminal-output-line">  projects   - Featured engineering projects</div>
<div class="terminal-output-line">  research   - Academic ML research highlight</div>
<div class="terminal-output-line">  certs      - Verified certifications &amp; courses</div>
<div class="terminal-output-line">  contact    - Email, phone, GitHub, LinkedIn &amp; CP profiles</div>
<div class="terminal-output-line">  resume     - Open official resume PDF</div>
<div class="terminal-output-line">  clear      - Clear console output</div>`,

        whoami: () => `
<div class="terminal-output-line info">[UDHAYAKRISHNA D]</div>
<div class="terminal-output-line">Role:      B.Tech Information Technology Student | Aspiring Software Developer</div>
<div class="terminal-output-line">College:   Karpagam College of Engineering, Coimbatore (CGPA: 8.13, Grad: 2029)</div>
<div class="terminal-output-line">12th HSC:  95.33% (572/600, Cutoff: 187) | 10th SSLC: 94.6% (473/500)</div>
<div class="terminal-output-line">CP Stats:  1,945+ problems solved across 47 contests</div>`,

        skills: () => `
<div class="terminal-output-line info">[TECHNICAL SKILLS]</div>
<div class="terminal-output-line">Languages:  C, C++, Java, JavaScript</div>
<div class="terminal-output-line">Frontend:   HTML, CSS, React.js</div>
<div class="terminal-output-line">Databases:  SQL, MySQL, Firebase Realtime Database</div>
<div class="terminal-output-line">Core CS:    DSA, Design &amp; Analysis of Algorithms, DBMS, Operating Systems</div>
<div class="terminal-output-line">Tools:      Flask, Android Studio, Git &amp; GitHub</div>`,

        projects: () => `
<div class="terminal-output-line info">[FEATURED PROJECTS]</div>
<div class="terminal-output-line">1. Food Bridge — React.js, Vite, Python, Flask, SQLAlchemy, MySQL, Leaflet.js, JWT</div>
<div class="terminal-output-line">2. College Bus Tracking &amp; Route App — Android Studio, Java, Firebase, Google Maps API</div>
<div class="terminal-output-line">3. Fastavel Meal Management System — React.js, Node.js, MySQL, QR Scanner</div>`,

        research: () => `
<div class="terminal-output-line info">[ACADEMIC RESEARCH]</div>
<div class="terminal-output-line">Title:    Brain Stroke Identification Using Traditional Machine Learning</div>
<div class="terminal-output-line">Methods:  MobileNetV2 feature extraction + cGAN augmentation + SVM (RBF kernel)</div>
<div class="terminal-output-line success">Result:   89.63% accuracy achieved in reported experiments</div>`,

        certs: () => `
<div class="terminal-output-line info">[CERTIFICATIONS &amp; ACHIEVEMENTS]</div>
<div class="terminal-output-line">- NPTEL (2026): Introduction to IoT (Elite)</div>
<div class="terminal-output-line">- MongoDB (2026): 5 Certifications (Basics, RAG, Vector Search, AI Agents, Strategy)</div>
<div class="terminal-output-line">- CodeChef: 20+ DSA certificates, Learn SQL, Learn Java</div>
<div class="terminal-output-line">- LinkedIn Learning: 5 courses (Java, Python DSA, Relational Databases)</div>
<div class="terminal-output-line">- IIT Bombay Spoken Tutorial: C Training (87.50%, ID: 4575813KF3)</div>`,

        contact: () => `
<div class="terminal-output-line info">[CONNECT]</div>
<div class="terminal-output-line">Email:     <a href="mailto:udhayadurai.0804@gmail.com" style="color:#a78bfa;">udhayadurai.0804@gmail.com</a></div>
<div class="terminal-output-line">Phone:     +91 9361764338</div>
<div class="terminal-output-line">GitHub:    <a href="https://github.com/udhai-gh" target="_blank" style="color:#a78bfa;">github.com/udhai-gh</a></div>
<div class="terminal-output-line">LinkedIn:  <a href="https://www.linkedin.com/in/udhaya084" target="_blank" style="color:#a78bfa;">linkedin.com/in/udhaya084</a></div>
<div class="terminal-output-line">Coding:    CodeChef (udhaya_084) | LeetCode (udhaya084) | GFG (udhaya084) | Codolio</div>`,

        resume: () => {
            window.open('udhaya resume.pdf', '_blank');
            return `<div class="terminal-output-line success">Opened 'udhaya resume.pdf' in a new tab.</div>`;
        },

        clear: () => {
            terminalHistory.innerHTML = '';
            return '';
        }
    };

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function runCommand(cmdString) {
        const cleanCmd = cmdString.trim();
        if (!cleanCmd) return;

        commandHistory.push(cleanCmd);
        historyIndex = commandHistory.length;

        const echo = document.createElement('div');
        echo.className = 'terminal-output-line';
        echo.innerHTML = `<span class="terminal-prompt-label">guest@udhaya-dev:~$</span> <span>${escapeHtml(cleanCmd)}</span>`;
        terminalHistory.appendChild(echo);

        const key = cleanCmd.split(' ')[0].toLowerCase();
        if (COMMANDS[key]) {
            const html = COMMANDS[key]();
            if (html) {
                const res = document.createElement('div');
                res.innerHTML = html;
                terminalHistory.appendChild(res);
            }
        } else {
            const err = document.createElement('div');
            err.className = 'terminal-output-line error';
            err.innerHTML = `Unknown command: '${escapeHtml(cleanCmd)}'. Type 'help' to see available commands.`;
            terminalHistory.appendChild(err);
        }

        const body = document.getElementById('terminal-interactive-body');
        if (body) body.scrollTop = body.scrollHeight;
    }

    window.runPillCommand = function (cmd) {
        runCommand(cmd);
        terminalInput.focus();
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = terminalInput.value;
            terminalInput.value = '';
            runCommand(val);
        } else if (e.key === 'ArrowUp' && historyIndex > 0) {
            e.preventDefault();
            historyIndex--;
            terminalInput.value = commandHistory[historyIndex];
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                terminalInput.value = '';
            }
        }
    });

    terminalPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const cmd = pill.getAttribute('data-cmd');
            if (cmd) window.runPillCommand(cmd);
        });
    });

    const body = document.getElementById('terminal-interactive-body');
    if (body) {
        body.addEventListener('click', () => terminalInput.focus());
    }
});

/**
 * Udhayakrishna D — Interactive Developer Terminal Engine
 * Supports commands: help, whoami, skills, projects, certs, education, contact, theme, resume, matrix, sudo, clear
 */

document.addEventListener('DOMContentLoaded', () => {
    const terminalInput = document.getElementById('terminal-input');
    const terminalHistory = document.getElementById('terminal-history');
    const terminalPills = document.querySelectorAll('.terminal-pill-btn');

    if (!terminalInput || !terminalHistory) return;

    // Command History (Up/Down arrow navigation)
    let commandHistory = [];
    let historyIndex = -1;

    const COMMANDS = {
        help: {
            desc: 'Display list of all accessible commands',
            exec: () => `
<div class="terminal-output-line info">Available Commands:</div>
<div class="terminal-output-line">  <span class="text-accent">whoami</span>       - Display professional summary & bio</div>
<div class="terminal-output-line">  <span class="text-accent">skills</span>       - Inspect technical stack & proficiencies</div>
<div class="terminal-output-line">  <span class="text-accent">projects</span>     - List key engineering projects & repositories</div>
<div class="terminal-output-line">  <span class="text-accent">certs</span>        - View verified certificates & credentials</div>
<div class="terminal-output-line">  <span class="text-accent">education</span>    - Academic background & timeline</div>
<div class="terminal-output-line">  <span class="text-accent">contact</span>      - Communication channels & direct links</div>
<div class="terminal-output-line">  <span class="text-accent">theme &lt;name&gt;</span>  - Switch theme: <span style="color:#00f2fe">cyan</span> | <span style="color:#a855f7">violet</span> | <span style="color:#10b981">emerald</span> | <span style="color:#6366f1">indigo</span></div>
<div class="terminal-output-line">  <span class="text-accent">resume</span>       - Open Udhayakrishna's official resume PDF</div>
<div class="terminal-output-line">  <span class="text-accent">matrix</span>       - Trigger cyber matrix digital sequence</div>
<div class="terminal-output-line">  <span class="text-accent">clear</span>        - Clear terminal stdout buffer</div>
`
        },
        whoami: {
            desc: 'Display professional summary',
            exec: () => `
<div class="terminal-output-line info">[IDENTITY MATRIX]</div>
<div class="terminal-output-line">Name:       Udhayakrishna D (Udhayakrishna Durairaj)</div>
<div class="terminal-output-line">Status:     1st Year B.E. Information Technology Student</div>
<div class="terminal-output-line">College:    Karpagam College of Engineering, Coimbatore</div>
<div class="terminal-output-line">Roll No:    717825F255</div>
<div class="terminal-output-line">Passion:    Algorithms, C/C++ Systems, Modern Frontend Engineering</div>
<div class="terminal-output-line">Mission:    Building efficient, high-performance digital experiences and solving algorithmic challenges.</div>
`
        },
        skills: {
            desc: 'Inspect technical stack',
            exec: () => `
<div class="terminal-output-line info">[TECHNICAL STACK INVENTORY]</div>
<div class="terminal-output-line"><span class="text-accent">&gt; Core Languages:</span>   C (Advanced/Deep Foundations), C++ (OOPs & STL), JavaScript (ES6+)</div>
<div class="terminal-output-line"><span class="text-accent">&gt; Web Engineering:</span>  HTML5, CSS3, Modern Responsive Layouts, Flexbox/Grid, DOM Manipulation</div>
<div class="terminal-output-line"><span class="text-accent">&gt; Core CS:</span>          Data Structures, Searching & Sorting Algorithms, Time Complexity Analysis</div>
<div class="terminal-output-line"><span class="text-accent">&gt; Tooling:</span>          Visual Studio Code, Git, GitHub, Linux Shell/Terminal</div>
<div class="terminal-output-line"><span class="text-accent">&gt; Competitive:</span>      LeetCode, CodeChef, GeeksforGeeks</div>
`
        },
        projects: {
            desc: 'List engineering projects',
            exec: () => `
<div class="terminal-output-line info">[ACTIVE REPOSITORIES & PROJECTS]</div>
<div class="terminal-output-line">1. <span class="text-accent">Bus Management System</span> [Web Application]</div>
<div class="terminal-output-line">   - Role: Lead Developer</div>
<div class="terminal-output-line">   - Summary: Streamlined bus scheduling, route management, and passenger timetables.</div>
<div class="terminal-output-line">   - Stack: HTML5, CSS3, JavaScript, Local Storage</div>
<div class="terminal-output-line">2. <span class="text-accent">Competitive Algorithmic Solutions</span> [Problem Solving]</div>
<div class="terminal-output-line">   - Summary: Daily problem solving covering Arrays, Strings, Searching, Sorting on LeetCode & CodeChef.</div>
<div class="terminal-output-line">   - Stack: C, C++, Data Structures</div>
<div class="terminal-output-line">3. <span class="text-accent">Developer Portfolio v2.0</span> [Web Platform]</div>
<div class="terminal-output-line">   - Summary: Monospace developer portfolio with custom accent switcher and interactive terminal.</div>
<div class="terminal-output-line">   - Stack: HTML5, CSS3, Vanilla JS</div>
`
        },
        certs: {
            desc: 'View verified certificates',
            exec: () => `
<div class="terminal-output-line info">[VERIFIED ACCREDITATIONS]</div>
<div class="terminal-output-line">1. <span class="text-accent">Certificate for Completion of C Training</span></div>
<div class="terminal-output-line">   - Authority:       EduPyramids, SINE, IIT Bombay</div>
<div class="terminal-output-line">   - Venue:           Karpagam College of Engineering</div>
<div class="terminal-output-line">   - Final Score:     <span style="color:#10b981;font-weight:bold;">87.50%</span> (2 Academic Credits)</div>
<div class="terminal-output-line">   - Credential ID:   4575813KF3 (Date: 01 Dec 2025)</div>
<div class="terminal-output-line">2. <span class="text-accent">C Programming Basics Certification</span></div>
<div class="terminal-output-line">   - Credential ID:   9085821 (Date: 02 Oct 2025)</div>
`
        },
        certificates: {
            desc: 'Alias for certs',
            exec: () => COMMANDS.certs.exec()
        },
        education: {
            desc: 'Academic timeline',
            exec: () => `
<div class="terminal-output-line info">[ACADEMIC TIMELINE]</div>
<div class="terminal-output-line"><span class="text-accent">2025 - 2029:</span> B.E. Information Technology | Karpagam College of Engineering</div>
<div class="terminal-output-line"><span class="text-accent">2023 - 2025:</span> Higher Secondary Certificate (12th) | Vivekananda Matric Hr. Sec. School</div>
<div class="terminal-output-line"><span class="text-accent">2023:</span>        Secondary School Leaving Certificate (10th) | Vivekananda Matric Hr. Sec. School</div>
`
        },
        contact: {
            desc: 'Communication channels',
            exec: () => `
<div class="terminal-output-line info">[DIRECT REACH CHANNELS]</div>
<div class="terminal-output-line">Email:     <a href="mailto:717825f255@kce.ac.in" style="color:var(--accent);">717825f255@kce.ac.in</a></div>
<div class="terminal-output-line">Mobile:    +91-9361764338</div>
<div class="terminal-output-line">WhatsApp:  <a href="https://wa.me/919361764338" target="_blank" style="color:#25d366;">https://wa.me/919361764338</a></div>
<div class="terminal-output-line">GitHub:    <a href="https://github.com/udhaya084" target="_blank" style="color:var(--accent);">https://github.com/udhaya084</a></div>
<div class="terminal-output-line">LinkedIn:  <a href="https://www.linkedin.com/in/udhayakrishna-d-9b0a04373" target="_blank" style="color:var(--accent);">udhayakrishna-d-9b0a04373</a></div>
<div class="terminal-output-line">LeetCode:  <a href="https://leetcode.com/u/udhaya_084/" target="_blank" style="color:var(--accent);">udhaya_084</a></div>
`
        },
        resume: {
            desc: 'Open resume PDF',
            exec: () => {
                window.open('udhaya resume.pdf', '_blank');
                return `<div class="terminal-output-line success">✓ Opened 'udhaya resume.pdf' in new tab.</div>`;
            }
        },
        sudo: {
            desc: 'Superuser privilege attempt',
            exec: () => `
<div class="terminal-output-line error">[sudo] password for guest: </div>
<div class="terminal-output-line error">guest is not in the sudoers file. This incident will be reported to Udhayakrishna.</div>
`
        },
        matrix: {
            desc: 'Cyber matrix sequence',
            exec: () => {
                const matrixChars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ101010101001";
                let output = '<div class="terminal-output-line" style="color:#10b981;font-family:monospace;letter-spacing:3px;">';
                for (let i = 0; i < 4; i++) {
                    let line = '';
                    for (let j = 0; j < 35; j++) {
                        line += matrixChars[Math.floor(Math.random() * matrixChars.length)];
                    }
                    output += line + '<br>';
                }
                output += 'SYSTEM MATRIX INITIALIZED // ACCESS GRANTED</div>';
                return output;
            }
        },
        clear: {
            desc: 'Clear terminal screen',
            exec: () => {
                terminalHistory.innerHTML = '';
                return '';
            }
        }
    };

    // Execute a command
    function runCommand(cmdString) {
        const cleanCmd = cmdString.trim();
        if (!cleanCmd) return;

        // Add to history
        commandHistory.push(cleanCmd);
        historyIndex = commandHistory.length;

        // Render prompt echo
        const echoLine = document.createElement('div');
        echoLine.className = 'terminal-output-line';
        echoLine.innerHTML = `<span class="terminal-prompt-label">guest@udhaya-box:~$</span> <span style="color:#fff;">${escapeHtml(cleanCmd)}</span>`;
        terminalHistory.appendChild(echoLine);

        // Check for theme parameter: theme <name>
        const parts = cleanCmd.split(' ');
        const rootCommand = parts[0].toLowerCase();
        const arg = parts[1] ? parts[1].toLowerCase() : null;

        if (rootCommand === 'theme') {
            if (['cyan', 'violet', 'emerald', 'indigo'].includes(arg)) {
                if (window.setThemeAccent) {
                    window.setThemeAccent(arg);
                } else {
                    document.documentElement.setAttribute('data-theme', arg);
                }
                const res = document.createElement('div');
                res.className = 'terminal-output-line success';
                res.innerHTML = `✓ Theme accent switched to <strong>${arg.toUpperCase()}</strong>. Saved to preferences.`;
                terminalHistory.appendChild(res);
            } else {
                const res = document.createElement('div');
                res.className = 'terminal-output-line error';
                res.innerHTML = `Usage: theme &lt;cyan | violet | emerald | indigo&gt;`;
                terminalHistory.appendChild(res);
            }
        } else if (COMMANDS[rootCommand]) {
            const resultHtml = COMMANDS[rootCommand].exec();
            if (resultHtml) {
                const resDiv = document.createElement('div');
                resDiv.innerHTML = resultHtml;
                terminalHistory.appendChild(resDiv);
            }
        } else {
            const errDiv = document.createElement('div');
            errDiv.className = 'terminal-output-line error';
            errDiv.innerHTML = `Command not recognized: '${escapeHtml(cleanCmd)}'. Type <span class="text-accent" style="cursor:pointer;" onclick="runPillCommand('help')">'help'</span> for reference.`;
            terminalHistory.appendChild(errDiv);
        }

        // Auto scroll to bottom
        const body = document.getElementById('terminal-interactive-body');
        if (body) {
            body.scrollTop = body.scrollHeight;
        }
    }

    // Input keyboard event listener
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = terminalInput.value;
            terminalInput.value = '';
            runCommand(val);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            }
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

    // Pill clicks
    window.runPillCommand = function(cmd) {
        terminalInput.value = cmd;
        runCommand(cmd);
        terminalInput.focus();
    };

    terminalPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const cmd = pill.getAttribute('data-cmd');
            if (cmd) {
                window.runPillCommand(cmd);
            }
        });
    });

    // Click anywhere in terminal body to focus input
    const terminalBody = document.getElementById('terminal-interactive-body');
    if (terminalBody) {
        terminalBody.addEventListener('click', () => {
            terminalInput.focus();
        });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});

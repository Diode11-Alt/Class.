/**
 * CyberForge Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const roadmapList = document.getElementById('roadmap-list');
    const welcomeScreen = document.getElementById('welcome-screen');
    const topicContent = document.getElementById('topic-content');
    const startBtn = document.getElementById('start-btn');
    const progressBar = document.getElementById('progress-bar');

    let currentPhaseIndex = 0;
    let currentTopicId = null;
    let completedTopics = JSON.parse(localStorage.getItem('cyberforge_progress')) || [];

    // --- Initialization ---
    function init() {
        renderRoadmap();
        updateProgress();
        
        startBtn.addEventListener('click', () => {
            selectPhase(0);
        });
    }

    // --- Rendering Functions ---
    function renderRoadmap() {
        roadmapList.innerHTML = '';
        curriculum.phases.forEach((phase, index) => {
            const card = document.createElement('div');
            card.className = 'phase-card';
            card.innerHTML = `
                <span class="phase-number">Phase ${index + 1}</span>
                <h4 style="margin-bottom: 0.5rem;">${phase.title}</h4>
                <p style="font-size: 0.85rem; color: var(--text-secondary);">${phase.topics.length} Modules</p>
            `;
            card.onclick = () => selectPhase(index);
            roadmapList.appendChild(card);
        });
    }

    function selectPhase(index) {
        currentPhaseIndex = index;
        const phase = curriculum.phases[index];
        
        welcomeScreen.style.display = 'none';
        topicContent.style.display = 'block';
        
        renderPhaseOverview(phase);
        
        const cards = document.querySelectorAll('.phase-card');
        cards.forEach((c, i) => {
            c.classList.toggle('active', i === index);
        });

        updateProgress();
    }

    function renderPhaseOverview(phase) {
        topicContent.innerHTML = `
            <div style="animation: fadeIn 0.5s ease;">
                <h1 style="font-size: 2.5rem; margin-bottom: 1rem;">${phase.title}</h1>
                <p style="color: var(--text-secondary); margin-bottom: 2rem; max-width: 800px;">${phase.description}</p>
                
                <div class="topics-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem;">
                    ${phase.topics.map(topic => {
                        const isCompleted = completedTopics.includes(topic.id);
                        return `
                        <div class="topic-item" onclick="app.selectTopic('${topic.id}')" style="background: var(--surface-color); border: 1px solid ${isCompleted ? 'var(--accent-color)' : 'var(--border-color)'}; padding: 1.5rem; border-radius: 12px; cursor: pointer; transition: var(--transition); position: relative;">
                            ${isCompleted ? '<span style="position: absolute; top: -10px; right: -10px; background: var(--accent-color); color: #000; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.8rem;">✓</span>' : ''}
                            <h4 style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                                ${topic.title}
                                ${topic.labId ? '<span style="font-size: 0.6rem; padding: 2px 6px; background: var(--secondary-color); border-radius: 4px; color: white;">LAB</span>' : ''}
                            </h4>
                            <p style="font-size: 0.85rem; color: var(--text-secondary);">${topic.summary}</p>
                        </div>
                    `}).join('')}
                </div>
            </div>
        `;
    }

    function selectTopic(topicId) {
        currentTopicId = topicId;
        const phase = curriculum.phases[currentPhaseIndex];
        const topic = phase.topics.find(t => t.id === topicId);
        if (!topic) return;

        const isCompleted = completedTopics.includes(topicId);

        topicContent.innerHTML = `
            <div style="animation: fadeIn 0.4s ease;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <button onclick="app.selectPhase(${currentPhaseIndex})" style="background: none; border: none; color: var(--accent-color); cursor: pointer; display: flex; align-items: center; gap: 0.5rem; font-weight: 600; font-family: var(--font-heading);">
                        ← BACK TO ${phase.title.toUpperCase()}
                    </button>
                    <button onclick="app.toggleCompletion('${topic.id}')" style="background: ${isCompleted ? 'transparent' : 'var(--accent-color)'}; color: ${isCompleted ? 'var(--accent-color)' : 'var(--bg-color)'}; border: 1px solid var(--accent-color); padding: 0.5rem 1rem; border-radius: 4px; font-weight: bold; cursor: pointer; transition: var(--transition);">
                        ${isCompleted ? '✓ COMPLETED' : 'MARK AS COMPLETE'}
                    </button>
                </div>
                
                <h1 style="font-size: 2.5rem; margin-bottom: 1.5rem;">${topic.title}</h1>
                
                <div class="topic-content-body" style="color: var(--text-secondary); font-size: 1.1rem; max-width: 800px; line-height: 1.8;">
                    ${topic.content}
                </div>

                ${topic.resources ? `
                    <div style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
                        <h3 style="margin-bottom: 1.2rem; color: var(--text-primary);">Essential Resources</h3>
                        <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
                            ${topic.resources.map(r => `
                                <a href="${r.url}" target="_blank" style="text-decoration: none; color: var(--accent-color); background: rgba(0, 255, 136, 0.05); padding: 0.6rem 1.2rem; border-radius: 8px; font-size: 0.9rem; border: 1px solid rgba(0, 255, 136, 0.2); transition: var(--transition);">
                                    ${r.name} ↗
                                </a>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <div id="lab-container" style="margin-top: 4rem;"></div>
            </div>
        `;

        if (topic.labId) {
            setupLab(topic.labId);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setupLab(labId) {
        const container = document.getElementById('lab-container');
        
        if (labId === 'linux-terminal') {
            container.innerHTML = `
                <div class="lab-window">
                    <div class="lab-header">
                        <div class="dot red"></div>
                        <div class="dot yellow"></div>
                        <div class="dot green"></div>
                        <span style="margin-left: 1rem; font-size: 0.75rem; color: var(--text-secondary); font-family: var(--font-mono);">bash — hacker@cyberforge</span>
                    </div>
                    <div id="terminal-body" class="terminal-container" style="height: 450px;">
                        <div id="terminal-output"></div>
                        <form id="terminal-form" class="input-line">
                            <span id="terminal-prompt" class="prompt"></span>
                            <input type="text" id="terminal-input" class="terminal-input" autocomplete="off" spellcheck="false" autofocus>
                        </form>
                    </div>
                </div>
            `;
            
            // Re-initialize terminal prompt and logic
            document.getElementById('terminal-prompt').innerHTML = Terminal.getPrompt();
            Terminal.init();
            
        } else if (labId === 'sqli-simulation') {
            container.innerHTML = `
                <div class="lab-window" style="background: var(--surface-color); padding: 2.5rem; border-radius: 12px;">
                    <h2 style="margin-bottom: 1rem; color: var(--accent-color);">Lab: SQL Injection Attack</h2>
                    <p style="margin-bottom: 2rem; color: var(--text-secondary);">Goal: Bypass the login screen or dump the administrative credentials.</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div class="login-box" style="background: #000; padding: 2rem; border-radius: 8px; border: 1px solid var(--border-color);">
                            <form id="sqli-form">
                                <div style="margin-bottom: 1rem;">
                                    <label style="display: block; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.5rem;">Username</label>
                                    <input type="text" id="sqli-username" style="width: 100%; background: #1a1b26; border: 1px solid var(--border-color); color: white; padding: 0.8rem; border-radius: 4px; font-family: var(--font-mono);">
                                </div>
                                <div style="margin-bottom: 1.5rem;">
                                    <label style="display: block; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.5rem;">Password</label>
                                    <input type="password" id="sqli-password" style="width: 100%; background: #1a1b26; border: 1px solid var(--border-color); color: white; padding: 0.8rem; border-radius: 4px;">
                                </div>
                                <button type="submit" style="width: 100%; padding: 1rem; background: var(--secondary-color); color: white; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">LOGIN</button>
                            </form>
                            <div style="margin-top: 1.5rem; display: flex; gap: 10px;">
                                <button id="sqli-hint" style="flex: 1; background: transparent; border: 1px solid var(--border-color); color: var(--text-secondary); padding: 0.5rem; border-radius: 4px; font-size: 0.8rem; cursor: pointer;">Hint</button>
                                <button id="sqli-reset" style="flex: 1; background: transparent; border: 1px solid var(--border-color); color: var(--text-secondary); padding: 0.5rem; border-radius: 4px; font-size: 0.8rem; cursor: pointer;">Reset</button>
                            </div>
                        </div>

                        <div class="query-preview">
                            <h4 style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-secondary); margin-bottom: 1rem; letter-spacing: 0.05rem;">Backend Query (Simulated)</h4>
                            <div id="sqli-query" style="background: #000; padding: 1.5rem; border-radius: 8px; font-family: var(--font-mono); font-size: 0.9rem; border: 1px solid var(--border-color); min-height: 100px; white-space: pre;"></div>
                        </div>
                    </div>

                    <div id="sqli-result" class="sqli-result-panel" style="margin-top: 2rem; display: none;"></div>
                </div>
            `;
            
            // Show result panel when logic starts
            document.getElementById('sqli-form').addEventListener('submit', () => {
                document.getElementById('sqli-result').style.display = 'block';
            });

            SQLiLab.init();
        }
    }

    function updateProgress() {
        let totalTopics = 0;
        curriculum.phases.forEach(p => totalTopics += p.topics.length);
        const progress = (completedTopics.length / totalTopics) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function toggleCompletion(topicId) {
        if (completedTopics.includes(topicId)) {
            completedTopics = completedTopics.filter(id => id !== topicId);
        } else {
            completedTopics.push(topicId);
        }
        localStorage.setItem('cyberforge_progress', JSON.stringify(completedTopics));
        updateProgress();
        // Re-render the current topic to update the button state
        selectTopic(topicId);
    }

    window.app = { selectPhase, selectTopic, toggleCompletion };
    init();
});

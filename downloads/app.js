// FlowType App Engine
document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Tab Router
    // ----------------------------------------------------
    const tabs = document.querySelectorAll('.nav-tab');
    const panels = document.querySelectorAll('.view-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-tab');
            
            // Switch tabs active classes
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Switch panel active classes
            panels.forEach(p => p.classList.remove('active'));
            const activePanel = document.getElementById(`${target}-view`);
            activePanel.classList.add('active');

            // Focus appropriate area or trigger render
            if (target === 'arena') {
                focusArenaInput();
            } else if (target === 'learn') {
                renderLessonGrid();
            } else if (target === 'analytics') {
                renderAnalytics();
            }
        });
    });

    // ----------------------------------------------------
    // Audio Click Synthesizer (Web Audio API)
    // ----------------------------------------------------
    let soundEnabled = true;
    let switchType = 'blue'; // 'blue', 'brown', 'red'

    function playClickSound() {
        if (!soundEnabled) return;
        
        // Standard Web Audio Context
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        
        try {
            const ctx = new AudioContextClass();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            if (switchType === 'blue') {
                // High Pitch Tactile Click
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(1400, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.03);
                
                gain.gain.setValueAtTime(0.25, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
                
                osc.start();
                osc.stop(ctx.currentTime + 0.03);
            } else if (switchType === 'brown') {
                // Soft tactile bump click
                osc.type = 'sine';
                osc.frequency.setValueAtTime(800, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.05);
                
                gain.gain.setValueAtTime(0.2, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
                
                osc.start();
                osc.stop(ctx.currentTime + 0.05);
            } else {
                // Red Linear Switch (Low Silent Thud)
                osc.type = 'sine';
                osc.frequency.setValueAtTime(320, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + 0.07);
                
                gain.gain.setValueAtTime(0.28, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
                
                osc.start();
                osc.stop(ctx.currentTime + 0.07);
            }
        } catch (e) {
            console.error("Audio Context playback failed: ", e);
        }
    }

    // ----------------------------------------------------
    // Dictionary & Generation
    // ----------------------------------------------------
    const words = [
        "the", "quick", "brown", "fox", "jumps", "over", "lazy", "dog", "about", "other",
        "house", "world", "write", "school", "water", "first", "sound", "people", "number",
        "sound", "under", "place", "thing", "sentence", "great", "through", "think", "differ",
        "before", "right", "means", "three", "small", "large", "every", "round", "course",
        "force", "object", "system", "program", "console", "compile", "script", "markup",
        "border", "radius", "linear", "gradient", "active", "focus", "effect", "matrix",
        "logic", "speed", "score", "index", "buffer", "device", "layout", "sensor", "server",
        "query", "client", "button", "lesson", "arena", "switch", "accuracy", "history",
        "telemetry", "sparkline", "waveform", "crystal", "glassmorphic", "cyberpunk", "hacker"
    ];

    function getRandomSentence(wordCount = 20, includeNumbers = false, includePunctuation = false) {
        let sentenceWords = [];
        for (let i = 0; i < wordCount; i++) {
            let word = words[Math.floor(Math.random() * words.length)];
            
            if (includeNumbers && Math.random() < 0.15) {
                word = Math.floor(Math.random() * 100).toString();
            }
            
            sentenceWords.push(word);
        }
        
        let sentence = sentenceWords.join(' ');
        
        if (includePunctuation) {
            sentence = sentence.replace(/ (program|console|script|server|query|client)/g, ', $1');
            sentence += '.';
            // capitalize first letter
            sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
        }
        
        return sentence;
    }

    // ----------------------------------------------------
    // Virtual Keyboard Helpers
    // ----------------------------------------------------
    function setupKeyboardMap(containerSelector) {
        const keyMap = {};
        document.querySelectorAll(`${containerSelector} .keycap`).forEach(div => {
            let text = (div.innerText || div.textContent).trim().toUpperCase();
            if (text) {
                text = text.split('\n')[0].trim();
                keyMap[text] = div;
            }
        });

        // Special keys map
        keyMap[' '] = keyMap['SPACE'];
        keyMap[';'] = keyMap[';'];
        keyMap[','] = keyMap[','];
        keyMap['.'] = keyMap['.'];
        keyMap['/'] = keyMap['/'];
        return keyMap;
    }

    const arenaKeyMap = setupKeyboardMap('#arena-keyboard');
    const learnKeyMap = setupKeyboardMap('#learn-keyboard');

    function highlightPhysicalKey(e, keyMap, state) {
        let key = e.key.toUpperCase();
        if (key === ' ') key = 'SPACE';
        const element = keyMap[key];
        if (element) {
            if (state === 'down') {
                element.classList.add('key-active');
            } else {
                element.classList.remove('key-active');
            }
        }
    }

    // ----------------------------------------------------
    // Practice Arena Engine
    // ----------------------------------------------------
    const arenaTextContainer = document.getElementById('arena-text-passage');
    const arenaWpmDisplay = document.getElementById('arena-wpm-display');
    const arenaAccDisplay = document.getElementById('arena-acc-display');
    const arenaTimeDisplay = document.getElementById('arena-time-display');
    const arenaProgressBar = document.getElementById('arena-progress-bar');
    const arenaFocusArea = document.getElementById('arena-focus-area');
    const arenaRestartBtn = document.getElementById('arena-restart-btn');

    let arenaText = "";
    let arenaSpans = [];
    let arenaIndex = 0;
    let arenaStartTime = null;
    let arenaErrors = 0;
    let arenaTyped = 0;
    let arenaTimerInterval = null;
    let arenaTimeLimit = 15; // default 15s
    let arenaActive = false;

    // Config options
    let configNumbers = false;
    let configPunctuation = false;

    function initArena() {
        clearInterval(arenaTimerInterval);
        arenaText = getRandomSentence(25, configNumbers, configPunctuation);
        arenaTextContainer.innerHTML = '';
        arenaSpans = [];
        
        for (let i = 0; i < arenaText.length; i++) {
            const span = document.createElement('span');
            span.textContent = arenaText[i];
            span.className = 'text-untyped transition-all duration-150';
            arenaTextContainer.appendChild(span);
            arenaSpans.push(span);
        }

        arenaIndex = 0;
        arenaStartTime = null;
        arenaErrors = 0;
        arenaTyped = 0;
        arenaActive = true;
        arenaProgressBar.style.width = '0%';
        arenaWpmDisplay.textContent = '0';
        arenaAccDisplay.textContent = '100%';
        arenaTimeDisplay.textContent = `${arenaTimeLimit}s`;
        updateArenaCaret();
    }

    function updateArenaCaret() {
        arenaSpans.forEach((span, idx) => {
            span.className = span.className.replace(/\bcaret-blink\b|\bborder-l-[3px]\b|\bbg-white\/5\b|\brounded-r\b/g, '').trim();
            if (idx === arenaIndex) {
                span.classList.add('caret-blink', 'border-l-[3px]', 'bg-white/5', 'rounded-r');
            }
        });
        const progress = (arenaIndex / arenaText.length) * 100;
        arenaProgressBar.style.width = `${progress}%`;
    }

    function updateArenaMetrics() {
        if (!arenaStartTime) return;
        const timeElapsed = (Date.now() - arenaStartTime) / 1000 / 60; // minutes
        if (timeElapsed <= 0) return;
        const wpm = Math.round((arenaTyped / 5) / timeElapsed);
        arenaWpmDisplay.textContent = isNaN(wpm) || !isFinite(wpm) ? '0' : wpm;

        const acc = Math.round(((arenaTyped - arenaErrors) / arenaTyped) * 100);
        arenaAccDisplay.textContent = isNaN(acc) ? '100%' : `${acc}%`;
    }

    function startArenaTimer() {
        arenaTimeDisplay.textContent = `${arenaTimeLimit}s`;
        let timer = arenaTimeLimit;
        arenaTimerInterval = setInterval(() => {
            timer--;
            arenaTimeDisplay.textContent = `${timer}s`;
            updateArenaMetrics();
            if (timer <= 0) {
                endArenaTest();
            }
        }, 1000);
    }

    function endArenaTest() {
        clearInterval(arenaTimerInterval);
        arenaActive = false;
        updateArenaMetrics();
        arenaTimeDisplay.textContent = '0s';
        
        // Log to telemetry
        const wpm = parseInt(arenaWpmDisplay.textContent);
        const acc = parseInt(arenaAccDisplay.textContent);
        logSession(wpm, acc);
    }

    function focusArenaInput() {
        if (arenaFocusArea) arenaFocusArea.focus();
    }

    window.addEventListener('keydown', (e) => {
        // Highlight active physical keys on the Arena view
        if (document.getElementById('arena-view').classList.contains('active')) {
            highlightPhysicalKey(e, arenaKeyMap, 'down');
            
            // Core typing logic
            if (document.activeElement === arenaFocusArea) {
                if (e.key === ' ' || e.key === 'Tab') e.preventDefault();
                
                if (!arenaActive) return;

                playClickSound();

                if (e.key.length === 1 && arenaIndex < arenaText.length) {
                    if (!arenaStartTime) {
                        arenaStartTime = Date.now();
                        startArenaTimer();
                    }

                    const target = arenaText[arenaIndex];
                    arenaTyped++;

                    // Heatmap keys logger
                    logHeatmapStroke(target, e.key === target);

                    if (e.key === target) {
                        arenaSpans[arenaIndex].className = 'text-correct';
                    } else {
                        arenaSpans[arenaIndex].className = 'text-glow-error';
                        arenaErrors++;
                    }

                    arenaIndex++;
                    updateArenaCaret();
                    updateArenaMetrics();

                    if (arenaIndex === arenaText.length) {
                        endArenaTest();
                    }
                }

                if (e.key === 'Backspace' && arenaIndex > 0) {
                    arenaIndex--;
                    arenaSpans[arenaIndex].className = 'text-untyped';
                    updateArenaCaret();
                    updateArenaMetrics();
                }
            }
        }
    });

    window.addEventListener('keyup', (e) => {
        if (document.getElementById('arena-view').classList.contains('active')) {
            highlightPhysicalKey(e, arenaKeyMap, 'up');
        }
    });

    if (arenaRestartBtn) {
        arenaRestartBtn.addEventListener('click', initArena);
    }

    // ----------------------------------------------------
    // Learning Lab Engine (Workable progressive lessons)
    // ----------------------------------------------------
    const lessons = [
        { id: 1, title: "Home Row Focus", description: "Learn ASDF JKL;", text: "asdf jkl; asdf jkl; asdf jkl;" },
        { id: 2, title: "Top Row Focus", description: "Learn QWERTY UIOP", text: "qwer uiop qwer uiop qwer uiop" },
        { id: 3, title: "Bottom Row Focus", description: "Learn ZXCVBNM ,./", text: "zxcv m,./ zxcv m,./ zxcv m,./" },
        { id: 4, title: "Numbers Row Focus", description: "Learn numbers 1-0", text: "1234 5678 9012 3456 7890" },
        { id: 5, title: "Full Keyboard Focus", description: "The quick brown fox sentence", text: "the quick brown fox jumps over the lazy dog" }
    ];

    let unlockedLessons = [1]; // Persistent lessons unlocked list
    let activeLesson = null;
    
    // UI elements for Learn Tab
    const lessonGrid = document.getElementById('lesson-grid');
    const activeLessonArea = document.getElementById('active-lesson-area');
    const lessonTextContainer = document.getElementById('lesson-text-passage');
    const lessonFingerGuide = document.getElementById('lesson-finger-guide');
    const lessonProgressBar = document.getElementById('lesson-progress-bar');
    const lessonAccDisplay = document.getElementById('lesson-acc-display');
    const lessonWpmDisplay = document.getElementById('lesson-wpm-display');
    const lessonTitleDisplay = document.getElementById('lesson-active-title');
    const lessonCloseBtn = document.getElementById('lesson-close-btn');
    const lessonOverlay = document.getElementById('lesson-overlay');
    const lessonOverlayTitle = document.getElementById('lesson-overlay-title');
    const lessonOverlayStats = document.getElementById('lesson-overlay-stats');
    const lessonOverlayAction = document.getElementById('lesson-overlay-action');

    let lessonText = "";
    let lessonSpans = [];
    let lessonIndex = 0;
    let lessonStartTime = null;
    let lessonErrors = 0;
    let lessonTyped = 0;
    let lessonActive = false;

    function renderLessonGrid() {
        if (!lessonGrid) return;
        lessonGrid.innerHTML = '';
        activeLessonArea.classList.add('hidden');
        lessonGrid.classList.remove('hidden');

        lessons.forEach(l => {
            const isUnlocked = unlockedLessons.includes(l.id);
            const card = document.createElement('div');
            card.className = `lesson-card glass-panel flex flex-col gap-2 ${isUnlocked ? '' : 'locked'}`;
            
            card.innerHTML = `
                <div class="flex justify-between items-center">
                    <span class="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider">Lesson ${l.id}</span>
                    <span class="material-symbols-outlined text-[16px] text-on-surface-variant">
                        ${isUnlocked ? 'lock_open' : 'lock'}
                    </span>
                </div>
                <h3 class="text-lg font-bold">${l.title}</h3>
                <p class="text-sm text-on-surface-variant font-light">${l.description}</p>
            `;

            if (isUnlocked) {
                card.addEventListener('click', () => startLesson(l));
            }
            lessonGrid.appendChild(card);
        });
    }

    function getFingerGuideMessage(char) {
        const leftPinky = 'QAZ1!~';
        const leftRing = 'WSX2@';
        const leftMiddle = 'EDC3#';
        const leftIndex = 'RFVTGB45$%';
        const rightIndex = 'YUHNJM67^&';
        const rightMiddle = 'IK,8*';
        const rightRing = 'OL.9(';
        const rightPinky = 'P;/0)-_=+[{]}|:\'"<>?';
        const space = ' ';

        const c = char.toUpperCase();
        if (leftPinky.includes(c)) return "Use Left Pinky Finger";
        if (leftRing.includes(c)) return "Use Left Ring Finger";
        if (leftMiddle.includes(c)) return "Use Left Middle Finger";
        if (leftIndex.includes(c)) return "Use Left Index Finger";
        if (rightIndex.includes(c)) return "Use Right Index Finger";
        if (rightMiddle.includes(c)) return "Use Right Middle Finger";
        if (rightRing.includes(c)) return "Use Right Ring Finger";
        if (rightPinky.includes(c)) return "Use Right Pinky Finger";
        if (space.includes(c)) return "Use Either Thumb for Spacebar";
        return "";
    }

    function startLesson(lesson) {
        activeLesson = lesson;
        lessonGrid.classList.add('hidden');
        activeLessonArea.classList.remove('hidden');
        lessonOverlay.classList.add('hidden');

        lessonTitleDisplay.textContent = lesson.title;
        lessonText = lesson.text;
        lessonTextContainer.innerHTML = '';
        lessonSpans = [];

        for (let i = 0; i < lessonText.length; i++) {
            const span = document.createElement('span');
            span.textContent = lessonText[i];
            span.className = 'text-untyped transition-all duration-150';
            lessonTextContainer.appendChild(span);
            lessonSpans.push(span);
        }

        lessonIndex = 0;
        lessonStartTime = null;
        lessonErrors = 0;
        lessonTyped = 0;
        lessonActive = true;
        lessonProgressBar.style.width = '0%';
        lessonAccDisplay.textContent = '100%';
        lessonWpmDisplay.textContent = '0';
        
        updateLessonCaret();
    }

    function updateLessonCaret() {
        lessonSpans.forEach((span, idx) => {
            span.className = span.className.replace(/\bcaret-blink\b|\bborder-l-[3px]\b|\bbg-white\/5\b|\brounded-r\b/g, '').trim();
            if (idx === lessonIndex) {
                span.classList.add('caret-blink', 'border-l-[3px]', 'bg-white/5', 'rounded-r');
            }
        });

        // Update target key highlighting
        Object.values(learnKeyMap).forEach(el => {
            if (el) el.classList.remove('key-target');
        });

        if (lessonIndex < lessonText.length) {
            const targetChar = lessonText[lessonIndex];
            const fingerMessage = getFingerGuideMessage(targetChar);
            lessonFingerGuide.innerHTML = `<span class="material-symbols-outlined text-[14px]">front_hand</span> ${fingerMessage}`;
            
            let lookupKey = targetChar.toUpperCase();
            if (lookupKey === ' ') lookupKey = 'SPACE';
            const targetKeycap = learnKeyMap[lookupKey];
            if (targetKeycap) {
                targetKeycap.classList.add('key-target');
            }
        } else {
            lessonFingerGuide.innerHTML = '';
        }

        const progress = (lessonIndex / lessonText.length) * 100;
        lessonProgressBar.style.width = `${progress}%`;
    }

    function updateLessonMetrics() {
        if (!lessonStartTime) return;
        const timeElapsed = (Date.now() - lessonStartTime) / 1000 / 60;
        if (timeElapsed <= 0) return;
        const wpm = Math.round((lessonTyped / 5) / timeElapsed);
        lessonWpmDisplay.textContent = isNaN(wpm) || !isFinite(wpm) ? '0' : wpm;

        const acc = Math.round(((lessonTyped - lessonErrors) / lessonTyped) * 100);
        lessonAccDisplay.textContent = isNaN(acc) ? '100%' : `${acc}%`;
    }

    function endLesson() {
        lessonActive = false;
        updateLessonMetrics();

        const acc = parseInt(lessonAccDisplay.textContent);
        const wpm = parseInt(lessonWpmDisplay.textContent);
        const pass = acc >= 95;

        // Show overlay popup
        lessonOverlay.classList.remove('hidden');
        if (pass) {
            lessonOverlayTitle.textContent = "Lesson Complete!";
            lessonOverlayTitle.className = "text-2xl font-bold text-primary-fixed";
            lessonOverlayStats.textContent = `WPM: ${wpm} | Accuracy: ${acc}%`;
            
            // Unlock next lesson
            if (activeLesson.id < lessons.length) {
                const nextId = activeLesson.id + 1;
                if (!unlockedLessons.includes(nextId)) {
                    unlockedLessons.push(nextId);
                }
                lessonOverlayAction.innerHTML = `<button class="btn-primary" id="next-lesson-btn">Next Lesson</button>`;
                document.getElementById('next-lesson-btn').addEventListener('click', () => {
                    const nextLesson = lessons.find(l => l.id === nextId);
                    startLesson(nextLesson);
                });
            } else {
                lessonOverlayAction.innerHTML = `<button class="btn-primary" id="finish-btn">Return to Curriculum</button>`;
                document.getElementById('finish-btn').addEventListener('click', renderLessonGrid);
            }
        } else {
            lessonOverlayTitle.textContent = "Lesson Failed";
            lessonOverlayTitle.className = "text-2xl font-bold text-error";
            lessonOverlayStats.textContent = `Accuracy must be 95% or higher (Current: ${acc}%)`;
            lessonOverlayAction.innerHTML = `<button class="btn-primary" id="retry-btn">Retry Lesson</button>`;
            document.getElementById('retry-btn').addEventListener('click', () => {
                startLesson(activeLesson);
            });
        }
    }

    window.addEventListener('keydown', (e) => {
        if (document.getElementById('learn-view').classList.contains('active')) {
            highlightPhysicalKey(e, learnKeyMap, 'down');

            // Interactive Typing Loop
            if (lessonActive && !lessonOverlay.classList.contains('hidden')) return;

            if (lessonActive) {
                if (e.key === ' ' || e.key === 'Tab') e.preventDefault();
                
                playClickSound();

                if (e.key.length === 1 && lessonIndex < lessonText.length) {
                    if (!lessonStartTime) {
                        lessonStartTime = Date.now();
                    }

                    const target = lessonText[lessonIndex];
                    lessonTyped++;

                    if (e.key === target) {
                        lessonSpans[lessonIndex].className = 'text-correct';
                    } else {
                        lessonSpans[lessonIndex].className = 'text-glow-error';
                        lessonErrors++;
                    }

                    lessonIndex++;
                    updateLessonCaret();
                    updateLessonMetrics();

                    if (lessonIndex === lessonText.length) {
                        endLesson();
                    }
                }

                if (e.key === 'Backspace' && lessonIndex > 0) {
                    lessonIndex--;
                    lessonSpans[lessonIndex].className = 'text-untyped';
                    updateLessonCaret();
                    updateLessonMetrics();
                }
            }
        }
    });

    window.addEventListener('keyup', (e) => {
        if (document.getElementById('learn-view').classList.contains('active')) {
            highlightPhysicalKey(e, learnKeyMap, 'up');
        }
    });

    if (lessonCloseBtn) {
        lessonCloseBtn.addEventListener('click', renderLessonGrid);
    }

    // ----------------------------------------------------
    // Telemetry & Analytics Module
    // ----------------------------------------------------
    let sessionHistory = JSON.parse(localStorage.getItem('flowtype_sessions')) || [];
    let strokeHeatmap = JSON.parse(localStorage.getItem('flowtype_heatmap')) || {};

    function logSession(wpm, acc) {
        sessionHistory.push({
            timestamp: Date.now(),
            wpm: wpm,
            accuracy: acc
        });
        localStorage.setItem('flowtype_sessions', JSON.stringify(sessionHistory));
    }

    // Fixed dynamic error/heatmap logic: k.className replace should only apply to heatmap keyboard classes
    function logHeatmapStroke(char, isCorrect) {
        const c = char.toUpperCase();
        if (!strokeHeatmap[c]) {
            strokeHeatmap[c] = { total: 0, errors: 0 };
        }
        strokeHeatmap[c].total++;
        if (!isCorrect) {
            strokeHeatmap[c].errors++;
        }
        localStorage.setItem('flowtype_heatmap', JSON.stringify(strokeHeatmap));
    }

    function renderAnalytics() {
        const pbDisplay = document.getElementById('pb-wpm');
        const avgDisplay = document.getElementById('avg-wpm');
        const totalDisplay = document.getElementById('total-words');
        const sparklineContainer = document.getElementById('sparkline-svg');

        // 1. Render metrics
        if (sessionHistory.length === 0) {
            pbDisplay.textContent = "0";
            avgDisplay.textContent = "0";
            totalDisplay.textContent = "0";
            sparklineContainer.innerHTML = '';
        } else {
            const wpms = sessionHistory.map(s => s.wpm);
            const pb = Math.max(...wpms);
            const avg = Math.round(wpms.reduce((a, b) => a + b, 0) / wpms.length);
            const totalWords = sessionHistory.length * 25; // Estimate 25 words per session

            pbDisplay.textContent = pb;
            avgDisplay.textContent = avg;
            totalDisplay.textContent = totalWords >= 1000 ? `${(totalWords / 1000).toFixed(1)}k` : totalWords;

            // Render SVG Line graph
            renderSparkline(wpms, sparklineContainer);
        }

        // 2. Render Heatmap Key Background Colors
        renderHeatmapKeyboard();
    }

    function renderSparkline(wpms, svg) {
        svg.innerHTML = '';
        const padding = 20;
        const width = svg.clientWidth || 1000;
        const height = svg.clientHeight || 280;

        if (wpms.length === 1) wpms = [wpms[0], wpms[0]]; // Need at least two points to draw a line

        const maxWpm = Math.max(...wpms, 100);
        const minWpm = 0;

        const points = wpms.map((w, index) => {
            const x = padding + (index / (wpms.length - 1)) * (width - padding * 2);
            const y = height - padding - ((w - minWpm) / (maxWpm - minWpm)) * (height - padding * 2);
            return `${x},${y}`;
        });

        // Draw fill gradient
        const pathData = `M${padding},${height - padding} L${points.join(' L')} L${width - padding},${height - padding} Z`;
        const fillPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        fillPath.setAttribute('d', pathData);
        fillPath.setAttribute('class', 'text-primary opacity-[0.03]');
        fillPath.setAttribute('fill', 'currentColor');
        svg.appendChild(fillPath);

        // Draw trend line
        const linePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        linePath.setAttribute('d', `M${points.join(' L')}`);
        linePath.setAttribute('fill', 'none');
        linePath.setAttribute('stroke', '#c3f400');
        linePath.setAttribute('stroke-width', '3');
        svg.appendChild(linePath);

        // Draw peak dot at the end
        const endPt = points[points.length - 1].split(',');
        const peakCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        peakCircle.setAttribute('cx', endPt[0]);
        peakCircle.setAttribute('cy', endPt[1]);
        peakCircle.setAttribute('r', '5');
        peakCircle.setAttribute('fill', '#ffffff');
        peakCircle.setAttribute('stroke', '#c3f400');
        peakCircle.setAttribute('stroke-width', '2');
        svg.appendChild(peakCircle);
    }

    function renderHeatmapKeyboard() {
        const keys = document.querySelectorAll('#analytics-heatmap .keycap');
        keys.forEach(k => {
            let char = (k.innerText || k.textContent).trim().toUpperCase();
            if (char === 'SPACE') char = ' ';
            char = char.split('\n')[0].trim();

            k.className = k.className.replace(/\bkey-heat-\d+\b|\bkey-heat-error\b/g, '').trim();

            const stat = strokeHeatmap[char];
            if (stat && stat.total > 0) {
                const errorRate = stat.errors / stat.total;
                if (errorRate > 0.3) {
                    k.classList.add('key-heat-error');
                } else {
                    const speedIndex = Math.min(Math.floor(stat.total / 10), 3); // mock speed scale by usage count
                    k.classList.add(`key-heat-${speedIndex}`);
                }
            } else {
                k.classList.add('key-heat-0');
            }
        });
    }

    // ----------------------------------------------------
    // Settings Panel Controls
    // ----------------------------------------------------
    const soundToggle = document.getElementById('sound-toggle');
    const switchSelect = document.getElementById('switch-select');
    const durationSelect = document.getElementById('duration-select');
    const punctuationToggle = document.getElementById('punctuation-toggle');
    const numbersToggle = document.getElementById('numbers-toggle');
    const clearDataBtn = document.getElementById('clear-data-btn');

    if (soundToggle) {
        soundToggle.addEventListener('change', (e) => {
            soundEnabled = e.target.checked;
        });
    }

    if (switchSelect) {
        switchSelect.addEventListener('change', (e) => {
            switchType = e.target.value;
            playClickSound();
        });
    }

    if (durationSelect) {
        durationSelect.addEventListener('change', (e) => {
            arenaTimeLimit = parseInt(e.target.value);
            initArena();
        });
    }

    if (punctuationToggle) {
        punctuationToggle.addEventListener('change', (e) => {
            configPunctuation = e.target.checked;
            initArena();
        });
    }

    if (numbersToggle) {
        numbersToggle.addEventListener('change', (e) => {
            configNumbers = e.target.checked;
            initArena();
        });
    }

    if (clearDataBtn) {
        clearDataBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to clear your local session history? This cannot be undone.")) {
                localStorage.removeItem('flowtype_sessions');
                localStorage.removeItem('flowtype_heatmap');
                sessionHistory = [];
                strokeHeatmap = {};
                unlockedLessons = [1];
                renderAnalytics();
                renderLessonGrid();
            }
        });
    }

    // Initialize Page
    initArena();
});

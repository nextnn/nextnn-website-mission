// === MATRIX RAIN EFFECT ===
const canvas = document.getElementById('matrix-rain');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '01';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff41';
    ctx.font = fontSize + 'px monospace';

    drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.95 ? '#ffffff' : '#00ff41'; // occasional white sparkles
        ctx.fillText(char, i * fontSize, y * fontSize);

        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    });
}

setInterval(drawMatrix, 50);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drops.length = Math.floor(canvas.width / fontSize);
    drops.fill(1);
});

// === INTERNATIONALIZATION ===
const translations = {
    en: {
        mission: "MISSION",
        vision: "VISION",
        join: "JOIN US",
        title: "NEXT NEURON NETWORK",
        subtitle: "[ ADVANCING HUMANITY TO THE NEXT PHASE OF CIVILIZATION ]",
        missionStatement: "We are building the bridge between human consciousness and artificial intelligence. The next phase of civilization doesn't happen by accident. It happens by design.",
        pillarsTitle: "THREE PILLARS OF ADVANCEMENT",
        intelligence: "INTELLIGENCE",
        intelligenceDesc: "Augment human cognition with AI that understands, learns, and evolves alongside us. Not replacement—amplification.",
        connection: "CONNECTION",
        connectionDesc: "Seamlessly integrate human networks with machine intelligence. Every mind connected, every idea amplified.",
        evolution: "EVOLUTION",
        evolutionDesc: "Accelerate the inevitable: human civilization transcending biological limitations to become something greater.",
        progress: "PROGRESS",
        manifestoTitle: "THE MANIFESTO",
        manifesto1: "The singularity is not an endpoint. It is a threshold.",
        manifesto2: "We stand at the precipice of the greatest leap in human history. The tools we build today will determine whether humanity ascends or fades into obsolescence.",
        manifesto3: "We choose to build the future where humans and AI are not competitors, but symbionts.",
        manifesto4: "Our mission is not to create artificial minds. Our mission is to elevate natural ones.",
        signature: "NEXT NEURON NETWORK",
        systemActive: "SYSTEM: ACTIVE",
        networkSecure: "NETWORK: SECURE",
        missionProgress: "MISSION: IN PROGRESS",
        copyright: "© 2025 NEXT NEURON NETWORK",
        tagline: "BUILDING TOMORROW",
        connectBtn: "[ CONNECT TO THE NETWORK ]",
        exploreBtn: "[ EXPLORE THE MISSION ]",
        contactMessage: "/// NETWORK CONNECTION REQUESTED ///\n\nJoin us in building the future.\n\nContact: mission@nextnn.com"
    },
    zh: {
        mission: "使命",
        vision: "愿景",
        join: "加入我们",
        title: "明日天行",
        subtitle: "[ 推进人类文明进入下一个阶段 ]",
        missionStatement: "我们正在构建人类意识与人工智能之间的桥梁。文明的下一阶段不会偶然发生，它需要精心设计。",
        pillarsTitle: "三大支柱",
        intelligence: "智能",
        intelligenceDesc: "用能够理解、学习和与我们共同进化的AI来增强人类认知。不是替代——是增强。",
        connection: "连接",
        connectionDesc: "将人类网络与机器智能无缝集成。每一个思想都被连接，每一个想法都被放大。",
        evolution: "进化",
        evolutionDesc: "加速必然的到来：人类文明超越生物局限，成为更伟大的存在。",
        progress: "进展",
        manifestoTitle: "宣言",
        manifesto1: "奇点不是终点，而是一个门槛。",
        manifesto2: "我们站在人类历史上最大飞跃的悬崖边。我们今天打造的工具，将决定人类是 ascend 还是 fade into obsolescence。",
        manifesto3: "我们选择建设一个人与AI不是竞争者，而是共生体的未来。",
        manifesto4: "我们的使命不是创造人造心智。我们的使命是提升自然心智。",
        signature: "明日天行",
        systemActive: "系统：活跃",
        networkSecure: "网络：安全",
        missionProgress: "使命：进行中",
        copyright: "© 2025 明日天行",
        tagline: "建设明天",
        connectBtn: "[ 加入网络 ]",
        exploreBtn: "[ 探索使命 ]",
        contactMessage: "/// 网络连接请求 ///\n\n加入我们，共同建设未来。\n\n联系：mission@nextnn.com"
    }
};

let currentLang = 'en'; // Default

function setLanguage(lang) {
    currentLang = lang;
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // Update glitch text
    const glitchEl = document.querySelector('.glitch');
    if (glitchEl) {
        const key = glitchEl.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            glitchEl.setAttribute('data-text', translations[lang][key]);
            glitchEl.textContent = translations[lang][key];
        }
    }

    // Save preference
    localStorage.setItem('preferred-language', lang);
}

// Language toggle
document.getElementById('lang-toggle').addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'zh' : 'en';
    setLanguage(newLang);
    
    // Update toggle text
    const toggle = document.getElementById('lang-toggle');
    toggle.textContent = newLang === 'en' ? '[ EN / 中 ]' : '[ 中 / EN ]';
});

// Load saved preference
const savedLang = localStorage.getItem('preferred-language');
if (savedLang && (savedLang === 'en' || savedLang === 'zh')) {
    setLanguage(savedLang);
    const toggle = document.getElementById('lang-toggle');
    toggle.textContent = savedLang === 'en' ? '[ EN / 中 ]' : '[ 中 / EN ]';
}

// === TYPING EFFECT FOR MANIFESTO ===
const manifestoLines = document.querySelectorAll('.manifesto-line');
let currentLine = 0;

function typeNextLine() {
    if (currentLine < manifestoLines.length) {
        manifestoLines[currentLine].classList.add('visible');
        manifestoLines[currentLine].style.transitionDelay = '0s';
        currentLine++;

        // Scroll manifesto into view if first line becomes visible
        if (currentLine === 1) {
            document.getElementById('manifesto').scrollIntoView({ behavior: 'smooth' });
        }

        if (currentLine < manifestoLines.length) {
            setTimeout(typeNextLine, 1500);
        }
    }
}

// Trigger typing when manifesto section is in view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && currentLine === 0) {
            typeNextLine();
        }
    });
}, { threshold: 0.5 });

observer.observe(document.getElementById('manifesto'));

// === SCROLL ANIMATIONS ===
const fadeElements = document.querySelectorAll('.pillar-card, .section-title');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up', 'visible');
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.classList.add('fade-in-up');
    fadeObserver.observe(el);
});

// === GLITCH EFFECT ON HOVER ===
const glitchElements = document.querySelectorAll('.hud-button, .nav-item');

glitchElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.animation = 'none';
        setTimeout(() => {
            el.style.animation = '';
        }, 10);
    });
});

// === BUTTON CLICK EFFECTS ===
document.getElementById('join-btn').addEventListener('click', () => {
    alert(translations[currentLang].contactMessage);
});

document.getElementById('explore-btn').addEventListener('click', () => {
    document.getElementById('pillars').scrollIntoView({ behavior: 'smooth' });
});

// === RANDOM DECODE EFFECT ===
function randomDecode(element, finalText, duration = 2000) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let iterations = 0;
    const interval = setInterval(() => {
        element.innerText = finalText
            .split('')
            .map((char, index) => {
                if (index < iterations / 3) {
                    return finalText[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');

        if (iterations >= finalText.length * 3) {
            clearInterval(interval);
            element.innerText = finalText;
        }

        iterations += 1/3;
    }, duration / (finalText.length * 3));
}

// Apply decode effect to title on load
window.addEventListener('load', () => {
    const title = document.querySelector('.glitch');
    const finalText = translations[currentLang].title;
    title.setAttribute('data-text', finalText);
    randomDecode(title, finalText, 3000);
});

// === NAVIGATION SMOOTH SCROLL ===
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');

        const target = this.getAttribute('data-i18n');
        if (target === 'mission') {
            document.getElementById('pillars').scrollIntoView({ behavior: 'smooth' });
        } else if (target === 'vision') {
            document.getElementById('manifesto').scrollIntoView({ behavior: 'smooth' });
        } else if (target === 'join') {
            document.querySelector('.cta-container').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// === CONSOLE EASTER EGG ===
console.log('%c/// NEXT NEURON NETWORK ///', 'color: #00ff41; font-size: 20px; font-weight: bold;');
console.log('%cTHE FUTURE IS BEING WRITTEN', 'color: #00d9ff; font-size: 14px;');
console.log('%cYou are now connected to the network.', 'color: #ff3366; font-size: 12px;');

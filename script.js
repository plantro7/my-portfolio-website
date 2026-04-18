// --- Component Injection System ---
const navbarHTML = `
    <nav id="navbar" class="nav-green">
        <div class="nav-content">
            <a href="index.html" class="logo"><i class="fa-solid fa-plus" style="color:var(--accent-orange);"></i> Soumit</a>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="skills.html">Skills</a></li>
                <li><a href="projects.html">Projects</a></li>
                <li><a href="timeline.html">Timeline</a></li>
                <li><a href="contact.html" class="btn-pill">Get in touch</a></li>
                <li><button id="theme-toggle" class="theme-btn"><i class="fa-solid fa-moon"></i></button></li>
            </ul>
        </div>
    </nav>
`;

const footerHTML = `
    <footer class="footer-custom" style="padding: 4rem 5%; background-color: var(--bg-black); color: var(--text-white); border-top: none;">
        <div class="container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; text-align: left; margin-bottom: 2rem;">
            <div>
                <h3 style="font-family: var(--font-casual); color: var(--bg-yellow); font-size: 1.8rem; margin-bottom: 1rem;">Soumit</h3>
                <p style="opacity: 0.8; font-size: 0.9rem;">MCA Student & Software Developer passionate about AI, web applications, and writing clean, scalable code.</p>
            </div>
            <div>
                <h4 style="color: var(--accent-orange); margin-bottom: 1rem;">Quick Links</h4>
                <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.95rem;">
                    <li><a href="about.html" style="opacity: 0.8; transition: var(--transition);">About Me</a></li>
                    <li><a href="projects.html" style="opacity: 0.8; transition: var(--transition);">My Projects</a></li>
                    <li><a href="skills.html" style="opacity: 0.8; transition: var(--transition);">Technical Skills</a></li>
                    <li><a href="contact.html" style="opacity: 0.8; transition: var(--transition);">Get In Touch</a></li>
                </ul>
            </div>
            <div>
                <h4 style="color: var(--accent-orange); margin-bottom: 1rem;">Connect</h4>
                <div style="display: flex; gap: 1rem; font-size: 1.5rem;">
                    <a href="https://github.com/plantro7" target="_blank" style="color: white; opacity: 0.8; transition: var(--transition);" onmouseover="this.style.color='var(--accent-orange)'" onmouseout="this.style.color='white'"><i class="fa-brands fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/soumit-learner-6660b93b3" target="_blank" style="color: white; opacity: 0.8; transition: var(--transition);" onmouseover="this.style.color='var(--accent-orange)'" onmouseout="this.style.color='white'"><i class="fa-brands fa-linkedin-in"></i></a>
                    <a href="mailto:soumitlearner@gmail.com" style="color: white; opacity: 0.8; transition: var(--transition);" onmouseover="this.style.color='var(--accent-orange)'" onmouseout="this.style.color='white'"><i class="fa-solid fa-envelope"></i></a>
                </div>
            </div>
        </div>
        <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2rem; text-align: center; opacity: 0.7; font-size: 0.9rem;">
            <p>Built by Soumit &copy; 2026</p>
        </div>
    </footer>
`;

const chatbotHTML = `
    <div id="chatbot-ui" class="chatbot-ui hidden-chat">
        <div class="chat-header">
            <div class="chat-title">
                <i class="fa-solid fa-robot"></i> Soumit's AI
            </div>
            <button id="close-chat" class="close-chat"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div id="chat-body" class="chat-body">
            <div class="chat-msg ai-msg">Hi! I can tell you all about Soumit's skills, projects, and background. What would you like to know?</div>
        </div>
        <div class="chat-input-area">
            <input type="text" id="chat-input" placeholder="Ask me something...">
            <button id="send-chat" class="send-chat"><i class="fa-solid fa-paper-plane"></i></button>
        </div>
    </div>
    <button id="chatbot-toggle" class="chatbot-toggle">
        <i class="fa-solid fa-message"></i>
    </button>
`;

// Inject components on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Inject Navbar at the top of body
    document.body.insertAdjacentHTML('afterbegin', navbarHTML);
    // Inject Footer & Chatbot at the end of body
    document.body.insertAdjacentHTML('beforeend', footerHTML + chatbotHTML);

    initThemeLogic();
    initScrollLogic();
    initChatbot();
    highlightCurrentActiveTab();
});

function highlightCurrentActiveTab() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if(link.getAttribute('href') === currentPage) {
            link.style.color = 'var(--accent-orange)';
        }
    });
}

function initThemeLogic() {
    const themeBtn = document.getElementById('theme-toggle');
    const ghStatsImg = document.getElementById('gh-stats-img');
    const darkThemeStatsUrl = "https://github-readme-stats.vercel.app/api?username=plantro7&show_icons=true&theme=radical&hide_border=true&bg_color=00000000";
    const lightThemeStatsUrl = "https://github-readme-stats.vercel.app/api?username=plantro7&show_icons=true&theme=default&hide_border=true&bg_color=00000000&title_color=0f172a&text_color=475569";

    if (themeBtn) {
        const themeIcon = themeBtn.querySelector('i');
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            if (document.body.classList.contains('light-mode')) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                if(ghStatsImg) ghStatsImg.src = lightThemeStatsUrl;
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                if(ghStatsImg) ghStatsImg.src = darkThemeStatsUrl;
            }
        });
    }
}

function initScrollLogic() {
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (nav && window.scrollY > 10) {
            nav.classList.add('scrolled');
        } else if (nav) {
            nav.classList.remove('scrolled');
        }
    });
}

function initChatbot() {
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatUI = document.getElementById('chatbot-ui');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendChat = document.getElementById('send-chat');
    const chatBody = document.getElementById('chat-body');

    chatToggle.addEventListener('click', () => {
        chatUI.classList.remove('hidden-chat');
        chatInput.focus();
    });

    closeChat.addEventListener('click', () => {
        chatUI.classList.add('hidden-chat');
    });

    function addMessage(text, isAi = false) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', isAi ? 'ai-msg' : 'user-msg');
        msgDiv.innerHTML = text; // allow bolding
        chatBody.appendChild(msgDiv);
        chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
    }

    function handleChatMessage() {
        const text = chatInput.value.trim();
        if (!text) return;
        addMessage(text, false);
        chatInput.value = '';

        // Simulate typing
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('chat-msg', 'ai-msg', 'typing-indicator');
        typingDiv.innerHTML = '<span>.</span><span>.</span><span>.</span>';
        chatBody.appendChild(typingDiv);
        chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });

        setTimeout(() => {
            typingDiv.remove();
            let aiResponse = "I'm not quite sure. You can read more across the different tabs like About, Skills, or Projects!";
            const lowerText = text.toLowerCase();
            
            if (lowerText.match(/hi|hello|hey/)) {
                aiResponse = "Hello! I am the portfolio AI guide. Ask me about Soumit's skills, experience, or how to contact him.";
            } else if (lowerText.match(/about|who|background|mca/)) {
                aiResponse = "Soumit is a highly motivated Master of Computer Applications (MCA) student. He is a passionate software developer aiming to build scalable web apps and master AI architectures.";
            } else if (lowerText.match(/skill|tech|stack|know|language/)) {
                aiResponse = "<strong>Top Skills:</strong> Python, Java, HTML/CSS/JavaScript, and MySQL. He is also developing strong foundations in Machine Learning, NLP, and uses tools like Git and Firebase.";
            } else if (lowerText.match(/project|work|portfolio/)) {
                aiResponse = "Soumit has built several cool projects! Top ones include a <strong>Movie Recommendation System</strong> (using Python/ML) and an <strong>Advanced Sentiment Analysis Web App</strong> (using NLP paradigms). Head over to the Projects tab to see more.";
            } else if (lowerText.match(/contact|email|hire|github|linkedin/)) {
                aiResponse = "You can contact him directly at <strong>soumitlearner@gmail.com</strong>. His GitHub is <em>github.com/plantro7</em>. See the Contact tab for direct links!";
            } else if (lowerText.match(/goal|future/)) {
                aiResponse = "His goals are: 1) Become a robust Software Developer, 2) Master advanced AI & deep learning, 3) Deploy scalable web apps.";
            }

            addMessage(aiResponse, true);
        }, 1200);
    }

    sendChat.addEventListener('click', handleChatMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChatMessage();
    });
}

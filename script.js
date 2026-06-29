/* ==========================================================================
   Serenade — Romantic Apology Theme Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Variables ---
    let currentActivePage = 'intro';
    let countdownInterval = null;

    // --- DOM Elements ---
    const appView = document.getElementById('app-view');
    const navbar = document.getElementById('navbar');
    const navButtons = document.querySelectorAll('.nav-btn');
    const musicPlayer = document.getElementById('music-player');
    const bgAudio = document.getElementById('bg-audio');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const playerDisk = document.getElementById('player-disk');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeIcon = document.getElementById('volume-icon');

    // Set initial audio volume
    bgAudio.volume = 0.5;

    // --- View Templates ---
    const views = {
        intro: `
            <div class="intro-screen" id="intro-screen">
                <div class="intro-particles" id="intro-particles"></div>
                <div class="intro-content">
                    <div class="intro-icon-wrapper">
                        <div class="headphones-glow"></div>
                        <i class="fa-solid fa-headphones intro-headphones"></i>
                        <div class="sound-waves">
                            <span class="wave wave-1"></span>
                            <span class="wave wave-2"></span>
                            <span class="wave wave-3"></span>
                        </div>
                    </div>
                    <h1 class="intro-title">A Message for You</h1>
                    <p class="intro-subtitle">This experience was crafted with love, melodies, and a heart full of words.</p>
                    <div class="intro-tip">
                        <i class="fa-solid fa-headphones-simple"></i>
                        <span>Wear your headphones for the best experience</span>
                    </div>
                    <button class="btn-begin" id="begin-journey-btn">
                        <i class="fa-solid fa-play"></i>
                        Begin the Journey
                    </button>
                    <p class="intro-hint">Close your eyes for a moment before you press play...</p>
                </div>
            </div>
        `,
        sanctuary: `
            <div class="sanctuary-container glass-card">
                <i class="fa-solid fa-heart-crack apology-heart"></i>
                <h1>I'm Truly Sorry...</h1>
                <p>
                    I know I have hurt you, and my heart aches because of it. You are the most important person in my life, and I want to fix what was broken. I never wanted to push us apart.
                    <span class="serif-quote">"In a sea of people, my eyes will always search for you."</span>
                    I want to be better, and I want us to get back together. Please let me show you the story we still have left to write.
                </p>
                <button class="btn-primary" id="enter-btn">
                    <i class="fa-solid fa-hand-holding-heart"></i> Enter Our Story
                </button>
            </div>
        `,
        poem: `
            <div class="poem-card glass-card">
                <i class="fa-solid fa-feather-pointed poem-icon"></i>
                <h2 class="poem-title">Tujhe Likha Hai...</h2>
                <div class="poem-content">
                    <p>Tum Lakshmi si adhik pyaari<br>
                    Main dhool tumhare charnon ki</p>
                    
                    <p>Tum bano sone ka taaj<br>
                    Main theek payal tumhare kadmon ki</p>
                    
                    <p>Tum bano mandir ki jyoti<br>
                    Main lau ka kampan ban jaaun</p>
                    
                    <p>Tum bano poornima ka chaand<br>
                    Main uska shaant gagan ban jaaun</p>
                    
                    <p>Tum bano sugandhit pushpon si<br>
                    Main unki mitti ho jaaun</p>
                    
                    <p>Tum bano geet kisi veena ka<br>
                    Main chupchaap sargam ho jaaun</p>
                    
                    <p>Tum bano Ganga ki nirmal dhaara<br>
                    Main tat par baitha pathar ho jaaun</p>
                    
                    <p>Tum bano saawan ki pehli boond<br>
                    Main pyasa sa banjar ho jaaun</p>
                    
                    <p>Tum bano prarthana adharon ki<br>
                    Main haathon ka vandan ho jaaun</p>
                    
                    <p>Tum bano arth kisi jeevan ka<br>
                    Main us arth ka darpan ho jaaun</p>
                    
                    <p>Tum bano deepak ki ujli lau<br>
                    Main baati bankar jalta rahun</p>
                    
                    <p>Tum bano sapna aankhon ka<br>
                    Main palkon par palta rahun</p>
                    
                    <p>Tum bano jeevan ki madhur kahaani<br>
                    Main uska ek adhyaay ban jaaun</p>
                    
                    <p>Tum bano meri poori duniya<br>
                    Main tumhara naam ban jaaun</p>
                </div>
                <div class="bottom-nav-container">
                    <div class="bottom-nav-links">
                        <button class="nav-btn-bottom prev-btn" data-page="sanctuary">
                            <i class="fa-solid fa-house"></i> Cover
                        </button>
                        <span class="nav-dots">
                            <span class="nav-dot active" data-page="poem" title="Poem"></span>
                            <span class="nav-dot" data-page="letters" title="Letter"></span>
                            <span class="nav-dot" data-page="future" title="Dream Jar"></span>
                        </span>
                        <button class="nav-btn-bottom next-btn" data-page="letters">
                            My Letter <i class="fa-solid fa-arrow-right-long"></i>
                        </button>
                    </div>
                </div>
            </div>
        `,
        letters: `
            <div class="personal-letter-container glass-card">
                <div class="letter-seal-top"><i class="fa-solid fa-envelope-open-text"></i></div>
                <div class="personal-letter">
                    <p class="letter-salutation">Rani Saiba,</p>
                    
                    <p class="letter-paragraph">Haa, hu janu chu ke aapda relationship tutva ma mari ek jagyae nahi, pan ghani jagyae bhul hati. Tu te vakhat pan try karti hati, pan hu e samji na shakyo.</p>
                    
                    <p class="letter-paragraph">Hu tara emotions ne samji na shakyo. Aaje vicharu chu to lage chhe ke mara ketlak words tane ketla kharab lagya hashe. Tane ketli rato chupchap radi ne pasar karvi padi hashe, ane e vaat no afsos mane aaje pan chhe.</p>
                    
                    <p class="letter-paragraph">Hu hamesha vicharto hato ke tu mane kem nathi samajti, pan hakikat e hati ke jyare tu mane samajva ichhti hati tyare hu mane shu thai rahyu htu e samjavi na shakyo. Hu confuse hato, ane mari j vaatoma hu situation ne vadhu kharab karto gayo.</p>
                    
                    <p class="letter-paragraph">Breakup pachi hu tane manavvano prayatna karto rahyo, pan hu tane aa pan samjavi na shakyo ke tu mara mate ketli important hati.</p>
                    
                    <p class="letter-paragraph">"Rani Saiba" e fakt ek naam nathi. Aa naam e vyakti mate chhe jene mane samjyo, mari feelings ne olakhi, ane ghani vaar mane mara karta pan vadhu samjyo. Kadach aaje pan aa jagya koi biju lai shake em nathi lagtu.</p>
                    
                    <p class="letter-paragraph">Aa vaat ne shabdo ma vyakt karvi mushkel chhe, pan kadach aa panktiyo mari feelings ne vadhu sari rite kahi shake...</p>
                    
                    <div class="letter-poem">
                        <p>Tum Lakshmi si adhik pyaari<br>
                        Main dhool tumhare charnon ki</p>
                        
                        <p>Tum bano sone ka taaj<br>
                        Main theek payal tumhare kadmon ki</p>
                        
                        <p>Tum bano mandir ki jyoti<br>
                        Main lau ka kampan ban jaaun</p>
                        
                        <p>Tum bano poornima ka chaand<br>
                        Main uska shaant gagan ban jaaun</p>
                        
                        <p>Tum bano sugandhit pushpon si<br>
                        Main unki mitti ho jaaun</p>
                        
                        <p>Tum bano geet kisi veena ka<br>
                        Main chupchaap sargam ho jaaun</p>
                        
                        <p>Tum bano Ganga ki nirmal dhaara<br>
                        Main tat par baitha pathar ho jaaun</p>
                        
                        <p>Tum bano saawan ki pehli boond<br>
                        Main pyasa sa banjar ho jaaun</p>
                        
                        <p>Tum bano prarthana adharon ki<br>
                        Main haathon ka vandan ho jaaun</p>
                        
                        <p>Tum bano arth kisi jeevan ka<br>
                        Main us arth ka darpan ho jaaun</p>
                        
                        <p>Tum bano deepak ki ujli lau<br>
                        Main baati bankar jalta rahun</p>
                        
                        <p>Tum bano sapna aankhon ka<br>
                        Main palkon par palta rahun</p>
                        
                        <p>Tum bano jeevan ki madhur kahaani<br>
                        Main uska ek adhyaay ban jaaun</p>
                        
                        <p>Tum bano meri poori duniya<br>
                        Main tumhara naam ban jaaun.</p>
                    </div>
                    
                    <p class="letter-paragraph">Aa 1 varsh ane 3 mahina ma hu ghanu shikhyo chu. Mari bhulo samji chu, mari aadato badlavvano prayatna karyo chu. Pan ek vaat nu afsos hamesha raheshe ke jyare samay hato tyare hu mari Rani Saiba ne sachvi na shakyo.</p>
                    
                    <p class="letter-paragraph">Mane aaje pan yaad chhe — savare Kakariya malva aavti e Rani Saiba, gussa ma pan cute lagti e Rani Saiba, ane e divas jyare tu mara ghare aavi hati. Aa badhi yaado mara mate khas raheshe.</p>
                    
                    <p class="letter-paragraph">Hu aa badhu etla mate nathi lakhato ke taro decision badlai jay. Hu fakta etlu kehva mangu chu ke tu mara jeevan ma khub special hati ane hamesha rahish.</p>
                    
                    <p class="letter-paragraph">Jo tu aa vanchi rahi hoy to bas etlu janje ke hu aapdi yaado ni respect karu chu, tari respect karu chu, ane tara decision ni pan respect karish.</p>
                    
                    <p class="letter-wish-title">Ek last wish che:</p>
                    <ul class="letter-wishes">
                        <li><i class="fa-solid fa-star animate-pulse"></i> Rathyatra tari jode Jovi che.</li>
                        <li><i class="fa-solid fa-star animate-pulse"></i> Dil Bechara ane Mai Vaapas Aaunga movie tari jode Jovi che.</li>
                        <li><i class="fa-solid fa-star animate-pulse"></i> Ek var Rani Saiba na khoda maa suvu.</li>
                    </ul>
                    
                    <p class="letter-signature">– Parth</p>
                </div>
                <div class="bottom-nav-container">
                    <div class="bottom-nav-links">
                        <button class="nav-btn-bottom prev-btn" data-page="poem">
                            <i class="fa-solid fa-arrow-left-long"></i> Back
                        </button>
                        <span class="nav-dots">
                            <span class="nav-dot" data-page="poem" title="Poem"></span>
                            <span class="nav-dot active" data-page="letters" title="Letter"></span>
                            <span class="nav-dot" data-page="future" title="Dream Jar"></span>
                        </span>
                        <button class="nav-btn-bottom next-btn" data-page="future">
                            Dream Jar <i class="fa-solid fa-arrow-right-long"></i>
                        </button>
                    </div>
                </div>
            </div>
        `,
        future: `
            <div class="jar-page-container">
                <div class="horizon-box single-jar-box glass-card">
                    <h3>The Dream Jar</h3>
                    <p style="color: var(--text-light); margin-bottom: 1.5rem;">Add future wishes, trips, and promises for our future</p>
                    
                    <div class="jar-wrapper">
                        <div class="jar-lid"></div>
                        <div class="mason-jar">
                            <div class="jar-glows" id="jar-glows">
                                <!-- Float stars -->
                                <div class="jar-star" style="left: 20%; top: 60%; animation-delay: 0.5s;"></div>
                                <div class="jar-star" style="left: 50%; top: 40%; animation-delay: 1.2s;"></div>
                                <div class="jar-star" style="left: 70%; top: 70%; animation-delay: 2.1s;"></div>
                                <div class="jar-star" style="left: 30%; top: 30%; animation-delay: 0.1s;"></div>
                            </div>
                        </div>
                    </div>

                    <form class="jar-input-form" id="dream-form">
                        <input type="text" class="jar-input" id="dream-input" placeholder="Type a dream (e.g. Visit Paris together...)" required max-length="45">
                        <button type="submit" class="jar-btn"><i class="fa-solid fa-plus"></i></button>
                    </form>

                    <div class="jar-dreams-list" id="dreams-list">
                        <!-- Listed dreams -->
                    </div>
                    <div class="bottom-nav-container">
                        <div class="bottom-nav-links">
                            <button class="nav-btn-bottom prev-btn" data-page="letters">
                                <i class="fa-solid fa-arrow-left-long"></i> Back
                            </button>
                            <span class="nav-dots">
                                <span class="nav-dot" data-page="poem" title="Poem"></span>
                                <span class="nav-dot" data-page="letters" title="Letter"></span>
                                <span class="nav-dot active" data-page="future" title="Dream Jar"></span>
                            </span>
                            <button class="nav-btn-bottom restart-btn" data-page="sanctuary">
                                Restart <i class="fa-solid fa-rotate-left"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `
    };

    // --- Ambient Particle Generator ---
    function generateParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleTypes = ['❤️', '💖', '✨', '🌸', '🥺', '🌹', '💕', '🧸', '💭', '🌹', '🕊️', '💫'];

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random styling
            particle.textContent = particleTypes[Math.floor(Math.random() * particleTypes.length)];
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.fontSize = `${Math.random() * 1.4 + 0.7}rem`;
            
            const duration = Math.random() * 14 + 8;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${Math.random() * -20}s`; // Negative delay starts them mid-animation
            
            particlesContainer.appendChild(particle);
        }
    }

    // --- Sound Engine Functions ---
    function fadeInAudio() {
        bgAudio.play();
        bgAudio.volume = 0;
        let vol = 0;
        const interval = setInterval(() => {
            if (vol < 0.5) {
                vol += 0.05;
                bgAudio.volume = Math.min(vol, 0.5);
            } else {
                clearInterval(interval);
            }
        }, 100);
        playerDisk.classList.add('playing');
        playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }

    function toggleMusic() {
        if (bgAudio.paused) {
            bgAudio.play();
            playerDisk.classList.add('playing');
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            bgAudio.pause();
            playerDisk.classList.remove('playing');
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    }

    // --- Router ---
    function navigateTo(pageId) {
        if (!views[pageId]) return;
        currentActivePage = pageId;

        // Clear any page specific tickers
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }

        // Render page
        appView.innerHTML = views[pageId];

        // Toggle intro-mode so #app-view has no padding on intro screen
        if (pageId === 'intro') {
            appView.classList.add('intro-mode');
        } else {
            appView.classList.remove('intro-mode');
        }

        // Update nav active states
        navButtons.forEach(btn => {
            if (btn.getAttribute('data-page') === pageId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Initialize page specific event listeners
        if (pageId === 'intro') {
            initIntro();
        } else if (pageId === 'sanctuary') {
            initSanctuary();
        } else if (pageId === 'poem') {
            initPoem();
        } else if (pageId === 'letters') {
            initLetters();
        } else if (pageId === 'future') {
            initFuture();
        }

        // Auto-scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // --- Page Initializers ---

    // 0. Intro / Splash Screen
    function initIntro() {
        // Generate intro floating particles
        const introParticles = document.getElementById('intro-particles');
        if (introParticles) {
            const emojis = ['🎵', '🎶', '🎧', '✨', '💫', '🌸', '💕'];
            for (let i = 0; i < 20; i++) {
                const p = document.createElement('div');
                p.classList.add('intro-particle');
                p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                p.style.left = `${Math.random() * 100}%`;
                p.style.fontSize = `${Math.random() * 1.2 + 0.6}rem`;
                p.style.animationDuration = `${Math.random() * 12 + 8}s`;
                p.style.animationDelay = `${Math.random() * -15}s`;
                introParticles.appendChild(p);
            }
        }

        const beginBtn = document.getElementById('begin-journey-btn');
        if (beginBtn) {
            beginBtn.addEventListener('click', () => {
                // Play music and fade in player
                fadeInAudio();
                musicPlayer.classList.add('visible');
                
                const screen = document.getElementById('intro-screen');
                if (screen) {
                    screen.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
                    screen.style.opacity = '0';
                    screen.style.transform = 'scale(1.03)';
                    setTimeout(() => {
                        appView.classList.remove('intro-mode');
                        navigateTo('sanctuary');
                    }, 750);
                } else {
                    navigateTo('sanctuary');
                }
            });
        }
    }

    // 1. Sanctuary
    function initSanctuary() {
        const enterBtn = document.getElementById('enter-btn');
        if (enterBtn) {
            enterBtn.addEventListener('click', () => {
                // Show navbar
                navbar.classList.add('visible');
                
                // Navigate to poem
                navigateTo('poem');
            });
        }
    }

    // 2. Poem Page Initializer (triggers soft fade-in animation)
    function initPoem() {
        const poemCard = document.querySelector('.poem-card');
        if (poemCard) {
            poemCard.style.opacity = 0;
            poemCard.style.transform = 'translateY(20px)';
            poemCard.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            setTimeout(() => {
                poemCard.style.opacity = 1;
                poemCard.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    // 3. Letters Page Initializer (fade-in scroll effect)
    function initLetters() {
        const letterContainer = document.querySelector('.personal-letter-container');
        if (letterContainer) {
            letterContainer.style.opacity = 0;
            letterContainer.style.transform = 'translateY(30px)';
            letterContainer.style.transition = 'opacity 1s ease, transform 1s ease';
            setTimeout(() => {
                letterContainer.style.opacity = 1;
                letterContainer.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    // 4. Future (Dream Jar list)
    function initFuture() {
        // Dream Jar functionality
        const dreamForm = document.getElementById('dream-form');
        const dreamInput = document.getElementById('dream-input');
        const dreamsList = document.getElementById('dreams-list');
        const jarGlows = document.getElementById('jar-glows');
 
        function loadDreams() {
            if (!dreamsList) return;
            dreamsList.innerHTML = '';
            const dreams = JSON.parse(localStorage.getItem('serenade_dreams') || '[]');
            dreams.forEach((dream, idx) => {
                const li = document.createElement('div');
                li.classList.add('jar-dream-item');
                li.innerHTML = `
                    <span>${dream}</span>
                    <button class="jar-dream-delete" data-index="${idx}"><i class="fa-solid fa-trash-can"></i></button>
                `;
                dreamsList.appendChild(li);
            });
 
            // Re-bind delete events
            document.querySelectorAll('.jar-dream-delete').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const index = btn.getAttribute('data-index');
                    deleteDream(index);
                });
            });
        }
 
        function addDream(text) {
            const dreams = JSON.parse(localStorage.getItem('serenade_dreams') || '[]');
            dreams.push(text);
            localStorage.setItem('serenade_dreams', JSON.stringify(dreams));
            loadDreams();
 
            // Visual effect in jar: float a new star
            const newStar = document.createElement('div');
            newStar.classList.add('jar-star');
            newStar.style.left = `${Math.random() * 60 + 20}%`;
            newStar.style.top = `${Math.random() * 50 + 30}%`;
            newStar.style.animationDelay = '0s';
            jarGlows.appendChild(newStar);
        }
 
        function deleteDream(index) {
            const dreams = JSON.parse(localStorage.getItem('serenade_dreams') || '[]');
            dreams.splice(index, 1);
            localStorage.setItem('serenade_dreams', JSON.stringify(dreams));
            loadDreams();
        }
 
        if (dreamForm) {
            dreamForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const text = dreamInput.value.trim();
                if (text) {
                    addDream(text);
                    dreamInput.value = '';
                }
            });
        }
 
        loadDreams();
    }

    // --- General Event Listeners ---
    
    // Navigation clicking (using event delegation for header and bottom navigation)
    document.addEventListener('click', (e) => {
        const button = e.target.closest('[data-page]');
        if (button) {
            const page = button.getAttribute('data-page');
            navigateTo(page);
        }
    });

    // Music Player volume control
    volumeSlider.addEventListener('input', (e) => {
        const val = e.target.value / 100;
        bgAudio.volume = val;
        
        // Update volume icons depending on level
        if (val === 0) {
            volumeIcon.className = 'fa-solid fa-volume-xmark';
        } else if (val < 0.4) {
            volumeIcon.className = 'fa-solid fa-volume-low';
        } else {
            volumeIcon.className = 'fa-solid fa-volume-high';
        }
    });

    // Play/Pause button event
    playPauseBtn.addEventListener('click', toggleMusic);

    // Initial load
    generateParticles();
    navigateTo('intro');
});

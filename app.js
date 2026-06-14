// GLOWSYNC CLIENT ENGINE

// --- Brand Data Store (Specifying Indian Brands: Minimalist, Dot & Key, Mamaearth) ---
const BRAND_PRODUCTS = [
    // MINIMALIST PRODUCTS
    {
        id: "min-cleanse-oily",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "cleanser",
        skinTypes: ["oily", "combination"],
        name: "Salicylic Acid + LHA 02% Cleanser",
        rating: 4.7,
        desc: "A daily gentle cleanser that penetrates deep into pores to reduce sebum and control breakouts without stripping skin.",
        actives: ["Salicylic Acid (BHA)", "LHA", "Zinc PCA"],
        howToUse: "Squeeze a dime-sized amount, rub on wet palms, massage for 60s in circular motions, rinse off.",
        affiliateLink: "https://beminimalist.co/products/salicylic-acid-lha-02-cleanser"
    },
    {
        id: "min-cleanse-dry",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "cleanser",
        skinTypes: ["dry", "sensitive", "normal"],
        name: "Oat Extract 06% Gentle Cleanser",
        rating: 4.8,
        desc: "Super hydrating, non-foaming cleanser designed specifically for barrier repair and calming redness in sensitive/dry skin.",
        actives: ["Oat Extract", "Squalane", "Hyaluronic Acid"],
        howToUse: "Apply on wet face, massage gently (it won't lather much, which is normal and good for dry skin!), rinse with cold water.",
        affiliateLink: "https://beminimalist.co/products/oat-extract-06-cleanser"
    },
    {
        id: "min-toner-pores",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "toner",
        skinTypes: ["oily", "combination", "normal"],
        name: "PHA 03% Alcohol-Free Toner",
        rating: 4.5,
        desc: "Tightens pores and gently exfoliates dead cells while restoring skin's natural pH level. Preps skin perfectly.",
        actives: ["PHA", "Niacinamide", "Salicylic Acid"],
        howToUse: "Pour a few drops on your palms and pat gently onto dry, clean skin. Let it absorb before layering serums.",
        affiliateLink: "https://beminimalist.co/products/pha-toner-03"
    },
    {
        id: "min-serum-acne",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "serum",
        skinTypes: ["oily", "combination", "sensitive"],
        name: "Niacinamide 10% + Zinc 01% Serum",
        rating: 4.8,
        desc: "The gold standard serum for clearing acne scars, controlling excessive grease, and building skin barrier resilience.",
        actives: ["Niacinamide", "Zinc PCA", "Aloe Juice"],
        howToUse: "Apply 2-3 drops on clean, toned face. Tap gently. Let it absorb for 1 minute before moisturizer.",
        affiliateLink: "https://beminimalist.co/products/niacinamide-10-zinc-1"
    },
    {
        id: "min-serum-glow",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "serum",
        skinTypes: ["normal", "dry", "combination"],
        name: "Vitamin C 10% + Acetyl Glucosamine 1%",
        rating: 4.6,
        desc: "Brightens dull skin, reduces sun spots, and boosts collagen. Perfect morning serum for that natural highlight glow.",
        actives: ["Ethyl Ascorbic Acid (Vit C)", "Centella Water", "Glucosamine"],
        howToUse: "Apply 2-3 drops in the AM on clean skin. Follow with moisturizer and sunscreen. Store in a cool, dark place.",
        affiliateLink: "https://beminimalist.co/products/vitamin-c-10"
    },
    {
        id: "min-moisturizer-gel",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "moisturizer",
        skinTypes: ["oily", "combination"],
        name: "Vitamin B5 10% Oil-Free Gel Moisturizer",
        rating: 4.7,
        desc: "Ultra-lightweight gel that hydrates dry spots without triggering pimples or excess shine. Absorbs within 10 seconds.",
        actives: ["Vitamin B5 (Panthenol)", "Copper Tripeptide", "Hyaluronic Acid"],
        howToUse: "Dot a pea-sized amount onto face and neck, then massage outwards. Ideal for hot, humid weather.",
        affiliateLink: "https://beminimalist.co/products/vitamin-b5-10-gel-moisturizer"
    },
    {
        id: "min-moisturizer-rich",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "moisturizer",
        skinTypes: ["dry", "normal", "sensitive"],
        name: "Marula Oil 05% Nourishing Moisturizer",
        rating: 4.8,
        desc: "Rich cream loaded with lipids and antioxidants to rescue dry skin and restore hydration levels during winter or dry heat.",
        actives: ["Marula Oil", "Vitamin F", "Ceramides"],
        howToUse: "Apply generously in upward strokes, especially on dry patches. Use day and night.",
        affiliateLink: "https://beminimalist.co/products/marula-oil-05-moisturizer"
    },
    {
        id: "min-spf-light",
        brand: "minimalist",
        brandName: "Minimalist",
        category: "sunscreen",
        skinTypes: ["oily", "combination", "normal", "dry", "sensitive"],
        name: "SPF 50 Sunscreen Multi-Vitamin PA++++",
        rating: 4.7,
        desc: "Broad-spectrum protection with zero white cast. Light fluid cream texture that leaves a natural semi-matte skin finish.",
        actives: ["Octocrylene", "Avobenzone", "Vitamin A, B, E, F"],
        howToUse: "Apply the 2-finger rule. Smooth it over face & neck 15 mins before stepping outside. Reapply every 3-4 hours.",
        affiliateLink: "https://beminimalist.co/products/sunscreen-spf-50"
    },

    // DOT & KEY PRODUCTS
    {
        id: "dot-cleanse-cica",
        brand: "dotkey",
        brandName: "Dot & Key",
        category: "cleanser",
        skinTypes: ["oily", "combination", "sensitive"],
        name: "Cica + Salicylic Acid Gel Face Wash",
        rating: 4.6,
        desc: "Calming gel wash that controls active acne outbreaks. Cica calms down standard Gen Z skin stress and irritation.",
        actives: ["Cica (Centella)", "Salicylic Acid", "Green Tea"],
        howToUse: "Massage a small amount on damp face. Pay attention to the nose and chin areas. Rinse off thoroughly.",
        affiliateLink: "https://www.dotandkey.com/products/cica-salicylic-acid-face-wash-for-acne-control"
    },
    {
        id: "dot-toner-glow",
        brand: "dotkey",
        brandName: "Dot & Key",
        category: "toner",
        skinTypes: ["normal", "dry", "combination"],
        name: "Watermelon Superglow Pore Tightening Toner",
        rating: 4.4,
        desc: "Juicy, hydrating toner that gently clears away skin flakes and helps fade dark spots while giving an instant dewy glow.",
        actives: ["Watermelon Extract", "Glycolic Acid (AHA)", "Cucumber"],
        howToUse: "Pat 4-5 drops onto clean, damp face using bare fingers. Press it gently into the skin.",
        affiliateLink: "https://www.dotandkey.com/products/watermelon-superglow-pore-tightening-toner"
    },
    {
        id: "dot-serum-hyaluronic",
        brand: "dotkey",
        brandName: "Dot & Key",
        category: "serum",
        skinTypes: ["dry", "sensitive", "normal"],
        name: "Water Drench Hyaluronic 2% Hydrating Serum",
        rating: 4.7,
        desc: "A pure drink of water for dry, dehydrated cells. Instantly plumps and smooths out rough texture.",
        actives: ["Hyaluronic Acid", "Bulgarian Rose", "Vitamin B5"],
        howToUse: "Keep face slightly damp, apply 3 drops and pat gently. Lock it in immediately with moisturizer.",
        affiliateLink: "https://www.dotandkey.com/products/water-drench-hyaluronic-acid-serum"
    },
    {
        id: "dot-moisturizer-cica",
        brand: "dotkey",
        brandName: "Dot & Key",
        category: "moisturizer",
        skinTypes: ["oily", "combination", "sensitive"],
        name: "Cica Niacinamide Night Gel Moisturizer",
        rating: 4.7,
        desc: "Extremely cool and light green gel that soothes active redness, fades post-pimple marks, and keeps shine at bay.",
        actives: ["Cica", "Niacinamide 2%", "Tea Tree Oil"],
        howToUse: "Apply at night as the final step. Feels amazing when stored in the fridge beforehand!",
        affiliateLink: "https://www.dotandkey.com/products/cica-niacinamide-night-gel"
    },
    {
        id: "dot-moisturizer-ceramide",
        brand: "dotkey",
        brandName: "Dot & Key",
        category: "moisturizer",
        skinTypes: ["dry", "sensitive", "normal"],
        name: "72 Hr Hydrating Barrier Repair Cream",
        rating: 4.9,
        desc: "Intensely moisturizing cream packed with essential ceramides to repair broken skin barriers and seal moisture.",
        actives: ["Ceramides 1, 3, 6", "Rice Water Extract", "Glycerin"],
        howToUse: "Apply daily. If weather is super dry, apply a thicker layer at night as an overnight sleep mask.",
        affiliateLink: "https://www.dotandkey.com/products/rice-water-ceramide-moisturizer"
    },
    {
        id: "dot-spf-matte",
        brand: "dotkey",
        brandName: "Dot & Key",
        category: "sunscreen",
        skinTypes: ["oily", "combination", "normal"],
        name: "Cica + Niacinamide Sunscreen SPF 50 PA+++",
        rating: 4.7,
        desc: "Super fluid, lightweight chemical sunscreen that dries down completely matte. Safe for acne-prone skin.",
        actives: ["UV Filters", "Cica", "Niacinamide"],
        howToUse: "Spread 2 lines of sunscreen on your fingers. Blend into skin. Perfect under humid conditions.",
        affiliateLink: "https://www.dotandkey.com/products/cica-niacinamide-spf50-sunscreen"
    },

    // MAMAEARTH PRODUCTS
    {
        id: "mama-cleanse-tea",
        brand: "mamaearth",
        brandName: "Mamaearth",
        category: "cleanser",
        skinTypes: ["oily", "combination"],
        name: "Tea Tree Face Wash with Neem",
        rating: 4.5,
        desc: "Natural formula containing neem and tea tree oil to fight pimple-causing bacteria and wash off excess sebum.",
        actives: ["Tea Tree Oil", "Neem Extract", "Aloe Vera"],
        howToUse: "Wet face, apply a small pump, work into a lather, focus on active spots, rinse with warm water.",
        affiliateLink: "https://mamaearth.in/product/tea-tree-face-wash-for-acne-pimple-control"
    },
    {
        id: "mama-cleanse-aqua",
        brand: "mamaearth",
        brandName: "Mamaearth",
        category: "cleanser",
        skinTypes: ["dry", "normal", "sensitive"],
        name: "Aqua Glow Face Wash",
        rating: 4.6,
        desc: "Formulated with Himalayan Thermal Water to give your skin a splash of minerals and locked hydration.",
        actives: ["Himalayan Thermal Water", "Hyaluronic Acid", "Aloe"],
        howToUse: "Apply on wet face, massage and rinse off. Keeps skin soft and non-dry post cleanse.",
        affiliateLink: "https://mamaearth.in/product/aqua-glow-face-wash"
    },
    {
        id: "mama-moisturizer-aloe",
        brand: "mamaearth",
        brandName: "Mamaearth",
        category: "moisturizer",
        skinTypes: ["normal", "dry", "combination", "sensitive"],
        name: "Aloe Vera Gel with Vitamin E",
        rating: 4.6,
        desc: "Pure soothing aloe vera gel. Incredible for cooling down sunburns, skin burns, or when your skin is acting up.",
        actives: ["Pure Aloe Vera", "Vitamin E", "Glycerin"],
        howToUse: "Apply a generous layer anywhere on face or body. Can be used as a calming base before heavy creams.",
        affiliateLink: "https://mamaearth.in/product/aloe-vera-gel-for-skin-hair"
    },
    {
        id: "mama-spf-ultra",
        brand: "mamaearth",
        brandName: "Mamaearth",
        category: "sunscreen",
        skinTypes: ["dry", "normal", "sensitive"],
        name: "Ultra Light Indian Sunscreen SPF 50 PA+++",
        rating: 4.5,
        desc: "Specially formulated for Indian summers. Moisturizing yet non-sticky sunscreen enriched with turmeric and carrot seed oil.",
        actives: ["Turmeric", "Carrot Seed Oil", "Titanium Dioxide"],
        howToUse: "Apply generously on face, neck, and hands 15 minutes before sun exposure.",
        affiliateLink: "https://mamaearth.in/product/ultra-light-indian-sunscreen-with-turmeric"
    }
];

// --- Application State Manager ---
const STATE = {
    user: {
        skinType: "",
        skinTone: "",
        concerns: [],
        gender: "unisex",
        age: "20-25"
    },
    weather: "humid-hot", // Default
    activeTab: "tab-routine",
    spfLogsToday: 0,
    alarms: {
        am: { time: "08:00", active: true },
        pm: { time: "21:30", active: true },
        sun: { active: true, times: ["11:30", "14:30"] }
    },
    alarmActiveCheck: null,
    audioContext: null
};

// --- Web Audio API Chime Synthesizer ---
// Safe, self-contained alarm sound generator to bypass CORS & static assets block
function playAlarmChime() {
    try {
        if (!STATE.audioContext) {
            STATE.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const ctx = STATE.audioContext;
        if (ctx.state === 'suspended') {
            ctx.resume();
        }

        const now = ctx.currentTime;
        
        // Define a beautiful triple chime melody (C5 -> E5 -> G5)
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 frequencies
        const durations = [0.15, 0.15, 0.3];
        const delays = [0, 0.18, 0.36];

        // Play the chime melody 3 times in a loop
        for (let loop = 0; loop < 3; loop++) {
            const loopOffset = loop * 0.9;
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + delays[i] + loopOffset);
                
                // Gain Envelope for a gentle bell sound
                gain.gain.setValueAtTime(0, now + delays[i] + loopOffset);
                gain.gain.linearRampToValueAtTime(0.3, now + delays[i] + 0.02 + loopOffset);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + delays[i] + durations[i] + loopOffset);
                
                osc.connect(gain);
                gain.connect(ctx.destination);
                
                osc.start(now + delays[i] + loopOffset);
                osc.stop(now + delays[i] + durations[i] + loopOffset);
            });
        }
    } catch (e) {
        console.warn("Audio Context chime failed to play:", e);
    }
}

// --- DOM References ---
const DOM = {
    // Layouts
    onboardingSection: document.getElementById("onboarding-section"),
    dashboardContainer: document.getElementById("dashboard-container"),
    
    // Quiz Buttons/Steps
    startQuizBtn: document.getElementById("start-quiz-btn"),
    quizFlow: document.getElementById("quiz-flow"),
    quizProgress: document.getElementById("quiz-progress"),
    reAssessBtn: document.getElementById("re-assess-btn"),
    
    // Quiz Answers Variables
    quizStep1: document.getElementById("quiz-step-1"),
    quizStep2: document.getElementById("quiz-step-2"),
    quizStep3: document.getElementById("quiz-step-3"),
    quizStep4: document.getElementById("quiz-step-4"),
    
    quizBack1: document.getElementById("quiz-back-1"),
    quizBack2: document.getElementById("quiz-back-2"),
    quizBack3: document.getElementById("quiz-back-3"),
    quizNext3: document.getElementById("quiz-next-3"),
    quizFinishBtn: document.getElementById("quiz-finish-btn"),
    
    // Theme
    themeToggle: document.getElementById("theme-toggle"),
    
    // Sidebar Profiles
    profileName: document.getElementById("profile-name"),
    profileTagAge: document.getElementById("profile-tag-age"),
    profileSkinType: document.getElementById("profile-skin-type"),
    profileSkinTone: document.getElementById("profile-skin-tone"),
    profileConcerns: document.getElementById("profile-concerns"),
    
    // Weather
    weatherBtns: document.querySelectorAll(".weather-btn"),
    weatherAdvice: document.getElementById("weather-skincare-advice"),
    
    // Tab Panels
    tabBtns: document.querySelectorAll(".tab-btn"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    
    // Routines Block
    amStepsContainer: document.getElementById("am-steps-container"),
    pmStepsContainer: document.getElementById("pm-steps-container"),
    amStepCount: document.getElementById("am-step-count"),
    pmStepCount: document.getElementById("pm-step-count"),
    routineStatusDesc: document.getElementById("routine-status-desc"),
    
    // Alarms Input
    alarmAmTime: document.getElementById("alarm-am-time"),
    alarmAmToggle: document.getElementById("alarm-am-toggle"),
    alarmPmTime: document.getElementById("alarm-pm-time"),
    alarmPmToggle: document.getElementById("alarm-pm-toggle"),
    alarmSun1Time: document.getElementById("alarm-sun1-time"),
    alarmSun2Time: document.getElementById("alarm-sun2-time"),
    alarmSunToggle: document.getElementById("alarm-sun-toggle"),
    
    // Sunscreen Tracker
    spfCount: document.getElementById("spf-count"),
    spfDots: document.getElementById("spf-dots"),
    logSpfBtn: document.getElementById("log-spf-btn"),
    
    // Brands Directory
    brandFilters: document.querySelectorAll(".filter-btn"),
    brandDirectoryGrid: document.getElementById("brand-directory-grid"),
    
    // Modals
    alarmModal: document.getElementById("alarm-modal"),
    alarmTitle: document.getElementById("alarm-title"),
    alarmMessage: document.getElementById("alarm-message"),
    alarmInstructions: document.getElementById("alarm-instructions-content"),
    alarmDismissBtn: document.getElementById("alarm-dismiss-btn")
};

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    loadSavedData();
    initEventListeners();
    startAlarmClock();
    
    // If user profile is already saved, show dashboard directly
    if (STATE.user.skinType) {
        showDashboard();
    } else {
        showOnboarding();
    }
});

// --- Data Persistence ---
function loadSavedData() {
    // Skin profile
    const savedProfile = localStorage.getItem("glowsync_profile");
    if (savedProfile) {
        STATE.user = JSON.parse(savedProfile);
    }
    
    // Weather
    const savedWeather = localStorage.getItem("glowsync_weather");
    if (savedWeather) {
        STATE.weather = savedWeather;
    }
    
    // SPF counts
    const savedSpfDate = localStorage.getItem("glowsync_spf_date");
    const todayStr = new Date().toDateString();
    if (savedSpfDate === todayStr) {
        STATE.spfLogsToday = parseInt(localStorage.getItem("glowsync_spf_logs") || "0", 10);
    } else {
        // Reset SPF tracker for a new day
        STATE.spfLogsToday = 0;
        localStorage.setItem("glowsync_spf_date", todayStr);
        localStorage.setItem("glowsync_spf_logs", "0");
    }
    
    // Alarms settings
    const savedAlarms = localStorage.getItem("glowsync_alarms");
    if (savedAlarms) {
        STATE.alarms = JSON.parse(savedAlarms);
    }
    
    // Theme Setting
    const savedTheme = localStorage.getItem("glowsync_theme") || "light";
    document.body.className = savedTheme + "-theme";
}

function saveProfileData() {
    localStorage.setItem("glowsync_profile", JSON.stringify(STATE.user));
}

function saveAlarmsData() {
    localStorage.setItem("glowsync_alarms", JSON.stringify(STATE.alarms));
}

// --- Event Listeners Setup ---
function initEventListeners() {
    // Onboarding welcome buttons
    DOM.startQuizBtn.addEventListener("click", () => {
        document.querySelector(".onboarding-welcome").classList.add("hidden");
        DOM.quizFlow.classList.remove("hidden");
        updateQuizProgressBar();
    });

    // Theme Toggle
    DOM.themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-theme");
        const nextTheme = isDark ? "light" : "dark";
        document.body.className = nextTheme + "-theme";
        localStorage.setItem("glowsync_theme", nextTheme);
    });

    // Retake quiz button
    DOM.reAssessBtn.addEventListener("click", () => {
        resetQuizState();
        showOnboarding();
    });

    // Quiz Options Click Bindings (Step 1 - Skin Type)
    const typeOpts = document.querySelectorAll('.quiz-opt[data-type="skin-type"]');
    typeOpts.forEach(opt => {
        opt.addEventListener("click", () => {
            typeOpts.forEach(o => o.classList.remove("selected"));
            opt.classList.add("selected");
            STATE.user.skinType = opt.dataset.value;
            // Auto transition to step 2 after brief delay
            setTimeout(() => {
                DOM.quizStep1.classList.add("hidden");
                DOM.quizStep2.classList.remove("hidden");
                updateQuizProgressBar();
            }, 300);
        });
    });

    // Quiz Options Click Bindings (Step 2 - Skin Tone)
    const toneOpts = document.querySelectorAll('.tone-opt');
    toneOpts.forEach(opt => {
        opt.addEventListener("click", () => {
            toneOpts.forEach(o => o.classList.remove("selected"));
            opt.classList.add("selected");
            STATE.user.skinTone = opt.dataset.value;
            // Auto transition to step 3
            setTimeout(() => {
                DOM.quizStep2.classList.add("hidden");
                DOM.quizStep3.classList.remove("hidden");
                updateQuizProgressBar();
            }, 350);
        });
    });

    // Back Buttons
    DOM.quizBack1.addEventListener("click", () => {
        DOM.quizStep2.classList.add("hidden");
        DOM.quizStep1.classList.remove("hidden");
        updateQuizProgressBar();
    });

    DOM.quizBack2.addEventListener("click", () => {
        DOM.quizStep3.classList.add("hidden");
        DOM.quizStep2.classList.remove("hidden");
        updateQuizProgressBar();
    });

    DOM.quizBack3.addEventListener("click", () => {
        DOM.quizStep4.classList.add("hidden");
        DOM.quizStep3.classList.remove("hidden");
        updateQuizProgressBar();
    });

    // Step 3 Concerns Continue
    DOM.quizNext3.addEventListener("click", () => {
        const checkedConcerns = document.querySelectorAll('input[name="skin-concern"]:checked');
        STATE.user.concerns = Array.from(checkedConcerns).map(cb => cb.value);
        
        DOM.quizStep3.classList.add("hidden");
        DOM.quizStep4.classList.remove("hidden");
        updateQuizProgressBar();
    });

    // Visual helper for concern checkboxes
    const concernCards = document.querySelectorAll('.concern-opt');
    concernCards.forEach(card => {
        const cb = card.querySelector('input[type="checkbox"]');
        cb.addEventListener("change", () => {
            if (cb.checked) {
                card.classList.add("selected-card");
            } else {
                card.classList.remove("selected-card");
            }
        });
    });

    // Step 4 Gender selection
    const genderOpts = document.querySelectorAll('.gender-opt');
    genderOpts.forEach(opt => {
        opt.addEventListener("click", () => {
            genderOpts.forEach(g => g.classList.remove("selected"));
            opt.classList.add("selected");
            STATE.user.gender = opt.dataset.value;
        });
    });

    // Finish Quiz
    DOM.quizFinishBtn.addEventListener("click", () => {
        STATE.user.age = document.getElementById("age-select").value;
        saveProfileData();
        showDashboard();
    });

    // Weather buttons change
    DOM.weatherBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            DOM.weatherBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            STATE.weather = btn.dataset.weather;
            localStorage.setItem("glowsync_weather", STATE.weather);
            updateWeatherSkincareRoutines();
        });
    });

    // Navigation Tab Toggles
    DOM.tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            DOM.tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            DOM.tabPanels.forEach(p => p.classList.remove("active"));
            const targetPanel = document.getElementById(btn.dataset.tab);
            targetPanel.classList.add("active");
            
            // Highlight link in top nav too
            updateTopNavHighlight(btn.dataset.tab);
        });
    });

    // Top Nav link binding to tab actions
    const navBinds = [
        { id: "nav-dash-link", tab: "tab-routine" },
        { id: "nav-routine-link", tab: "tab-routine" },
        { id: "nav-brands-link", tab: "tab-brands" },
        { id: "nav-learn-link", tab: "tab-learn" }
    ];
    navBinds.forEach(bind => {
        document.getElementById(bind.id).addEventListener("click", (e) => {
            e.preventDefault();
            
            // Deactivate all nav links
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            // Activate clicked
            document.getElementById(bind.id).classList.add('active');
            
            // Trigger tab click
            const targetTabBtn = document.querySelector(`.tab-btn[data-tab="${bind.tab}"]`);
            if (targetTabBtn) targetTabBtn.click();
            
            // Smooth scroll to main panel area
            document.querySelector('.dashboard-main-area').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Brand directory filter clicks
    DOM.brandFilters.forEach(btn => {
        btn.addEventListener("click", () => {
            DOM.brandFilters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderBrandDirectory(btn.dataset.filter);
        });
    });

    // Alarm triggers inputs save
    DOM.alarmAmTime.addEventListener("change", (e) => {
        STATE.alarms.am.time = e.target.value;
        saveAlarmsData();
    });
    DOM.alarmAmToggle.addEventListener("change", (e) => {
        STATE.alarms.am.active = e.target.checked;
        saveAlarmsData();
    });
    DOM.alarmPmTime.addEventListener("change", (e) => {
        STATE.alarms.pm.time = e.target.value;
        saveAlarmsData();
    });
    DOM.alarmPmToggle.addEventListener("change", (e) => {
        STATE.alarms.pm.active = e.target.checked;
        saveAlarmsData();
    });
    DOM.alarmSun1Time.addEventListener("change", (e) => {
        STATE.alarms.sun.times[0] = e.target.value;
        saveAlarmsData();
    });
    DOM.alarmSun2Time.addEventListener("change", (e) => {
        STATE.alarms.sun.times[1] = e.target.value;
        saveAlarmsData();
    });
    DOM.alarmSunToggle.addEventListener("change", (e) => {
        STATE.alarms.sun.active = e.target.checked;
        saveAlarmsData();
    });

    // Sunscreen Tracker manually Logging
    DOM.logSpfBtn.addEventListener("click", () => {
        logSunscreenApplication();
    });

    DOM.spfDots.querySelectorAll(".spf-dot").forEach(dot => {
        dot.addEventListener("click", () => {
            const idx = parseInt(dot.dataset.index, 10);
            STATE.spfLogsToday = idx;
            localStorage.setItem("glowsync_spf_logs", STATE.spfLogsToday.toString());
            updateSpfTrackerUI();
        });
    });

    // Alarm dismiss action
    DOM.alarmDismissBtn.addEventListener("click", () => {
        DOM.alarmModal.classList.add("hidden");
    });
}

// --- View State Changers ---
function showOnboarding() {
    DOM.onboardingSection.classList.remove("hidden");
    DOM.dashboardContainer.classList.add("hidden");
    document.getElementById("re-assess-btn").classList.add("hidden");
}

function showDashboard() {
    DOM.onboardingSection.classList.add("hidden");
    DOM.dashboardContainer.classList.remove("hidden");
    document.getElementById("re-assess-btn").classList.remove("hidden");
    
    // Update sidebar states
    updateProfileUI();
    
    // Align weather UI button
    DOM.weatherBtns.forEach(btn => {
        if (btn.dataset.weather === STATE.weather) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // Align alarm inputs
    DOM.alarmAmTime.value = STATE.alarms.am.time;
    DOM.alarmAmToggle.checked = STATE.alarms.am.active;
    DOM.alarmPmTime.value = STATE.alarms.pm.time;
    DOM.alarmPmToggle.checked = STATE.alarms.pm.active;
    DOM.alarmSun1Time.value = STATE.alarms.sun.times[0];
    DOM.alarmSun2Time.value = STATE.alarms.sun.times[1];
    DOM.alarmSunToggle.checked = STATE.alarms.sun.active;
    
    // Generate routines
    updateWeatherSkincareRoutines();
    updateSpfTrackerUI();
    renderBrandDirectory("all");
}

function updateQuizProgressBar() {
    let progress = "25%";
    if (!DOM.quizStep2.classList.contains("hidden")) progress = "50%";
    if (!DOM.quizStep3.classList.contains("hidden")) progress = "75%";
    if (!DOM.quizStep4.classList.contains("hidden")) progress = "100%";
    DOM.quizProgress.style.width = progress;
}

function updateTopNavHighlight(activeTabId) {
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    if (activeTabId === 'tab-routine') {
        document.getElementById('nav-routine-link').classList.add('active');
        document.getElementById('nav-dash-link').classList.add('active');
    } else if (activeTabId === 'tab-brands') {
        document.getElementById('nav-brands-link').classList.add('active');
    } else if (activeTabId === 'tab-learn') {
        document.getElementById('nav-learn-link').classList.add('active');
    }
}

function resetQuizState() {
    STATE.user = { skinType: "", skinTone: "", concerns: [], gender: "unisex", age: "20-25" };
    // Clear selections
    document.querySelectorAll(".quiz-opt").forEach(o => o.classList.remove("selected"));
    document.querySelectorAll(".tone-opt").forEach(o => o.classList.remove("selected"));
    document.querySelectorAll(".concern-opt").forEach(o => {
        o.classList.remove("selected-card");
        o.querySelector('input[type="checkbox"]').checked = false;
    });
    document.querySelectorAll(".gender-opt").forEach(o => o.classList.remove("selected"));
    document.querySelector('.gender-opt[data-value="unisex"]').classList.add("selected");
    
    DOM.quizStep1.classList.remove("hidden");
    DOM.quizStep2.classList.add("hidden");
    DOM.quizStep3.classList.add("hidden");
    DOM.quizStep4.classList.add("hidden");
    DOM.quizFlow.classList.add("hidden");
    document.querySelector(".onboarding-welcome").classList.remove("hidden");
}

// --- UI Rendering Engines ---
function updateProfileUI() {
    DOM.profileName.textContent = STATE.user.gender === "male" ? "Hey Glow Bro!" : (STATE.user.gender === "female" ? "Hey Glow Queen!" : "Hey Skin Bestie!");
    
    // Avatar emoji
    DOM.userAvatar.textContent = STATE.user.gender === "male" ? "🧔" : (STATE.user.gender === "female" ? "👩" : "✨");
    
    DOM.profileTagAge.textContent = STATE.user.age === "15-19" ? "Teenager (15-19)" : (STATE.user.age === "20-25" ? "Young Adult (20-25)" : "Millennial (26-30)");
    DOM.profileSkinType.textContent = STATE.user.skinType;
    DOM.profileSkinTone.textContent = STATE.user.skinTone;
    
    if (STATE.user.concerns.length > 0) {
        DOM.profileConcerns.textContent = STATE.user.concerns.join(", ");
    } else {
        DOM.profileConcerns.textContent = "Maintain Glow";
    }
}

function updateWeatherSkincareRoutines() {
    const skinType = STATE.user.skinType || "normal";
    const weather = STATE.weather;
    
    // 1. Weather Advisory Box Builder
    let weatherAdvText = "";
    switch (weather) {
        case "humid-hot":
            weatherAdvText = "<strong>🌧️ Humid & Hot:</strong> High air humidity increases sweat & sebum. Your skin feels oily! We have automatically switched your creams to **ultra-lightweight oil-free gels**. Double cleansing at night is vital.";
            break;
        case "dry-hot":
            weatherAdvText = "<strong>☀️ Dry & Hot:</strong> Sun rays are extremely strong, draining skin moisture. <strong>Sunscreen reapplication is critical (3 times today!)</strong> to prevent dark spots. Apply a soothing gel moisturizer.";
            break;
        case "cold-dry":
            weatherAdvText = "<strong>❄️ Cold & Dry:</strong> Cool winds dry up your skin barrier, causing tightness. We've switched you to a <strong>deeply hydrating cream containing Ceramides & Oils</strong> to trap moisture.";
            break;
        case "normal-temperate":
            weatherAdvText = "<strong>⛅ Temperate:</strong> Safe zone! Your skin is balanced. Stick to standard daily CTM protection. Keep hydrated and enjoy the glow!";
            break;
    }
    DOM.weatherAdvice.innerHTML = weatherAdvText;
    DOM.routineStatusDesc.textContent = `Customized for ${skinType.toUpperCase()} skin on a ${weather.replace('-', ' ').toUpperCase()} day`;
    
    // 2. Generate AM & PM Routines dynamically based on Skin Type + Weather + Concerns
    buildRoutine(skinType, weather);
}

function buildRoutine(skinType, weather) {
    const concerns = STATE.user.concerns;
    
    // Generate AM routine
    const amSteps = [];
    
    // Step 1: AM Cleanse
    let amCleanser = {
        title: "Cleanse (AM)",
        subtitle: "Gentle Refresh Wash",
        desc: "Wash off sweat and skincare oils built up overnight. Use lukewarm water.",
        brandInfo: getBrandRecommend("cleanser", skinType)
    };
    amSteps.push(amCleanser);
    
    // Step 2: AM Tone
    let amToner = {
        title: "Tone (AM)",
        subtitle: "Prep & Hydrate",
        desc: "Restores pH and preps pores. Apply on damp skin directly with your palms.",
        brandInfo: getBrandRecommend("toner", skinType)
    };
    amSteps.push(amToner);
    
    // Step 3: AM Serum (if concern exists)
    if (concerns.includes("acne")) {
        amSteps.push({
            title: "Serum (AM)",
            subtitle: "Pimple & Scar Defense",
            desc: "Niacinamide regulates oil levels and fades spots. Gently tap, do not rub.",
            brandInfo: getBrandRecommend("serum", skinType, "acne")
        });
    } else if (concerns.includes("dullness") || concerns.includes("pigmentation")) {
        amSteps.push({
            title: "Serum (AM)",
            subtitle: "Brightening Boost",
            desc: "Vitamin C fights UV damage and adds instant glow. Apply before moisturizer.",
            brandInfo: getBrandRecommend("serum", skinType, "glow")
        });
    } else if (skinType === "dry" || concerns.includes("dryness")) {
        amSteps.push({
            title: "Serum (AM)",
            subtitle: "Deep Moisture Grab",
            desc: "Hyaluronic Acid acts like a sponge for hydration. Keep face slightly damp when applying.",
            brandInfo: getBrandRecommend("serum", skinType, "hydrate")
        });
    }

    // Step 4: AM Moisturize (Adapts to weather)
    let amMoistDesc = "";
    if (weather === "humid-hot") {
        amMoistDesc = "Apply a light gel. Humidity already blocks skin, so avoid heavy greasy creams.";
    } else if (weather === "dry-hot") {
        amMoistDesc = "Apply a cooling gel-cream. Skin loses water quickly in heat.";
    } else if (weather === "cold-dry") {
        amMoistDesc = "Apply a thick nourishing cream. Prevents dry flakes and windburn.";
    } else {
        amMoistDesc = "Apply standard hydrating moisturizer to lock in your serum.";
    }
    amSteps.push({
        title: "Moisturize (AM)",
        subtitle: weather === "cold-dry" ? "Nourishing Cream Barrier" : "Lightweight Hydration Gel",
        desc: amMoistDesc,
        brandInfo: getBrandRecommend("moisturizer", skinType, weather)
    });

    // Step 5: AM Sunscreen (Adapts to weather)
    let amSpfDesc = "";
    let amSpfSub = "Daily SPF 50 Shield";
    if (weather === "dry-hot") {
        amSpfSub = "🚨 High UV Sun Shield (3x Daily)";
        amSpfDesc = "Apply the 2-finger rule. Reapplication at 11:30 and 14:30 is mandatory today due to high UV levels!";
    } else if (weather === "humid-hot") {
        amSpfDesc = "Apply non-sticky matte fluid sunscreen. Reapply if sweating heavily.";
    } else {
        amSpfDesc = "Apply broad-spectrum sunscreen to block skin aging and pigmentation. Yes, even if it's cloudy!";
    }
    amSteps.push({
        title: "Sunscreen (AM)",
        subtitle: amSpfSub,
        desc: amSpfDesc,
        brandInfo: getBrandRecommend("sunscreen", skinType)
    });
    
    // Generate PM Routine
    const pmSteps = [];
    
    // Step 1: PM Cleanse
    let pmCleanseDesc = "Wash off sunscreen, sweat, and city pollution. double cleanse if skin feels dirty.";
    if (skinType === "oily" || weather === "humid-hot") {
        pmCleanseDesc = "Salicylic acid cleanser deep cleans pores and stops acne breakouts overnight.";
    }
    pmSteps.push({
        title: "Double Cleanse (PM)",
        subtitle: "Deep Pore Purifying Wash",
        desc: pmCleanseDesc,
        brandInfo: getBrandRecommend("cleanser", skinType)
    });
    
    // Step 2: PM Toner
    pmSteps.push({
        title: "Tone (PM)",
        subtitle: "Night Hydration Mist",
        desc: "Soothes skin and restores moisture layers before actives.",
        brandInfo: getBrandRecommend("toner", skinType)
    });

    // Step 3: PM Treatment Actives (serums)
    if (concerns.includes("acne")) {
        pmSteps.push({
            title: "Treatment (PM)",
            subtitle: "Exfoliate & Clear Pores",
            desc: "Apply BHA Salicylic Acid directly to pimple prone zones. Cleans pores from the inside out.",
            brandInfo: getBrandRecommend("serum", skinType, "acne")
        });
    } else if (concerns.includes("pigmentation") || concerns.includes("dullness")) {
        pmSteps.push({
            title: "Treatment (PM)",
            subtitle: "Cell Renewal Serum",
            desc: "Niacinamide or gentle Vitamin C helps speed up cell replacement. Wake up with brighter skin.",
            brandInfo: getBrandRecommend("serum", skinType, "glow")
        });
    } else {
        // Hydrating default active
        pmSteps.push({
            title: "Hydration (PM)",
            subtitle: "Skin Barrier Rebuilder",
            desc: "Hyaluronic Acid hydrates deep layers while you sleep.",
            brandInfo: getBrandRecommend("serum", skinType, "hydrate")
        });
    }

    // Step 4: PM Lock-in Moisturizer
    let pmMoistSub = "Nourishing Night Recovery";
    let pmMoistDesc = "";
    if (weather === "cold-dry") {
        pmMoistDesc = "Lock in moisture with a rich ceramide cream. Winter air strips lipids overnight.";
        pmMoistSub = "Ceramide Barrier Defense Cream";
    } else if (weather === "humid-hot") {
        pmMoistDesc = "Keep it light with a soothing night gel. Allows pores to breathe.";
        pmMoistSub = "Calming Night Gel Cream";
    } else {
        pmMoistDesc = "Massage upward to lock in active serums and let skin cells heal.";
    }
    pmSteps.push({
        title: "Moisturize & Lock (PM)",
        subtitle: pmMoistSub,
        desc: pmMoistDesc,
        brandInfo: getBrandRecommend("moisturizer", skinType, weather)
    });

    // Render HTML
    renderRoutineSteps(DOM.amStepsContainer, amSteps);
    renderRoutineSteps(DOM.pmStepsContainer, pmSteps);
    
    DOM.amStepCount.textContent = `${amSteps.length} Steps`;
    DOM.pmStepCount.textContent = `${pmSteps.length} Steps`;
}

function renderRoutineSteps(container, steps) {
    container.innerHTML = "";
    steps.forEach((step, idx) => {
        const stepNum = idx + 1;
        const card = document.createElement("div");
        card.className = "step-card";
        if (idx === 0) card.classList.add("expanded"); // Open first step automatically
        
        card.innerHTML = `
            <div class="step-card-header">
                <div class="step-meta">
                    <div class="step-number">${stepNum}</div>
                    <div class="step-title-block">
                        <span class="step-title">${step.title}</span>
                        <span class="step-subtitle">${step.subtitle}</span>
                    </div>
                </div>
                <div class="step-checkbox" title="Mark step as done"></div>
            </div>
            <div class="step-card-body">
                <div class="step-body-content">
                    <div class="step-instruction-block">
                        <h4>Instructions</h4>
                        <p>${step.desc}</p>
                    </div>
                    ${step.brandInfo ? `
                    <div class="step-instruction-block">
                        <h4>Highly Recommended Indian Product</h4>
                        <a href="${step.brandInfo.affiliateLink}" target="_blank" class="recommended-product-link">
                            <div class="prod-details">
                                <span class="prod-brand">${step.brandInfo.brandName}</span>
                                <span class="prod-name">${step.brandInfo.name}</span>
                            </div>
                            <span class="buy-icon">🛒</span>
                        </a>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        // Expand/Collapse Click
        const header = card.querySelector(".step-card-header");
        header.addEventListener("click", (e) => {
            // If check box is clicked, do not toggle expand
            if (e.target.classList.contains("step-checkbox")) return;
            
            const isExpanded = card.classList.contains("expanded");
            if (isExpanded) {
                card.classList.remove("expanded");
            } else {
                // Collapse others in this container
                container.querySelectorAll(".step-card").forEach(c => c.classList.remove("expanded"));
                card.classList.add("expanded");
            }
        });
        
        // Checkbox Click
        const checkbox = card.querySelector(".step-checkbox");
        checkbox.addEventListener("click", () => {
            card.classList.toggle("completed");
        });

        container.appendChild(card);
    });
}

// Find matching product in local database
function getBrandRecommend(category, skinType, modifier = "") {
    let matches = BRAND_PRODUCTS.filter(p => p.category === category);
    
    // Filter skin type
    matches = matches.filter(p => p.skinTypes.includes(skinType));
    
    // Special modifications
    if (category === "serum") {
        if (modifier === "acne") {
            matches = matches.filter(p => p.actives.includes("Salicylic Acid (BHA)") || p.actives.includes("Niacinamide"));
        } else if (modifier === "glow") {
            matches = matches.filter(p => p.name.includes("Vitamin C") || p.actives.includes("Niacinamide"));
        } else if (modifier === "hydrate") {
            matches = matches.filter(p => p.actives.includes("Hyaluronic Acid"));
        }
    } else if (category === "moisturizer") {
        if (modifier === "cold-dry") {
            matches = matches.filter(p => p.actives.includes("Ceramides") || p.actives.includes("Marula Oil"));
        } else if (modifier === "humid-hot") {
            matches = matches.filter(p => p.name.includes("Gel") || p.name.includes("Aloe Vera"));
        }
    }
    
    // Return first match or fallback to generic matching category product
    if (matches.length > 0) {
        return matches[0];
    } else {
        const fallbacks = BRAND_PRODUCTS.filter(p => p.category === category);
        return fallbacks.length > 0 ? fallbacks[0] : null;
    }
}

// --- Brand Directory Rendering ---
function renderBrandDirectory(filterBrand) {
    DOM.brandDirectoryGrid.innerHTML = "";
    
    let products = BRAND_PRODUCTS;
    if (filterBrand !== "all") {
        products = BRAND_PRODUCTS.filter(p => p.brand === filterBrand);
    }
    
    // Prioritize products matching user skin type
    const userSkinType = STATE.user.skinType || "normal";
    products.sort((a, b) => {
        const aMatches = a.skinTypes.includes(userSkinType) ? 1 : 0;
        const bMatches = b.skinTypes.includes(userSkinType) ? 1 : 0;
        return bMatches - aMatches;
    });

    products.forEach(prod => {
        const isIdeal = prod.skinTypes.includes(userSkinType);
        const card = document.createElement("div");
        card.className = "product-card card-shadow";
        
        let activesHTML = prod.actives.map(act => `<span class="active-pill">${act}</span>`).join("");
        
        card.innerHTML = `
            <span class="brand-tag">${prod.brandName}</span>
            <div class="product-step-badge">${prod.category}</div>
            <h3>${prod.name}</h3>
            
            <div class="product-meta-row">
                <span class="prod-rating">★ ${prod.rating}</span>
                ${isIdeal ? `<span style="color:var(--success); font-weight:700;">✓ Ideal For You</span>` : ""}
            </div>
            
            <p class="product-desc">${prod.desc}</p>
            
            <div class="product-actives">
                ${activesHTML}
            </div>
            
            <div class="step-instruction-block" style="margin-top: 10px; font-size: 0.75rem;">
                <strong>How to use:</strong>
                <p style="font-size: 0.72rem; color: var(--text-muted);">${prod.howToUse}</p>
            </div>
            
            <a href="${prod.affiliateLink}" target="_blank" class="btn btn-outline btn-sm btn-block" style="margin-top: auto;">
                View Product Details 🛒
            </a>
        `;
        DOM.brandDirectoryGrid.appendChild(card);
    });
}

// --- Sunscreen Log Tracking ---
function logSunscreenApplication() {
    if (STATE.spfLogsToday < 3) {
        STATE.spfLogsToday++;
        localStorage.setItem("glowsync_spf_logs", STATE.spfLogsToday.toString());
        updateSpfTrackerUI();
        
        // Micro animation trigger
        const activeDot = DOM.spfDots.querySelector(`.spf-dot[data-index="${STATE.spfLogsToday}"]`);
        if (activeDot) {
            activeDot.classList.add("animate-pulse");
            setTimeout(() => activeDot.classList.remove("animate-pulse"), 1000);
        }
    }
}

function updateSpfTrackerUI() {
    DOM.spfCount.textContent = `${STATE.spfLogsToday} / 3 Applied`;
    
    const dots = DOM.spfDots.querySelectorAll(".spf-dot");
    dots.forEach((dot, index) => {
        if (index < STATE.spfLogsToday) {
            dot.classList.add("completed");
        } else {
            dot.classList.remove("completed");
        }
    });
}

// --- Alarms Clock Core Engine ---
function startAlarmClock() {
    // Every 5 seconds check alarms to prevent CPU battery drainage
    STATE.alarmActiveCheck = setInterval(() => {
        if (!STATE.user.skinType) return; // Stop active clock checking if user onboarding not finished
        
        const now = new Date();
        const currentHours = String(now.getHours()).padStart(2, '0');
        const currentMinutes = String(now.getMinutes()).padStart(2, '0');
        const currentTimeString = `${currentHours}:${currentMinutes}`;
        const currentSeconds = now.getSeconds();
        
        // We only trigger when seconds are close to 0 to avoid repeating trigger within the same minute
        if (currentSeconds > 10) return;
        
        // 1. Check AM Alarm
        if (STATE.alarms.am.active && STATE.alarms.am.time === currentTimeString) {
            triggerAlarmModal("Morning Skincare Time! ☀️", "Time to wash away sleep cells and shield your skin for the day ahead.", getAlarmStepsGuide("am"));
        }
        
        // 2. Check PM Alarm
        if (STATE.alarms.pm.active && STATE.alarms.pm.time === currentTimeString) {
            triggerAlarmModal("Night Recovery Skincare! 🌙", "Time to repair your barrier, deeply moisturize, and clear active acne while you rest.", getAlarmStepsGuide("pm"));
        }
        
        // 3. Check Sunscreen Alarms
        if (STATE.alarms.sun.active) {
            if (STATE.alarms.sun.times.includes(currentTimeString)) {
                triggerAlarmModal("Sunscreen Re-Apply Alarm! ☀️🧴", "Protect your skin cells! Reapplying sunscreen is essential to block pigmentation and signs of early aging.", "<strong>SPF Guidelines:</strong> Use the 2-finger rule. Wipe excess sweat with a tissue first, then tap on sunscreen gently. Track your SPF logs in the GlowSync sidebar!");
            }
        }
    }, 5000);
}

function getAlarmStepsGuide(type) {
    if (type === "am") {
        return "<strong>Recommended Quick Routine Steps:</strong><br>1. Cleanse with water/gel wash.<br>2. Hydrate with Toner.<br>3. Tap Active Serum.<br>4. Lightweight Moisturizer Gel.<br>5. 2-Finger rule Sunscreen protection!";
    } else {
        return "<strong>Recommended Quick Night Recovery Steps:</strong><br>1. Deep Double Cleanse.<br>2. Calm skin with Hydrating Toner.<br>3. Target areas with Active Serums.<br>4. Apply thick barrier repair Cream/Gel to seal hydration.";
    }
}

function triggerAlarmModal(title, message, instructions) {
    // Check if the modal is already open to prevent multiple audio overlaps
    if (!DOM.alarmModal.classList.contains("hidden")) return;
    
    DOM.alarmTitle.textContent = title;
    DOM.alarmMessage.textContent = message;
    DOM.alarmInstructions.innerHTML = instructions;
    
    // Play synthesizer sound alert
    playAlarmChime();
    
    // Show modal overlay
    DOM.alarmModal.classList.remove("hidden");
}

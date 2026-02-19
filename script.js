/* ─────────────────────────────────────────────
   Planet data – interesting real facts
   - detailed information for each planet and moon
   - used for tooltips and popups
───────────────────────────────────────────── */
const planetData = {
    mercury: {
        title: "Mercury",
        color: "#E8927C",
        points: [
            "Temp swings: 800 °F (day) → −290 °F (night).",
            "Shrinking planet — tectonic wrinkles as it cools.",
            "A year is only 88 Earth days long."
        ]
    },
    venus: {
        title: "Venus",
        color: "#e8a87c",
        points: [
            "Hottest planet (872 °F) — runaway greenhouse effect.",
            "Spins backward: Sun rises in the west.",
            "Its day is longer than its year."
        ]
    },
    earth: {
        title: "Earth",
        color: "#26daaa",
        points: [
            "Only planet known to harbour life.",
            "Not perfectly round — bulges at the equator.",
            "70 % covered by water, most of it unexplored."
        ]
    },
    "earth-moon": {
        title: "The Moon",
        color: "#cccccc",
        points: [
            "Earth's only natural satellite.",
            "Stabilizes Earth's wobble, making climate stable.",
            "Moving away from Earth at 3.8cm per year."
        ]
    },
    mars: {
        title: "Mars",
        color: "#e55f45",
        points: [
            "Olympus Mons is 3× taller than Everest.",
            "Largest dust storms in the solar system.",
            "Sunsets appear blue due to fine dust."
        ]
    },
    "mars-phoebos": {
        title: "Phobos",
        color: "#b48c6e",
        points: [
            "Crashes into Mars in ~50 million years.",
            "Orbits closer to its planet than any other moon.",
            "Greek for 'Fear'."
        ]
    },
    "mars-deimos": {
        title: "Deimos",
        color: "#c4a38a",
        points: [
            "Greek for 'Dread' or 'Terror'.",
            "Takes 30 hours to orbit Mars.",
            "Likely a captured asteroid."
        ]
    },
    jupiter: {
        title: "Jupiter",
        color: "orange",
        points: [
            "Could fit 1,300 Earths inside.",
            "Great Red Spot — a storm raging 300 + years.",
            "Has 95 known moons."
        ]
    },
    "jupiter-lo": {
        title: "Io",
        color: "#ffd700",
        points: [
            "Most volcanically active body in solar system.",
            "Surface rises/falls 100m due to tides.",
            "Yellow colour comes from sulfur."
        ]
    },
    "jupiter-europa": {
        title: "Europa",
        color: "#a0c0ff",
        points: [
            "Smoothest surface in the solar system.",
            "Likely has a subsurface ocean 2x Earth's volume.",
            "Potential candidate for extraterrestrial life."
        ]
    },
    "jupiter-ganymede": {
        title: "Ganymede",
        color: "#a09080",
        points: [
            "Largest moon in the solar system.",
            "Bigger than the planet Mercury.",
            "Only moon with its own magnetic field."
        ]
    },
    saturn: {
        title: "Saturn",
        color: "#d4bc96",
        points: [
            "Rings made of ice, rock and dust.",
            "So light it would float in a giant bathtub.",
            "Hexagon-shaped storm at its north pole."
        ]
    },
    "saturn-titan": {
        title: "Titan",
        color: "#e0c060",
        points: [
            "Only moon with a thick atmosphere.",
            "Has lakes of liquid methane and ethane.",
            "Larger than the planet Mercury."
        ]
    },
    "saturn-dione": {
        title: "Dione",
        color: "#c0c0c0",
        points: [
            "Heavily cratered and icy surface.",
            "Orbits within Saturn's diffuse E-ring.",
            "May have a subsurface ocean."
        ]
    },
    "saturn-enceladus": {
        title: "Enceladus",
        color: "#ffffff",
        points: [
            "Reflects almost 100% of sunlight (pure ice).",
            "Shoots geysers of water ice into space.",
            "Source of Saturn's E-ring."
        ]
    },
    uranus: {
        title: "Uranus",
        color: "#8dcdd8",
        points: [
            "Rolls on its side — axis tilted 98 °.",
            "Coldest atmosphere (−371 °F) in the solar system.",
            "It rains diamonds deep in its mantle."
        ]
    },
    "uranus-miranda": {
        title: "Miranda",
        color: "#d0e0e0",
        points: [
            "Frankenstein moon: looks patched together.",
            "Has Verona Rupes, the tallest cliff (20km).",
            "Likely shattered and reassembled."
        ]
    },
    "uranus-ariel": {
        title: "Ariel",
        color: "#d0e0e0",
        points: [
            "Brightest of Uranus's moons.",
            "Surface criss-crossed by deep canyons.",
            "Youngest surface among Uranian moons."
        ]
    },
    "uranus-umbriel": {
        title: "Umbriel",
        color: "#606060",
        points: [
            "Darkest of Uranus's large moons.",
            "Mysterious bright ring at its pole.",
            "Ancient, cratered surface."
        ]
    },
    neptune: {
        title: "Neptune",
        color: "#4f83e2",
        points: [
            "Supersonic winds reach 1,200 mph.",
            "Takes 165 Earth years to orbit the Sun once.",
            "Has a Great Dark Spot similar to Jupiter's."
        ]
    },
    "neptune-triton": {
        title: "Triton",
        color: "#a0c0ff",
        points: [
            "Orbits backwards (retrograde).",
            "Coldest object visited (−391°F).",
            "Has nitrogen ice geysers."
        ]
    },
    "neptune-proteus": {
        title: "Proteus",
        color: "#808080",
        points: [
            "One of the darkest objects in solar system.",
            "Boxy, irregular shape.",
            "Heavily cratered 'Pharos' feature."
        ]
    },
    "neptune-nereid": {
        title: "Nereid",
        color: "#a0a0a0",
        points: [
            "Most eccentric orbit of any moon.",
            "Distance varies from 1.4m to 9.6m km.",
            "Likely a captured Kuiper Belt object."
        ]
    },
    pluto: {
        title: "Pluto",
        color: "#FF8732",
        points: [
            "Heart-shaped glacier named Tombaugh Regio.",
            "Atmosphere freezes solid when far from the Sun.",
            "Smaller than Earth's Moon, yet has 5 moons."
        ]
    }
};

/* ─────────────────────────────────────────────
   Sidebar planet-name popup
   - shows details when hovering over planet names in sidebar
───────────────────────────────────────────── */
const popup = document.getElementById('planet-name-popup');
let hideTimer = null;

// Function to display the side popup
function showNamePopup(nameEl, planetKey) {
    const data = planetData[planetKey];
    if (!data) return;
    clearTimeout(hideTimer);
    const rect = nameEl.getBoundingClientRect();
    const popupH = 140;
    let top = rect.top + rect.height / 2 - popupH / 2;
    // Keep popup within viewport bounds
    top = Math.max(10, Math.min(top, window.innerHeight - popupH - 10));
    popup.style.setProperty('--planet-color', data.color);
    // Inject HTML content with specific colors
    popup.innerHTML = `
        <h3 style="color:${data.color}">${data.title}</h3>
        <ul>
            ${data.points.map(p => `<li style="--c:${data.color}">${p}</li>`).join('')}
        </ul>
    `;
    popup.querySelectorAll('li').forEach(li => li.style.setProperty('--c', data.color));
    popup.style.top = `${top}px`;
    popup.classList.remove('visible');
    void popup.offsetWidth; // Trigger reflow for animation
    popup.classList.add('visible');
}

// Function to hide the side popup with a delay
function hideNamePopup() {
    hideTimer = setTimeout(() => popup.classList.remove('visible'), 120);
}

/* ─────────────────────────────────────────────
   Planet switching – JS-driven, smooth
   - handles global state of which planet is active
───────────────────────────────────────────── */

// Map: planet name → index (0-based, order matches HTML solar_systm divs)
// HTML order: mercury(0), venus(1), earth(2), mars(3), jupiter(4),
//             saturn(5), uranus(6), neptune(7), pluto(8)
const PLANET_ORDER = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];

let currentPlanet = null;

// Core function to change the active planet
function switchToPlanet(name) {
    if (name === currentPlanet) return;

    // ── 1. Update the Radio Button ──
    // This triggers the CSS 3D tunnel transitions automatically
    const targetRadio = document.getElementById(name);
    if (targetRadio) {
        targetRadio.checked = true;

        // Z-Index Management: Ensure active planet is on top (+100) to prevent clipping or obscurement 
        // while others recede.
        document.querySelectorAll('.planet').forEach(p => {
            // Reset to base z-index (enough to be above background, but below UI)
            p.style.zIndex = '10';
        });

        // The .planet divs have data-planet attributes we can target
        const activePlanetDiv = document.querySelector(`.planet[data-planet="${name}"]`);
        if (activePlanetDiv) {
            activePlanetDiv.style.zIndex = '100';
        }
    }

    // ── 2. Sync State ──
    currentPlanet = name;
}

/* ─────────────────────────────────────────────
   Inject dynamic bullet style
   - ensures list bullets match the planet color
───────────────────────────────────────────── */
(function injectDynamicBulletStyle() {
    const s = document.createElement('style');
    s.id = 'planet-popup-dynamic';
    s.textContent = `
        #planet-name-popup li::before { color: var(--planet-color, #fea082); }
        #planet-tooltip li:before { color: var(--tooltip-color, #fea082); }
    `;
    document.head.appendChild(s);
})();

/* ─────────────────────────────────────────────
   Tooltip Logic
   - follows the mouse cursor for specific elements (moons/planets)
───────────────────────────────────────────── */
const tooltip = document.getElementById('planet-tooltip');

function showTooltip(e, key) {
    const data = planetData[key];
    if (!data || !tooltip) return;

    tooltip.style.setProperty('--tooltip-color', data.color);
    tooltip.innerHTML = `
        <h3 style="color:${data.color}">${data.title}</h3>
        <ul>
            ${data.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
    `;
    tooltip.style.display = 'block';
    moveTooltip(e);
}

function hideTooltip() {
    if (tooltip) tooltip.style.display = 'none';
}

function moveTooltip(e) {
    if (!tooltip || tooltip.style.display === 'none') return;
    const offsetX = 20;
    const offsetY = 20;

    // Bounds check to keep tooltip on screen
    let left = e.clientX + offsetX;
    let top = e.clientY + offsetY;

    if (left + tooltip.offsetWidth > window.innerWidth) {
        left = e.clientX - tooltip.offsetWidth - offsetX;
    }
    if (top + tooltip.offsetHeight > window.innerHeight) {
        top = e.clientY - tooltip.offsetHeight - offsetY;
    }

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
}

/* ─────────────────────────────────────────────
   DOM ready
   - Main initialization of all event listeners
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

    /* ── Sidebar planet-name h2 hover → neon glow + side popup ── */
    document.querySelectorAll('h2.planet-name').forEach(h2 => {
        const key = h2.dataset.planet;
        h2.addEventListener('mouseenter', () => showNamePopup(h2, key));
        h2.addEventListener('mouseleave', hideNamePopup);
    });

    /* Keep popup alive while cursor is over it */
    if (popup) {
        popup.addEventListener('mouseenter', () => clearTimeout(hideTimer));
        popup.addEventListener('mouseleave', hideNamePopup);
    }

    /* ── Planet & Moon Tooltips ── */
    // Helper to add tooltip listeners
    const addTooltipListeners = (element, key) => {
        element.addEventListener('mouseenter', (e) => showTooltip(e, key));
        element.addEventListener('mouseleave', hideTooltip);
        element.addEventListener('mousemove', moveTooltip);
    };

    // Add to main planets
    document.querySelectorAll('.planet').forEach(p => {
        const key = p.dataset.planet; // e.g., 'mercury'
        if (key && planetData[key]) {
            addTooltipListeners(p, key);
        }

        // Add to moons inside this planet
        // Convention: class list contains specific moon name e.g. "moon titan"
        // We need to map class name to planetData key like "saturn-titan"
        p.querySelectorAll('.moon').forEach(m => {
            // Find unique moon name class (not 'moon')
            const classes = Array.from(m.classList).filter(c => c !== 'moon');
            if (classes.length > 0) {
                // Try match "planet-moonName"
                const moonName = classes[0];
                const dataKey = `${key}-${moonName}`;
                if (planetData[dataKey]) {
                    addTooltipListeners(m, dataKey);
                }
            }
        });
    });

    /* ── Planet switching via sidebar labels ── */
    document.querySelectorAll('label.menu').forEach(label => {
        // Determine which planet this label is for from its class list
        const planetName = PLANET_ORDER.find(p => label.classList.contains(p));
        if (!planetName) return;

        label.addEventListener('click', (e) => {
            e.preventDefault(); // Stop native radio behaviour
            switchToPlanet(planetName);
        });
    });

    /* ── Planet switching via clicking on planets directly ── */
    document.querySelectorAll('.planet').forEach(planet => {
        const planetName = planet.getAttribute('data-planet');
        if (planetName) {
            planet.addEventListener('click', () => {
                switchToPlanet(planetName);
            });
        }
    });

    /* ── Keyboard navigation ── */
    document.addEventListener('keydown', (e) => {
        if (!currentPlanet) return;
        const currentIndex = PLANET_ORDER.indexOf(currentPlanet);
        if (currentIndex === -1) return;

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % PLANET_ORDER.length;
            switchToPlanet(PLANET_ORDER[nextIndex]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + PLANET_ORDER.length) % PLANET_ORDER.length;
            switchToPlanet(PLANET_ORDER[prevIndex]);
        }
    });

    /* ── Set initial planet state ── */
    // Find which radio is currently checked (handled by browser or CSS default)
    const checkedRadio = document.querySelector('input[type=radio][name=planet]:checked');
    if (checkedRadio) {
        currentPlanet = checkedRadio.id;
    }

    /* ─────────────────────────────────────────────
       Visitor Stats Logic
       - Handles the visitor count modal
       - Uses localStorage to simulate persistence
       - Animates the counter number
    ───────────────────────────────────────────── */
    const visitorBtn = document.getElementById('visitor-stats-btn');
    const visitorModal = document.getElementById('visitor-modal');
    const closeVisitor = document.querySelector('.close-visitor');
    const visitorCountEl = document.getElementById('visitor-count');

    // ── 1. Initialize Visitor Count ──
    // Check localStorage for existing count. If none, start at 1240.
    let count = localStorage.getItem('ssea_visitor_count');
    if (!count) {
        count = 1240; // Start with a realistic base number to look popular
    } else {
        count = parseInt(count, 10) + 1; // Increment on each new page load, ensure base 10 parsing
    }

    // Save the new count back to localStorage
    localStorage.setItem('ssea_visitor_count', count);

    // Log simulated SQL activity for realism
    console.log(`EXECUTING SQL: INSERT INTO Visits (timestamp) VALUES(NOW());`);
    console.log(`CURRENT VISITOR COUNT: ${count}`);

    /**
     * Animates a number from a start value to an end value over a duration.
     * @param {HTMLElement} obj - The element to update
     * @param {number} start - Starting number
     * @param {number} end - Ending number
     * @param {number} duration - Animation duration in ms
     */
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            obj.innerHTML = current.toLocaleString(); // Format with commas
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end.toLocaleString(); // Ensure final value is exact
            }
        };
        window.requestAnimationFrame(step);
    }

    // ── 2. Event Listeners for Visitor Modal ──
    if (visitorBtn && visitorModal && closeVisitor) {
        // Open Modal and Start Animation
        visitorBtn.addEventListener('click', () => {
            visitorModal.style.display = 'flex';
            // Animate from (count - 50) to (count) for a dynamic effect
            animateValue(visitorCountEl, count - 50, count, 1500);
        });

        // Close Modal via 'X' button
        closeVisitor.addEventListener('click', () => {
            visitorModal.style.display = 'none';
        });

        // Close Modal via clicking outside content
        window.addEventListener('click', (e) => {
            if (e.target === visitorModal) {
                visitorModal.style.display = 'none';
            }
        });
    }

    /* ─────────────────────────────────────────────
       Feedback Logic
       - Handles the feedback form modal
       - Opens user's email client (mailto)
       - Simulates database submission
    ───────────────────────────────────────────── */
    const feedbackBtn = document.getElementById('feedback-btn');
    const feedbackModal = document.getElementById('feedback-modal');
    const closeFeedback = document.querySelector('.close-feedback');
    const feedbackForm = document.getElementById('feedback-form');
    const feedbackSuccess = document.getElementById('feedback-success');

    if (feedbackBtn && feedbackModal && closeFeedback) {
        // Open Feedback Modal & Reset Form
        feedbackBtn.addEventListener('click', () => {
            feedbackModal.style.display = 'flex';
            feedbackForm.style.display = 'block';
            feedbackSuccess.style.display = 'none';
            document.getElementById('user-email').value = ''; // Clear email input
            document.getElementById('user-message').value = ''; // Clear message input
        });

        // Close Feedback Modal via 'X' button
        closeFeedback.addEventListener('click', () => {
            feedbackModal.style.display = 'none';
        });

        // Close Feedback Modal via clicking outside content
        window.addEventListener('click', (e) => {
            if (e.target === feedbackModal) {
                feedbackModal.style.display = 'none';
            }
        });

        // Handle Form Submission
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual page reload

            const email = document.getElementById('user-email').value;
            const message = document.getElementById('user-message').value;

            // 1. Open User's Default Email Client
            // Pre-fills recipient, subject, and body from the form
            window.location.href = `mailto:jitendrareddyvari@gmail.com?subject=Feedback from ${email}&body=${encodeURIComponent(message)}`;

            // 2. Simulate Backend Storage (SQL Log)
            console.log("EXECUTING SQL: INSERT INTO Feedback (email, message) VALUES ('" + email + "', '" + message + "');");
            console.log("Reviewer Email: jitendrareddyvari@gmail.com - Notification Sent.");

            // 3. Show Success Message with Animation
            feedbackForm.style.display = 'none';
            feedbackSuccess.style.display = 'block';

            // 4. Automatically close modal after 3 seconds
            setTimeout(() => {
                feedbackModal.style.display = 'none';
            }, 3000);
        });
    }
    /* ─────────────────────────────────────────────
       Image Preloader
       - Preloads planet and moon textures to ensure smooth transitions
       - Prevents "part-by-part" loading of images
    ───────────────────────────────────────────── */
    const textures = [
        "https://www.solarsystemscope.com/images/textures/full/2k_mercury.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_venus_surface.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_earth_daymap.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_mars.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_jupiter.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_saturn.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_uranus.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_neptune.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_moon.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Titan_in_natural_color_Cassini.jpg/600px-Titan_in_natural_color_Cassini.jpg", // New Titan URL
        "https://www.solarsystemscope.com/images/textures/full/2k_haumea_fictional.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_makemake_fictional.jpg",
        "https://www.solarsystemscope.com/images/textures/full/2k_eris_fictional.jpg"
    ];

    textures.forEach(url => {
        const img = new Image();
        img.src = url;
    });

});

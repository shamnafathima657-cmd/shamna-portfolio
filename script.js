/**
 * Shamna Fathima VM - Interactive Data Science Portfolio JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Theme Management
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Get initial theme
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Notify canvas to change colors
        if (typeof initCanvas === 'function') {
            initCanvas();
        }
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }

    // ==========================================================================
    // Mobile Navigation Drawer Menu
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Open/Close menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Sticky Navbar on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // Typewriter Text Effect (Hero Section)
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter');
    const words = [
        "Data Solutions.", 
        "Machine Learning Models.", 
        "Predictive AI Systems.", 
        "Interactive Dashboards.", 
        "Data Insights."
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Regular typing speed
        }

        // State machine
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before starting next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typewriterElement) {
        setTimeout(typeEffect, 1000);
    }

    // ==========================================================================
    // Dynamic Particle / Constellation Canvas Background
    // ==========================================================================
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    let numberOfParticles = 80;
    let connectionDistance = 120;
    let mouse = {
        x: null,
        y: null,
        radius: 150
    };

    // Listen for mouse movement
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            // Collision detection with canvas edge
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Move particle
            this.x += this.directionX;
            this.y += this.directionY;

            // Mouse interaction (repelling effect)
            if (mouse.x !== null && mouse.y !== null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius + this.size) {
                    if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                        this.x += 2;
                    }
                    if (mouse.x > this.x && this.x > this.size * 10) {
                        this.x -= 2;
                    }
                    if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                        this.y += 2;
                    }
                    if (mouse.y > this.y && this.y > this.size * 10) {
                        this.y -= 2;
                    }
                }
            }

            this.draw();
        }
    }

    function initCanvas() {
        particlesArray = [];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Dynamically compute particle count based on screen width
        if (window.innerWidth < 768) {
            numberOfParticles = 40;
            connectionDistance = 80;
        } else {
            numberOfParticles = 85;
            connectionDistance = 130;
        }

        // Adapt colors based on theme
        const isLightTheme = htmlElement.getAttribute('data-theme') === 'light';
        const particleColor = isLightTheme ? 'rgba(139, 92, 246, 0.4)' : 'rgba(217, 70, 239, 0.4)';

        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;

            particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
        }
    }

    function connectParticles() {
        const isLightTheme = htmlElement.getAttribute('data-theme') === 'light';
        const lineColorBase = isLightTheme ? '139, 92, 246' : '217, 70, 239';

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    let opacity = 1 - (distance / connectionDistance);
                    ctx.strokeStyle = `rgba(${lineColorBase}, ${opacity * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
        requestAnimationFrame(animateCanvas);
    }

    if (canvas) {
        initCanvas();
        animateCanvas();
        
        window.addEventListener('resize', () => {
            initCanvas();
        });
    }

    // ==========================================================================
    // GitHub Projects + Project Grid Filtering
    // ==========================================================================
    const githubUsername = 'shamnafathima657-cmd';
    const projectsGrid = document.getElementById('projects-grid');
    const projectFilters = document.querySelector('.project-filters');

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getProjectCategory(repo) {
        const text = `${repo.name} ${repo.description || ''} ${repo.topics ? repo.topics.join(' ') : ''}`.toLowerCase();

        if (text.includes('cluster') || text.includes('segmentation') || text.includes('unsupervised')) {
            return 'clustering';
        }

        if (text.includes('analysis') || text.includes('dashboard') || text.includes('bi') || text.includes('sales') || text.includes('visual')) {
            return 'analytics';
        }

        return 'ml';
    }

    function getProjectBadge(category) {
        if (category === 'analytics') return 'Analytics & BI';
        if (category === 'clustering') return 'Unsupervised Learning';
        return 'Machine Learning';
    }

    function getProjectBackground(category) {
        if (category === 'analytics') return 'analytics-bg';
        if (category === 'clustering') return 'clustering-bg';
        return 'ml-bg';
    }

    function createProjectCard(repo) {
        const category = getProjectCategory(repo);
        const badge = getProjectBadge(category);
        const backgroundClass = getProjectBackground(category);
        const title = repo.name.replace(/-/g, ' ');
        const description = repo.description ? escapeHtml(repo.description) : 'Public repository showcasing data science and software work.';
        const language = repo.language || 'Mixed';
        const topics = (repo.topics || []).slice(0, 4).map(topic => `<span>${escapeHtml(topic)}</span>`).join('');
        const tags = topics || `<span>${escapeHtml(language)}</span>`;
        const updatedDate = new Date(repo.updated_at).toLocaleDateString('en', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        const demoLink = repo.homepage
            ? `<a href="${repo.homepage}" target="_blank" rel="noopener noreferrer" class="project-link-btn demo-btn">
                    <i class="fa-solid fa-up-right-from-square"></i> Live Demo
                </a>`
            : '';

        return `
            <article class="project-card" data-category="${category}">
                <div class="project-img-container ${backgroundClass}">
                    <div class="project-badge">${badge}</div>
                    <div class="project-banner-text">${escapeHtml(title)}</div>
                </div>
                <div class="project-info-content">
                    <h3 class="project-card-title">${escapeHtml(title)}</h3>
                    <p class="project-card-desc">${description}</p>
                    <div class="project-tech-tags">${tags}</div>
                    <div class="project-highlights">
                        <strong>Repository details</strong>
                        <ul>
                            <li>Language: ${escapeHtml(language)}</li>
                            <li>Updated: ${updatedDate}</li>
                            <li>Stars: ${repo.stargazers_count}</li>
                        </ul>
                    </div>
                    <div class="project-links">
                        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
                            <i class="fa-brands fa-github"></i> Code
                        </a>
                        ${demoLink}
                    </div>
                </div>
            </article>
        `;
    }

    function renderFallbackProjects() {
        if (!projectsGrid) return;

        projectsGrid.innerHTML = `
            <article class="project-card" data-category="ml">
                <div class="project-img-container ml-bg">
                    <div class="project-badge">Featured Work</div>
                    <div class="project-banner-text">Data Science Portfolio</div>
                </div>
                <div class="project-info-content">
                    <h3 class="project-card-title">Portfolio projects</h3>
                    <p class="project-card-desc">GitHub data is unavailable right now, so the latest public repositories will appear here after the next refresh.</p>
                    <div class="project-links">
                        <a href="https://github.com/${githubUsername}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
                            <i class="fa-brands fa-github"></i> Open GitHub
                        </a>
                    </div>
                </div>
            </article>
        `;
    }

    async function loadGitHubProjects() {
        if (!projectsGrid) return;

        projectsGrid.innerHTML = `
            <article class="project-card loading-card" data-category="all">
                <div class="project-img-container analytics-bg">
                    <div class="project-badge">Loading GitHub</div>
                </div>
                <div class="project-info-content">
                    <h3 class="project-card-title">Loading your GitHub projects…</h3>
                    <p class="project-card-desc">Your public repositories will appear here automatically when the page loads.</p>
                </div>
            </article>
        `;

        try {
            const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?type=owner&sort=updated&direction=desc&per_page=100`, {
                headers: {
                    Accept: 'application/vnd.github+json'
                }
            });

            if (!response.ok) {
                throw new Error(`GitHub request failed: ${response.status}`);
            }

            const repos = await response.json();
            const visibleRepos = repos.filter(repo => !repo.fork && !repo.archived);

            if (!visibleRepos.length) {
                renderFallbackProjects();
                return;
            }

            projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');
        } catch (error) {
            console.warn('Unable to load GitHub projects:', error);
            renderFallbackProjects();
        }
    }

    if (projectFilters) {
        projectFilters.addEventListener('click', (event) => {
            const button = event.target.closest('.filter-btn');
            if (!button) return;

            projectFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            const projectCards = document.querySelectorAll('.project-card');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.85)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    }

    loadGitHubProjects();

    // ==========================================================================
    // Stats Counter Animation (Trigger on scroll)
    // ==========================================================================
    const statsSection = document.querySelector('.stats-card-container');
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    function runCounters() {
        statNumbers.forEach(counter => {
            counter.textContent = '0';
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds total count animation
            const stepTime = Math.max(Math.floor(duration / target), 30);
            
            let current = 0;
            const timer = setInterval(() => {
                current += 1;
                counter.textContent = current;
                if (current >= target) {
                    counter.textContent = target; // Ensure exact final value
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    // Check visibility with IntersectionObserver
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                runCounters();
                hasCounted = true;
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ==========================================================================
    // Scroll Reveal & Active Nav Indicator
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    // Add scroll reveal classes to elements on load
    const revealElements = document.querySelectorAll('.about-card, .skills-column, .soft-skill-badge, .project-card, .timeline-item, .contact-info-card, .contact-form-card');
    revealElements.forEach(el => el.classList.add('reveal'));

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active reveal class
                entry.target.classList.add('active');
                
                // Track active navigation link
                const id = entry.target.getAttribute('id');
                if (id) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }, { threshold: 0.15, rootMargin: "-80px 0px -10% 0px" });

    // Observe scroll reveal elements
    revealElements.forEach(el => scrollObserver.observe(el));
    
    // Observe sections for active nav menu highlighting
    sections.forEach(section => scrollObserver.observe(section));

    // ==========================================================================
    // Mock Contact Form Submission
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show loading status
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const origBtnHTML = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>';
            formStatus.textContent = '';
            formStatus.className = 'form-status-msg';

            // Simulate server network latency of 1.5 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = origBtnHTML;
                
                formStatus.textContent = 'Thank you! Your message has been sent successfully. (Mock)';
                formStatus.classList.add('success');
                
                // Clear fields
                contactForm.reset();
                
                // Fade out status after 5 seconds
                setTimeout(() => {
                    formStatus.style.opacity = '0';
                    formStatus.style.transition = 'opacity 1s ease';
                    setTimeout(() => {
                        formStatus.textContent = '';
                        formStatus.style.opacity = '1';
                    }, 1000);
                }, 5000);
                
            }, 1500);
        });
    }

    // ==========================================================================
    // Project Live Demo Modals & Simulators Logic
    // ==========================================================================
    const demoButtons = document.querySelectorAll('.demo-btn');
    const closeButtons = document.querySelectorAll('.demo-modal-close');
    const modals = document.querySelectorAll('.demo-modal');

    // Open Modal
    demoButtons.forEach(btn => {
        btn.addEventListener('click', (event) => {
            if (btn.tagName === 'A' && btn.getAttribute('href')) {
                return;
            }

            const demoId = btn.getAttribute('data-demo');
            const targetModal = document.getElementById(`demo-modal-${demoId}`);
            if (targetModal) {
                event.preventDefault();
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock background scroll
                
                // Initialize specific demo values on load
                if (demoId === 'road-accident') updateRoadAccidentDemo();
                if (demoId === 'life-expectancy') updateLifeExpectancyDemo();
                if (demoId === 'online-shopper') updateOnlineShopperDemo();
                if (demoId === 'spotify') updateSpotifyDemo();
                if (demoId === 'retail-sales') updateRetailSalesDemo();
                if (demoId === 'invoice-extraction') updateInvoiceExtractionDemo();
            }
        });
    });

    // Close Modal via 'x'
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const demoId = btn.getAttribute('data-close');
            const targetModal = document.getElementById(`demo-modal-${demoId}`);
            if (targetModal) {
                targetModal.classList.remove('active');
                document.body.style.overflow = ''; // Unlock scroll
            }
        });
    });

    // Close Modal via click outside content card
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // ----------------------------------------------------
    // Demo 1: Road Accident Hotspots Simulator
    // ----------------------------------------------------
    const severitySelect = document.getElementById('severity-filter');
    const weatherSelect = document.getElementById('weather-filter');
    const countDisplay = document.getElementById('accident-count');
    const rateDisplay = document.getElementById('casualty-rate');
    const chartBarsContainer = document.getElementById('accident-chart-bars');

    function updateRoadAccidentDemo() {
        const severity = severitySelect.value;
        const weather = weatherSelect.value;

        // Base metrics
        let baseCount = 1200;
        let severityMultiplier = 1.0;
        let weatherMultiplier = 1.0;

        // Weather impact
        if (weather === 'rain') weatherMultiplier = 1.45;
        if (weather === 'fog') weatherMultiplier = 1.85;
        if (weather === 'fine') weatherMultiplier = 0.85;

        // Severity filter impact
        if (severity === 'fatal') severityMultiplier = 0.08;
        if (severity === 'serious') severityMultiplier = 0.28;
        if (severity === 'slight') severityMultiplier = 0.64;

        // Calculated values
        const finalCount = Math.round(baseCount * weatherMultiplier * severityMultiplier);
        let finalRate = 1.25;
        if (severity === 'fatal') finalRate = 2.15;
        if (severity === 'serious') finalRate = 1.55;
        if (weather === 'rain' || weather === 'fog') finalRate += 0.25;

        // UI Updates
        countDisplay.textContent = finalCount.toLocaleString();
        rateDisplay.textContent = finalRate.toFixed(2);

        // Update bar lengths dynamically
        const junctions = severity === 'fatal' ? 45 : severity === 'serious' ? 60 : 75;
        const bends = severity === 'fatal' ? 65 : severity === 'serious' ? 50 : 35;
        const rural = severity === 'fatal' ? 80 : severity === 'serious' ? 65 : 55;

        chartBarsContainer.innerHTML = `
            <div class="chart-bar-container">
                <span class="bar-label">Urban Junctions</span>
                <div class="chart-bar-bg"><div class="chart-bar-fill" style="width: ${junctions}%"></div></div>
                <span class="bar-value">${Math.round(finalCount * (junctions/100))}</span>
            </div>
            <div class="chart-bar-container">
                <span class="bar-label">Highway Bends</span>
                <div class="chart-bar-bg"><div class="chart-bar-fill" style="width: ${bends}%"></div></div>
                <span class="bar-value">${Math.round(finalCount * (bends/100))}</span>
            </div>
            <div class="chart-bar-container">
                <span class="bar-label">Rural Roads</span>
                <div class="chart-bar-bg"><div class="chart-bar-fill" style="width: ${rural}%"></div></div>
                <span class="bar-value">${Math.round(finalCount * (rural/100))}</span>
            </div>
        `;

        // Smooth width fill transition trigger
        setTimeout(() => {
            document.querySelectorAll('.chart-bar-fill').forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => bar.style.width = width, 50);
            });
        }, 50);
    }

    if (severitySelect && weatherSelect) {
        severitySelect.addEventListener('change', updateRoadAccidentDemo);
        weatherSelect.addEventListener('change', updateRoadAccidentDemo);
    }

    // ----------------------------------------------------
    // Demo 2: Life Expectancy Regression Predictor
    // ----------------------------------------------------
    const schoolSlider = document.getElementById('school-slider');
    const schoolVal = document.getElementById('school-val');
    const gdpSlider = document.getElementById('gdp-slider');
    const gdpVal = document.getElementById('gdp-val');
    const healthSlider = document.getElementById('health-slider');
    const healthVal = document.getElementById('health-val');
    const expectancyResult = document.getElementById('expectancy-result');

    function updateLifeExpectancyDemo() {
        const schooling = +schoolSlider.value;
        const gdp = +gdpSlider.value;
        const healthcare = +healthSlider.value;

        // Update labels
        schoolVal.textContent = schooling;
        gdpVal.textContent = gdp.toLocaleString();
        healthVal.textContent = healthcare;

        // Mock Linear Regression Formula calibrated to realistic life expectancy bounds
        // Base value: 50. GDP logarithmic impact.
        const logGdp = Math.log10(gdp);
        const prediction = 48 + (schooling * 1.1) + (logGdp * 3.5) + (healthcare * 0.45);

        expectancyResult.textContent = Math.min(Math.max(prediction, 40), 92).toFixed(1);
    }

    if (schoolSlider && gdpSlider && healthSlider) {
        schoolSlider.addEventListener('input', updateLifeExpectancyDemo);
        gdpSlider.addEventListener('input', updateLifeExpectancyDemo);
        healthSlider.addEventListener('input', updateLifeExpectancyDemo);
    }

    // ----------------------------------------------------
    // Demo 3: Online Visitor Classifier
    // ----------------------------------------------------
    const pagesSlider = document.getElementById('pages-slider');
    const pagesVal = document.getElementById('pages-val');
    const durationSlider = document.getElementById('duration-slider');
    const durationVal = document.getElementById('duration-val');
    const valSlider = document.getElementById('val-slider');
    const valVal = document.getElementById('val-val');
    
    const probDisplay = document.getElementById('probability-result');
    const probBarFill = document.getElementById('prob-fill');
    const buyerBadge = document.getElementById('buyer-badge');

    function updateOnlineShopperDemo() {
        const pages = +pagesSlider.value;
        const duration = +durationSlider.value;
        const pageValue = +valSlider.value;

        pagesVal.textContent = pages;
        durationVal.textContent = duration;
        valVal.textContent = pageValue;

        // Sigmoid/Logistic Regression formula: p = 1 / (1 + e^-z)
        // Log-odds z thresholding
        const z = -2.8 + (pages * 0.08) + (duration * 0.015) + (pageValue * 0.038);
        const probability = 1 / (1 + Math.exp(-z));
        const percentage = Math.round(probability * 100);

        probDisplay.textContent = `${percentage}%`;
        probBarFill.style.width = `${percentage}%`;

        if (percentage >= 50) {
            buyerBadge.textContent = 'LIKELY TO PURCHASE';
            buyerBadge.className = 'classification-badge buyer';
        } else {
            buyerBadge.textContent = 'JUST BROWSING';
            buyerBadge.className = 'classification-badge';
        }
    }

    if (pagesSlider && durationSlider && valSlider) {
        pagesSlider.addEventListener('input', updateOnlineShopperDemo);
        durationSlider.addEventListener('input', updateOnlineShopperDemo);
        valSlider.addEventListener('input', updateOnlineShopperDemo);
    }

    // ----------------------------------------------------
    // Demo 4: Spotify Song Cluster Segmentation
    // ----------------------------------------------------
    const clusterSelect = document.getElementById('cluster-selector');
    const specAcoustic = document.getElementById('spec-acoustic');
    const specDance = document.getElementById('spec-dance');
    const specEnergy = document.getElementById('spec-energy');
    const specTempo = document.getElementById('spec-tempo');

    const clusterData = {
        '0': { acoustic: '0.82', dance: '0.34', energy: '0.21', tempo: '92 BPM' },
        '1': { acoustic: '0.08', dance: '0.78', energy: '0.88', tempo: '128 BPM' },
        '2': { acoustic: '0.18', dance: '0.85', energy: '0.64', tempo: '98 BPM' },
        '3': { acoustic: '0.32', dance: '0.55', energy: '0.72', tempo: '115 BPM' }
    };

    function updateSpotifyDemo() {
        const cluster = clusterSelect.value;
        const info = clusterData[cluster];

        specAcoustic.textContent = info.acoustic;
        specDance.textContent = info.dance;
        specEnergy.textContent = info.energy;
        specTempo.textContent = info.tempo;

        // Toggle active cluster nodes visually
        document.querySelectorAll('.plot-dot').forEach(dot => {
            dot.classList.remove('active');
            if (dot.classList.contains(`dot-cluster-${cluster}`)) {
                dot.classList.add('active');
            }
        });
    }

    if (clusterSelect) {
        clusterSelect.addEventListener('change', updateSpotifyDemo);
    }

    // ----------------------------------------------------
    // Demo 5: Retail Sales KPI Dashboard
    // ----------------------------------------------------
    const regionSelect = document.getElementById('region-filter');
    const catSelect = document.getElementById('cat-filter');
    
    const revDisplay = document.getElementById('sales-rev');
    const ordersDisplay = document.getElementById('sales-orders');
    const aovDisplay = document.getElementById('sales-aov');

    function updateRetailSalesDemo() {
        const region = regionSelect.value;
        const category = catSelect.value;

        // Seed factors
        let baseRev = 45000;
        let baseOrders = 600;

        let regionFact = 1.0;
        let catFact = 1.0;

        if (region === 'north') regionFact = 1.15;
        if (region === 'south') regionFact = 0.85;
        if (region === 'east') regionFact = 0.95;
        if (region === 'west') regionFact = 1.30;

        if (category === 'electronics') catFact = 1.50;
        if (category === 'apparel') catFact = 0.80;
        if (category === 'grocery') catFact = 0.55;

        // Calculated Gross values
        const finalRev = Math.round(baseRev * regionFact * catFact);
        const finalOrders = Math.round(baseOrders * regionFact * (catFact * 0.9));
        const finalAOV = finalRev / finalOrders;

        revDisplay.textContent = `$${finalRev.toLocaleString()}`;
        ordersDisplay.textContent = finalOrders.toLocaleString();
        aovDisplay.textContent = `$${finalAOV.toFixed(2)}`;
    }

    if (regionSelect && catSelect) {
        regionSelect.addEventListener('change', updateRetailSalesDemo);
        catSelect.addEventListener('change', updateRetailSalesDemo);
    }

    // ----------------------------------------------------
    // Demo 6: AI Invoice Information Extraction Simulator
    // ----------------------------------------------------
    const invoiceSelect = document.getElementById('invoice-select');
    const ocrSlider = document.getElementById('ocr-slider');
    const ocrVal = document.getElementById('ocr-val');
    const rawOcrText = document.getElementById('raw-ocr-text');
    const extractedVendor = document.getElementById('extracted-vendor');
    const extractedDate = document.getElementById('extracted-date');
    const extractedTotal = document.getElementById('extracted-total');
    const btnExportCsv = document.getElementById('btn-export-csv');
    const exportStatus = document.getElementById('export-status');

    const invoiceTemplates = {
        inv1: {
            vendor: "TechCorp Solutions Ltd.",
            date: "12/04/2026",
            total: 1450.00,
            rawText: "TECHCORP SOLUTIONS LTD.\nINVOICE #INV-2026-001\nDATE: 12/04/2026\n\nDescription:\n- Cloud Infrastructure Consulting (10 hrs @ $100/hr) : $1,000.00\n- PyTorch Model Training Run (1 instance)           : $350.00\n- Support Retainer fee                               : $100.00\n\nSUBTOTAL: $1,450.00\nTAX (0%): $0.00\nTOTAL DUE: $1,450.00\nThank you for your business!"
        },
        inv2: {
            vendor: "AeroSpace Manufacturing Inc.",
            date: "05/06/2026",
            total: 12450.95,
            rawText: "AEROSPACE MANUFACTURING INC.\nINVOICE #INV-2026-042\nDATE: 05/06/2026\n\nDescription:\n- Custom Aluminum Castings (Qty: 25)                : $7,500.00\n- High-precision Sensors (Qty: 100)                 : $4,500.00\n- Shipping & Freight Handling                        : $450.95\n\nSUBTOTAL: $12,450.95\nTAX (0%): $0.00\nTOTAL DUE: $12,450.95\nPayment terms: Net 30"
        },
        inv3: {
            vendor: "OfficeSupplies Co.",
            date: "28/06/2026",
            total: 318.40,
            rawText: "OFFICESUPPLIES CO.\nINVOICE #INV-2026-109\nDATE: 28/06/2026\n\nDescription:\n- Ergonomic Desk Chair                              : $245.00\n- Recycled Printer Paper (5 Reams)                  : $55.00\n- Gel Pen Assorted Pack (Qty: 4)                    : $18.40\n\nSUBTOTAL: $318.40\nTAX: Included\nTOTAL DUE: $318.40\nHave a great day!"
        }
    };

    function corruptText(text, confidence) {
        if (confidence >= 100) return text;
        const corruptionRate = (100 - confidence) / 100;
        let charArray = text.split('');
        for (let i = 0; i < charArray.length; i++) {
            if (charArray[i] !== '\n' && charArray[i] !== ' ' && Math.random() < corruptionRate) {
                const corruptOptions = ['@', '#', '*', '0', '1', 'i', 'o', 'x', '?', 's'];
                charArray[i] = corruptOptions[Math.floor(Math.random() * corruptOptions.length)];
            }
        }
        return charArray.join('');
    }

    function corruptField(value, confidence) {
        if (confidence < 70) return "[FAILED - CONFIDENCE TOO LOW]";
        if (confidence >= 95) return value;
        const corruptionRate = (95 - confidence) / 100;
        let charArray = value.split('');
        for (let i = 0; i < charArray.length; i++) {
            if (charArray[i] !== '\n' && charArray[i] !== ' ' && Math.random() < corruptionRate) {
                const corruptOptions = ['@', '#', '*', 'o', 'x', '?'];
                charArray[i] = corruptOptions[Math.floor(Math.random() * corruptOptions.length)];
            }
        }
        return charArray.join('');
    }

    function updateInvoiceExtractionDemo() {
        const invId = invoiceSelect.value;
        const confidence = +ocrSlider.value;
        const template = invoiceTemplates[invId];

        if (ocrVal) ocrVal.textContent = confidence;

        // Update raw OCR text box with simulated character corruption
        if (rawOcrText) rawOcrText.textContent = corruptText(template.rawText, confidence);

        // Update parsed text boxes with simulated confidence issues
        if (extractedVendor) extractedVendor.textContent = corruptField(template.vendor, confidence);
        if (extractedDate) extractedDate.textContent = corruptField(template.date, confidence);

        if (extractedTotal) {
            if (confidence < 70) {
                extractedTotal.textContent = "[FAILED]";
                extractedTotal.style.color = "#e74c3c";
            } else {
                const formattedTotal = corruptField("$" + template.total.toLocaleString(undefined, {minimumFractionDigits: 2}), confidence);
                extractedTotal.textContent = formattedTotal;
                extractedTotal.style.color = "var(--accent-primary)";
            }
        }
    }

    if (invoiceSelect && ocrSlider) {
        invoiceSelect.addEventListener('change', updateInvoiceExtractionDemo);
        ocrSlider.addEventListener('input', updateInvoiceExtractionDemo);
    }

    if (btnExportCsv) {
        btnExportCsv.addEventListener('click', () => {
            const invId = invoiceSelect.value;
            const template = invoiceTemplates[invId];
            if (exportStatus) {
                exportStatus.textContent = `Successfully exported parsed data for ${template.vendor} to CSV!`;
                setTimeout(() => {
                    exportStatus.textContent = "";
                }, 3000);
            }
        });
    }

    // Initialize all demos on script load
    updateRoadAccidentDemo();
    updateLifeExpectancyDemo();
    updateOnlineShopperDemo();
    updateSpotifyDemo();
    updateRetailSalesDemo();
    updateInvoiceExtractionDemo();

});

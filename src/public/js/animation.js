document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================
    // 1. Printing effect for terminal
    // ==========================================================
    const terminalContent = document.querySelector('.terminal__content');
    
    if (terminalContent) {
        // We take the original text and break it into lines
        const rawText = terminalContent.innerText;
        const lines = rawText.split('\n');
        terminalContent.innerHTML = ''; // Cleaning the container
        
        let currentLine = 0;
        
        function printLine() {
            if (currentLine < lines.length) {
                const lineElement = document.createElement('div');
                lineElement.style.opacity = '0';
                lineElement.style.transform = 'translateX(-5px)';
                lineElement.style.transition = 'all 0.2s ease-out';
                
                // Preserve empty lines or spaces
                lineElement.textContent = lines[currentLine] || '\u00A0';
                terminalContent.appendChild(lineElement);
                
                // Soft line appearance
                setTimeout(() => {
                    lineElement.style.opacity = '1';
                    lineElement.style.transform = 'translateX(0)';
                }, 50);
                
                currentLine++;
                // Delay between lines (emulate kernel boot)
                setTimeout(printLine, currentLine === 1 ? 600 : 250);
            }
        }
        
        // We start printing when the terminal comes into view
        const terminalSection = document.querySelector('.terminal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    printLine();
                    observer.unobserve(entry.target); // Run only once
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(terminalSection);
    }

    // ==========================================================
    // 2. 3D Effect for Logo (Mouse Tracking)
    // ==========================================================
    const heroLogo = document.getElementById('heroLogo');
    const heroSection = document.querySelector('.hero');
    
    if (heroLogo && heroSection && window.innerWidth > 768) {
        heroSection.addEventListener('mousemove', (e) => {
            const { width, height, left, top } = heroSection.getBoundingClientRect();
            
            // Calculate the cursor coordinates relative to the center of the Hero section
            const x = e.clientX - left - width / 2;
            const y = e.clientY - top - height / 2;
            
            // Tilt (max 15 degrees)
            const rotateX = -(y / height) * 30;
            const rotateY = (x / width) * 30;
            
            heroLogo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            heroLogo.style.filter = `drop-shadow(${rotateY * -0.5}px ${rotateX * 0.5}px 25px rgba(0, 255, 255, 0.4))`;
        });
        
        // Return to original position when mouse leaves
        heroSection.addEventListener('mouseleave', () => {
            heroLogo.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            heroLogo.style.filter = 'drop-shadow(0 0 14px #00ffff)';
        });
    }

    // ==========================================================
    // 3. CHAOTIC FLICKERING OF SPARKLS
    // ==========================================================
    const sparks = document.querySelectorAll('.hero__spark');
    
    sparks.forEach(spark => {
        setInterval(() => {
            const randomOpacity = Math.random() * (1 - 0.3) + 0.3;
            spark.style.opacity = randomOpacity;
        }, Math.random() * (1000 - 300) + 300);
    });
});
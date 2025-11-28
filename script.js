// Temporal Experience Simulator and Space-Time Configurator

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTemporalDemo();
    initializeConfigurator();
});

// Temporal Manipulation Demo
function initializeTemporalDemo() {
    const timeSlider = document.getElementById('timeSpeed');
    const speedValue = document.getElementById('speedValue');
    const particles = [
        document.getElementById('particle1'),
        document.getElementById('particle2'),
        document.getElementById('particle3')
    ];

    // Update speed display and particle animation
    timeSlider.addEventListener('input', function() {
        const speed = parseFloat(this.value);
        speedValue.textContent = speed.toFixed(1) + 'x';
        
        // Update particle colors based on speed
        let color;
        if (speed < 0.8) {
            color = '#4CAF50'; // Slow - green
        } else if (speed > 1.5) {
            color = '#FF9800'; // Fast - orange
        } else {
            color = '#E3F2FD'; // Normal - light blue
        }

        // Update particle animation speed
        particles.forEach((particle, index) => {
            const baseDuration = [3, 2.5, 3.5][index];
            const newDuration = baseDuration / speed;
            particle.style.animationDuration = newDuration + 's';
            particle.style.background = color;
            particle.style.boxShadow = `0 0 15px ${color}`;
        });
    });

    // Initial update
    timeSlider.dispatchEvent(new Event('input'));
}

// Space-Time Configurator
function initializeConfigurator() {
    // Space type selection
    const spaceButtons = document.querySelectorAll('.space-btn');
    spaceButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            spaceButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updatePreview();
        });
    });

    // Slider updates
    const sliders = ['baseFlow', 'variation', 'circadian'];
    sliders.forEach(sliderId => {
        const slider = document.getElementById(sliderId);
        const valueDisplay = document.getElementById(sliderId + 'Value');
        
        if (slider && valueDisplay) {
            slider.addEventListener('input', function() {
                let value = parseFloat(this.value);
                let displayValue;
                
                if (sliderId === 'baseFlow') {
                    displayValue = value.toFixed(1) + 'x';
                } else {
                    displayValue = value + '%';
                }
                
                valueDisplay.textContent = displayValue;
                updatePreview();
            });
        }
    });
}

// Open configurator modal
function openConfigurator() {
    const modal = new bootstrap.Modal(document.getElementById('configuratorModal'));
    modal.show();
    updatePreview();
}

// Update preview visualization
function updatePreview() {
    const baseFlow = parseFloat(document.getElementById('baseFlow').value);
    const variation = parseFloat(document.getElementById('variation').value);
    const activeSpace = document.querySelector('.space-btn.active')?.dataset.space || 'office';
    
    const zones = document.querySelectorAll('.preview-zone');
    
    // Calculate zone heights and colors based on settings
    zones.forEach((zone, index) => {
        const baseHeight = 100;
        const variationFactor = (variation / 100) * 30;
        const heightVariation = (index - 1) * variationFactor;
        const newHeight = baseHeight + heightVariation;
        
        zone.style.height = newHeight + 'px';
        
        // Update colors based on base flow
        let gradientStart;
        if (baseFlow < 0.8) {
            gradientStart = '#4CAF50'; // Slow
        } else if (baseFlow > 1.5) {
            gradientStart = '#FF9800'; // Fast
        } else {
            gradientStart = '#E3F2FD'; // Normal
        }
        
        zone.style.background = `linear-gradient(135deg, ${gradientStart} 0%, #37474F 100%)`;
        
        // Add pulsing animation based on flow speed
        zone.style.animation = `pulse ${2 / baseFlow}s ease-in-out infinite`;
    });
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            opacity: 0.8;
            transform: scale(1);
        }
        50% {
            opacity: 1;
            transform: scale(1.05);
        }
    }
`;
document.head.appendChild(style);

// Save configuration
function saveConfiguration() {
    const activeSpace = document.querySelector('.space-btn.active')?.dataset.space || 'office';
    const baseFlow = parseFloat(document.getElementById('baseFlow').value);
    const variation = parseFloat(document.getElementById('variation').value);
    const circadian = parseFloat(document.getElementById('circadian').value);
    
    const config = {
        spaceType: activeSpace,
        baseFlow: baseFlow,
        variation: variation,
        circadian: circadian,
        timestamp: new Date().toISOString()
    };
    
    // In a real application, this would save to a backend
    console.log('Configuration saved:', config);
    
    // Show success message
    alert(`Configuration saved!\n\nSpace Type: ${activeSpace}\nBase Flow: ${baseFlow}x\nVariation: ${variation}%\nCircadian Alignment: ${circadian}%`);
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('configuratorModal'));
    if (modal) {
        modal.hide();
    }
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


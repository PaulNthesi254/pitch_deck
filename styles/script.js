
        // Add smooth scrolling animation when loading
        window.addEventListener('load', function() {
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                document.body.style.overflow = 'auto';
            }, 2000);
        });

        // Add interactive hover effects
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.problem-card, .solution-feature, .stat-card, .revenue-card, .marketing-card, .team-member');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.05) translateY(-5px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1) translateY(0)';
                });
            });
        });

        // Add click to copy contact information
        document.addEventListener('DOMContentLoaded', function() {
            const contactItems = document.querySelectorAll('.contact-item');
            
            contactItems.forEach(item => {
                item.addEventListener('click', function() {
                    const text = this.querySelector('span').textContent;
                    navigator.clipboard.writeText(text).then(() => {
                        // Show temporary feedback
                        const original = this.style.background;
                        this.style.background = 'rgba(255, 255, 255, 0.2)';
                        setTimeout(() => {
                            this.style.background = original;
                        }, 300);
                    });
                });
                
                item.style.cursor = 'pointer';
                item.title = 'Click to copy';
            });
        });

        // Animate numbers on scroll
        function animateNumbers() {
            const numbers = document.querySelectorAll('.stat-number, .funding-amount');
            
            numbers.forEach(number => {
                const rect = number.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    // Add animation class if not already added
                    if (!number.classList.contains('animated')) {
                        number.classList.add('animated');
                        number.style.animation = 'pulse 1s ease-in-out';
                    }
                }
            });
        }

        window.addEventListener('scroll', animateNumbers);
        document.addEventListener('DOMContentLoaded', animateNumbers);

        // Add pulse animation for key numbers
        const pulseStyle = document.createElement('style');
        pulseStyle.textContent = `
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
        `;
        document.head.appendChild(pulseStyle);
  
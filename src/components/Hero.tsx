import { useEffect, useLayoutEffect, useRef } from 'react'
import bg from '../assets/maher_hero.jpg'
import logo from '../assets/logo.png'
import maher from '../assets/maher_hero.png'
import { logoData } from '../assets/logo'
import gsap from 'gsap'
import scrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import "../styles/hero.css"

gsap.registerPlugin(scrollTrigger);

const lenis = new Lenis();
lenis.on('scroll', scrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

const Hero = () => {
    const initialized = useRef(false);
    
    // Use useLayoutEffect to set initial styles before paint
    useLayoutEffect(() => {
        // Set initial styles immediately to prevent flash
        const heroElement = document.querySelector('.hero') as HTMLElement;
        const heroImgLogo = document.querySelector(".hero-img-logo") as HTMLElement;
        const heroImgCopy = document.querySelector(".hero-img-copy") as HTMLElement;
        const overlayCopy = document.querySelector(".overlay-copy") as HTMLElement;
        
        if (heroElement) {
            heroElement.style.opacity = '0';
        }
        if (heroImgLogo) {
            heroImgLogo.style.opacity = '1';
        }
        if (heroImgCopy) {
            heroImgCopy.style.opacity = '1';
        }
        if (overlayCopy) {
            overlayCopy.style.opacity = '0';
        }
    }, []);
    
    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;

        // Custom debounce function with proper typing
        const debounce = (func: (...args: any[]) => void, wait: number) => {
            let timeout: number;
            return (...args: any[]) => {
                clearTimeout(timeout);
                timeout = window.setTimeout(() => func(...args), wait);
            };
        };

        // Wait for next frame to ensure DOM is ready
        requestAnimationFrame(() => {
            const heroImgContainer = document.querySelector(".hero-img-container") as HTMLElement | null;
            const heroImgLogo = document.querySelector(".hero-img-logo") as HTMLElement | null;
            const heroImgCopy = document.querySelector(".hero-img-copy") as HTMLElement | null;
            const fadeOverlay = document.querySelector(".fade-overlay") as HTMLElement | null;
            const svgOverlay = document.querySelector(".overlay") as HTMLElement | null;
            const overlayCopy = document.querySelector(".overlay-copy") as HTMLElement | null;
            const logoContainer = document.querySelector(".logo-container") as HTMLElement | null;
            const logoMask = document.getElementById("logoMask") as SVGPathElement | null;

            if (!heroImgContainer || !logoMask || !overlayCopy || !heroImgLogo || !heroImgCopy || !fadeOverlay || !svgOverlay || !logoContainer) {
                console.warn('Critical hero elements missing');
                return;
            }

            const initialOverlayScale = 350;

            // Kill any existing ScrollTriggers first
            scrollTrigger.getAll().forEach(trigger => {
                if (trigger.trigger === document.querySelector('.hero')) {
                    trigger.kill();
                }
            });

            // Set ALL initial states with GSAP immediately
            gsap.set('.hero', { opacity: 0 });
            gsap.set(heroImgContainer, { scale: 1.5, opacity: 1 });
            gsap.set([heroImgLogo, heroImgCopy], { opacity: 1 });
            gsap.set(fadeOverlay, { opacity: 0 });
            gsap.set(svgOverlay, { scale: initialOverlayScale });
            gsap.set(overlayCopy, { scale: 1, opacity: 0 });

            // Set logo mask data
            logoMask.setAttribute("d", logoData);

            // Logo scaling function
            const setupLogoMask = () => {
                if (!logoContainer || !logoMask) return;
                
                try {
                    const logoDimensions = logoContainer.getBoundingClientRect();
                    const logoBoundingBox = logoMask.getBBox();

                    const horizontalScaleRatio = logoDimensions.width / logoBoundingBox.width;
                    const verticalScaleRatio = logoDimensions.height / logoBoundingBox.height;
                    const logoScaleFactor = Math.min(horizontalScaleRatio, verticalScaleRatio);

                    const logoHorizontalPosition =
                        logoDimensions.left +
                        (logoDimensions.width - logoBoundingBox.width * logoScaleFactor) / 2 -
                        logoBoundingBox.x * logoScaleFactor;

                    const logoVerticalPosition =
                        logoDimensions.top +
                        (logoDimensions.height - logoBoundingBox.height * logoScaleFactor) / 2;

                    logoMask.setAttribute(
                        "transform",
                        `translate(${logoHorizontalPosition}, ${logoVerticalPosition}) scale(${logoScaleFactor})`
                    );
                } catch (error) {
                    console.warn('Error setting up logo mask:', error);
                }
            };

            setupLogoMask();

            // Cache h1 element
            const h1Element = overlayCopy.querySelector('h1') as HTMLElement | null;

            // Create ScrollTrigger with proper initialization
            const trigger = scrollTrigger.create({
                trigger: ".hero",
                start: "top top",
                end: `${window.innerHeight * 2.2}px`,
                pin: true,
                pinSpacing: true,
                scrub: 1,
                refreshPriority: -1, // Refresh after other triggers
                onUpdate: (self) => {
                    const scrollProgress = self.progress;
                    const fadeOpacity = 1 - scrollProgress * (1 / 0.15);

                    // Logo and copy fade logic
                    if (scrollProgress < 0.15) {
                        gsap.set([heroImgLogo, heroImgCopy], { opacity: fadeOpacity });
                    } else {
                        gsap.set([heroImgLogo, heroImgCopy], { opacity: 0 });
                    }

                    // Container scaling and overlay logic
                    if (scrollProgress < 0.85) {
                        const normalizedProgress = scrollProgress * (1 / 0.85);
                        const heroImgContainerScale = 1.5 - 0.5 * normalizedProgress;
                        const overlayScale = initialOverlayScale * Math.pow(1 / initialOverlayScale, normalizedProgress);
                        let fadeOverlayOpacity = 0;

                        gsap.set(heroImgContainer, { scale: heroImgContainerScale });
                        gsap.set(svgOverlay, { scale: overlayScale });

                        if (scrollProgress >= 0.25) {
                            fadeOverlayOpacity = Math.min(1, (scrollProgress - 0.25) * (1 / 0.4));
                        }

                        gsap.set(fadeOverlay, { opacity: fadeOverlayOpacity });
                    }

                    // Text reveal logic
                    if (h1Element) {
                        if (scrollProgress >= 0.6 && scrollProgress <= 0.85) {
                            const overlayCopyRevealProgress = (scrollProgress - 0.6) * (1 / 0.25);
                            
                            const gradientSpread = 100;
                            const gradientBottomPosition = 240 - overlayCopyRevealProgress * 280;
                            const gradientTopPosition = gradientBottomPosition - gradientSpread;
                            const overlayCopyScale = 1.25 - 0.25 * overlayCopyRevealProgress;
                            
                            h1Element.style.background = `linear-gradient(135deg, var(--dark-gray) 0%, var(--blue-sky) 25%, var(--gray-yellow-green) 50%, var(--gray-orange) 75%, var(--light-azure) 100%)`;
                            h1Element.style.backgroundClip = "text";
                            h1Element.style.webkitBackgroundClip = "text";
                            h1Element.style.color = "transparent";
                            h1Element.style.maskImage = `linear-gradient(to bottom, transparent ${gradientTopPosition}%, black ${gradientBottomPosition}%, black 100%)`;
                            h1Element.style.webkitMaskImage = `linear-gradient(to bottom, transparent ${gradientTopPosition}%, black ${gradientBottomPosition}%, black 100%)`;
                            
                            gsap.set(overlayCopy, {
                                scale: overlayCopyScale,
                                opacity: 1,
                            });
                        } else if (scrollProgress < 0.6) {
                            h1Element.style.background = "";
                            h1Element.style.backgroundClip = "";
                            h1Element.style.webkitBackgroundClip = "";
                            h1Element.style.color = "";
                            h1Element.style.maskImage = "";
                            h1Element.style.webkitMaskImage = "";
                            gsap.set(overlayCopy, { opacity: 0 });
                        }
                    }
                },
                onRefresh: () => {
                    setupLogoMask();
                }
            });

            // Handle resize events
            const handleResize = debounce(() => {
                setupLogoMask();
                scrollTrigger.refresh();
            }, 250);

            window.addEventListener('resize', handleResize);

            // Now fade in hero after everything is set up
            gsap.to('.hero', { 
                opacity: 1, 
                duration: 1.2, 
                ease: 'power2.out',
                delay: 0.1
            });

            // Cleanup function
            return () => {
                trigger.kill();
                window.removeEventListener('resize', handleResize);
                clearTimeout(handleResize as any);
            };
        });

    }, []);
    
    return (
        <section className="hero">
            <div className="hero-img-container">
                <img src={bg} alt="" loading="eager" />

                <div className="hero-img-logo">
                    <img src={logo} alt="" loading="eager" />
                </div>

                <img src={maher} alt="" loading="eager" />

                <div className="hero-img-copy">
                    <p>Scroll down</p>
                    <div className="scroll-arrow">
                        <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                            <path d="M8 2L8 16M8 16L3 11M8 16L13 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </div>
            </div>

            <div className="fade-overlay">
                <div className="overlay">
                    <svg width="100%" height="100%">
                        <defs>
                            <mask id="logoRevealMask">
                                <rect width="100%" height="100%" fill="white" />
                                <path id='logoMask' d={logoData}></path>
                            </mask>
                        </defs>
                        <rect width="100%" height="100%" fill="#111117" mask="url(#logoRevealMask)" />
                    </svg>
                </div>
            </div>

            <div className="logo-container"></div>
            <div className="overlay-copy">
                <h1>
                    Web Developer <br/>
                    AI/ML Engineer <br/>
                    & Designer
                </h1>
            </div>
        </section>
    )
}

export default Hero
import { useEffect, useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import logo from '../assets/logo.avif'
import bg from '../assets/maher_hero_bg.avif'
import maher from '../assets/maher_hero_pr.avif'
import { logoData } from '../assets/logo'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "../styles/hero.css"

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
    const { t } = useTranslation()
    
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
        let frameId = 0;
        let resizeTimeout: number | undefined;
        let resizeHandler: (() => void) | undefined;
        let trigger: ReturnType<typeof ScrollTrigger.create> | null = null;

        // Wait for next frame to ensure DOM is ready
        frameId = requestAnimationFrame(() => {
            const heroImgContainer = document.querySelector(".hero-img-container") as HTMLElement | null;
            const heroImgLogo = document.querySelector(".hero-img-logo") as HTMLElement | null;
            const scrollHint = document.querySelector(".scroll-hint") as HTMLElement | null;
            const fadeOverlay = document.querySelector(".fade-overlay") as HTMLElement | null;
            const svgOverlay = document.querySelector(".overlay") as HTMLElement | null;
            const overlayCopy = document.querySelector(".overlay-copy") as HTMLElement | null;
            const logoContainer = document.querySelector(".logo-container") as HTMLElement | null;
            const logoMask = document.getElementById("logoMask") as SVGPathElement | null;

            if (!heroImgContainer || !logoMask || !overlayCopy || !heroImgLogo || !scrollHint || !fadeOverlay || !svgOverlay || !logoContainer) {
                console.warn('Critical hero elements missing');
                return;
            }

            const initialOverlayScale = 350;

            // Set ALL initial states with GSAP immediately
            gsap.set('.hero', { opacity: 0 });
            gsap.set(heroImgContainer, { scale: 1.5, opacity: 1 });
            gsap.set([heroImgLogo, scrollHint], { opacity: 1 });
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

            const h1Element = overlayCopy.querySelector('h1') as HTMLElement | null;

            // Use faster scrub on mobile to reduce per-frame interpolation work
            const isMobile = window.innerWidth <= 900 || ('ontouchstart' in window);

            trigger = ScrollTrigger.create({
                trigger: ".hero",
                start: "top top",
                end: `${window.innerHeight * 1.7}px`,
                pin: true,
                pinSpacing: true,
                scrub: isMobile ? true : 1,
                refreshPriority: 1, // Refresh this upstream pin before downstream pinned sections.
                onUpdate: (self) => {
                    const scrollProgress = self.progress;

                    // --- Logo & copy fade (progress 0 → 0.15) ---
                    if (scrollProgress < 0.15) {
                        const fadeOpacity = 1 - scrollProgress * (1 / 0.15);
                        gsap.set([heroImgLogo, scrollHint], { opacity: fadeOpacity });
                    } else {
                        gsap.set([heroImgLogo, scrollHint], { opacity: 0 });
                    }

                    // --- Container scale + SVG overlay + fade overlay (progress 0 → 0.85) ---
                    if (scrollProgress < 0.85) {
                        const normalizedProgress = scrollProgress * (1 / 0.85);
                        const heroImgContainerScale = 1.5 - 0.5 * normalizedProgress;
                        const overlayScale = initialOverlayScale * Math.pow(1 / initialOverlayScale, normalizedProgress);
                        const fadeOverlayOpacity = scrollProgress >= 0.25
                            ? Math.min(1, (scrollProgress - 0.25) * (1 / 0.4))
                            : 0;

                        // Batch into single gsap.set per element
                        gsap.set(heroImgContainer, { scale: heroImgContainerScale });
                        gsap.set(svgOverlay, { scale: overlayScale });
                        gsap.set(fadeOverlay, { opacity: fadeOverlayOpacity });
                    }

                    // --- Text reveal (progress 0.6 → 0.85) ---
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
                            // Combine mask into one style write
                            const maskValue = `linear-gradient(to bottom, transparent ${gradientTopPosition}%, black ${gradientBottomPosition}%, black 100%)`;
                            h1Element.style.maskImage = maskValue;
                            h1Element.style.webkitMaskImage = maskValue;

                            gsap.set(overlayCopy, { scale: overlayCopyScale, opacity: 1 });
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

            resizeHandler = () => {
                if (resizeTimeout !== undefined) window.clearTimeout(resizeTimeout);
                resizeTimeout = window.setTimeout(() => {
                    setupLogoMask();
                    ScrollTrigger.refresh();
                }, 250);
            };

            window.addEventListener('resize', resizeHandler);

            // Now fade in hero after everything is set up
            gsap.to('.hero', { 
                opacity: 1, 
                duration: 1.2, 
                ease: 'power2.out',
                delay: 0.1
            });
        });

        return () => {
            window.cancelAnimationFrame(frameId);
            trigger?.kill();
            if (resizeHandler) window.removeEventListener('resize', resizeHandler);
            if (resizeTimeout !== undefined) window.clearTimeout(resizeTimeout);
            gsap.killTweensOf('.hero');
        };
    }, []);
    
    return (
        <section className="hero">
            <div className="hero-img-container">
                <img src={bg} alt="" loading="eager" />

                <div className="hero-img-logo">
                    <img src={logo} alt="" loading="eager" />
                </div>

                <img src={maher} alt="" loading="eager" />
            </div>

            <div className="scroll-hint" id="scrollHint">
                <span className="scroll-hint__text">{t('hero.scroll')}</span>
                <span className="scroll-hint__mouse">
                    <span className="scroll-hint__wheel"></span>
                </span>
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
                        <rect width="100%" height="100%" fill={'var(--black-bg)'} mask="url(#logoRevealMask)" />
                    </svg>
                </div>
            </div>

            <div className="logo-container"></div>
            <div className="overlay-copy">
                <h1>
                    {t('hero.webDeveloper')} <br/>
                    {t('hero.dataScientist')} <br/>
                    & {t('hero.aiEngineer')}
                </h1>
            </div>
        </section>
    )
}

export default Hero
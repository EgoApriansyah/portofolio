'use client';

import {
    useEffect,
    useRef,
    useState,
    ReactNode,
    TouchEvent,
    WheelEvent,
} from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

interface ScrollExpandMediaProps {
    mediaType?: 'video' | 'image';
    mediaSrc: string;
    posterSrc?: string;
    bgImageSrc: string;
    title?: string;
    date?: string;
    scrollToExpand?: string;
    textBlend?: boolean;
    children?: ReactNode;
}

const ScrollExpandMedia = ({
    mediaType = 'video',
    mediaSrc,
    posterSrc,
    bgImageSrc,
    title,
    date,
    scrollToExpand,
    textBlend,
    children,
}: ScrollExpandMediaProps) => {
    const [scrollProgress, setScrollProgress] = useState<number>(0);
    const [showContent, setShowContent] = useState<boolean>(false);
    const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false);
    const [touchStartY, setTouchStartY] = useState<number>(0);
    const [isMobileState, setIsMobileState] = useState<boolean>(false);

    const sectionRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        setScrollProgress(0);
        setShowContent(false);
        setMediaFullyExpanded(false);
    }, [mediaType]);

    useEffect(() => {
        const handleWheel = (e: globalThis.WheelEvent) => {
            // Basic check to see if we are in this component.
            // If we've scrolled far past this component, let native scroll take over.
            const rect = sectionRef.current?.getBoundingClientRect();
            if (!rect) return;

            // If the top of this component is way above or below the viewport, ignore scroll hijacking
            if (rect.top > window.innerHeight || rect.bottom < 0) {
                return;
            }

            if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= rect.top + 5) {
                setMediaFullyExpanded(false);
                e.preventDefault();
            } else if (!mediaFullyExpanded) {
                // We only prevent default if we are actively expanding the media
                // AND the user is actually looking at this section
                if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
                    if (e.deltaY > 0 || scrollProgress > 0) {
                        e.preventDefault();
                        const scrollDelta = e.deltaY * 0.0009;
                        const newProgress = Math.min(
                            Math.max(scrollProgress + scrollDelta, 0),
                            1
                        );
                        setScrollProgress(newProgress);

                        if (newProgress >= 1) {
                            setMediaFullyExpanded(true);
                            setShowContent(true);
                        } else if (newProgress < 0.75) {
                            setShowContent(false);
                        }
                    }
                }
            }
        };

        const handleTouchStart = (e: globalThis.TouchEvent) => {
            setTouchStartY(e.touches[0].clientY);
        };

        const handleTouchMove = (e: globalThis.TouchEvent) => {
            if (!touchStartY) return;

            const rect = sectionRef.current?.getBoundingClientRect();
            if (!rect) return;
            if (rect.top > window.innerHeight || rect.bottom < 0) return;

            const touchY = e.touches[0].clientY;
            const deltaY = touchStartY - touchY;

            if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= rect.top + 5) {
                setMediaFullyExpanded(false);
                e.preventDefault();
            } else if (!mediaFullyExpanded) {
                if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
                    if (deltaY > 0 || scrollProgress > 0) {
                        e.preventDefault();
                        // Increase sensitivity for mobile, especially when scrolling back
                        const scrollFactor = deltaY < 0 ? 0.008 : 0.005; // Higher sensitivity for scrolling back
                        const scrollDelta = deltaY * scrollFactor;
                        const newProgress = Math.min(
                            Math.max(scrollProgress + scrollDelta, 0),
                            1
                        );
                        setScrollProgress(newProgress);

                        if (newProgress >= 1) {
                            setMediaFullyExpanded(true);
                            setShowContent(true);
                        } else if (newProgress < 0.75) {
                            setShowContent(false);
                        }

                        setTouchStartY(touchY);
                    }
                }
            }
        };

        const handleTouchEnd = (): void => {
            setTouchStartY(0);
        };

        // Modified to not aggressively force scroll to 0,0 mid-page
        const handleScroll = (): void => {
            const rect = sectionRef.current?.getBoundingClientRect();
            if (!rect) return;
            // If we are actively expanding but we've scrolled down somehow, 
            // only lock scroll if we are inside our section's bounds
            if (!mediaFullyExpanded && scrollProgress > 0 && rect.top <= 0 && rect.bottom >= window.innerHeight) {
                // Prevent native scroll away from the expanding section
                window.scrollTo(0, window.scrollY + rect.top);
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('touchstart', handleTouchStart, { passive: false });
        window.addEventListener('touchmove', handleTouchMove, { passive: false });
        window.addEventListener('touchend', handleTouchEnd);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
        };
    }, [scrollProgress, mediaFullyExpanded, touchStartY]);

    useEffect(() => {
        const checkIfMobile = (): void => {
            setIsMobileState(window.innerWidth < 768);
        };

        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);

        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);

    const mediaWidth = 300 + scrollProgress * (isMobileState ? 650 : 1250);
    const mediaHeight = 400 + scrollProgress * (isMobileState ? 200 : 400);
    const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

    const firstWord = title ? title.split(' ')[0] : '';
    const restOfTitle = title ? title.split(' ').slice(1).join(' ') : '';

    return (
        <div
            ref={sectionRef}
            className='transition-colors duration-700 ease-in-out overflow-x-hidden w-full relative'
        >
            <section className='relative flex flex-col items-center justify-start min-h-[100dvh] w-full'>
                <div className='relative w-full flex flex-col items-center min-h-[100dvh]'>
                    <motion.div
                        className='absolute top-0 left-0 z-0 h-[100dvh] w-full overflow-hidden'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 - scrollProgress }}
                        transition={{ duration: 0.1 }}
                    >
                        <Image
                            src={bgImageSrc}
                            alt='Background'
                            fill
                            className='w-screen h-screen'
                            style={{
                                objectFit: 'cover',
                                objectPosition: 'center',
                            }}
                            priority
                        />
                        {/* Dark overlay for contrast */}
                        <div className='absolute inset-0 bg-black/60' />
                    </motion.div>

                    {/* Fallback dark bg while expanding */}
                    <div className="absolute inset-0 z-[-1] bg-[#06060e]" />

                    {/* Internal grid backdrop matching theme */}
                    <div className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px]" style={{ opacity: scrollProgress }} />

                    <div className='container mx-auto flex flex-col items-center justify-start relative z-10'>
                        <div className='flex flex-col items-center justify-center w-full h-[100dvh] relative'>
                            <div
                                className='absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-none rounded-2xl'
                                style={{
                                    width: `${mediaWidth}px`,
                                    height: `${mediaHeight}px`,
                                    maxWidth: '95vw',
                                    maxHeight: '85vh',
                                    boxShadow: '0px 0px 50px rgba(0, 0, 0, 0.5)', // stronger shadow
                                }}
                            >
                                {mediaType === 'video' ? (
                                    mediaSrc.includes('youtube.com') ? (
                                        <div className='relative w-full h-full pointer-events-none'>
                                            <iframe
                                                width='100%'
                                                height='100%'
                                                src={
                                                    mediaSrc.includes('embed')
                                                        ? mediaSrc +
                                                        (mediaSrc.includes('?') ? '&' : '?') +
                                                        'autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1'
                                                        : mediaSrc.replace('watch?v=', 'embed/') +
                                                        '?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=' +
                                                        mediaSrc.split('v=')[1]
                                                }
                                                className='w-full h-full rounded-xl'
                                                frameBorder='0'
                                                allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                                                allowFullScreen
                                            />
                                            <div
                                                className='absolute inset-0 z-10'
                                                style={{ pointerEvents: 'none' }}
                                            ></div>

                                            <motion.div
                                                className='absolute inset-0 bg-[#06060e]/50 rounded-xl'
                                                initial={{ opacity: 0.7 }}
                                                animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                                                transition={{ duration: 0.2 }}
                                            />
                                        </div>
                                    ) : (
                                        <div className='relative w-full h-full pointer-events-none'>
                                            <video
                                                src={mediaSrc}
                                                poster={posterSrc}
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                preload='auto'
                                                className='w-full h-full object-cover rounded-xl'
                                                controls={false}
                                                disablePictureInPicture
                                                disableRemotePlayback
                                            />
                                            <div
                                                className='absolute inset-0 z-10'
                                                style={{ pointerEvents: 'none' }}
                                            ></div>

                                            <motion.div
                                                className='absolute inset-0 bg-[#06060e]/50 rounded-xl'
                                                initial={{ opacity: 0.7 }}
                                                animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                                                transition={{ duration: 0.2 }}
                                            />
                                        </div>
                                    )
                                ) : (
                                    <div className='relative w-full h-full'>
                                        <Image
                                            src={mediaSrc}
                                            alt={title || 'Media content'}
                                            fill
                                            className='w-full h-full object-cover rounded-xl'
                                        />

                                        <motion.div
                                            className='absolute inset-0 bg-[#06060e]/80 rounded-xl'
                                            initial={{ opacity: 0.9 }}
                                            animate={{ opacity: 0.9 - scrollProgress * 0.5 }}
                                            transition={{ duration: 0.2 }}
                                        />
                                    </div>
                                )}

                                <div className='flex flex-col items-center text-center relative z-10 mt-4 transition-none'>
                                    {date && (
                                        <p
                                            className='text-2xl text-blue-200'
                                            style={{ transform: `translateX(-${textTranslateX}vw)` }}
                                        >
                                            {date}
                                        </p>
                                    )}
                                    {scrollToExpand && (
                                        <p
                                            className='text-gray-400 font-medium text-center tracking-[0.2em] uppercase text-xs pt-10'
                                            style={{ transform: `translateX(${textTranslateX}vw)` }}
                                        >
                                            {scrollToExpand}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div
                                className={`flex items-center justify-center text-center gap-4 w-full relative z-10 transition-none flex-col ${textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
                                    }`}
                            >
                                <motion.h2
                                    className='text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold text-white transition-none tracking-tighter'
                                    style={{ transform: `translateX(-${textTranslateX}vw)` }}
                                >
                                    {firstWord}
                                </motion.h2>
                                <motion.h2
                                    className='text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold text-center text-white transition-none tracking-tighter'
                                    style={{ transform: `translateX(${textTranslateX}vw)` }}
                                >
                                    {restOfTitle}
                                </motion.h2>
                            </div>
                        </div>

                        <motion.section
                            className={`flex flex-col w-full px-4 py-10 lg:py-20 ${showContent ? 'pointer-events-auto' : 'pointer-events-none'}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: showContent ? 1 : 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            {children}
                        </motion.section>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ScrollExpandMedia;

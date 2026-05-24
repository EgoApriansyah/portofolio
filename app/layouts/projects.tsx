import React from 'react';
import Image from 'next/image';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-projects';
import { ArrowRight, Github } from 'lucide-react';

const projects = [
    {
        title: 'Eventnesia',
        desc: 'Website for discovering events and purchasing event tickets easily and quickly.',
        // Unsplash: dark code/laptop
        image: '/images/eventnesia.png',
        tags: ['Laravel', 'Fillament', 'MySQL'],
        github: 'https://github.com/EgoApriansyah/Eventnesia-Ticket-Event-Website',
    },
    {
        title: 'Resepin',
        desc: 'Application for saving and organizing cooking recipes easily and efficiently',
        // Unsplash: developer setup
        image: '/images/resepin.png',
        tags: ['Flutter', 'SQLite'],
        github: 'https://github.com/EgoApriansyah/resepin',
    },
    {
        title: 'Matemania',
        desc: 'Mobile application for learning mathematics in an interactive and easy-to-understand way',
        // Unsplash: mobile coding
        image: '/images/Matemania.png',
        tags: ['React Native', 'Expo'],
        github: 'https://github.com/EgoApriansyah/Matemania',
    },
    {
        title: 'FokusBelajar',
        desc: 'Website for learning, test simulations, and AI-powered question assistance.',
        // Unsplash: beautiful desk setup
        image: '/images/fokusbelajar.png',
        tags: ['Laravel', 'MySQL',],
        github: 'https://github.com/EgoApriansyah/',
    },
];

export default function ProjectsSection() {
    return (
        <div id="projects" className="w-full">
            <ScrollExpandMedia
            mediaType="image"
            // Backdrop: Dark programming workstation
            bgImageSrc="https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?q=80&w=1920&auto=format&fit=crop"
            // Expanding media: Clean abstract/code-related
            mediaSrc="/images/tes.jpg"
            title="Featured Projects"
            scrollToExpand="Scroll to expand"
            textBlend={false}
        >
            <div className="max-w-7xl mx-auto h-full flex flex-col pt-8">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span className="text-gray-400 font-semibold tracking-[0.2em] uppercase text-xs mb-4 block">Work</span>
                        <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Recent <span className="text-gray-400">Works</span></h3>
                    </div>
                    <p className="text-gray-300 max-w-sm text-lg font-light leading-relaxed hidden md:block">
                        A curated selection of my recent design and development work.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pb-16">
                    {projects.map((project, idx) => (
                        <div key={idx} className="group relative rounded-[2rem] overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 transition-all duration-500 hover:-translate-y-2 hover:border-white/30 hover:shadow-2xl hover:shadow-black/50">
                            <div className="relative h-[320px] w-full overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-[#0d0d14]/40 to-transparent opacity-90" />
                            </div>
                            
                            {/* Floating GitHub button */}
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute top-6 right-6 z-20 p-3 rounded-full bg-black/60 hover:bg-white hover:text-black text-white border border-white/10 hover:border-white transition-all duration-300 hover:scale-110 shadow-lg backdrop-blur-md flex items-center justify-center"
                                    title="View Source on GitHub"
                                >
                                    <Github className="w-5 h-5" />
                                </a>
                            )}

                            <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col align-start">
                                <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 text-xs font-semibold tracking-wider rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 uppercase">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h4 className="text-3xl font-bold text-white mb-2 relative z-10 drop-shadow-md">{project.title}</h4>
                                <p className="text-gray-300 font-light line-clamp-2 leading-relaxed relative z-10 drop-shadow-md">{project.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-6 pb-20">
                    <a
                        href="https://github.com/EgoApriansyah"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group px-8 py-5 bg-white text-black font-semibold rounded-full hover:bg-gray-100 hover:scale-105 transition-all flex items-center gap-3 text-lg"
                    >
                        See More Projects
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </a>
                </div>
            </div>
        </ScrollExpandMedia>
        </div>
    );
}

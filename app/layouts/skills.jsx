'use client'

import React, { useState } from 'react'
import LogoLoop from '@/components/LogoLoop'
import {
    SiLaravel,
    SiReact,
    SiNodedotjs,
    SiMysql,
    SiFlutter,
    SiPhp,
    SiJavascript,
} from 'react-icons/si'

const techItems = [
    { icon: SiLaravel, color: '#FF2D20' },
    { icon: SiReact, color: '#61DAFB' },
    { icon: SiNodedotjs, color: '#5FA04E' },
    { icon: SiMysql, color: '#4479A1' },
    { icon: SiFlutter, color: '#54C5F8' },
    { icon: SiPhp, color: '#777BB4' },
    { icon: SiJavascript, color: '#F7DF1E' },
]

const TechItem = ({ tech }) => {
    const [hovered, setHovered] = useState(false)

    return (
        <div
            className="tech-item-container"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <tech.icon
                className="tech-item-icon"
                style={{ color: hovered ? tech.color : '#a3a3a3' }}
            />
            <span
                className="tech-item-text"
                style={{ color: hovered ? '#171717' : '#e5e5e5' }}
            >
                {tech.name}
            </span>

            <style jsx>{`
        .tech-item-container {
          display: flex;
          align-items: center;
          gap: clamp(1.5rem, 4vw, 3rem);
          padding: 0 clamp(2rem, 5vw, 4rem);
          cursor: none;
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .tech-item-container:hover {
          transform: scale(1.05);
        }
        .tech-item-icon {
          font-size: clamp(3rem, 8vw, 6rem);
          transition: color 0.4s ease;
        }
        .tech-item-text {
          font-size: clamp(3rem, 8vw, 7rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          text-transform: uppercase;
          line-height: 1;
          transition: color 0.4s ease;
        }
      `}</style>
        </div>
    )
}

const techLogos = techItems.map((tech) => ({
    node: <TechItem tech={tech} key={tech.name} />,
    title: tech.name,
}))

export default function Skills() {
    return (
        <section id="skills" className="skills-wrapper">
            {/* Subtle dotted background matching Section 1 */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px]" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center pt-32 pb-16">
                <h2 className="title">
                    Skills<span className="title-amp">&</span>Tools
                </h2>
                <p className="subtitle">
                    Building scalable, modern digital experiences with a clean stack.
                </p>
                <p className="subtitle2">
                    Javascript, PHP, MySQL, Laravel, React, Node.js, and Flutter.
                </p>
            </div>

            <div className="logoloop-wrapper">
                <LogoLoop
                    logos={techLogos}
                    speed={50}
                    direction="left"
                    logoHeight={120}
                    gap={0}
                    pauseOnHover
                    fadeOut
                    fadeOutColor="#e5e5e5"
                    ariaLabel="Technology stack"
                />
            </div>

            <style jsx>{`
        .skills-wrapper {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          /* Matches the light theme from Section 1 */
          background: linear-gradient(to top, #dadada, #ebebeb);
          overflow: hidden;
        }

        .title {
          font-size: clamp(4rem, 15vw, 12rem);
          font-weight: 900;
          line-height: 0.85;
          letter-spacing: -0.05em;
          text-align: center;
          color: #171717;
          margin: 0;
          text-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .title-amp {
          font-weight: 300;
          color: #737373;
          margin: 0 0.1em;
          font-style: italic;
        }

        .subtitle {
          margin-top: clamp(2rem, 5vw, 4rem);
          font-size: clamp(1rem, 2vw, 1.5rem);
          font-weight: 300;
          letter-spacing: 0.05em;
          text-align: center;
          max-width: 600px;
        }

        .subtitle2 {
          margin-top: clamp(1.2rem, 3vw, 2rem);
            }

        .logoloop-wrapper {
          position: relative;
          z-index: 20;
          width: 100%;
          margin-top: clamp(3rem, 8vw, 6rem);
          padding: clamp(2rem, 5vw, 4rem) 0;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }
      `}</style>
        </section>
    )
}
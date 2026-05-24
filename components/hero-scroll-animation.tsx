'use client'

import { useScroll, useTransform, motion, MotionValue } from "motion/react"
import React, { useRef, forwardRef } from "react"
import RotatingText from "./RotatingText"
import Image from "next/image"
import AnimatedContent from "./AnimatedContent"

interface SectionProps {
  scrollYProgress: MotionValue<number>
}

const Section1: React.FC<SectionProps> = ({ scrollYProgress }) => {

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5])

  return (
    <motion.section
      id="hero"
      style={{ scale, rotate }}
      className="sticky top-0 h-screen flex flex-col items-center justify-center text-black bg-gradient-to-t to-[#dadada] from-[#ebebeb]"
    >

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px]" />

      <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8.5rem] font-bold text-center tracking-tight leading-[0.9] text-neutral-900">
        M. Ego <br className="hidden sm:block" /> Apriansyah
      </h1>

      <div className="mt-6 flex items-center justify-center text-lg sm:text-2xl md:text-3xl text-neutral-700">

        <span className="mr-3">I'm a</span>

        <div className="w-[220px] sm:w-[260px]">
          <RotatingText texts={['Fullstack Engineer', 'Mobile Developer', 'UI/UX Designer']} mainClassName="px-2 overflow-hidden py-1 rounded-lg" staggerFrom={"last"} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-120%" }} staggerDuration={0.025} splitLevelClassName="overflow-hidden pb-1" transition={{ type: "spring", damping: 30, stiffness: 400 }} rotationInterval={2500} />
        </div>

      </div>

      <p className="text-sm sm:text-base md:text-lg lg:text-xl font-light text-center max-w-2xl mt-8 text-neutral-600 leading-relaxed px-6">
        A Software Engineering student at Politeknik Manufaktur Negeri Bangka Belitung,
        pursuing what I am passionate about and striving to give my best in every endeavor.
      </p>

    </motion.section>
  )
}

const Section2: React.FC<SectionProps> = ({ scrollYProgress }) => {

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1])
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0])

  return (

    <motion.section
      id="about"
      style={{ scale, rotate }}
      className="relative min-h-screen flex flex-col justify-center bg-gradient-to-t to-[#1a1919] from-[#06060e] text-white py-12 md:py-20"
    >

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px]" />

      <article className="container mx-auto px-6 relative z-10">

        <AnimatedContent
          distance={200}
          direction="vertical"
          reverse={false}
          duration={1.2}
          ease="easeOut"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.2}
          delay={0}
        >

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[95%]">
            About Me
          </h1>

        </AnimatedContent>


        <AnimatedContent
          distance={200}
          direction="vertical"
          reverse={false}
          duration={1.2}
          ease="easeOut"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.2}
          delay={0.1}
        >

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mt-8 md:mt-12">

            <div className="space-y-4 md:space-y-6 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-neutral-300">

              <p>
                I’m a Software Engineering student at Bangka Belitung State Polytechnic of Manufacturing who enjoys building digital products and solving real-world problems through technology.
              </p>

              <p>
                My interests include web development, mobile applications, and creating intuitive user interfaces that deliver meaningful experiences.
              </p>

              <p>
                I’m constantly learning new technologies and improving my skills to become a better developer while contributing through the projects I build.
              </p>

            </div>

            <div className="flex justify-center md:-translate-y-6 lg:-translate-y-10 xl:-translate-y-14">

              <Image
                src="/images/avatar.png"
                alt="Apriansyah"
                width={800}
                height={800}
                className="w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] md:w-[360px] md:h-[360px] lg:w-[400px] lg:h-[400px] xl:w-[460px] xl:h-[460px] rounded-full object-cover shadow-2xl"
              />

            </div>

          </div>

        </AnimatedContent>

      </article>

    </motion.section>

  )
}

const Component = forwardRef<HTMLElement>((props, ref) => {

  const container = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })

  return (

    <main ref={container} className="relative h-[200vh] bg-black">

      <Section1 scrollYProgress={scrollYProgress} />

      <Section2 scrollYProgress={scrollYProgress} />

    </main>

  )
})

Component.displayName = "Component"

export default Component
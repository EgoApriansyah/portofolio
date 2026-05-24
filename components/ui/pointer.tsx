"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  HTMLMotionProps,
  motion,
  useMotionValue,
} from "motion/react"

import { cn } from "@/lib/utils"

/**
 * A custom pointer component that displays an animated cursor.
 * Add this as a child to any component to enable a custom pointer when hovering.
 * You can pass custom children to render as the pointer.
 *
 * @component
 * @param {HTMLMotionProps<"div">} props - The component props
 */
export function Pointer({
  className,
  style,
  children,
  ...props
}: HTMLMotionProps<"div">): React.ReactNode {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [isActive, setIsActive] = useState<boolean>(false)
  const [isHoveredInteractive, setIsHoveredInteractive] = useState<boolean>(false)
  const [isOverInput, setIsOverInput] = useState<boolean>(false)
  const [isFocusedInput, setIsFocusedInput] = useState<boolean>(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Inject global cursor styles to hide native cursors on body/buttons/links and show text cursor on inputs
    const styleEl = document.createElement("style")
    styleEl.innerHTML = `
      body, body * {
        cursor: none !important;
      }
      input, textarea, input *, textarea * {
        cursor: text !important;
      }
    `
    document.head.appendChild(styleEl)

    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setIsActive(true)

      const target = e.target as HTMLElement
      if (target) {
        // Detect if hovering over inputs or textareas
        const isInput =
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.closest("input") ||
          target.closest("textarea")
        setIsOverInput(!!isInput)

        // Detect if hovering over interactive elements
        const isInteractive =
          target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("a") ||
          target.closest("button") ||
          target.closest(".tech-item-container") ||
          target.getAttribute("role") === "button"
        setIsHoveredInteractive(!!isInteractive)
      }
    }

    const handleMouseEnter = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setIsActive(true)
    }

    const handleMouseLeave = () => {
      setIsActive(false)
    }

    const handleFocusIn = () => {
      const activeEl = document.activeElement
      const isInput =
        activeEl &&
        (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")
      setIsFocusedInput(!!isInput)
    }

    const handleFocusOut = () => {
      setIsFocusedInput(false)
    }

    const parentElement =
      typeof window !== "undefined"
        ? (containerRef.current?.parentElement ?? null)
        : null

    if (parentElement) {
      parentElement.addEventListener("mousemove", handleMouseMove)
      parentElement.addEventListener("mouseenter", handleMouseEnter)
      parentElement.addEventListener("mouseleave", handleMouseLeave)
    }

    document.addEventListener("focusin", handleFocusIn)
    document.addEventListener("focusout", handleFocusOut)

    return () => {
      if (document.head.contains(styleEl)) {
        document.head.removeChild(styleEl)
      }
      if (parentElement) {
        parentElement.removeEventListener("mousemove", handleMouseMove)
        parentElement.removeEventListener("mouseenter", handleMouseEnter)
        parentElement.removeEventListener("mouseleave", handleMouseLeave)
      }
      document.removeEventListener("focusin", handleFocusIn)
      document.removeEventListener("focusout", handleFocusOut)
    }
  }, [x, y])

  // Hide custom cursor completely when the user is over or focused on an input/textarea
  const shouldHideCustomCursor = isOverInput || isFocusedInput

  return (
    <>
      <div ref={containerRef} />
      <AnimatePresence>
        {isActive && !shouldHideCustomCursor && (
          <motion.div
            className="pointer-events-none fixed z-50 transform-[translate(-50%,-50%)]"
            style={{
              top: y,
              left: x,
              ...style,
            }}
            initial={{
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: isHoveredInteractive ? 1.4 : 1,
              opacity: 1,
            }}
            exit={{
              scale: 0,
              opacity: 0,
            }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 400,
              mass: 0.6,
            }}
            {...props}
          >
            {children || (
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="1"
                viewBox="0 0 16 16"
                height="40"
                width="40"
                xmlns="http://www.w3.org/2000/svg"
                className={cn(
                  "rotate-[-70deg] stroke-white text-black transition-colors duration-300",
                  isHoveredInteractive ? "text-neutral-200 stroke-neutral-900" : "text-black",
                  className
                )}
              >
                <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
              </svg>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

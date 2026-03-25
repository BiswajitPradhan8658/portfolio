import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaStarOfLife } from "react-icons/fa";

const MARQUEE_TEXT = [
    "AI/ML ENTHUSIAST",
    "FULL STACK DEVELOPER",
    "OPEN TO INTERNSHIPS",
    "PROBLEM SOLVER",
    "TECH EXPLORER",
    "INNOVATOR",
];

export default function Marquee() {
    const containerRef = useRef(null);

    // Track vertical page scrolling specifically when this container intersects
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Layer 1 moves left automatically as you scroll down
    const layer1X = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

    return (
        <section
            ref={containerRef}
            className="relative py-32 bg-gray-950 flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background ambient mesh glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-32 bg-indigo-500/10 blur-[100px] md:blur-[150px] pointer-events-none rounded-full" />

            {/* Tilted Marquee Container */}
            <div className="relative w-[150vw] md:w-[130vw] h-auto flex flex-col justify-center -rotate-3 overflow-hidden text-center">

                {/* Layer 1: Solid Dark Background with Pink Text */}
                <div className="relative flex w-max bg-gray-900 border-y border-white/5 py-2 md:py-3 shadow-2xl z-20 justify-center">
                    <motion.div
                        style={{ x: layer1X }}
                        className="flex whitespace-nowrap items-center w-max"
                    >
                        {/* We multiply the array map so it never runs out of text off-screen during translation */}
                        {[...Array(12)].map((_, groupIndex) => (
                            <div key={`group1-${groupIndex}`} className="flex items-center">
                                {MARQUEE_TEXT.map((text, i) => (
                                    <div key={i} className="flex items-center">
                                        <span className="text-lg md:text-2xl font-black px-6 md:px-10 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 tracking-wider">
                                            {text}
                                        </span>
                                        <FaStarOfLife className="text-pink-500 text-sm md:text-lg flex-shrink-0 animate-[spin_6s_linear_infinite]" />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
}

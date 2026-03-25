import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const timelineData = [
    {
        id: 1,
        title: "B.Tech in Computer Science",
        duration: "2023 - 2027",
        description: "Specializing in AI and Machine Learning. Active participant in coding hackathons and technical symposiums.",
    },
    {
        id: 2,
        title: "Higher Secondary (12th)",
        duration: "2021 - 2023",
        description: "Focused on Physics, Chemistry, and Mathematics. Developed initial interest in programming and logic.",
    },
    {
        id: 3,
        title: "Secondary School (10th)",
        duration: "2020 - 2021",
        description: "Built strong foundational knowledge in sciences and mathematics. Participated in state-level science fairs.",
    },
    {
        id: 4,
        title: "Began Coding Journey",
        duration: "2019",
        description: "Wrote my very first lines of code in Python. Discovered a passion for automation and problem solving.",
    }
];

export default function Timeline() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    // SVG Path animation controls
    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section
            id="journey"
            className="relative py-32 px-6 bg-gray-900 overflow-hidden"
            ref={containerRef}
        >
            {/* Textured Background (Subtle Grid) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                        My <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">Journey</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 mx-auto rounded-full" />
                </motion.div>

                {/* Timeline Container */}
                <div className="relative w-full max-w-4xl mx-auto">

                    {/* Animated SVG Path (Desktop only for curved, straight block on mobile via css) */}
                    <div className="absolute left-1/2 top-0 bottom-0 min-h-[800px] w-full -translate-x-1/2 hidden md:block pointer-events-none">
                        <svg
                            className="w-full h-full"
                            viewBox="0 0 400 1000"
                            fill="none"
                            preserveAspectRatio="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {/* Background Dotted Line */}
                            <path
                                d="M 200 0 C 300 150 100 350 200 500 C 300 650 100 850 200 1000"
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth="4"
                                strokeDasharray="8 8"
                            />
                            {/* Foreground Animated Solid Line */}
                            <motion.path
                                d="M 200 0 C 300 150 100 350 200 500 C 300 650 100 850 200 1000"
                                stroke="url(#gradient)"
                                strokeWidth="6"
                                strokeLinecap="round"
                                style={{ pathLength }}
                            />
                            <defs>
                                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#6366f1" /> {/* Indigo-500 */}
                                    <stop offset="1" stopColor="#ec4899" /> {/* Pink-500 */}
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>

                    {/* Simple vertical line for Mobile */}
                    <div className="absolute left-6 top-0 bottom-0 w-1 bg-white/10 md:hidden rounded-full">
                        <motion.div
                            className="w-full bg-gradient-to-b from-indigo-500 to-pink-500 rounded-full"
                            style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
                        />
                    </div>

                    {/* Timeline Steps */}
                    <div className="flex flex-col gap-16 md:gap-32 w-full relative">
                        {timelineData.map((step, index) => {
                            const isEven = index % 2 === 0;

                            return (
                                <div
                                    key={step.id}
                                    className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:justify-start' : 'md:justify-end'}`}
                                >
                                    {/* Circular Marker (Desktop & Mobile) */}
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                                        className={`absolute md:left-1/2 left-6 w-5 h-5 rounded-full bg-gray-900 border-4 border-indigo-500 z-20 md:-translate-x-1/2 -translate-x-[9px] shadow-[0_0_15px_rgba(99,102,241,0.6)]`}
                                    />

                                    {/* Card Content */}
                                    <motion.div
                                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        className={`relative w-full ml-16 md:ml-0 md:w-5/12 group`}
                                    >
                                        {/* Background Massive Number */}
                                        <div className="absolute -top-10 -right-4 md:-top-16 md:-right-8 text-8xl md:text-9xl font-black text-white/[0.03] select-none pointer-events-none transition-transform duration-500 group-hover:scale-110">
                                            0{step.id}
                                        </div>

                                        <div className="relative p-8 rounded-3xl bg-gray-800/40 border border-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-gray-800/80 hover:shadow-xl hover:-translate-y-2 hover:border-indigo-500/30 overflow-hidden z-10">

                                            {/* Subtle inner top glow */}
                                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

                                            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold text-indigo-300 bg-indigo-500/10 mb-4 tracking-wider">
                                                {step.duration}
                                            </span>

                                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                                                {step.title}
                                            </h3>

                                            <p className="text-gray-400 font-light leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}

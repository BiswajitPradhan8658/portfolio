import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FaGraduationCap, FaBriefcase, FaCode } from "react-icons/fa";

const EXPERIENCES = [
    {
        id: 1,
        company: "Open Source Contributor",
        role: "React developer",
        duration: "Jan 2024 - Present",
        description: "Contributed to major open-source repositories improving core algorithm efficiency. Resolved 20+ documented issues and optimized component rendering paths by 15%.",
        image: "https://ui-avatars.com/api/?name=Open+Source&background=0D8ABC&color=fff&rounded=true&bold=true",
        icon: <FaCode className="text-blue-500" />
    },
    {
        id: 2,
        company: "Tech Innovators Lab",
        role: "AI/ML Developer Intern",
        duration: "Jun 2023 - Dec 2023",
        description: "Built predictive analytics models focusing on user behavioral metrics. Deployed a lightweight LLM-based microservice improving chatbot response times by 40%.",
        image: "https://ui-avatars.com/api/?name=Tech+Innovators&background=8B5CF6&color=fff&rounded=true&bold=true",
        icon: <FaBriefcase className="text-purple-500" />
    },
    {
        id: 3,
        company: "University Research",
        role: "Research Assistant",
        duration: "Jan 2023 - May 2023",
        description: "Assisted in publishing a paper on dynamic pathfinding logic in autonomous systems. Collected and sanitized terabytes of experimental data for neural network training sequences.",
        image: "https://ui-avatars.com/api/?name=University+Research&background=10B981&color=fff&rounded=true&bold=true",
        icon: <FaGraduationCap className="text-emerald-500" />
    }
];

const StackedCard = ({ exp, index, totalCards, scrollYProgress }) => {
    // Each card gets one logical sector of the 300vh scrolling phase
    const step = 1 / totalCards;
    const isLast = index === totalCards - 1;

    // Controls when the card slides in from the bottom
    const startIn = index === 0 ? -0.1 : index * step;
    const endIn = index === 0 ? 0.05 : startIn + (step * 0.4);

    // If it's the last card, we completely halt the "push backward" animation 
    // by mapping the startOut frame far beyond the 1.0 scroll completion limit.
    const startOut = isLast ? 2 : startIn + step;
    const endOut = isLast ? 3 : startOut + (step * 0.4);

    const opacity = useTransform(
        scrollYProgress,
        [startIn, endIn, startOut, endOut],
        [0, 1, 1, isLast ? 1 : 0.4]
    );

    const yVal = useTransform(
        scrollYProgress,
        [startIn, endIn, startOut, endOut],
        ["100vh", "0vh", "0vh", isLast ? "0vh" : "-8vh"]
    );

    const scale = useTransform(
        scrollYProgress,
        [startOut, endOut],
        [1, isLast ? 1 : 0.85]
    );

    const blur = useTransform(
        scrollYProgress,
        [startOut, endOut],
        ["blur(0px)", isLast ? "blur(0px)" : "blur(8px)"]
    );

    return (
        <motion.div
            style={{
                opacity,
                y: yVal,
                scale,
                filter: blur,
                zIndex: totalCards - index // Front cards render above back cards physically
            }}
            className="absolute top-0 left-0 w-full min-h-[350px] md:min-h-[400px] flex flex-col justify-center bg-white/95 backdrop-blur-2xl p-8 md:p-12 rounded-xl md:rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-200/60 origin-center"
        >
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                <img
                    src={exp.image}
                    alt={exp.company}
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-white shadow-md"
                />
                <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 flex items-center gap-3 mb-2">
                        {exp.company}
                        <span className="text-base px-3 py-1 bg-gray-100 text-gray-600 rounded-full font-medium border border-gray-200 inline-flex items-center gap-1">
                            {exp.icon}
                        </span>
                    </h3>
                    <p className="text-gray-600 font-bold text-lg md:text-xl">{exp.role}</p>
                </div>
                <div className="mt-4 sm:mt-0 sm:text-right">
                    <span className="text-sm md:text-base font-bold text-indigo-700 bg-indigo-100 px-4 py-2 rounded-full border border-indigo-200 shadow-sm">
                        {exp.duration}
                    </span>
                </div>
            </div>

            <div className="text-slate-700 leading-relaxed text-lg md:text-xl font-medium">
                {exp.description}
            </div>
        </motion.div>
    );
};

export default function Experience() {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50,
        damping: 20,
        restDelta: 0.001
    });

    return (
        <section
            id="experience"
            ref={containerRef}
            className="relative bg-gray-950 h-[300vh]"
        >
            <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4 md:px-0">

                <div className="absolute top-1/4 left-1/4 w-[400px] md:w-[600px] h-64 bg-indigo-600/10 blur-[100px] pointer-events-none rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] md:w-[600px] h-64 bg-pink-600/10 blur-[100px] pointer-events-none rounded-full" />

                <div className="w-full max-w-4xl flex flex-col items-center">
                    <div className="text-center mb-12 lg:mb-16 z-10">
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Experience</span>
                        </h2>
                    </div>

                    <div className="relative w-full h-[450px]">
                        {EXPERIENCES.map((exp, index) => (
                            <StackedCard
                                key={exp.id}
                                exp={exp}
                                index={index}
                                totalCards={EXPERIENCES.length}
                                scrollYProgress={smoothProgress}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

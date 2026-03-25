import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch } from "react-icons/fa";

const projects = [
    {
        title: "AI Image Generator",
        description: "Built a deep learning application using diffusion models to generate high-quality images from text prompts. Optimized model inference using PyTorch and deployed an intuitive React interface connected to a FastAPI backend.",
        tech: ["PyTorch", "Python", "FastAPI", "React"],
        github: "https://github.com/yourusername",
        demo: "https://demo.com",
        stars: 124,
        forks: 32,
        gradient: "from-indigo-500/20 to-purple-500/20",
        borderGlow: "group-hover:border-indigo-500/50",
        category: "Machine Learning",
    },
    {
        title: "Predictive Sales Analytics",
        description: "Engineered a machine learning pipeline to ingest historical multi-channel sales data and forecast future trends. Achieved 92% accuracy using Random Forest regression and built an interactive dashboard for data visualization.",
        tech: ["Pandas", "Scikit-learn", "Plotly", "PostgreSQL"],
        github: "https://github.com/yourusername",
        demo: "https://demo.com",
        stars: 89,
        forks: 14,
        gradient: "from-pink-500/20 to-rose-500/20",
        borderGlow: "group-hover:border-pink-500/50",
        category: "Data Science",
    },
    {
        title: "Portfolio Website",
        description: "Developed this personal developer portfolio from scratch focusing on modern aesthetics, accessibility, and high performance. Features smooth scroll animations, glassmorphism UI, and responsive fluid layouts.",
        tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
        github: "https://github.com/yourusername",
        demo: "https://demo.com",
        stars: 45,
        forks: 8,
        gradient: "from-blue-500/20 to-cyan-500/20",
        borderGlow: "group-hover:border-blue-500/50",
        category: "Web Engineering",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.6, ease: "easeOut" }
    },
};

export default function Projects() {
    return (
        <section id="projects" className="relative py-24 px-6 bg-gray-950 overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <FaGithub className="text-3xl text-gray-400" />
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Repositories</span>
                        </h2>
                    </div>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full mb-6" />
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        A selection of my recent technical projects, demonstrating problem-solving capabilities across AI/ML pipelines and full-stack web engineering.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className={`group relative flex flex-col justify-between bg-[#0B0B13] border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${project.borderGlow}`}
                        >
                            {/* Top ambient glow inside the card */}
                            <div className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-b ${project.gradient} opacity-50 pointer-events-none transition-opacity duration-500 group-hover:opacity-100`} />

                            <div className="p-8 relative z-10 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full">
                                        {project.category}
                                    </span>

                                    {/* GitHub Repo Stats */}
                                    <div className="flex items-center gap-3 text-gray-400 text-sm">
                                        <span className="flex items-center gap-1"><FaStar className="text-yellow-500/70" /> {project.stars}</span>
                                        <span className="flex items-center gap-1"><FaCodeBranch /> {project.forks}</span>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light flex-grow">
                                    {project.description}
                                </p>

                                {/* Tech Chips */}
                                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Action Buttons Frame */}
                            <div className="p-6 pt-0 relative z-10 flex gap-4">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-semibold text-white text-sm"
                                >
                                    <FaGithub size={16} /> Code
                                </a>
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 transition-all font-semibold text-sm border border-indigo-500/30"
                                >
                                    <FaExternalLinkAlt size={14} /> Live Demo
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

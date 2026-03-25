import { motion } from "framer-motion";
import { FaPython, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaDocker, FaGitAlt } from "react-icons/fa";
import { SiPytorch, SiTensorflow, SiScikitlearn, SiPandas, SiOpencv, SiJavascript, SiTypescript, SiPostgresql, SiMongodb } from "react-icons/si";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const skillCategories = [
    {
        title: "AI & Machine Learning",
        description: "Deep learning models, computer vision, data pipelines, & predictive analytics.",
        colSpan: "lg:col-span-2",
        glowType: "bg-pink-500/10",
        borderHover: "hover:border-pink-500/50",
        skills: [
            { name: "Python", icon: FaPython, color: "text-blue-400" },
            { name: "PyTorch", icon: SiPytorch, color: "text-orange-500" },
            { name: "TensorFlow", icon: SiTensorflow, color: "text-orange-400" },
            { name: "Scikit-Learn", icon: SiScikitlearn, color: "text-blue-300" },
            { name: "Pandas", icon: SiPandas, color: "text-indigo-400" },
            { name: "OpenCV", icon: SiOpencv, color: "text-green-500" },
            { name: "NLP", icon: FaPython, color: "text-purple-400" }, // Using python icon as placeholder for NLP/HuggingFace if needed
        ],
    },
    {
        title: "Web Engineering",
        description: "Full-stack development, interactive UI, & RESTful architectures.",
        colSpan: "lg:col-span-1",
        glowType: "bg-indigo-500/10",
        borderHover: "hover:border-indigo-500/50",
        skills: [
            { name: "React", icon: FaReact, color: "text-cyan-400" },
            { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
            { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
            { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
            { name: "HTML/CSS", icon: FaHtml5, color: "text-orange-500" },
        ],
    },
    {
        title: "Data & Systems",
        description: "Database management, containerization, & version control workflows.",
        colSpan: "lg:col-span-3",
        glowType: "bg-blue-500/10",
        borderHover: "hover:border-blue-500/50",
        skills: [
            { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
            { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
            { name: "Docker", icon: FaDocker, color: "text-blue-500" },
            { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="relative py-24 px-6 bg-gray-950 overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">Toolkit</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-indigo-500 mx-auto rounded-full mb-6" />
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Specialized in artificial intelligence, modern web technologies, and scalable systems processing.
                    </p>
                </motion.div>

                {/* Bento Box Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                >
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className={`group relative overflow-hidden bg-[#0a0a0e] border border-white/10 rounded-3xl p-8 flex flex-col transition-colors duration-500 ${category.colSpan} ${category.borderHover}`}
                        >
                            {/* Background ambient glow */}
                            <div className={`absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl rounded-full ${category.glowType} pointer-events-none`} />

                            <div className="relative z-10 mb-8">
                                <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                                <p className="text-gray-400 text-sm font-light leading-relaxed">
                                    {category.description}
                                </p>
                            </div>

                            <div className="relative z-10 flex flex-wrap gap-4 mt-auto">
                                {category.skills.map((skill, sIdx) => {
                                    const IconComponent = skill.icon;
                                    return (
                                        <div
                                            key={sIdx}
                                            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
                                        >
                                            <IconComponent className={`text-xl ${skill.color}`} />
                                            <span className="text-gray-200 text-sm font-medium">{skill.name}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

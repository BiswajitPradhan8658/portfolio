import { motion } from "framer-motion";

const fadeUpParams = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

export default function About() {
    return (
        <section
            id="about"
            className="relative min-h-screen flex items-center justify-center bg-gray-950 py-24 px-6 overflow-hidden"
        >
            <div className="relative z-10 max-w-6xl mx-auto w-full">
                <motion.div
                    className="text-center mb-16"
                    {...fadeUpParams}
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                        About <span className="text-violet-400">Me</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-pink-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Image */}
                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-pink-600 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                            <img
                                src="/profile.png"
                                alt="Biswajit Pradhan - Profile placeholder"
                                className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-3xl shadow-2xl ring-1 ring-white/10"
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/400x400/111827/8b5cf6?text=Avatar";
                                }}
                            />
                        </div>
                    </motion.div>

                    {/* Right Column: Text */}
                    <motion.div
                        className="space-y-6"
                        {...fadeUpParams}
                        transition={{ ...fadeUpParams.transition, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold text-gray-100">
                            Computer Science Student & Developer
                        </h3>

                        <p className="text-gray-400 text-lg leading-relaxed">
                            I am a passionate Computer Science student deeply intrigued by the intersections of <strong className="text-violet-300 font-medium">Artificial Intelligence</strong>, <strong className="text-pink-300 font-medium">Machine Learning</strong>, and modern <strong className="text-gray-200 font-medium">Web Development</strong>.
                        </p>

                        <p className="text-gray-400 text-lg leading-relaxed">
                            I thrive on problem-solving and turning complex logic into elegant, user-centric interfaces. Whether I'm building responsive React apps or exploring advanced machine learning algorithms, my goal is always to create impactful, efficient technologies.
                        </p>

                        {/* Chips */}
                        <div className="flex flex-wrap gap-3 pt-4">
                            {["AI/ML", "Web Development", "Problem Solving", "React", "Python"].map((skill) => (
                                <span
                                    key={skill}
                                    className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-300 text-sm font-medium backdrop-blur-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Contact / Resume buttons */}
                        <div className="pt-6">
                            <button
                                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                                className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition-colors duration-200"
                            >
                                Get in Touch
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

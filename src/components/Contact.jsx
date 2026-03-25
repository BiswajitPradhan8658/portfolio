import { useState } from "react";
import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner } from "react-icons/fa";

const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    },
};

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        if (errors[e.target.id]) {
            setErrors({ ...errors, [e.target.id]: null });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required";
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        setIsSubmitting(true);
        setStatus(null);

        try {
            await emailjs.send(
                'YOUR_SERVICE_ID', // Replace with your service ID
                'YOUR_TEMPLATE_ID', // Replace with your template ID
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                },
                'YOUR_PUBLIC_KEY' // Replace with your public key
            );
            
            setStatus('success');
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setStatus(null), 5000);
        } catch (error) {
            console.error("EmailJS Error:", error);
            setStatus('error');
            setTimeout(() => setStatus(null), 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="relative py-24 px-6 min-h-screen flex flex-col items-center justify-center bg-gray-950 overflow-hidden">
            {/* Ambient background glows */}
            <div className="absolute right-1/4 bottom-1/4 w-[500px] h-[500px] bg-pink-600/10 blur-[150px] pointer-events-none rounded-full" />
            <div className="absolute left-1/4 top-1/4 w-[400px] h-[400px] bg-indigo-600/10 blur-[150px] pointer-events-none rounded-full" />

            <div className="relative z-10 max-w-6xl w-full mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariants}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                        Get in <span className="text-pink-400">Touch</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-indigo-500 mx-auto rounded-full" />
                    <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
                        Have a question or want to work together? Leave your details and I'll get back to you as soon as possible.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left Column - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col justify-center"
                    >
                        <h3 className="text-2xl font-bold text-white mb-8">
                            Let's Connect
                        </h3>

                        <div className="flex flex-col gap-6">
                            <a
                                href="mailto:hello@example.com"
                                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-pink-500/30 transition-all duration-300"
                            >
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 group-hover:scale-110 transition-transform">
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <p className="text-white font-medium">hello@example.com</p>
                                </div>
                            </a>

                            <a
                                href="https://github.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300"
                            >
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 group-hover:scale-110 transition-transform">
                                    <FaGithub size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">GitHub</p>
                                    <p className="text-white font-medium">github.com/yourusername</p>
                                </div>
                            </a>

                            <a
                                href="https://linkedin.com/in/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300"
                            >
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                                    <FaLinkedin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">LinkedIn</p>
                                    <p className="text-white font-medium">linkedin.com/in/yourusername</p>
                                </div>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Column - Contact Form UI */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="bg-gray-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl relative overflow-hidden"
                    >
                        {/* Form glow effect */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-[50px]" />

                        {status === 'success' && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
                                <FaCheckCircle size={20} />
                                <p>Message sent successfully! I'll get back to you soon.</p>
                            </motion.div>
                        )}

                        {status === 'error' && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3">
                                <FaExclamationCircle size={20} />
                                <p>Failed to send message. Please try again later.</p>
                            </motion.div>
                        )}

                        <form className="relative z-10 flex flex-col gap-6" onSubmit={handleSubmit}>
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1 flex flex-col gap-2">
                                    <label htmlFor="name" className="text-sm text-gray-400 font-medium ml-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name "
                                        className={`w-full bg-black/40 border ${errors.name ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all`}
                                    />
                                    {errors.name && <span className="text-red-400 text-xs ml-1">{errors.name}</span>}
                                </div>
                                <div className="flex-1 flex flex-col gap-2">
                                    <label htmlFor="email" className="text-sm text-gray-400 font-medium ml-1">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your mail"
                                        className={`w-full bg-black/40 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all`}
                                    />
                                    {errors.email && <span className="text-red-400 text-xs ml-1">{errors.email}</span>}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-sm text-gray-400 font-medium ml-1">Message</label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your message here..."
                                    className={`w-full bg-black/40 border ${errors.message ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all resize-none`}
                                ></textarea>
                                {errors.message && <span className="text-red-400 text-xs ml-1">{errors.message}</span>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group relative flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-white text-gray-900 font-bold text-lg overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {isSubmitting ? (
                                        <>
                                            Sending <FaSpinner className="animate-spin" />
                                        </>
                                    ) : (
                                        <>
                                            Send Message <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-indigo-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

import { motion } from "framer-motion";
import { FaFileDownload, FaGithub } from "react-icons/fa";
import { useEffect, useRef } from "react";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const NeuralBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        
        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        setCanvasSize();
        window.addEventListener('resize', setCanvasSize);

        const nodes = [];
        const numNodes = Math.floor((window.innerWidth * window.innerHeight) / 9000); 
        
        for (let i = 0; i < numNodes; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                radius: Math.random() * 1.5 + 1,
                baseRadius: Math.random() * 1.5 + 1,
                pulseOffset: Math.random() * Math.PI * 2,
            });
        }

        const maxDistance = 150;
        const mouse = { x: null, y: null };
        
        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };
        
        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseout', handleMouseLeave);

        const draw = (time) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let i = 0; i < nodes.length; i++) {
                const nodeA = nodes[i];
                
                nodeA.x += nodeA.vx;
                nodeA.y += nodeA.vy;
                
                if (nodeA.x < 0 || nodeA.x > canvas.width) nodeA.vx *= -1;
                if (nodeA.y < 0 || nodeA.y > canvas.height) nodeA.vy *= -1;
                
                nodeA.radius = nodeA.baseRadius + Math.sin(time * 0.003 + nodeA.pulseOffset) * 0.5;

                for (let j = i + 1; j < nodes.length; j++) {
                    const nodeB = nodes[j];
                    const dx = nodeA.x - nodeB.x;
                    const dy = nodeA.y - nodeB.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < maxDistance) {
                        const opacity = 1 - (distance / maxDistance);
                        ctx.beginPath();
                        ctx.moveTo(nodeA.x, nodeA.y);
                        ctx.lineTo(nodeB.x, nodeB.y);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.6})`; // violet
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
                
                if (mouse.x !== null && mouse.y !== null) {
                    const rect = canvas.getBoundingClientRect();
                    const mouseX = mouse.x - rect.left;
                    const mouseY = mouse.y - rect.top;
                    
                    const dxMouse = mouseX - nodeA.x;
                    const dyMouse = mouseY - nodeA.y;
                    const distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
                    
                    if (distanceMouse < 180) {
                        const opacity = 1 - (distanceMouse / 180);
                        ctx.beginPath();
                        ctx.moveTo(nodeA.x, nodeA.y);
                        ctx.lineTo(mouseX, mouseY);
                        ctx.strokeStyle = `rgba(56, 189, 248, ${opacity * 0.8})`; // blue
                        ctx.lineWidth = 1.2;
                        ctx.stroke();
                        
                        nodeA.vx += dxMouse * 0.00005;
                        nodeA.vy += dyMouse * 0.00005;
                    }
                }
                
                const speed = Math.sqrt(nodeA.vx * nodeA.vx + nodeA.vy * nodeA.vy);
                if (speed > 1.5) {
                    nodeA.vx = (nodeA.vx / speed) * 1.5;
                    nodeA.vy = (nodeA.vy / speed) * 1.5;
                }
            }
            
            for (let i = 0; i < nodes.length; i++) {
                const node = nodes[i];
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(56, 189, 248, 1)'; // blue
                ctx.shadowBlur = 15;
                ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        draw(0);

        return () => {
            window.removeEventListener('resize', setCanvasSize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseout', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
};

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-[#030014]"
        >
            <NeuralBackground />
            
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none z-0" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none z-0" />

            <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center"
                >
                    {/* Tiny badge */}
                    <motion.div variants={itemVariants} className="mb-6">
                        <span className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-semibold tracking-wide uppercase shadow-[0_0_20px_rgba(56,189,248,0.15)]">
                            Software Engineer • AI/ML Intern
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight"
                    >
                        Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Intelligent</span> Systems <br className="hidden md:block" /> & Scalable Web Apps
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg sm:text-xl font-light text-gray-300 mb-10 tracking-wide max-w-2xl leading-relaxed"
                    >
                        Computer Science student and AI/ML enthusiast actively seeking software engineering and machine learning internships. Passionate about applying deep learning to real-world problems.
                    </motion.p>

                    {/* CTA buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full"
                    >
                        {/* Primary: View Projects */}
                        <a
                            href="#projects"
                            className="group relative flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-950 font-bold transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)]"
                        >
                            <span className="z-10 flex items-center gap-2 text-base">
                                <FaGithub className="text-lg" />
                                View GitHub Projects
                            </span>
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-200 to-violet-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </a>

                        {/* Secondary: Download Resume */}
                        <a
                            href="/resume.pdf"
                            download="Biswajit_Pradhan_Resume.pdf"
                            className="group relative flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white font-bold transition-all duration-300 hover:bg-white/10 hover:border-violet-500/40 hover:scale-[1.02] active:scale-95"
                        >
                            <span className="z-10 flex items-center gap-2 text-base text-gray-200 group-hover:text-white transition-colors">
                                <FaFileDownload className="group-hover:-translate-y-1 transition-transform text-lg" />
                                Download Resume
                            </span>
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export const Hero = () => {
    return (
        <motion.section
            id="home"
            className="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
        >
            <div className="stars"></div>
            <div className="shooting-stars"></div>
            <div className="hero-container">
                <motion.div
                    className="hero-content"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    <motion.div className="hero-badge">
                        <span> 👋🏻 Hello, I'm </span>
                    </motion.div>
                    <motion.h1
                        className="glitch"
                        variants={fadeInUp}
                        whileHover={{ scale: 1.02 }}
                    >
                        Khyati Saxena
                    </motion.h1>
                    <motion.h2 className="hero-subtitle" variants={fadeInUp}>
                        {" "}
                        Creative Developer & Product Manager
                    </motion.h2>
                    <motion.p className="hero-description" variants={fadeInUp}>
                        I craft beautiful digital experiences that combine stunning design
                        with powerful functionality. Specializing in modern web applications
                        and interactive user interfaces.
                    </motion.p>

                    <motion.div className="cta-buttons" variants={staggerContainer}>
                        <motion.a
                            href="#projects"
                            className="cta-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {" "}
                            View My Work
                        </motion.a>
                        <motion.a
                            href="#contact"
                            className="cta-secondary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Contact Me
                        </motion.a>
                    </motion.div>
                    <motion.div className="social-links" variants={staggerContainer}>
                        <motion.a href="https://github.com/Khyati1501" target="_blank">
                            <i className="fab fa-github"> </i>
                        </motion.a>
                        <motion.a href="https://www.linkedin.com/in/khyati-saxena-482b6b210/" target="_blank">
                            <i className="fab fa-linkedin"> </i>
                        </motion.a>

                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-image-container"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <div className="code-display">
                        <SyntaxHighlighter
                            language="javascript"
                            customStyle={{
                                margin: 0,
                                padding: "2rem",
                                height: "100%",
                                borderRadius: "20px",
                                background: "rgba(18, 29, 48, 0.8)",
                                backdropFilter: "blur(10px)",
                                marginBottom: 50,
                            }}
                            style={vscDarkPlus}
                        >
                            {`const aboutMe: DeveloperProfile = {
  codename: "KHYATI",
  origin: "🌍 Somewhere between a coffee shop and a terminal",
  role: "Web Sorcerer",
  stack: {
    languages: ["JavaScript", "Python", "R", "Dart", "SQL"],
    frameworks: ["React", "Flutter", "TailwindCSS", "Node.js"],
  },
  traits: [
    "pixel-perfectionist",
    "API whisperer",
    "dark mode advocate",
    "terminal aesthetic enthusiast",
  ],
  missionStatement:
    "Turning ideas into interfaces and bugs into feature",
  availability: "Available for hire",
};`}
                        </SyntaxHighlighter>
                    </div>
                    

                    <motion.div
                        className="floating-card"
                        animate={{ y: [0, -10, 0], rotate: [2, 2, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="card-content">
                            <span className="card-icon"> 💻 </span>
                            <span className="card-text">
                                {" "}
                                Currently working on something awesome!
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
};
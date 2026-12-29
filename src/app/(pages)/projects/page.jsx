
"use client"
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa"
import { motion } from "motion/react"
import Image from "next/image"
import { useState } from "react"

const projects = [
    {
        title: "Premium Rush",
        category: "Next.js",
        description: "Premium Rush is a blog and E-commerce web application.",
        img: "/pre.png",
        github: "https://github.com/Muhtadi23/my-bike",
        live: "https://my-bike-edf11.web.app/",
        gradient: "from-cyan-500 to-blue-600",
        tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "Firebase Authentication", "Stripe"]
    },
    {
        title: "Travel Js",
        category: "HTML",
        description: "A travel landing page built using only HTML, CSS, and JavaScript.",
        img: "/travel.png",
        github: "https://github.com/Muhtadi23/travel-js",
        live: "https://trave-js.netlify.app",
        gradient: "from-fuchsia-500 to-purple-600",
        tech: ["HTML5", "Vanilla CSS", "JavaScript"]
    },
    {
        title: "Space Y",
        category: "Next.js",
        description: "Space Y is a landing page built using React.js.",
        img: "/Space.png",
        github: "https://github.com/Muhtadi23/space-fix",
        live: "https://space-y-miran.netlify.app",
        gradient: "from-green-400 to-teal-500",
        tech: ["React.js", "CSS", "JavaScript"]
    },
    {
        title: "Jsb.Online",
        category: "WordPress",
        description: "A fully functional WordPress e-commerce store for Valvoline products, designed and built by me.",
        img: "/jsb-online.png",
        live: "https://japansolar-valvoline-62ce2c.ingress-haven.ewp.live",
        gradient: "from-pink-500 to-rose-600",
        tech: ["WordPress", "E-commerce"]
    },
    {
        title: "YouTube Lightbox",
        category: "PHP",
        description: "A PHP code snippet that opens a YouTube video in a responsive lightbox when visitors click the title, thumbnail or play icon of a Video-format post. Adds a YouTube URL field to the post editor, works with Elementor listings, and replaces the previous video lightbox plugin.",
        img: "/youtube-lightbox.png",
        live: "https://thepost.live/",
        github: "https://github.com/Muhtadi23/Youtube-Lightbox",
        gradient: "from-yellow-400 to-orange-500",
        tech: ["PHP code snippet", "WordPress", "Elementor"]
    }
];

const tabs = ["All", "Next.js", "HTML", "PHP", "WordPress"];

// Same fade-up used on the Skills and Education pages
const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: index * 0.2, ease: "easeOut" },
    }),
}

const linkClass = "flex-1 flex items-center justify-center gap-2 rounded-md border px-4 py-2 transition duration-300"

const ProjectsPage = () => {
    const [activeTab, setActiveTab] = useState(tabs[0])
    const inTab = (tab) => projects.filter((p) => tab === "All" || p.category === tab)

    return (
        <div className="min-h-screen py-24 bg-gradient-to-br from-purple-900 via-indigo-900 to-black relative overflow-hidden">
            {/* Grid and neon glow */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#2c1e4a_1px,transparent_1px),linear-gradient(to_bottom,#2c1e4a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-fuchsia-600 blur-[128px] opacity-30"></div>
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-cyan-500 blur-[128px] opacity-30"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-4">
                <motion.header initial="hidden" animate="visible" variants={fadeUpVariants} className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 drop-shadow-[0_0_8px_rgba(219,39,119,0.6)]">
                        My Projects
                    </h1>
                    <p className="text-white/80 mt-4">Pick a category and explore what I have built.</p>
                </motion.header>

                <div role="group" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-3 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            aria-pressed={activeTab === tab}
                            onClick={() => setActiveTab(tab)}
                            className={`font-mono px-5 py-2 rounded-full border transition duration-300 ${activeTab === tab
                                ? "bg-gradient-to-r from-fuchsia-600 to-cyan-600 border-white/30 shadow-[0_0_20px_rgba(217,70,239,0.6)]"
                                : "bg-black/60 border-white/10 text-white/70 hover:border-cyan-400 hover:text-white"
                                }`}
                        >
                            {tab} <span className="opacity-60">({inTab(tab).length})</span>
                        </button>
                    ))}
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                        {inTab(activeTab).map((project, index) => (
                            <motion.article
                                key={project.title}
                                initial="hidden"
                                animate="visible"
                                variants={fadeUpVariants}
                                custom={index}
                                className="group relative"
                            >
                                <div className={`absolute -inset-0.5 rounded-xl bg-gradient-to-r ${project.gradient} opacity-50 blur-sm group-hover:opacity-75 transition duration-300`}></div>

                                <div className="relative h-full flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/90">
                                    {/* Retro window bar */}
                                    <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 font-mono text-xs text-white/60">
                                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                        <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                        <span className="ml-auto">{project.category}</span>
                                    </div>

                                    <div className="relative aspect-video overflow-hidden">
                                        <Image
                                            src={project.img}
                                            alt={`${project.title} screenshot`}
                                            fill
                                            sizes="(min-width: 768px) 50vw, 100vw"
                                            className="object-cover object-top"
                                        />
                                        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.35)_50%)] bg-[size:100%_4px] group-hover:opacity-0 transition duration-500"></div>
                                    </div>

                                    <div className="flex flex-1 flex-col p-6">
                                        <h2 className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${project.gradient}`}>{project.title}</h2>
                                        <p className="mt-3 text-white/75">{project.description}</p>
                                        <ul className="mt-4 flex flex-wrap gap-2">
                                            {project.tech.map((item, i) => (
                                                <motion.li
                                                    key={item}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: index * 0.1 + i * 0.05 } }}
                                                    whileHover={{ scale: 1.05 }}
                                                    className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-1 font-mono text-xs text-cyan-200">{item}</motion.li>
                                            ))}
                                        </ul>
                                        <div className="mt-auto pt-6 flex gap-3">
                                            {project.github && (
                                                <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${linkClass} border-white/20 hover:border-fuchsia-400 hover:bg-fuchsia-500/20`}>
                                                    <FaGithub /> GitHub
                                                </a>
                                            )}
                                            {project.live && (
                                                <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${linkClass} border-transparent bg-gradient-to-r from-fuchsia-600 to-cyan-600 hover:brightness-125`}>
                                                    <FaExternalLinkAlt /> Live Site
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                </div>
            </div>
        </div>
    )
}

export default ProjectsPage

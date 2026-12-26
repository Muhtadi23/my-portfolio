"use client"
import { Mail, MapPin, Send } from "lucide-react"
import { motion } from "motion/react"
import { useState } from "react"

// Free key from https://web3forms.com (safe to keep in browser code)
const WEB3FORMS_KEY = "e2350243-7c04-4414-b2f6-8322d81387dd"

const ContactPage = () => {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormState((prev) => ({
            ...prev,
            [name]: value,
        }))
    }g

    const [status, setStatus] = useState("idle") // idle | sending | sent | error

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus("sending")
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...formState })
            })
            const result = await response.json()
            if (!result.success) throw new Error(result.message)
            setFormState({ name: "", email: "", subject: "", message: "" })
            setStatus("sent")
        } catch {
            setStatus("error")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-to-br from-purple-900 via-indigo-900 to-black relative overflow-hidden">
            {/* Retro Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="w-full h-full bg-[linear-gradient(to_right,#2c1e4a_1px,transparent_1px),linear-gradient(to_bottom,#2c1e4a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
            </div>

            {/* Neon Circle */}
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-fuchsia-600 blur-[128px] opacity-30"></div>
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-cyan-500 blur-[128px] opacity-30"></div>

            <div className="grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 justify-center items-center gap-8 w-full max-w-7xl mx-auto relative z-10">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative group"
                >
                    {/* Glow effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-2xl opacity-50 blur-sm group-hover:opacity-75 transition duration-300"></div>

                    <div className="relative bg-black/60 backdrop-blur-sm border border-white/10 p-8 rounded-2xl w-full max-w-2xl mx-auto">
                        <div className="text-left mb-8">
                            <motion.h2
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 drop-shadow-[0_0_5px_rgba(219,39,119,0.5)]"
                            >
                                Get in Touch
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="text-white/80 text-lg"
                            >
                                Have a question or want to work together? Drop me a message!
                            </motion.p>
                        </div>
                        <div className="space-y-6">
                            {/* Email */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="flex items-center gap-4 p-4 bg-black/30 rounded-lg border border-white/5 hover:border-white/20 transition-all"
                            >
                                <Mail className="w-6 h-6 text-cyan-400" />
                                <div>
                                    <h6 className="text-lg font-semibold text-white">Email</h6>
                                    <p className="text-white/70 break-words">miranmuhtadi@gmail.com</p>
                                </div>
                            </motion.div>
                            {/* Location */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.9 }}
                                className="flex items-center gap-4 p-4 bg-black/30 rounded-lg border border-white/5 hover:border-white/20 transition-all"
                            >
                                <MapPin className="w-6 h-6 text-fuchsia-400" />
                                <div>
                                    <h6 className="text-lg font-semibold text-white">Location</h6>
                                    <p className="text-white/70">Mirpur, Dhaka 1216</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative group"
                >
                    {/* Glow effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-2xl opacity-50 blur-sm group-hover:opacity-75 transition duration-300"></div>

                    <div className="relative bg-black/60 backdrop-blur-sm border border-white/10 p-8 rounded-2xl w-full mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 drop-shadow-[0_0_5px_rgba(219,39,119,0.5)] text-center"
                        >
                            Send a Message
                        </motion.h2>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                >
                                    <label htmlFor="name" className="block text-white/80 mb-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        className="w-full p-3 rounded-lg bg-black/50 text-white border border-white/10 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                                        placeholder="Your Name"
                                        required
                                    />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.6 }}
                                >
                                    <label htmlFor="email" className="block text-white/80 mb-1">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formState.email}
                                        onChange={handleChange}
                                        className="w-full p-3 rounded-lg bg-black/50 text-white border border-white/10 focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 transition-all"
                                        placeholder="Your Email"
                                        required
                                    />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.7 }}
                                >
                                    <label htmlFor="subject" className="block text-white/80 mb-1">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formState.subject}
                                        onChange={handleChange}
                                        className="w-full p-3 rounded-lg bg-black/50 text-white border border-white/10 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all"
                                        placeholder="Subject"
                                        required
                                    />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.8 }}
                                >
                                    <label htmlFor="message" className="block text-white/80 mb-1">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formState.message}
                                        onChange={handleChange}
                                        className="w-full p-3 rounded-lg bg-black/50 text-white border border-white/10 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                                        rows="4"
                                        placeholder="Your Message"
                                        required
                                    ></textarea>
                                </motion.div>
                                <motion.button
                                    disabled={status === "sending"}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.9 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="relative w-full p-3 bg-transparent border border-white/20 text-white font-semibold rounded-lg overflow-hidden group"
                                >
                                    <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-cyan-600 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
                                    <span className="relative flex items-center justify-center gap-2">
                                        <Send size={16} />
                                        {status === "sending" ? "Sending..." : "Send Message"}
                                    </span>
                                </motion.button>
                                <p role="status" className="text-center text-white/90">
                                    {status === "sent" && "Message sent. Thank you!"}
                                    {status === "error" && "Message not sent. Please email miranmuhtadi@gmail.com instead."}
                                </p>
                            </form>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ContactPage


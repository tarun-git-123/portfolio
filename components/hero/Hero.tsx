"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="py-28">

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-bold mb-6"
      >
        Hi, I'm Tarun 👋
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-lg max-w-2xl mb-8"
      >
        Full-stack developer specializing in Laravel, Next.js and scalable web applications.  
        I build modern, performant and user-friendly digital products.
      </motion.p>

      <motion.div
        className="flex gap-4 mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Link
          href="/projects"
          className="bg-white text-black px-6 py-3 rounded-lg font-medium"
        >
          View Projects
        </Link>

        <Link
          href="/contact"
          className="border border-gray-700 px-6 py-3 rounded-lg"
        >
          Contact Me
        </Link>
      </motion.div>

      <motion.div
        className="flex gap-6 text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <a href="#">
          <Github size={22} />
        </a>

        <a href="#">
          <Linkedin size={22} />
        </a>

        <a href="#">
          <Mail size={22} />
        </a>
      </motion.div>

    </section>
  )
}
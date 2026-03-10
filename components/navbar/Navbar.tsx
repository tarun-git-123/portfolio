"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        
        <h1 className="text-xl font-bold">
          Tarun.dev
        </h1>

        <div className="flex gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/contact">Contact</Link>
        </div>

      </div>
    </nav>
  )
}
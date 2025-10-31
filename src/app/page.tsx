/* eslint-disable @next/next/no-img-element */
"use client"

import { useState } from "react"
import { FaWhatsapp, FaGithub, FaFacebook } from "react-icons/fa"

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div
      className={`${
        darkMode
          ? "bg-linear-to-r from-gray-900 via-purple-900 to-black text-white"
          : "bg-linear-to-r from-pink-100 via-blue-100 to-green-100 text-gray-900"
      } min-h-screen transition-colors duration-500`}
    >
      {/* 🌐 Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 shadow-lg bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-white rounded-b-2xl">
        {/* Left: Profile Picture */}
        <div className="flex items-center gap-2">
          <img
            src="/iramlali.jpg" // 👈 apni image yahan daalein (public/profile.jpg)
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-white"
          />
        </div>

        {/* Center: Name */}
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wide">
          <span className="bg-linear-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
            Iram Shehzadi
          </span>
        </h1>

        {/* Right: Nav Links */}
        <ul className="flex gap-6 text-sm md:text-base font-medium">
          <li><a href="#home" className="hover:text-yellow-300 transition">Home</a></li>
          <li><a href="#about" className="hover:text-green-300 transition">About</a></li>
          <li><a href="#projects" className="hover:text-pink-300 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-300 transition">Contact</a></li>
        </ul>
      </nav>

      {/* 🏠 Home Section */}
      <section id="home" className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h2 className="text-4xl font-extrabold mb-4 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Welcome to My Colorful Portfolio
        </h2>
        <p className="text-lg max-w-2xl mb-8">
          I’m <span className="font-semibold text-blue-600 dark:text-pink-400">Iram Shehzadi</span>,  
          a creative frontend developer who builds vibrant, user-friendly, and modern web designs.
        </p>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform"
        >
          {darkMode ? "Light Mode 🌞" : "Dark Mode 🌙"}
        </button>
      </section>

      {/* 👩‍💻 About Section */}
      <section id="about" className="py-20 px-8 bg-linear-to-r from-green-100 via-yellow-100 to-pink-100 dark:from-gray-800 dark:via-gray-900 dark:to-black text-center rounded-2xl mx-4 my-8 shadow-lg">
        <h2 className="text-3xl font-bold mb-6 bg-linear-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
          About Me
        </h2>
        <p className="max-w-3xl mx-auto text-lg">
          I’m passionate about combining technology and creativity. I craft modern, responsive, 
          and eye-catching web experiences using Next.js, React, and Tailwind CSS.
        </p>
      </section>

      {/* 💼 Projects Section */}
      <section id="projects" className="py-20 px-8 text-center bg-linear-to-r from-blue-100 via-pink-100 to-green-100 dark:from-gray-900 dark:via-purple-900 dark:to-black rounded-2xl mx-4 my-8 shadow-lg">
        <h2 className="text-3xl font-bold mb-10 bg-linear-to-r from-yellow-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2 text-purple-600 dark:text-pink-400">Portfolio Website</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              A personal portfolio showcasing design and development skills using Next.js & Tailwind.
            </p>
            <a href="#" className="text-blue-600 dark:text-yellow-400 hover:underline">View Project</a>
          </div>

          {/* Project 2 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2 text-purple-600 dark:text-pink-400">E-Commerce UI</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              A colorful, responsive e-commerce design built with modern UI/UX trends.
            </p>
            <a href="#" className="text-blue-600 dark:text-yellow-400 hover:underline">View Project</a>
          </div>

          {/* Project 3 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2 text-purple-600 dark:text-pink-400">Chat App</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              A real-time chat app featuring modern animations and dark mode support.
            </p>
            <a href="#" className="text-blue-600 dark:text-yellow-400 hover:underline">View Project</a>
          </div>
        </div>
      </section>

      {/* 📩 Contact Section */}
      <section id="contact" className="py-20 px-8 text-center bg-linear-to-r from-purple-100 via-pink-100 to-blue-100 dark:from-gray-900 dark:via-purple-900 dark:to-black rounded-2xl mx-4 my-8 shadow-lg">
        <h2 className="text-3xl font-bold mb-6 bg-linear-to-r from-yellow-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
          Contact Me
        </h2>
        <p className="text-lg mb-4">Let’s bring your ideas to life with code & creativity 💡</p>
        <a
          href="mailto:yourname@example.com"
          className="inline-block bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform"
        >
          iramlali727@gmail.com
        </a>
      </section>

      {/* ⚙️ Footer */}
      <footer className="flex flex-col items-center justify-center gap-4 text-center py-6 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-t-2xl">
        <div className="flex gap-6 text-2xl">
          <a href="03153771949" target="_blank" rel="noopener noreferrer" className="hover:text-green-300">
            <FaWhatsapp />
          </a>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
            <FaGithub />
          </a>
          <a href="https://web.facebook.com/share/p/1CzavzV9Q4/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300">
            <FaFacebook />
          </a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Iram Shehzadi — All Rights Reserved.</p>
      </footer>
    </div>
  )
}

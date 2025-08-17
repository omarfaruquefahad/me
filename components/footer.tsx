"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/aoffahad", label: "GitHub" },
    { icon: Linkedin, href: "https://bd.linkedin.com/in/aoffahad", label: "LinkedIn" },
    { icon: Mail, href: "mailto:aoffahad@gmail.com", label: "Email" },
  ]

  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center space-y-6"
        >
          <div className="text-2xl font-bold text-orange-500">aoffahad</div>

          <div className="flex space-x-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-muted hover:bg-orange-500 rounded-full flex items-center justify-center transition-colors group"
              >
                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-white" />
              </motion.a>
            ))}
          </div>

          <div className="text-center text-muted-foreground">
            <p className="flex items-center justify-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500" /> by Omar Faruque Fahad
            </p>
            <p className="mt-2">&copy; 2025 All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

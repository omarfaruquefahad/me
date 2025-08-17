"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

export default function Projects() {
  const projects = [
    {
      title: "Testiphy",
      description:
        "A cross-platform mobile app for conducting and managing live exams, quizzes, and assessments. Features real-time leaderboard updates, OMR-based submissions, and performance analytics.",
      image: "/images/projects/testiphy-logo.webp",
      technologies: ["Flutter", "Dart", "Real-time Database", "AI based OMR Integration"],
      period: "April 2025",
      featured: true,
      liveUrl: "https://play.google.com/store/apps/details?id=com.testiphy.app&hl=en",
    },
    {
      title: "M2M Vehicle Tracking System",
      description:
        "Real-time vehicle tracking and fleet management solution with live monitoring, customizable dashboard, and advanced analytics using SOLID principles and Riverpod.",
      image: "/images/projects/m2m-logo.png",
      technologies: ["Flutter", "Riverpod", "Maps Integration", "Real-time Tracking"],
      period: "May 2023 - January 2025",
      featured: true,
      liveUrl: "https://play.google.com/store/apps/details?id=com.m2mbd.vts&hl=en",
    },
    {
      title: "Nexdecade Vehicle Tracking",
      description:
        "Cross-platform mobile app for real-time vehicle tracking, fleet management, and logistics monitoring with interactive map features and comprehensive reporting.",
      image: "/images/projects/nexdecade-logo.png",
      technologies: ["Flutter", "Riverpod", "Interactive Maps", "Analytics"],
      period: "May 2023 - January 2025",
      featured: false,
      liveUrl: "https://play.google.com/store/search?q=Nexdecade&c=apps&hl=en",
    },
    {
      title: "Vehicle Management System",
      description:
        "Flutter-based mobile app for streamlining vehicle requests, maintenance tracking, and expense management with centralized dashboard and BloC state management.",
      image: "/placeholder.svg?height=200&width=300",
      technologies: ["Flutter", "BloC", "SOLID Principles", "Admin Dashboard"],
      period: "May 2023 - January 2025",
      featured: false,
    },
    {
      title: "BMI Calculator",
      description:
        "Simple and intuitive BMI Calculator app for both males and females with clean interface and accurate calculations using Material Design principles.",
      image: "/images/projects/bmi-logo.png",
      technologies: ["Flutter", "Dart", "Material Design"],
      period: "August 2022",
      featured: false,
    },
    {
      title: "GP VTS",
      description:
        "Real-time vehicle tracking and fleet management solution with live monitoring, customizable dashboard, and advanced analytics using SOLID principles and Riverpod.",
      image: "/images/projects/gp-vts-logo.webp",
      technologies: ["Flutter", "Material Design", "Card UI"],
      period: "October 2021",
      featured: false,
      liveUrl: "https://play.google.com/store/apps/details?id=com.grameenphone.vts&hl=en",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Featured <span className="text-orange-500">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A showcase of mobile applications I've built using Flutter and Swift
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={project.featured ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <Card className="h-full overflow-hidden border-border/50 hover:border-orange-500/50 transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden bg-white flex items-center justify-center">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={120}
                    height={120}
                    className="object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                    {project.featured && (
                      <span className="px-2 py-1 bg-orange-500 text-white text-xs rounded-full">Featured</span>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="text-sm text-orange-500 font-medium mb-4">{project.period}</div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {project.liveUrl ? (
                      <Button
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-white flex-1"
                        onClick={() => window.open(project.liveUrl, "_blank")}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    ) : (
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white flex-1" disabled>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Coming Soon
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="border-muted-foreground bg-transparent">
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin, Building2 } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      title: "Software Engineer",
      company: "RubizCode",
      location: "Dhaka, Bangladesh",
      period: "April 2025 - Present",
      duration: "4 months",
      description:
        "Currently working as a Software Engineer, focusing on mobile application development and cross-platform solutions using Flutter.",
      current: true,
    },
    {
      title: "Junior Software Engineer",
      company: "Nexdecade Technology Pvt. Ltd.",
      location: "Dhaka, Bangladesh",
      period: "May 2023 - January 2025",
      duration: "1 year 9 months",
      description:
        "Developed multiple vehicle tracking systems and fleet management solutions. Applied SOLID principles and used Riverpod for state management.",
      current: false,
    },
    {
      title: "Junior Software Developer",
      company: "Dynamic Megasoft Limited",
      location: "California, United States",
      period: "February 2023 - May 2023",
      duration: "4 months",
      description:
        "Collaborated with international teams to create innovative mobile solutions. Gained experience in cross-cultural development practices.",
      current: false,
    },
    {
      title: "Campus Ambassador Journalist",
      company: "Comillar Kagoj",
      location: "Cumilla, Bangladesh",
      period: "June 2019 - June 2023",
      duration: "5+ years",
      description:
        "Developed strong communication skills through journalism and news writing, enhancing ability to understand user needs and communicate effectively.",
      current: false,
    },
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Work <span className="text-orange-500">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My professional journey and career progression
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card className="border-border/50 hover:border-orange-500/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                        {exp.current && (
                          <span className="px-2 py-1 bg-orange-500 text-white text-xs rounded-full">Current</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-orange-500 font-medium">
                        <Building2 className="w-4 h-4" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1 mt-4 lg:mt-0">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-3">{exp.description}</p>
                  <div>
                    <span className="inline-block px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                      {exp.duration}
                    </span>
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

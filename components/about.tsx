"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Briefcase, Users, Code } from "lucide-react"

export default function About() {
  const features = [
    {
      icon: Code,
      title: "Mobile Development",
      description: "3+ years of Flutter & Swift expertise",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Briefcase,
      title: "Professional Experience",
      description: "Worked with multiple tech companies",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Strong communication and teamwork skills",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Sc. in Computer Science & Engineering",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            About <span className="text-orange-500">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A passionate software engineer with expertise in mobile development and a unique background in journalism
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate and experienced Android and iOS app developer with over 3 years of expertise in
              cross-platform mobile development using Flutter and Swift. I specialize in building high-quality,
              scalable, and user-friendly mobile applications.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My background in journalism and media communication enhances my ability to understand user needs and
              communicate effectively across teams, bringing a unique perspective to software development.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am committed to continuous learning, innovation, and delivering excellence in every project I undertake.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="h-full border-border/50 hover:border-orange-500/50 transition-colors">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

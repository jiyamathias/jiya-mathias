"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Terminal,
  Database,
  Server,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Activity,
  Cpu,
  Network,
} from "lucide-react"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero")
  const [systemMetrics, setSystemMetrics] = useState({
    uptime: "99.9%",
    requests: "2.4M",
    latency: "12ms",
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics({
        uptime: `${(99.8 + Math.random() * 0.2).toFixed(1)}%`,
        requests: `${(2.4 + Math.random() * 0.6).toFixed(1)}M`,
        latency: `${Math.floor(10 + Math.random() * 8)}ms`,
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const architectureNodes = [
    { id: "api", label: "API Gateway", x: 20, y: 30, type: "gateway" },
    { id: "auth", label: "Auth Service", x: 50, y: 20, type: "service" },
    { id: "db", label: "Database", x: 80, y: 40, type: "database" },
    { id: "cache", label: "Redis Cache", x: 50, y: 60, type: "cache" },
    { id: "queue", label: "Message Queue", x: 20, y: 70, type: "queue" },
  ]

  const projects = [
    {
      title: "Distributed Payment Engine",
      description: "High-throughput payment processing system handling $550M+ in transactions",
      architecture: ["Go", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
      metrics: { throughput: "10K TPS", uptime: "99.99%", latency: "50ms" },
      type: "financial",
    },
    {
      title: "Real-time Communication Hub",
      description: "Slack bot with threaded messaging, FCM notifications, and webhook integrations",
      architecture: ["Golang", "WebSockets", "FCM", "AWS Lambda"],
      metrics: { messages: "1M+/day", users: "50K+", response: "100ms" },
      type: "communication",
    },
    {
      title: "WhatsApp Commerce Platform",
      description: "Automated ordering system with payment integration and order tracking",
      architecture: ["Go", "PostgreSQL", "Twilio API", "Stripe"],
      metrics: { orders: "100K+", conversion: "85%", automation: "95%" },
      type: "commerce",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/5" />

        {/* Circuit board pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
          <defs>
            <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0 10 L 20 10 M 10 0 L 10 20" stroke="currentColor" strokeWidth="0.5" fill="none" />
              <circle cx="10" cy="10" r="1" fill="currentColor" className="circuit-pulse" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>

        {/* Data streams */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent data-stream"
            style={{
              top: `${20 + i * 15}%`,
              width: "200px",
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                    <Terminal className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="font-mono text-lg font-bold">mathias.dev</span>
                </div>

                {/* System metrics */}
                <div className="hidden md:flex items-center gap-4 ml-8 text-xs font-mono">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span>UPTIME {systemMetrics.uptime}</span>
                  </div>
                  <div className="text-muted-foreground">|</div>
                  <div>REQ/S {systemMetrics.requests}</div>
                  <div className="text-muted-foreground">|</div>
                  <div>LAT {systemMetrics.latency}</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-6 text-sm">
                  <button className="hover:text-primary transition-colors"
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    PROJECTS
                  </button>
                </div>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90"
                  onClick={() =>
                    window.open(
                      "mailto:mathias@jiyamathias.com?subject=Let's Connect - Backend Engineering Opportunity",
                      "_blank",
                    )
                  }
                >
                  CONNECT
                </Button>
              </div>
            </div>
          </div>
        </nav>

        <section className="pt-32 pb-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="font-mono text-sm text-muted-foreground mb-4">$ whoami</div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white drop-shadow-lg">
                  Mathias Jiya
                </h1>
                <div className="font-mono text-base sm:text-lg text-primary mb-6">
                  Software Engineer | Golang Specialist
                </div>
                <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
                  I build high-performance backend systems and APIs using Go. Specializing in scalable microservices,
                  distributed systems, and robust data infrastructure that powers modern applications.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => {
                      // Create a temporary link to download CV
                      const link = document.createElement("a")
                      link.href = "/mathias-jiya-cv.pdf" // You'll need to add this file to your public folder
                      link.download = "Mathias-Jiya-Backend-Engineer-CV.pdf"
                      document.body.appendChild(link)
                      link.click()
                      document.body.removeChild(link)
                    }}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                  {/* <Button
                    variant="outline"
                    size="lg"
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Architecture
                  </Button> */}
                </div>

                {/* Contact links */}
                <div className="flex items-center gap-6">
                  <a
                    href="https://github.com/jiyamathias"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/jiyamathias"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:mathias@jiyamathias.com?subject=Backend Engineering Inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
              >
                <Card className="bg-card/30 backdrop-blur-md border-border/30 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative h-80 sm:h-96">
                      <div className="absolute inset-0 p-4 sm:p-6">
                        {/* Central Hub */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <motion.div
                            className="w-20 h-20 bg-gradient-to-br from-primary/50 to-accent/70 rounded-full border-2 border-primary/70 flex items-center justify-center backdrop-blur-sm shadow-2xl"
                            animate={{
                              scale: [1, 1.05, 1],
                              boxShadow: [
                                "0 0 20px 5px rgba(34, 197, 94, 0.3)",
                                "0 0 40px 15px rgba(34, 197, 94, 0.2)",
                                "0 0 20px 5px rgba(34, 197, 94, 0.3)",
                              ],
                            }}
                            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                          >
                            <Server className="w-10 h-10 text-primary" />
                          </motion.div>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 text-sm font-mono text-primary font-bold text-center whitespace-nowrap">
                            BACKEND HUB
                          </div>
                        </div>

                        {/* Hexagonal Grid Background */}
                        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
                          <defs>
                            <pattern id="hexGrid" x="0" y="0" width="10" height="8.66" patternUnits="userSpaceOnUse">
                              <path
                                d="M 5 0 L 8.66 2.5 L 8.66 6.16 L 5 8.66 L 1.34 6.16 L 1.34 2.5 Z"
                                stroke="currentColor"
                                strokeWidth="0.3"
                                fill="none"
                                className="text-primary/30"
                              />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#hexGrid)" />
                        </svg>

                        {/* Connection Lines - Circular arrangement */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                          <defs>
                            <linearGradient id="connectionGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="currentColor" className="text-primary/70" />
                              <stop offset="50%" stopColor="currentColor" className="text-accent/50" />
                              <stop offset="100%" stopColor="currentColor" className="text-primary/30" />
                            </linearGradient>
                            <filter id="glow">
                              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                              <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                              </feMerge>
                            </filter>
                          </defs>
                        </svg>

                        {/* Energy Flow Particles - Enhanced */}
                        {[...Array(15)].map((_, i) => {
                          const positions = [
                            { x: 0, y: -100 }, // API Gateway
                            { x: 84, y: -60 }, // Load Balancer
                            { x: 84, y: 60 }, // Database Cluster
                            { x: -84, y: 60 }, // Redis Cache
                            { x: -84, y: -60 }, // Message Queue
                          ]
                          const targetPos = positions[i % 5]

                          return (
                            <motion.div
                              key={`energy-${i}`}
                              className="absolute w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full shadow-lg"
                              style={{ left: "50%", top: "50%", filter: "drop-shadow(0 0 4px currentColor)" }}
                              animate={{
                                x: [0, targetPos.x],
                                y: [0, targetPos.y],
                                scale: [0, 1, 1.5, 0.8, 0],
                                opacity: [0, 1, 1, 1, 0],
                              }}
                              transition={{
                                duration: 3,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeOut",
                                delay: i * 0.2,
                              }}
                            />
                          )
                        })}

                        {/* API Gateway - Top */}
                        <motion.div
                          className="absolute top-6 left-1/2 transform -translate-x-1/2"
                          initial={{ opacity: 0, y: -20 }}
                          animate={{
                            opacity: 1,
                            y: [0, -3, 0],
                            scale: [1, 1.02, 1],
                          }}
                          transition={{
                            opacity: { delay: 2, duration: 0.5 },
                            y: { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                            scale: { duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 },
                          }}
                        >
                          <motion.div
                            className="w-16 h-16 bg-gradient-to-br from-blue-500/40 to-blue-600/60 rounded-2xl border-2 border-blue-500/50 flex flex-col items-center justify-center backdrop-blur-sm shadow-xl"
                            animate={{
                              boxShadow: [
                                "0 0 15px 3px rgba(59, 130, 246, 0.3)",
                                "0 0 25px 8px rgba(59, 130, 246, 0.2)",
                                "0 0 15px 3px rgba(59, 130, 246, 0.3)",
                              ],
                            }}
                            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
                          >
                            <Server className="w-6 h-6 text-blue-300 mb-1" />
                            <div className="text-xs font-mono text-blue-300 font-bold text-center leading-tight">
                              <div>API</div>
                              <div>GATEWAY</div>
                            </div>
                          </motion.div>
                        </motion.div>

                        {/* Load Balancer - Top Right */}
                        <motion.div
                          className="absolute top-12 right-8"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{
                            opacity: 1,
                            x: [0, 2, 0],
                            rotate: [0, 1, -1, 0],
                          }}
                          transition={{
                            opacity: { delay: 2.5, duration: 0.5 },
                            x: { duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                            rotate: { duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 },
                          }}
                        >
                          <motion.div
                            className="w-14 h-14 bg-gradient-to-br from-green-500/40 to-green-600/60 rounded-xl border-2 border-green-500/50 flex flex-col items-center justify-center backdrop-blur-sm shadow-xl"
                            animate={{
                              boxShadow: [
                                "0 0 12px 2px rgba(34, 197, 94, 0.3)",
                                "0 0 20px 6px rgba(34, 197, 94, 0.2)",
                                "0 0 12px 2px rgba(34, 197, 94, 0.3)",
                              ],
                            }}
                            transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY, delay: 2.5 }}
                          >
                            <Network className="w-5 h-5 text-green-300 mb-1" />
                            <div className="text-xs font-mono text-green-300 font-bold text-center leading-tight">
                              <div>LOAD</div>
                              <div>BAL</div>
                            </div>
                          </motion.div>
                        </motion.div>

                        {/* Database Cluster - Bottom Right */}
                        <motion.div
                          className="absolute bottom-12 right-8"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{
                            opacity: 1,
                            x: [0, 2, 0],
                            rotateY: [0, 5, -5, 0],
                          }}
                          transition={{
                            opacity: { delay: 3, duration: 0.5 },
                            x: { duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                            rotateY: { duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                          }}
                        >
                          <motion.div
                            className="w-14 h-14 bg-gradient-to-br from-purple-500/40 to-purple-600/60 rounded-xl border-2 border-purple-500/50 flex flex-col items-center justify-center backdrop-blur-sm shadow-xl"
                            animate={{
                              boxShadow: [
                                "0 0 14px 3px rgba(147, 51, 234, 0.3)",
                                "0 0 22px 7px rgba(147, 51, 234, 0.2)",
                                "0 0 14px 3px rgba(147, 51, 234, 0.3)",
                              ],
                            }}
                            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 3 }}
                          >
                            <Database className="w-5 h-5 text-purple-300 mb-1" />
                            <div className="text-xs font-mono text-purple-300 font-bold text-center leading-tight">
                              <div>DATABASE</div>
                              <div>CLUSTER</div>
                            </div>
                          </motion.div>
                        </motion.div>

                        {/* Redis Cache - Bottom Left */}
                        <motion.div
                          className="absolute bottom-12 left-8"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: 1,
                            x: [0, -2, 0],
                            scale: [1, 1.03, 1],
                          }}
                          transition={{
                            opacity: { delay: 3.5, duration: 0.5 },
                            x: { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                            scale: { duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1.5 },
                          }}
                        >
                          <motion.div
                            className="w-14 h-14 bg-gradient-to-br from-red-500/40 to-red-600/60 rounded-xl border-2 border-red-500/50 flex flex-col items-center justify-center backdrop-blur-sm shadow-xl"
                            animate={{
                              boxShadow: [
                                "0 0 13px 2px rgba(239, 68, 68, 0.3)",
                                "0 0 19px 5px rgba(239, 68, 68, 0.2)",
                                "0 0 13px 2px rgba(239, 68, 68, 0.3)",
                              ],
                            }}
                            transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, delay: 3.5 }}
                          >
                            <Activity className="w-5 h-5 text-red-300 mb-1" />
                            <div className="text-xs font-mono text-red-300 font-bold text-center leading-tight">
                              <div>REDIS</div>
                              <div>CACHE</div>
                            </div>
                          </motion.div>
                        </motion.div>

                        {/* Message Queue - Top Left */}
                        <motion.div
                          className="absolute top-12 left-8"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: 1,
                            x: [0, -2, 0],
                            y: [0, 2, 0],
                          }}
                          transition={{
                            opacity: { delay: 4, duration: 0.5 },
                            x: { duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                            y: { duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 },
                          }}
                        >
                          <motion.div
                            className="w-14 h-14 bg-gradient-to-br from-yellow-500/40 to-yellow-600/60 rounded-xl border-2 border-yellow-500/50 flex flex-col items-center justify-center backdrop-blur-sm shadow-xl"
                            animate={{
                              boxShadow: [
                                "0 0 12px 2px rgba(234, 179, 8, 0.3)",
                                "0 0 18px 4px rgba(234, 179, 8, 0.2)",
                                "0 0 12px 2px rgba(234, 179, 8, 0.3)",
                              ],
                            }}
                            transition={{ duration: 3.8, repeat: Number.POSITIVE_INFINITY, delay: 4 }}
                          >
                            <div className="flex items-center justify-center mb-1">
                              <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full mr-1 animate-pulse"></div>
                              <div
                                className="w-1.5 h-1.5 bg-yellow-300 rounded-full mr-1 animate-pulse"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                              <div
                                className="w-1.5 h-1.5 bg-yellow-300 rounded-full animate-pulse"
                                style={{ animationDelay: "0.4s" }}
                              ></div>
                            </div>
                            <div className="text-xs font-mono text-yellow-300 font-bold text-center leading-tight">
                              <div>MESSAGE</div>
                              <div>QUEUE</div>
                            </div>
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Status indicators - Improved positioning */}
                      <div className="absolute top-2 left-2 right-2 z-20">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="font-mono text-xs text-primary bg-background/95 px-3 py-1.5 rounded-full border border-primary/40 backdrop-blur-sm shadow-lg">
                            <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse mr-2"></span>
                            BACKEND SYSTEMS
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="font-mono text-xs text-green-400 bg-background/95 px-2.5 py-1 rounded border border-green-400/40 shadow-lg backdrop-blur-sm">
                              5 NODES
                            </div>
                            <div className="font-mono text-xs text-blue-400 bg-background/95 px-2.5 py-1 rounded border border-blue-400/40 shadow-lg backdrop-blur-sm">
                              GOLANG
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Backend Solutions</h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                Production-grade software systems built with Go
              </p>
            </div>

            <div className="grid gap-6 sm:gap-8">
              {projects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                >
                  <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                    <CardContent className="p-6 sm:p-8">
                      <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
                        <div className="lg:col-span-2">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                            <h3 className="text-xl sm:text-2xl font-bold">{project.title}</h3>
                          </div>
                          <p className="text-muted-foreground mb-6 text-base sm:text-lg leading-relaxed">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {project.architecture.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 bg-secondary/50 border border-border rounded-full text-sm font-mono"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-mono text-sm text-muted-foreground uppercase tracking-wider">
                            Performance Metrics
                          </h4>
                          {Object.entries(project.metrics).map(([key, value]) => (
                            <div key={key} className="flex justify-between items-center">
                              <span className="text-sm capitalize">{key}:</span>
                              <span className="font-mono text-primary font-bold">{value}</span>
                            </div>
                          ))}

                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full mt-4 bg-transparent"
                            onClick={() => {
                              // You can customize this to show more details or navigate to project pages
                              alert(`${project.title} - Full technical details coming soon!`)
                            }}
                          >
                            <Activity className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-6 sm:p-8">
                <div className="font-mono">
                  <div className="text-primary mb-4">$ cat contact.txt</div>
                  <div className="space-y-2 text-muted-foreground">
                    <div>Ready to build something that scales?</div>
                    <div>Let's architect your next system together.</div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90"
                      onClick={() =>
                        window.open(
                          "mailto:mathias@jiyamathias.com?subject=Backend Engineering Project Discussion&body=Hi Mathias,%0D%0A%0D%0AI'd like to discuss a backend engineering opportunity with you.%0D%0A%0D%0ABest regards",
                          "_blank",
                        )
                      }
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">mathias@jiyamathias.com</span>
                      <span className="sm:hidden">Send An Email</span>
                    </Button>
                    {/* <Button
                      variant="outline"
                      size="lg"
                      onClick={() => window.open("https://calendly.com/mathias-jiya/technical-discussion", "_blank")}
                    >
                      <Cpu className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">Schedule Technical Discussion</span>
                      <span className="sm:hidden">Schedule Call</span>
                    </Button> */}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}

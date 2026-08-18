import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

// ✅ Use direct string paths for images in /public folder
// No import needed – just reference the file path
const claimscope = '/claim.jpeg';
const hadms = '/hadms.jpeg';
const swoichha = '/swoichha.jpeg';
const urban = '/urban.jpeg';
const greenbacks = '/green.jpeg';
const hotel = '/ok.webp';

import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"
import { SkillBadge } from "@/components/skill-badge"
import { Timeline } from "@/components/timeline"
import { ContactForm } from "@/components/contact-form"
import { CreativeHero } from "@/components/creative-hero"
import { FloatingNav } from "@/components/floating-nav"
import { MouseFollower } from "@/components/mouse-follower"
import { ScrollProgress } from "@/components/scroll-progress"
import { SectionHeading } from "@/components/section-heading"
import { GlassmorphicCard } from "@/components/glassmorphic-card"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white overflow-hidden">
      <MouseFollower />
      <ScrollProgress />
      <FloatingNav />

      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <div className="relative px-3 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4 mt-4">
                <span className="relative z-10">Software Engineer & Creative Developer</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block">Hi, I'm</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                Ananda chanda
              </span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-[600px]">
              I craft exceptional digital experiences with code, creativity, and a passion for innovation.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="relative overflow-hidden group bg-gradient-to-r from-purple-500 to-pink-500 border-0">
                <span className="relative z-10 flex items-center">
                  View Projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </Button>
              <Button
                variant="outline"
                className="border-zinc-700 text-pink-500 hover:text-pink-700 hover:border-zinc-500"
              >
                Contact Me
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href="https://github.com/ananda-chanda" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </Link>
              <Link href="https://www.linkedin.com/in/anandachanda/" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </Link>             
              <Link href="mailto:anandachanda08@gmail.com">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <CreativeHero />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center items-start p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* ===================== ABOUT SECTION ===================== */}
      <section id="about" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="About Me" subtitle="My background and journey" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl opacity-70"></div>
              <div className="relative aspect-square rounded-xl overflow-hidden border border-zinc-800">
                <img
                  src="/anand.webp"   // Make sure this file exists in public/
                  alt="Ananda Chanda"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-medium">Available for work</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <GlassmorphicCard>
                <p className="text-lg text-zinc-300">
                  I'm a passionate Full Stack Developer with over 2 years of experience
                  building scalable web applications, enterprise SaaS platforms, and
                  responsive user interfaces. I specialize in React.js, Next.js, Node.js,
                  Express.js, and modern frontend technologies, creating high-performance
                  and user-friendly digital experiences.
                </p>

                <p className="text-lg text-zinc-300 mt-4">
                  Currently, I work on enterprise-grade applications, including
                  ClaimScope Consulting's AI-powered documentation platform and the HADMS
                  (Humanitarian Aid Management System). My expertise includes frontend
                  architecture, REST API integration, authentication, RBAC, responsive UI
                  development, and performance optimization.
                </p>

                <p className="text-lg text-zinc-300 mt-4">
                  I enjoy solving complex technical challenges, learning new technologies,
                  and continuously improving my skills. I'm passionate about writing clean,
                  maintainable code and delivering software that provides real business
                  value.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Name</div>
                    <div className="font-medium">Ananda Chanda</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-medium">anandachanda08@gmail.com</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Location</div>
                    <div className="font-medium">Bhubaneswar, Odisha, India</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Experience</div>
                    <div className="font-medium">2+ Years</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Role</div>
                    <div className="font-medium">Full Stack Developer</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Availability</div>
                    <div className="font-medium text-green-500">
                      Open to Full-Time Opportunities
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button className="bg-zinc-800 hover:bg-zinc-700 text-white">
                    Download Resume
                  </Button>
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SKILLS SECTION ===================== */}
      <section id="skills" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading
            title="My Skills"
            subtitle="Technologies and tools I use to build modern web applications"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">
            <SkillBadge name="JavaScript" level={95} />
            <SkillBadge name="TypeScript" level={90} />
            <SkillBadge name="React.js" level={95} />
            <SkillBadge name="Next.js" level={92} />
            <SkillBadge name="Node.js" level={88} />
            <SkillBadge name="Express.js" level={85} />
            <SkillBadge name="HTML5" level={98} />
            <SkillBadge name="CSS3" level={95} />
            <SkillBadge name="Tailwind CSS" level={95} />
            <SkillBadge name="Redux Toolkit" level={90} />
            <SkillBadge name="ShadCN UI" level={88} />
            <SkillBadge name="Material UI" level={88} />
            <SkillBadge name="Bootstrap" level={90} />
            <SkillBadge name="MongoDB" level={82} />
            <SkillBadge name="MySQL" level={85} />
            <SkillBadge name="REST API" level={92} />
            <SkillBadge name="Git & GitHub" level={90} />
            <SkillBadge name="Axios" level={92} />
            <SkillBadge name="React Hook Form" level={88} />
            <SkillBadge name="Zod" level={85} />
            <SkillBadge name="JWT Authentication" level={85} />
            <SkillBadge name="Framer Motion" level={82} />
            <SkillBadge name="Docker" level={75} />
            <SkillBadge name="AWS (Basics)" level={70} />
          </div>
        </div>
      </section>

      {/* ===================== PROJECTS SECTION ===================== */}
      <section id="projects" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading
            title="Featured Projects"
            subtitle="Real-world applications I've designed and developed"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            {/* ✅ All images now use string paths */}
            <ProjectCard
              title="ClaimScope Consulting"
              description="Enterprise documentation governance platform featuring AI-powered workflows, CMS management, role-based access control, secure authentication, and responsive dashboards."
              tags={["React.js", "Next.js", "Tailwind CSS", "Node.js", "MySQL"]}
              image={claimscope}
              demoUrl="http://staging.claimscopeconsulting.com/assessment"
              repoUrl="https://github.com/ananda-chanda"
            />

            <ProjectCard
              title="Aid Management System (HADMS)"
              description="A full-stack humanitarian aid management platform with beneficiary management, dashboard analytics, RBAC, authentication, and reporting."
              tags={["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"]}
              image={hadms}
              demoUrl="https://hadms.org"
              repoUrl="https://github.com/ananda-chanda"
            />

            <ProjectCard
              title="Greenbacks Microservices"
              description="A scalable microservices-based financial platform built with secure REST APIs and modular architecture."
              tags={["Node.js", "Express.js", "MongoDB", "REST API"]}
              image={greenbacks}
              demoUrl="https://greenbacksmicroservices.com"
              repoUrl="https://github.com/ananda-chanda"
            />

            <ProjectCard
              title="Urban Tyohar"
              description="An event and festival booking platform with online payments, responsive design, and seamless user experience."
              tags={["React.js", "Tailwind CSS", "JavaScript", "Razorpay"]}
              image={urban}
              demoUrl="https://urbantyohar.com"
              repoUrl="https://github.com/ananda-chanda"
            />

            <ProjectCard
              title="Swoichha"
              description="A social impact platform connecting donors, volunteers, and NGOs through a modern web application."
              tags={["React.js", "JavaScript", "CSS3", "REST API"]}
              image={swoichha}
              demoUrl="https://swoichha.com"
              repoUrl="https://github.com/ananda-chanda"
            />

               <ProjectCard
              title="Hotel Management System"
              description="A Java-based desktop application for hotel booking, customer management, room allocation, and billing."
              tags={["Java", "Swing", "MySQL"]}
              image={hotel}
              demoUrl="#"
              repoUrl="https://github.com/ananda-chanda"
            />

            {/* Placeholder images – replace with your own */}
            <ProjectCard
              title="Weather App"
              description="A responsive weather forecasting application with real-time weather updates and location-based search."
              tags={["React.js", "Material UI", "Weather API", "CSS3"]}
              image="/placeholder.svg?height=400&width=600"
              demoUrl="#"
              repoUrl="https://github.com/ananda-chanda"
            />

            <ProjectCard
              title="Todo Application"
              description="A React task management application using Context API and Local Storage for persistent task management."
              tags={["React.js", "Context API", "JavaScript"]}
              image="/placeholder.svg?height=400&width=600"
              demoUrl="#"
              repoUrl="https://github.com/ananda-chanda"
            />

         

          </div>
        </div>
      </section>

      {/* ===================== EXPERIENCE SECTION ===================== */}
      <section id="experience" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Work Experience" subtitle="My professional journey" />

          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* ===================== CONTACT SECTION ===================== */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Get In Touch" subtitle="Let's work together" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <GlassmorphicCard>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-medium">anandachanda08@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Linkedin className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">LinkedIn</div>
                    <div className="font-medium">linkedin.com/in/ananda-chanda</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Github className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">GitHub</div>
                    <div className="font-medium">https://github.com/ananda-chanda</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800">
                <h4 className="text-lg font-medium mb-4">Current Status</h4>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span>Available for freelance work and full-time opportunities</span>
                </div>
              </div>
            </GlassmorphicCard>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="font-bold text-xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">Anand</span>
              <span className="text-white">AC</span>
            </Link>
            <p className="text-sm text-zinc-500 mt-2">
              © {new Date().getFullYear()} Anand Chanda. All rights reserved.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="https://github.com/ananda-chanda" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
            <Link href="https://www.linkedin.com/in/anandachanda/" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href="mailto:anandachanda08@gmail.com">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

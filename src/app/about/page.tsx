"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Snowflake, MapPin, Phone, Mail, Target, Eye, Wrench, Calendar, Users, Building } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bk-light via-bk-subtle to-primary-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fillRule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fillOpacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div> */}
        
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="flex justify-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-6">
                <Snowflake className="w-16 h-16 text-white" />
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-primary-100 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              About Us
            </motion.h1>
            
            <motion.h2 
              className="text-2xl lg:text-3xl font-semibold mb-4 text-primary-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              RCC - Rao Cooling Center
            </motion.h2>
            
            <motion.p 
              className="text-xl lg:text-2xl text-primary-100 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Complete Cooling Solutions — Repair, Sales & Service You Can Trust
            </motion.p>
          </motion.div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-bk-light to-transparent"></div>
      </section>

      {/* Owner/Leadership Section */}
      <section className="py-20 bg-gradient-to-br from-bk-light to-bk-subtle">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-tx-title mb-6">
              Leadership
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            className="max-w-6xl mx-auto"
            {...fadeInUp}
          >
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  {/* Owner Image */}
                  <div className="relative h-96 lg:h-auto bg-gradient-to-br from-primary-600 to-primary-800 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <img 
                      src="/placeholder.svg?height=600&width=500" 
                      alt="RAO Azhar Islam - Founder & Owner" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                      <h3 className="text-2xl font-bold text-white">RAO Azhar Islam</h3>
                      <p className="text-primary-200">Founder & Owner</p>
                    </div>
                  </div>
                  
                  {/* Owner Details */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="mb-8">
                      <h3 className="text-3xl font-bold text-tx-title mb-4">Meet Our Founder</h3>
                      <p className="text-lg text-tx-body leading-relaxed mb-6">
                        RAO Azhar Islam established RCC with a vision to provide exceptional cooling solutions 
                        to the community. With years of hands-on experience in the cooling industry, he has 
                        built RCC from the ground up into a trusted name in Punjab, Pakistan.
                      </p>
                      <p className="text-lg text-tx-body leading-relaxed mb-6">
                        His commitment to quality service, customer satisfaction, and technical excellence 
                        has been the cornerstone of RCC's success and growth over the years.
                      </p>
                    </div>

                    {/* Business Details */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-primary-700" />
                        </div>
                        <div>
                          <p className="font-semibold text-tx-heading">Business Est.</p>
                          <p className="text-tx-body">2010</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-primary-700" />
                        </div>
                        <div>
                          <p className="font-semibold text-tx-heading">Location</p>
                          <p className="text-tx-body">Punjab, Pakistan</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <Phone className="w-5 h-5 text-primary-700" />
                        </div>
                        <div>
                          <p className="font-semibold text-tx-heading">Contact</p>
                          <p className="text-tx-body">+923416508042</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <Mail className="w-5 h-5 text-primary-700" />
                        </div>
                        <div>
                          <p className="font-semibold text-tx-heading">Email</p>
                          <p className="text-tx-body">raocoolingcenter@gmail.com</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-gradient-to-r from-primary-50 to-primary-100">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-tx-title mb-6">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            className="max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div 
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl mb-12"
              variants={fadeInUp}
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-primary-800 mb-6">Company History</h3>
                  <p className="text-lg text-tx-body leading-relaxed mb-6">
                    RCC (Rao Cooling Center) was established with a vision to provide exceptional cooling solutions 
                    to customers across Punjab, Pakistan. What started as a small repair shop has grown into a 
                    comprehensive cooling solutions provider serving residential, commercial, and industrial clients.
                  </p>
                  <p className="text-lg text-tx-body leading-relaxed">
                    Our journey has been defined by our commitment to quality, reliability, and customer satisfaction. 
                    Over the years, we have built a reputation for excellence in the repair, maintenance, and sales 
                    of cooling appliances.
                  </p>
                </div>
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-64 h-64 bg-gradient-to-br from-primary-200 to-primary-100 rounded-full absolute -top-4 -right-4"></div>
                    <div className="w-64 h-64 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Calendar className="w-32 h-32 text-white/30" />
                      </div>
                      <div className="absolute bottom-0 w-full bg-black/30 p-4 text-center">
                        <p className="text-white font-bold">Est. 2010</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl"
              variants={fadeInUp}
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 flex justify-center">
                  <div className="relative">
                    <div className="w-64 h-64 bg-gradient-to-br from-primary-200 to-primary-100 rounded-full absolute -top-4 -left-4"></div>
                    <div className="w-64 h-64 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Wrench className="w-32 h-32 text-white/30" />
                      </div>
                      <div className="absolute bottom-0 w-full bg-black/30 p-4 text-center">
                        <p className="text-white font-bold">Our Expertise</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <h3 className="text-2xl font-bold text-primary-800 mb-6">What We Do</h3>
                  <p className="text-lg text-tx-body leading-relaxed mb-6">
                    RCC specializes in the repair, maintenance, buying, and selling of a wide range of cooling appliances. 
                    Our technical expertise covers all categories of air conditioners, refrigerators, deep freezers, 
                    chillers, water coolers, ice cone machines, water dispensers, and other cooling equipment.
                  </p>
                  <p className="text-lg text-tx-body leading-relaxed">
                    We pride ourselves on our ability to diagnose and fix complex cooling issues, provide preventive 
                    maintenance, and offer expert advice on the best cooling solutions for our customers' needs.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-bk-light to-bk-subtle">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-tx-title mb-6">
              Our Team
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full"></div>
            <p className="text-lg text-tx-body max-w-3xl mx-auto mt-6">
              Meet the dedicated professionals who make RCC a leader in cooling solutions
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {[
              {
                name: "Technical Manager",
                role: "Repair Specialist",
                description: "Leads our technical team with expertise in complex cooling system repairs"
              },
              {
                name: "Service Coordinator",
                role: "Customer Relations",
                description: "Ensures smooth scheduling and excellent customer experience"
              },
              {
                name: "Senior Technician",
                role: "Installation Expert",
                description: "Specializes in professional installation of all cooling systems"
              }
            ].map((member, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full bg-white/90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <Users className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-tx-title mb-2">{member.name}</h3>
                    <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                    <p className="text-tx-body">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 text-white relative overflow-hidden">
        {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fillRule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fillOpacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div> */}
        
        <div className="container mx-auto px-4 relative">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Our Vision & Mission
            </h2>
            <div className="w-24 h-1 bg-white/50 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-white/10 backdrop-blur-sm border-white/20 shadow-2xl">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">Our Vision</h3>
                  </div>
                  <p className="text-primary-100 leading-relaxed">
                    To be the leading cooling solutions provider known for quality, reliability, 
                    and customer-first service across all cooling appliance segments.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-white/10 backdrop-blur-sm border-white/20 shadow-2xl">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">Our Mission</h3>
                  </div>
                  <p className="text-primary-100 leading-relaxed">
                    To deliver prompt, professional, and affordable cooling repair and sales services, 
                    fostering long-term relationships with customers through trust and excellence.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
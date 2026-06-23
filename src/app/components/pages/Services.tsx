import { motion } from "motion/react";
import {
  Users,
  Briefcase,
  Target,
  ClipboardCheck,
  UserCheck,
  Building2,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

export default function Services() {
  const mainServices = [
    {
      icon: Users,
      title: "Labour Supply",
      description: "Comprehensive workforce solutions to meet your staffing needs",
      features: [
        "Skilled and unskilled workers",
        "Temporary and permanent placements",
        "Quick turnaround times",
        "Pre-screened candidates",
        "Flexible staffing solutions",
      ],
    },
    {
      icon: Briefcase,
      title: "Employment Support",
      description: "End-to-end employment services for businesses and individuals",
      features: [
        "Recruitment process management",
        "Candidate sourcing and screening",
        "Interview coordination",
        "Onboarding support",
        "Compliance management",
      ],
    },
    {
      icon: Target,
      title: "Workforce Solutions",
      description: "Tailored solutions designed for your specific industry requirements",
      features: [
        "Industry-specific expertise",
        "Customized recruitment strategies",
        "Workforce planning and consulting",
        "Performance management support",
        "Training and development",
      ],
    },
    {
      icon: ClipboardCheck,
      title: "HR Consultancy",
      description: "Expert guidance on human resources and employment matters",
      features: [
        "HR policy development",
        "Employment law compliance",
        "Payroll management support",
        "Employee relations",
        "Strategic HR planning",
      ],
    },
    {
      icon: UserCheck,
      title: "Candidate Assessment",
      description: "Thorough vetting and assessment of potential candidates",
      features: [
        "Skills testing and verification",
        "Background checks",
        "Reference verification",
        "Right-to-work documentation",
        "Professional qualifications check",
      ],
    },
    {
      icon: Building2,
      title: "Corporate Solutions",
      description: "Specialized services for corporate clients and large organizations",
      features: [
        "Volume recruitment campaigns",
        "Managed service programs",
        "Dedicated account management",
        "Workforce analytics and reporting",
        "Strategic partnership approach",
      ],
    },
  ];

  const industries = [
    "Manufacturing",
    "Logistics & Warehousing",
    "Healthcare",
    "Hospitality",
    "Retail",
    "Construction",
    "Professional Services",
    "Technology",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxvZmZpY2UlMjB3b3JrZXJzJTIwZGl2ZXJzZSUyMHRlYW18ZW58MXx8fHwxNzc3OTUzNzU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-700/90"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl mb-6">Our Services</h1>
            <p className="text-xl sm:text-2xl text-slate-200 max-w-3xl mx-auto">
              Comprehensive employment solutions tailored to your business needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Labor Image Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="relative h-96">
              <motion.img
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                src="https://images.unsplash.com/photo-1758873271761-6cfe9b4f000c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxvZmZpY2UlMjB3b3JrZXJzJTIwZGl2ZXJzZSUyMHRlYW18ZW58MXx8fHwxNzc3OTUzNzU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional workforce solutions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-800/60 to-transparent flex items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="px-12 max-w-2xl"
                >
                  <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                    Connecting Talent with Opportunity
                  </h2>
                  <p className="text-xl text-slate-200">
                    Professional staffing solutions that drive business success
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4 text-slate-900">What We Offer</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Professional employment services designed to help your business thrive
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-slate-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="h-7 w-7 text-slate-700" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle className="h-4 w-4 text-slate-700 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4 text-slate-900">Industries We Serve</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Specialized expertise across multiple sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
              >
                <p className="font-semibold text-slate-900">{industry}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workforce Image Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-xl shadow-lg group"
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src="https://images.unsplash.com/photo-1758518726324-62bef7c815b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3Nzk1Mzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Expert Workforce</h3>
                  <p className="text-slate-200">Building strong teams for lasting success</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-xl shadow-lg group"
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src="https://images.unsplash.com/photo-1758518729593-275baa967f78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3Nzk1Mzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional workspace"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Modern Solutions</h3>
                  <p className="text-slate-200">Innovative staffing for today's businesses</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl mb-6 text-slate-900">Why Choose SILVER STAFFING?</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-slate-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Proven Track Record</h3>
                    <p className="text-slate-600">
                      Years of experience delivering successful employment solutions across the UK
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-slate-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Quality Candidates</h3>
                    <p className="text-slate-600">
                      Rigorous screening and vetting processes ensure only the best candidates
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-slate-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Rapid Response</h3>
                    <p className="text-slate-600">
                      Quick turnaround times to meet your urgent staffing requirements
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-slate-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Dedicated Support</h3>
                    <p className="text-slate-600">
                      Personalized service with dedicated account managers for each client
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-slate-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Compliance Expertise</h3>
                    <p className="text-slate-600">
                      Full compliance with UK employment law and regulations
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-slate-800 to-slate-600 text-white p-8 rounded-lg"
            >
              <h3 className="text-2xl mb-6">Our Process</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Consultation</h4>
                    <p className="text-slate-200 text-sm">
                      We discuss your requirements and understand your needs
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Sourcing</h4>
                    <p className="text-slate-200 text-sm">
                      We identify and screen suitable candidates from our network
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Presentation</h4>
                    <p className="text-slate-200 text-sm">
                      We present qualified candidates for your review and selection
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Placement</h4>
                    <p className="text-slate-200 text-sm">
                      We manage the onboarding and provide ongoing support
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl sm:text-4xl mb-4">Ready to Transform Your Workforce?</h3>
            <p className="text-xl mb-8 text-slate-200 max-w-2xl mx-auto">
              Contact us today to discuss how we can help meet your employment needs
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg">
              <Link to="/contact">
                Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

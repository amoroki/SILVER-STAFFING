import { motion } from "motion/react";
import { Target, Eye, Award, Users, Briefcase, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function AboutUs() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every service we provide",
    },
    {
      icon: Users,
      title: "Integrity",
      description: "Building trust through honest and transparent practices",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Delivering high-quality solutions that exceed expectations",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Continuously improving our services and processes",
    },
  ];

  const milestones = [
    { year: "2020", event: "Company Founded", description: "SILVER STAFFING established in London" },
    { year: "2021", event: "100+ Clients", description: "Reached our first major milestone" },
    { year: "2023", event: "National Coverage", description: "Expanded services across the UK" },
    { year: "2025", event: "Industry Leader", description: "Recognized as a leading employment services provider" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-600 text-white py-20 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 opacity-30"
        >
          <img
            src="https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3Nzk1Mzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="About us"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 to-slate-700/85"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl mb-6">About SILVER STAFFING</h1>
            <p className="text-xl sm:text-2xl text-slate-200 max-w-3xl mx-auto">
              Your trusted partner in employment solutions since 2020
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="relative h-96">
              <motion.img
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                src="https://images.unsplash.com/photo-1590650589327-3f67c43ad8a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHx3b3JrZm9yY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc3OTUzNzU1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent flex items-end">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="p-12 text-white max-w-3xl"
                >
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                    Building Careers, Growing Businesses
                  </h2>
                  <p className="text-xl text-slate-200">
                    Dedicated to connecting exceptional talent with outstanding opportunities across the UK
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl mb-6 text-slate-900">Who We Are</h2>
              <div className="space-y-4 text-lg text-slate-700">
                <p>
                  SILVER STAFFING is a leading provider of labour and employment support services based in London, United Kingdom. We specialize in connecting businesses with qualified workforce solutions.
                </p>
                <p>
                  With years of experience in the industry, we understand the unique challenges that businesses face in finding and retaining quality talent. Our comprehensive services are designed to meet the diverse needs of employers across various sectors.
                </p>
                <p>
                  SILVER STAFFING is operated by SLIVER LIMITED (company number 16211427), with its registered office at 71-75 Shelton Street, Covent Garden, London, United Kingdom, WC2H 9JQ, providing nationwide coverage across the UK.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-50 rounded-lg p-8"
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Eye className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-900">Our Vision</h3>
                    <p className="text-slate-700">
                      To be the most trusted and innovative employment services provider in the UK, setting new standards in workforce solutions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-900">Our Mission</h3>
                    <p className="text-slate-700">
                      To deliver exceptional employment support services that empower businesses and individuals to achieve their full potential.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-900">Our Approach</h3>
                    <p className="text-slate-700">
                      We combine industry expertise with personalized service to provide tailored solutions that meet each client's unique requirements.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4 text-slate-900">Our Core Values</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-slate-700" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4 text-slate-900">Our Journey</h2>
            <p className="text-xl text-slate-600">Key milestones in our growth</p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex gap-8 items-start"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <div className="text-2xl font-bold text-slate-800">{milestone.year}</div>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-slate-700 rounded-full mt-2 relative">
                  <div className="absolute top-4 left-1/2 w-0.5 h-24 bg-slate-300 -translate-x-1/2 last:hidden"></div>
                </div>
                <Card className="flex-1">
                  <CardHeader>
                    <CardTitle>{milestone.event}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{milestone.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Company Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 text-slate-700">
                  <div>
                    <h4 className="font-semibold mb-2">Trading Name</h4>
                    <p>SILVER STAFFING</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Registered Company</h4>
                    <p>SLIVER LIMITED</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Contact</h4>
                    <p>T: +44 20 8040 3767</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Company Number</h4>
                    <p>16211427</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Registered office address</h4>
                    <p>71-75 Shelton Street, Covent Garden<br />London, United Kingdom<br />WC2H 9JQ</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

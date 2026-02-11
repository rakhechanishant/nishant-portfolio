'use client';

import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [
    {
      type: "Internship",
      title: "Software Developer Intern",
      company: "Futurionic Pvt. Ltd.",
      period: "Jul 2025 – Sep 2025",
      highlights: ["Improved NLP intent classification accuracy to 92%", "Reduced query resolution time by ~25% using FastAPI", "Deployed production-ready conversational AI system"],
      current: true,
    },
    {
      type: "Internship",
      title: "Machine Learning Intern",
      company: "Datum System Pvt. Ltd.",
      period: "May 2025 – Jul 2025",
      highlights: ["Built ensemble AML risk model (+15% precision)", "Implemented SHAP-based explainability", "Reduced analyst workload by ~25% via automation"],
      current: false,
    },
    {
      type: "Teaching",
      title: "Mathematics Tutor",
      company: "TeacherOn",
      period: "4+ years",
      highlights: ["Taught grades 9-12 (online & offline)", "Developed strong communication skills", "Maintained long-term teaching relationships"],
      current: false,
    },
    {
      type: "Leadership",
      title: "Marketing Head",
      company: "Poornima MUN Society",
      period: "2023 – 2024",
      highlights: ["Led sponsorship outreach for national events", "Closed partnerships with Bakeveda, COACHIFY", "Coordinated cross-functional teams"],
      current: false,
    },
  ];

  return (
    <SectionWrapper id="experience" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="section-number">02</span>
          <h2 className="text-4xl md:text-5xl font-black">Experience</h2>
          <div className="flex-1 h-1 bg-accent-yellow ml-4"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`bg-white p-8 rounded-xl shadow-lg border-l-4 ${exp.current ? 'border-accent-yellow' : 'border-gray-300'} hover:shadow-xl transition-all`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="badge-yellow text-xs">{exp.type}</span>
                {exp.current && <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Current</span>}
              </div>
              <h3 className="text-xl font-black mb-1">{exp.title}</h3>
              <p className="text-gray-600 font-semibold mb-2">{exp.company}</p>
              <p className="text-sm text-gray-500 mb-6">{exp.period}</p>
              <ul className="space-y-3">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-accent-yellow mt-1">▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

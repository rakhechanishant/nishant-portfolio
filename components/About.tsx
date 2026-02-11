

'use client';

import Image from "next/image";
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <SectionWrapper id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="section-number">01</span>
          <h2 className="text-4xl md:text-5xl font-black">About Me</h2>
          <div className="flex-1 h-1 bg-accent-yellow ml-4"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">

                  {/* Left Content */}
        <div className="md:col-span-2 space-y-8 text-lg text-gray-700 leading-relaxed">

          {/* Headline */}
          <p className="text-3xl font-bold text-accent-dark">
            I build machine learning systems that actually run in production.
          </p>

          {/* Main Content */}
          <div className="space-y-5">
            <p>
              Most junior ML candidates stop at model training. I focus on the full lifecycle — 
              from raw data extraction and feature engineering to model deployment, API integration, 
              database connectivity, and business dashboards.
            </p>

            <p>
              I have built end-to-end AML risk prediction systems, voice-based AI assistants, 
              fraud detection pipelines, and analytics dashboards that go beyond experimentation 
              and into usable systems.
            </p>

            <div className="space-y-2">
              <p className="font-semibold text-accent-dark">My work has:</p>
              <ul className="space-y-2">
                <li>
                  • Reduced analyst workload by{" "}
                  <span className="bg-accent-yellow px-2 py-1 font-semibold">
                    25%
                  </span>{" "}
                  through automated AML risk scoring
                </li>
                <li>
                  • Improved intent classification accuracy to{" "}
                  <span className="bg-accent-yellow px-2 py-1 font-semibold">
                    92%
                  </span>{" "}
                  in real-time conversational systems
                </li>
                <li>
                  • Decreased resolution time by{" "}
                  <span className="bg-accent-yellow px-2 py-1 font-semibold">
                    25%
                  </span>{" "}
                  using intelligent workflow automation
                </li>
              </ul>
            </div>

            <p>
              I care about measurable impact — not just model accuracy.
            </p>
          </div>

          {/* How I Work */}
          <div className="pt-6 border-t border-gray-200 space-y-4">
            <h3 className="text-2xl font-bold text-accent-dark">How I Work</h3>

            <p>
              I approach problems like an engineer, not just a data scientist:
            </p>

            <ul className="space-y-2">
              <li>• I design scalable data pipelines</li>
              <li>• I build models with explainability (SHAP, feature importance, monitoring)</li>
              <li>• I integrate ML systems with APIs and databases</li>
              <li>• I measure performance using real-world business metrics</li>
            </ul>

            <p>
              I believe a model is only valuable when it is integrated, monitored, and usable.
            </p>
          </div>

         

        </div>


          {/* Right Column */}
          <div className="space-y-6">

            {/* Headshot */}
            <div className="relative w-full h-72 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-md hover:scale-105 transition-transform duration-500">
              <Image
                src="/images/profile.jpeg"
                alt="Nishant Rakhecha"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* What I Do */}
            <div className="bg-accent-yellow p-6 rounded-xl">
              <h3 className="font-black text-xl mb-4 text-accent-dark">
                What I Do
              </h3>
              <ul className="space-y-3 text-accent-dark">
                <li className="flex items-start gap-2">
                  <span className="text-lg">⚡</span>
                  <span className="font-medium">End-to-end ML pipelines</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">⚡</span>
                  <span className="font-medium">NLP & conversational AI</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">⚡</span>
                  <span className="font-medium">AML risk prediction</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">⚡</span>
                  <span className="font-medium">Data analytics & BI</span>
                </li>
              </ul>
            </div>

            {/* Currently Section */}
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
              <h3 className="font-black text-xl mb-4">Currently</h3>
              

              <div className="mt-4 pt-4 border-t border-gray-300">
                <p className="text-sm text-gray-500">
                  Pursuing BCA in AI & Data Science
                </p>
                <p className="font-bold text-accent-dark">
                  Poornima University
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}

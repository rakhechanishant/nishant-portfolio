'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

interface ProjectCardProps {
  number: string;
  title: string;
  description: string;
  impact: string;
  tech: string[];
  link: string;
  image: string;
}

export default function ProjectCard({
  number,
  title,
  description,
  impact,
  tech,
  link,
  image
}: ProjectCardProps) {

  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden cursor-pointer"
    >

      {/* Image Section */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-100">

        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/70 flex items-center justify-center"
        >
          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-accent-yellow text-accent-dark font-bold rounded-lg"
          >
            View Project →
          </motion.a>
        </motion.div>

        {/* Project Number */}
        <div className="absolute top-4 left-4 text-6xl font-black text-white/20">
          {number}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-black text-accent-dark">
            {title}
          </h3>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-accent-yellow rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>

        <p className="text-gray-600 mb-4 leading-relaxed">
          {description}
        </p>

        <div className="mb-6">
          <div className="inline-block bg-accent-yellow px-4 py-2 rounded-lg">
            <span className="font-bold text-accent-dark text-sm">
              ⚡ {impact}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tech.map((item, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom hover line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="h-1 bg-accent-yellow origin-left"
      />
    </motion.div>
  );
}

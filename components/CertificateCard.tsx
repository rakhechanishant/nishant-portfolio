'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface CertificateCardProps {
  name: string;
  issuer: string;
  date: string;
  courses?: string[];
  hours?: string;
  image: string;
  link: string;
}

export default function CertificateCard({ name, issuer, date, courses, hours, image, link }: CertificateCardProps) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4, scale: 1.02 }}
      className="block pb-6 border-b border-gray-200 last:border-0 cursor-pointer group"
    >
      <div className="flex gap-4">
        {/* Certificate Thumbnail */}
        <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Certificate Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-bold text-lg text-accent-dark mb-1 group-hover:text-accent-yellow transition-colors">
                {name}
              </h4>
              <p className="text-gray-600 text-sm mb-2">{issuer} • {date}</p>
              {courses && (
                <p className="text-xs text-gray-500">Courses: {courses.join(", ")}</p>
              )}
              {hours && (
                <span className="inline-block mt-2 badge-yellow text-xs">{hours}</span>
              )}
            </div>

            {/* External link icon */}
            <motion.div
              whileHover={{ x: 3, y: -3 }}
              className="text-accent-yellow opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

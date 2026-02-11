export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
      <div className="absolute top-20 right-20 w-32 h-32 bg-accent-yellow rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-40 h-40 bg-accent-yellow rounded-full opacity-20 blur-3xl"></div>
      
      <div className="max-w-6xl w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="badge-yellow">ML Engineer & Data Scientist</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              Hi, I'm{" "}
              <span className="relative inline-block">
                Nishant
                <span className="absolute bottom-2 left-0 w-full h-4 bg-accent-yellow -z-10"></span>
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              I build AI systems that work in production, not just in notebooks.
            </p>
            
            <p className="text-lg text-gray-500 max-w-xl">
              Machine learning engineer with hands-on experience building end-to-end ML pipelines, 
              NLP systems, and analytics solutions. 9.5 CGPA student specializing in AI & Data Science.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" className="px-8 py-4 bg-accent-yellow text-accent-dark font-bold rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-lg">
                View My Work
              </a>
              <a href="#contact" className="px-8 py-4 bg-accent-dark text-white font-bold rounded-lg hover:bg-gray-800 transition-all">
                Get In Touch
              </a>
            </div>
            
            <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-black text-accent-yellow">9.5</div>
                <div className="text-sm text-gray-500">CGPA</div>
              </div>
              <div>
                <div className="text-3xl font-black text-accent-yellow">2+</div>
                <div className="text-sm text-gray-500">Internships</div>
              </div>
              <div>
                <div className="text-3xl font-black text-accent-yellow">7+</div>
                <div className="text-sm text-gray-500">Projects</div>
              </div>
              <div>
                <div className="text-3xl font-black text-accent-yellow">4+</div>
                <div className="text-sm text-gray-500">Years Teaching</div>
              </div>
            </div>
          </div>
          
          <div className="hidden md:grid grid-cols-2 gap-4">
            {["Python", "FastAPI", "NLP", "PostgreSQL", "SHAP", "Power BI", "TensorFlow", "Scikit-learn"].map((tech, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100 hover:border-accent-yellow transition-all transform hover:scale-105">
                <div className="text-sm font-semibold text-gray-400 mb-2">Tech {String(i + 1).padStart(2, '0')}</div>
                <div className="text-lg font-bold text-accent-dark">{tech}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

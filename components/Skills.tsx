export default function Skills() {
  const skillCategories = [
    { category: "Languages & Core", skills: ["Python", "SQL", "Java", "TypeScript", "Verilog","Scikit-learn", "TensorFlow", "Keras", "XGBoost", "NLP", "Transformers", "Hugging Face", "SHAP"] },
    { category: "ML & AI", skills: ["Model Deployment","Feature Engineering","Model Evaluation","Imbalanced Learning (SMOTE)","Time Series"] },
    { category: "Data & Analytics", skills: ["Power BI", "DAX", "Snowflake","Data Cleaning", "EDA", "Pandas", "NumPy", "Matplotlib", "Seaborn"] },
    { category: "Backend & Tools", skills: ["FastAPI", "Flask","CI/CD","RESTful API Design","PostgreSQL","Streamlit", "REST APIs", "Git", "Docker", "Linux"] },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number">04</span>
          <h2 className="text-4xl md:text-5xl font-black">Skills & Credentials</h2>
          <div className="flex-1 h-1 bg-accent-yellow ml-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                <span className="w-8 h-1 bg-accent-yellow"></span>
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-gray-50 hover:bg-accent-yellow hover:text-accent-dark text-gray-700 rounded-lg font-semibold transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-accent-yellow"></span>
              Certifications
            </h3>
            <div className="space-y-6">
              <div className="pb-6 border-b border-gray-200">
                <h4 className="font-bold text-lg text-accent-dark mb-1">Machine Learning Specialization</h4>
                <p className="text-gray-600 text-sm mb-2">Coursera (Andrew Ng, DeepLearning.AI) • 2025</p>
                <p className="text-xs text-gray-500">Courses: Supervised ML, Advanced Algorithms, Unsupervised Learning</p>
              </div>
              <div className="pb-6 border-b border-gray-200">
                <h4 className="font-bold text-lg text-accent-dark mb-1">Complete Data Analyst Bootcamp</h4>
                <p className="text-gray-600 text-sm">Udemy • Nov 2025</p>
                <span className="inline-block mt-2 badge-yellow text-xs">89 hours</span>
              </div>
              <div>
                <h4 className="font-bold text-lg text-accent-dark mb-1">TechA Microsoft Excel for Data Analysts</h4>
                <p className="text-gray-600 text-sm">Infosys via Wingspan • Aug 2024</p>
              </div>
              <a href="https://github.com/rakhechanishant/certificates" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent-dark font-bold hover:text-accent-yellow transition-colors mt-4">
                View All Certificates
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-accent-yellow p-8 rounded-xl">
              <h3 className="text-2xl font-black mb-6 text-accent-dark">Achievements</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-accent-dark mb-1">Merit Scholarship</h4>
                  <p className="text-sm text-accent-dark/80">80% scholarship for 3 consecutive years</p>
                </div>
                <div>
                  <h4 className="font-bold text-accent-dark mb-1">Gold Medal</h4>
                  <p className="text-sm text-accent-dark/80">Think Out of the Box Competition</p>
                </div>
                <div>
                  <h4 className="font-bold text-accent-dark mb-1">9.5 CGPA</h4>
                  <p className="text-sm text-accent-dark/80">Top academic performance</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="font-black mb-2 text-xl">Education</h3>
              <p className="font-bold text-gray-700 mb-1">BCA in AI & Data Science</p>
              <p className="text-sm text-gray-500 mb-2">Poornima University, Jaipur</p>
              <div className="flex items-center gap-2 mt-4">
                <span className="badge-yellow">2023 - 2026</span>
                <span className="badge-yellow">CGPA: 9.5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

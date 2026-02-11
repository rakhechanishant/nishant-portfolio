import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      number: "01",
      title: "AML Risk Prediction System",
      description:
        "Ensemble-based ML pipeline for Anti-Money Laundering compliance with SHAP explainability",
      impact: "+15% precision, -25% analyst workload",
      tech: ["Python", "Scikit-learn", "FastAPI", "PostgreSQL", "SHAP"],
      link: "https://github.com/rakhechanishant",
      image: "/images/projects/risk_analysis.png",
    },
    {
      number: "02",
      title: "Voice-Based AI Chatbot",
      description:
        "Real-time conversational AI with speech-to-text, NLP, and text-to-speech integration",
      impact: "<2s latency, +15% UX improvement",
      tech: ["Faster-Whisper", "Coqui TTS", "Rasa", "FastAPI"],
      link: "https://github.com/rakhechanishant/Voice-Chatbot",
      image: "/images/projects/voice.png",
    },
    {
      number: "03",
      title: "Credit Card Fraud Detection",
      description:
        "Complete ML pipeline with Logistic Regression, Random Forest, XGBoost and SMOTE balancing",
      impact: "High AUC-ROC, real-time dashboard",
      tech: ["XGBoost", "SMOTE", "Streamlit", "Pandas"],
      link: "https://github.com/rakhechanishant",
      image: "/images/projects/credit_card.png",
    },
    {
      number: "04",
      title: "Customer Segmentation",
      description:
        "K-Means clustering with PCA for behavioral analysis and Flask web deployment",
      impact: "Identified high-value customer groups",
      tech: ["K-Means", "PCA", "Flask", "Scikit-learn"],
      link:
        "https://github.com/rakhechanishant/ecommerce-customer-segmentation-kmeans-flask",
      image: "/images/projects/cistomer_segmentation.png",
    },
    {
      number: "05",
      title: "Customer Churn Prediction",
      description:
        "LSTM-based deep learning model for retention strategy optimization",
      impact: "97% accuracy achieved",
      tech: ["TensorFlow", "Keras", "LSTM", "Streamlit"],
      link:
        "https://github.com/rakhechanishant/ANN-CLASSIFICATION-Churn",
      image: "/images/projects/customer_churn.png",
    },
    {
      number: "06",
      title: "Sales Analytics Dashboard",
      description:
        "Snowflake data warehousing with interactive Power BI visualizations and KPI tracking",
      impact: "-20% analysis time",
      tech: ["Snowflake", "SQL", "Power BI", "DAX"],
      link:
        "https://github.com/rakhechanishant/Sales_Dashboard_PowerBI",
      image: "/images/projects/enterprise_sales_dashboard.png",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number">03</span>
          <h2 className="text-4xl md:text-5xl font-black">
            Featured Projects
          </h2>
          <div className="flex-1 h-1 bg-accent-yellow ml-4"></div>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              number={project.number}
              title={project.title}
              description={project.description}
              impact={project.impact}
              tech={project.tech}
              link={project.link}
              image={project.image}
            />
          ))}
        </div>

        {/* GitHub Button */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/rakhechanishant"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent-dark text-white font-bold rounded-lg hover:bg-gray-800 transition-all"
          >
            View All Projects on GitHub
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}

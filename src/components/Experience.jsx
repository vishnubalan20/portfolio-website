export default function Experience() {
  const experiences = [
    {
      title: "Frontend Developer Intern",
      company: "CognitionXLogic",
      period: "May 2025 – December 2025",
      location: "Bangalore",
      responsibilities: [
        "Developed responsive and user-friendly web interfaces",
        "Built components using HTML, CSS, JavaScript, React, and Next.js",
        "Worked on full-stack applications using Frappe and ERPNext",
        "Gained experience in backend logic and database operations",
      ],
    },
  ];

  return (
    <section id="experiences" className="fade-up">

      <div className="container">

        <h2 className="section-title zoom-in">
          My <span>Experience</span>
        </h2>

        <div className="experiences-container">

          {experiences.map((exp, index) => (

            <div
              key={index}
              className={`experience-card ${
                index % 2 === 0 ? "slide-left" : "slide-right"
              }`}
            >

              <div className="experience-card-top">

                <div>
                  <h3 className="experience-role">
                    {exp.title}
                  </h3>

                  <p className="experience-company">
                    {exp.company}
                  </p>
                </div>

                <div className="experience-meta">
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </div>

              </div>

              <div className="experience-responsibilities">

                {exp.responsibilities.map((item, i) => (

                  <div className="responsibility-item fade-up" key={i}>

                    <span className="responsibility-dot"></span>

                    <p>{item}</p>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
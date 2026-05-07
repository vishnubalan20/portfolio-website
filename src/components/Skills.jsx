export default function Skills() {

  const skillCategories = [
    {
      category: "Frontend",
      icon: "🎨",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
      ],
    },

    {
      category: "Backend & Databases",
      icon: "⚙️",
      skills: [
        "Frappe",
        "MongoDB",
        "ERPNext",
        "API Development",
      ],
    },

    {
      category: "Tools & Practices",
      icon: "🔧",
      skills: [
        "Git",
        "Responsive Design",
        "UI/UX",
        "Performance Optimization",
      ],
    },
  ];

  return (
    <section id="skills">

      <div className="container">

        <h2 className="section-title fade-up">
          My <span>Skills</span>
        </h2>

        <div className="skills-container">

          {skillCategories.map((category, index) => (

            <div
              key={index}
              className={
                index % 2 === 0
                  ? "skill-category slide-left"
                  : "skill-category slide-right"
              }
            >

              <div className="category-header">

                <span className="category-icon">
                  {category.icon}
                </span>

                <h3 className="category-title">
                  {category.category}
                </h3>

              </div>

              <div className="skills-list">

                {category.skills.map((skill, i) => (

                  <div
                    className="skill-badge fade-up"
                    key={i}
                  >
                    {skill}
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
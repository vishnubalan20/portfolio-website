export default function Projects() {
  const projects = [
    {
      title: "Boutique App",
      tech: "Frappe, ERPNext",
      description:
        "Built a Boutique Management Application with role-based access control for Admin, Owner, and Manager.",
      highlights: [
        "Role-based Access",
        "Boutique Management",
        "Reports",
        "Daily Operations",
      ],
    },
    {
      title: "Gym Management App",
      tech: "Frappe, ERPNext",
      description:
        "Developed a Gym Management App with membership, attendance, payment, and workout scheduling features.",
      highlights: [
        "Membership Tracking",
        "Attendance",
        "Payments",
        "Workout Schedule",
      ],
    },
    {
      title: "CognitionXlogic Website",
      tech: "React.js, Next.js",
      description:
        "Designed and developed a responsive company website with modern UI and smooth navigation.",
      highlights: [
        "Modern UI",
        "Responsive Design",
        "Multi-section",
        "User Friendly",
      ],
    },
    {
      title: "ERPNext Trackerx Customization",
      tech: "ERPNext, Doppio",
      description:
        "Created a custom production dashboard with real-time monitoring and production insights.",
      highlights: [
        "Custom Dashboard",
        "Production Metrics",
        "Real-time Data",
        "Visibility",
      ],
    },
    {
      title: "Netflix Clone",
      tech: "React.js",
      description:
        "Built a Netflix-style streaming application with movie categories and recommendations.",
      highlights: [
        "Dynamic UI",
        "Movie Categories",
        "Recommendations",
        "State Management",
      ],
    },
    {
      title: "Food Delivery Platform",
      tech: "MERN Stack",
      description:
        "Built a full-stack food ordering platform with payments and real-time order tracking.",
      highlights: [
        "Full-stack",
        "Payments",
        "Order Tracking",
        "Admin Dashboard",
      ],
    },
  ];

  return (
    <section id="projects" className="fade-up">

      <div className="container">

        <h2 className="section-title zoom-in">
          Featured <span>Projects</span>
        </h2>

        <div className="projects-container">

          {projects.map((project, index) => (

            <div
              key={index}
              className={`project-card ${
                index % 2 === 0 ? "slide-left" : "slide-right"
              }`}
            >

              <div className="project-header">

                <h3 className="project-title">
                  {project.title}
                </h3>

                <span className="project-tech">
                  {project.tech}
                </span>

              </div>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-highlights">

                {project.highlights.map((item, i) => (

                  <span
                    className="highlight-tag fade-up"
                    key={i}
                  >
                    {item}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
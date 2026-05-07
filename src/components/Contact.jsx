  "use client";

  import { useState } from "react";
  import emailjs from "@emailjs/browser";

  export default function Contact() {

    const [formData, setFormData] = useState({
      name: "",
      email: "",
      message: "",
    });

    const [status, setStatus] = useState("");
    const [errors, setErrors] = useState({});

    // Form Validation

    const validateForm = () => {

      const newErrors = {};

      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ) {
        newErrors.email = "Invalid email format";
      }

      if (!formData.message.trim()) {
        newErrors.message = "Message is required";
      } else if (formData.message.trim().length < 10) {
        newErrors.message = "Minimum 10 characters required";
      }

      setErrors(newErrors);

      return Object.keys(newErrors).length === 0;
    };

    // Input Change

    const handleChange = (e) => {

      const { name, value } = e.target;

      setFormData({
        ...formData,
        [name]: value,
      });

      setErrors({
        ...errors,
        [name]: "",
      });
    };

    // Form Submit

    const handleSubmit = async (e) => {

      e.preventDefault();

      if (!validateForm()) return;

      setStatus("sending");

      try {

        await emailjs.send(
          "service_37a5c1o",
          "template_hm9txei",
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
          "DO3HV8Bwz-hR1yOLX"
        );

        // Auto reply to user

      await emailjs.send(
        "service_37a5c1o",
        "template_q89ezk2",
        formData,
        "DO3HV8Bwz-hR1yOLX"
      );

        setStatus("success");

        setFormData({
          name: "",
          email: "",
          message: "",
        });

        setTimeout(() => {
          setStatus("");
        }, 3000);

      } catch (error) {

        console.log(error);

        setStatus("error");

        setTimeout(() => {
          setStatus("");
        }, 3000);
      }
    };

    return (

      <section id="contact" className="fade-up">

        <div className="container">

          <div className="contact-header zoom-in">

            <h2 className="section-title">
              Get In <span>Touch</span>
            </h2>

            <p className="section-subtitle">
              Let's collaborate! I'm always interested in hearing
              about new projects and job opportunities.
            </p>

          </div>

          <form
            className="contact-form slide-left"
            onSubmit={handleSubmit}
          >

            {/* Name */}

            <div className="form-group fade-up">

              <label>Name</label>

              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "input-error" : ""}
              />

              {errors.name && (
                <span className="error-text">
                  {errors.name}
                </span>
              )}

            </div>

            {/* Email */}

            <div className="form-group fade-up">

              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "input-error" : ""}
              />

              {errors.email && (
                <span className="error-text">
                  {errors.email}
                </span>
              )}

            </div>

            {/* Message */}

            <div className="form-group fade-up">

              <label>Message</label>

              <textarea
                name="message"
                rows="3"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? "input-error" : ""}
              />

              {errors.message && (
                <span className="error-text">
                  {errors.message}
                </span>
              )}

              <span className="char-count">
                {formData.message.length} / 1000
              </span>

            </div>

            {/* Status Message */}

{(status === "success" || status === "error") && (

  <div className="status-wrapper">

    <div
      className={`status-box ${
        status === "success" ? "success" : "error"
      }`}
    >

      {status === "success"
        ? "Message sent successfully!"
        : "Something went wrong!"}

    </div>

  </div>

)}

            {/* Submit Button */}

            <button
              type="submit"
              className="submit-button"
              disabled={status === "sending"}
            >

              {status === "sending" ? (
                <>
                  <span className="loading-spinner"></span>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}

            </button>

          </form>

        </div>

      </section>
    );
  }
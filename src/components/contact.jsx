import React, { useState, useEffect } from "react";
import { IonIcon } from "@ionic/react";
import { paperPlane } from "ionicons/icons";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: ""
  });

  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const { fullname, email, message } = formData;
    setIsValid(fullname.trim() && email.trim() && message.trim());
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
    setFormData({ fullname: "", email: "", message: "" });
  };

  return (
    <article className="contact" data-page="contact">
      <header className="article-header">
        <h2 className="h2 article-title">Contact</h2>
      </header>

      <div className="contact-content">
        {/* Map Section */}
        <section className="mapbox" data-mapbox>
          <figure className="map-figure">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d199666.5651251294!2d-121.58334177520186!3d38.56165006739519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809ac672b28397f9%3A0x921f6aaa74197fdb!2sSacramento%2C%20CA%2C%20USA!5e0!3m2!1sen!2sbd!4v1647608789441!5m2!1sen!2sbd"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </figure>
        </section>

        {/* Contact Form Section */}
        <section className="contact-form">
          <h3 className="h3 form-title">Contact Form</h3>

          <form className="form" onSubmit={handleSubmit}>
            <div className="input-wrapper">
              <input
                type="text"
                name="fullname"
                className="form-input"
                placeholder="Full name"
                required
                value={formData.fullname}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Email address"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="message"
              className="form-input"
              placeholder="Your Message"
              required
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button className="form-btn" type="submit" disabled={!isValid}>
              <IonIcon icon={paperPlane} />
              <span>Send Message</span>
            </button>
          </form>
        </section>
      </div>
    </article>
  );
};

export default Contact;

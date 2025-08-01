import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "axios";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus("Please fill in all required fields.");
      return;
    }

    try {
      const res = await axios.post(`${process.env.REACT_APP_BASE_URL}contact`, {
        name,
        email,
        mobile,
        message,
      });
      if (res.status === 200) {
        setStatus("Message sent successfully!");
        // Clear form
        setName("");
        setEmail("");
        setMobile("");
        setMessage("");
      }
    } catch (err) {
      setStatus("Failed to send message. Please try again.");
    }
  };

  return (
    <>
      <Header />
      <div className="container mt-4 mb-5">
        <div className="text-center mb-4">
          <h2>Connect With Us</h2>
        </div>

        <div className="row contact-container">
          <div className="col-md-6 mb-4">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d61207.71034681657!2d80.60256824540555!3d16.501751765790186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e0!4m5!1s0x3a35fbfba65e0849%3A0x33dbba7ee8971365!2sLife%20Share%20Blood%20Bank%20Vijayawada%2C%20Sudarshan%20Complex%2C%20Vijayawada%20Rd%2C%20Mogalrajapuram%2C%20Sidhartha%20Nagar%2C%20Labbipet%2C%20Vijayawada%2C%20Andhra%20Pradesh%20520010!3m2!1d16.501755799999998!2d80.6437681!4m0!5e0!3m2!1sen!2sin!4v1753641411516!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: "0", borderRadius: "10px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>

          <div className="col-md-6">
            <h4 className="mb-3">Contact Form</h4>
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label>Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label>Mobile</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Mobile Number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label>Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-danger">
                Send Message
              </button>
            </form>
            {status && (
              <p className="mt-3 text-center" style={{ color: status.includes("success") ? "green" : "red" }}>
                {status}
              </p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;

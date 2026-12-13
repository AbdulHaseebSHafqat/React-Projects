// import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <p>
        Have a question or suggestion?
        We would love to hear from you!
      </p>

      <form>
        <label>Your Name</label>
        <input
          type="text"
          placeholder="Enter your name"
        />

        <label>Your Email</label>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Your Message</label>
        <textarea
          placeholder="Write your message"
        />

        <button type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
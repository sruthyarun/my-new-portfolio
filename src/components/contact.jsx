
function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
  };

  return (
    <section id="contact">
      <article>
        <div className="contact">
          <h2>Contact Me</h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" required />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" required />

            <label htmlFor="subject">Subject:</label>
            <input type="text" id="subject" required />

            <label htmlFor="message">Message:</label>
            <textarea id="message" required />

            <button id="btnsend" type="submit">
              Send
            </button>
          </form>
        </div>
      </article>
    </section>
  );
}

export default Contact;

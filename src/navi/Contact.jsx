function Contact() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center gap-6 px-5">

      <h1 className="text-3xl font-bold">Contact Us</h1>

      <p className="text-gray-300 text-center max-w-xl">
        Have questions or feedback about our food app?  
        Feel free to send us a message. We would love to hear from you!
      </p>

      <form className="flex flex-col gap-4 w-full max-w-md">

        <input
        type="text"
        placeholder="Your Name"
        className="p-3 rounded bg-white/10 border border-gray-600"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded bg-white/10 border border-gray-600"
        />

        <textarea
          placeholder="Your Message"
          rows="4"
          className="p-3 rounded bg-white/10 border border-gray-600"
        ></textarea>

        <button className="bg-purple-600 p-3 rounded transition duration-300 hover:scale-105">
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;

import { useState } from "react";
import { FiSend } from "react-icons/fi";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const mailto = `mailto:sayalideshmukh2807@gmail.com?subject=${encodeURIComponent(
      `Portfolio message from ${form.name || "Anonymous"}`
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;

    setStatus("Opening your email client...");
    window.location.href = mailto;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[34px] border border-white/10 bg-slate-950/55 p-8 shadow-[0_30px_120px_rgba(8,15,40,0.35)] backdrop-blur-xl"
    >
      <p className="text-sm uppercase tracking-[0.35em] text-sky-200">
        Send a message
      </p>
      <h3 className="mt-4 text-3xl text-white">Start the conversation</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">
        Share a project idea, internship role, or collaboration note and this
        form will draft the email for you.
      </p>

      <div className="mt-8 grid gap-4">
        <label className="grid gap-2 text-sm text-slate-200">
          <span>Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-200 outline-none transition focus:border-amber-200/45 focus:ring-2 focus:ring-amber-200/15"
            required
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-200">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-200 outline-none transition focus:border-amber-200/45 focus:ring-2 focus:ring-amber-200/15"
            required
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-200">
          <span>Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            placeholder="Tell me about the role, the project scope, or what you would like to build together."
            className="min-h-[140px] rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-200 outline-none transition focus:border-amber-200/45 focus:ring-2 focus:ring-amber-200/15"
            required
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
      >
        Draft Email
        <FiSend />
      </button>

      {status ? <p className="mt-4 text-sm text-amber-100">{status}</p> : null}
    </form>
  );
}

export default ContactForm;

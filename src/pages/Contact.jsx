import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";
import { FiPhone } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";

function Contact() {
  return (
    <section className="relative px-4 pb-20 pt-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s connect and build something meaningful together."
          description="Reach out for internships, research partnerships, or technical collaboration."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(145deg,rgba(8,47,73,0.7),rgba(15,23,42,0.95))] p-8 shadow-[0_30px_120px_rgba(8,15,40,0.45)] sm:p-10">
            <div className="space-y-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contact details</p>
              <p className="text-lg leading-8">
                I&apos;m available for internships, research projects, and new software collaborations. Send a note if you want to discuss AI systems, IoT products, or portfolio development.
              </p>

              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Phone</p>
                <p className="mt-3 text-lg text-white">+91 7666004909</p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Email</p>
                <p className="mt-3 text-lg text-white">sayalideshmukh2807@gmail.com</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;

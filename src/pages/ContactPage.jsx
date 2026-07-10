import React, { useState } from "react";
import { MdEmail, MdPhone, MdLocationPin, MdAccessTime, MdCheckCircle } from "react-icons/md";
import { FaPaperPlane } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";
import Heading from "../components/Heading/Heading";
import ScrollReveal from "../components/ScrollReveal/ScrollReveal";

const contactInfo = [
  { id: 1, icon: <MdEmail />,      label: "Email Us",      value: "hello@grocify.pk",             sub: "We reply within 2 business hours",  href: "mailto:hello@grocify.pk" },
  { id: 2, icon: <MdPhone />,      label: "Call Us",       value: "+92 300 123 4567",             sub: "Mon–Sat, 9:00 AM – 8:00 PM",        href: "tel:+923001234567" },
  { id: 3, icon: <MdLocationPin />, label: "HQ Address",   value: "Plot 14, Gulberg III, Lahore", sub: "Punjab, Pakistan — 54000",           href: "#" },
  { id: 4, icon: <MdAccessTime />, label: "Working Hours", value: "Mon – Saturday",               sub: "9:00 AM to 8:00 PM PKT",            href: "#" },
];

const ContactPage = () => {
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors]   = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) { setErrors(v); return; }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsLoading(false);
    setIsSuccess(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const inputClass = (field) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-zinc-800 outline-none transition-all duration-200 placeholder:text-zinc-400 ${
      errors[field]
        ? "border-red-400 bg-red-50 focus:border-red-500"
        : "border-zinc-200 bg-zinc-50 focus:border-green-400 focus:bg-white focus:shadow-sm"
    }`;

  return (
    <main className="overflow-x-hidden">

      {/* ─── Hero (above fold) ─── */}
      <section className="bg-white pt-32 pb-16 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto text-center">
          <span className="inline-block bg-green-100 text-green-600 px-5 py-2 rounded-full text-sm font-semibold mb-6 animate-hero-badge">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-zinc-900 leading-tight animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            We'd Love to <span className="text-green-500">Hear</span> From You
          </h1>
          <p className="mt-6 text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            Questions, feedback, partnership inquiries — our team is always here and happy to help.
          </p>
        </div>
      </section>

      {/* ─── Split Layout ─── */}
      <section className="bg-zinc-50 py-20 px-6 sm:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Left: Contact Info — slides from left */}
            <ScrollReveal animation="reveal-left" delay={0} className="lg:w-[42%] flex flex-col gap-6">
              <div className="mb-4">
                <Heading highlight="Contact" heading="Information" />
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed -mt-2">
                Reach us through any of the channels below. Our support team typically responds within 2 business hours.
              </p>
              {contactInfo.map((item, i) => (
                <ScrollReveal key={item.id} animation="reveal-left" delay={100 + i * 100}>
                  <a
                    href={item.href}
                    className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-zinc-100 shadow-sm hover:shadow-lg hover:border-green-200 hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-green-500 text-white text-xl rounded-full flex items-center justify-center shadow-sm shrink-0 group-hover:scale-110 group-hover:shadow-green-200 group-hover:shadow-md transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                      <p className="text-base font-bold text-zinc-800 group-hover:text-green-700 transition-colors duration-200">{item.value}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{item.sub}</p>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </ScrollReveal>

            {/* Right: Form — slides from right */}
            <ScrollReveal animation="reveal-right" delay={100} className="lg:flex-1">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-100 shadow-sm h-full">
                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center gap-4 animate-fade-in-up">
                    <div className="w-20 h-20 bg-green-100 text-green-500 text-4xl rounded-full flex items-center justify-center animate-stat-pop">
                      <MdCheckCircle />
                    </div>
                    <h3 className="text-2xl font-black text-zinc-800">Message Sent!</h3>
                    <p className="text-zinc-500 text-sm max-w-sm">
                      Thank you for reaching out. Our team will get back to you within 2 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                    <div>
                      <h2 className="text-2xl font-black text-zinc-800 mb-1">Send a Message</h2>
                      <p className="text-zinc-400 text-sm">Fill in the form and we'll respond promptly.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                          Full Name <span className="text-red-400">*</span>
                        </label>
                        <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className={inputClass("name")} />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                          Email Address <span className="text-red-400">*</span>
                        </label>
                        <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass("email")} />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                        Subject <span className="text-red-400">*</span>
                      </label>
                      <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help you?" className={inputClass("subject")} />
                      {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us more about your inquiry..." rows={5} className={inputClass("message") + " resize-none"} />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold px-8 py-3.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.01] active:scale-95 transition-all duration-200"
                    >
                      {isLoading ? (
                        <><ImSpinner2 className="animate-spin text-lg" />Sending...</>
                      ) : (
                        <><FaPaperPlane />Send Message</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;

"use client";

import { useState, FormEvent } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";

const contactInfo = [
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
    ),
    label: "Phone",
    value: "+880 1339-338386",
    href: "tel:+8801339338386",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
        />
      </svg>
    ),
    label: "WhatsApp",
    value: "+880 1339-338386",
    href: "https://wa.me/8801339338386",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
    label: "Email",
    value: "info@milonholdings.com",
    href: "mailto:info@milonholdings.com",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
    label: "Office",
    value: "Dhaka, Bangladesh",
    href: undefined,
  },
];

const officeHours = [
  { day: "Saturday – Thursday", time: "10:00 AM – 6:00 PM" },
  { day: "Friday", time: "Closed" },
];

export default function ContactPage() {
  const { localePath } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Client-side only — no backend
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Get In Touch"
          subtitle="Have a question about our investment opportunities? We'd love to hear from you."
          backgroundImage="/images/final-cta.png"
          breadcrumbs={[
            { label: "Home", href: localePath("/") },
            { label: "Contact" },
          ]}
        />

        {/* Contact Form + Info */}
        <section className="section-padding bg-background">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
              {/* Form — 3 cols */}
              <div className="lg:col-span-3">
                <ScrollReveal>
                  <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
                    SEND US A MESSAGE
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mt-3 mb-2">
                    We&apos;re Here to Help
                  </h2>
                  <p className="text-foreground-muted mb-8 leading-relaxed">
                    Fill out the form below and our team will get back to you
                    within 24 hours.
                  </p>
                </ScrollReveal>

                {submitted ? (
                  <ScrollReveal>
                    <div className="bg-primary/5 border border-primary/20 p-8 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-primary/10 text-primary rounded-full">
                        <svg
                          className="w-8 h-8"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                        Thank You!
                      </h3>
                      <p className="text-foreground-muted mb-6">
                        Your message has been received. Our team will get back to
                        you shortly.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="text-sm font-body font-medium text-secondary hover:text-secondary-dark transition-colors duration-300 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </ScrollReveal>
                ) : (
                  <ScrollReveal delay={100}>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-body font-medium text-foreground mb-2"
                          >
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="contact-name"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full px-4 py-3 text-sm font-body bg-surface border border-border text-foreground focus:border-primary focus:outline-none transition-colors duration-300 placeholder:text-foreground-muted/50"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-body font-medium text-foreground mb-2"
                          >
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="contact-email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full px-4 py-3 text-sm font-body bg-surface border border-border text-foreground focus:border-primary focus:outline-none transition-colors duration-300 placeholder:text-foreground-muted/50"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-sm font-body font-medium text-foreground mb-2"
                          >
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="contact-phone"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            className="w-full px-4 py-3 text-sm font-body bg-surface border border-border text-foreground focus:border-primary focus:outline-none transition-colors duration-300 placeholder:text-foreground-muted/50"
                            placeholder="+880 1339-338386"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="block text-sm font-body font-medium text-foreground mb-2"
                          >
                            Subject *
                          </label>
                          <select
                            id="contact-subject"
                            required
                            value={formData.subject}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                subject: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 text-sm font-body bg-surface border border-border text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                          >
                            <option value="">Select a subject</option>
                            <option value="property">Property Investment</option>
                            <option value="land-share">Land Share Inquiry</option>
                            <option value="hotel-share">
                              Hotel Share Inquiry
                            </option>
                            <option value="general">General Inquiry</option>
                            <option value="partnership">
                              Partnership Opportunity
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-body font-medium text-foreground mb-2"
                        >
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 text-sm font-body bg-surface border border-border text-foreground focus:border-primary focus:outline-none transition-colors duration-300 resize-y placeholder:text-foreground-muted/50"
                          placeholder="Tell us about your investment interests or any questions you have..."
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="primary"
                        size="large"
                        showArrow
                      >
                        Send Message
                      </Button>
                    </form>
                  </ScrollReveal>
                )}
              </div>

              {/* Contact Info — 2 cols */}
              <div className="lg:col-span-2">
                <ScrollReveal delay={150}>
                  <div className="bg-surface border border-border/50 p-6 lg:p-8">
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
                      Contact Information
                    </h3>

                    <div className="space-y-6">
                      {contactInfo.map((info) => (
                        <div key={info.label} className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary/5 text-primary">
                            {info.icon}
                          </div>
                          <div>
                            <span className="text-xs font-body text-foreground-muted uppercase tracking-wider block mb-0.5">
                              {info.label}
                            </span>
                            {info.href ? (
                              <a
                                href={info.href}
                                className="text-sm font-body font-medium text-foreground hover:text-secondary transition-colors duration-300"
                              >
                                {info.value}
                              </a>
                            ) : (
                              <span className="text-sm font-body font-medium text-foreground">
                                {info.value}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Office Hours */}
                    <div className="mt-8 pt-8 border-t border-border/50">
                      <h4 className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-secondary mb-4">
                        Office Hours
                      </h4>
                      <div className="space-y-3">
                        {officeHours.map((item) => (
                          <div
                            key={item.day}
                            className="flex justify-between text-sm"
                          >
                            <span className="text-foreground-muted font-body">
                              {item.day}
                            </span>
                            <span
                              className={`font-body font-medium ${item.time === "Closed"
                                ? "text-red-500"
                                : "text-foreground"
                                }`}
                            >
                              {item.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="mt-8 pt-8 border-t border-border/50">
                      <h4 className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-secondary mb-4">
                        Follow Us
                      </h4>
                      <div className="flex gap-3">
                        <a
                          href="https://www.facebook.com/milonholdingsltd"
                          className="w-10 h-10 flex items-center justify-center border border-border text-foreground-muted hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                          aria-label="Facebook"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </a>
                        <a
                          href="#"
                          className="w-10 h-10 flex items-center justify-center border border-border text-foreground-muted hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                          aria-label="LinkedIn"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </a>
                        <a
                          href="#"
                          className="w-10 h-10 flex items-center justify-center border border-border text-foreground-muted hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                          aria-label="Instagram"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Map Placeholder */}
              </div>
            </div>
            <ScrollReveal delay={250}>
              <div className="mt-24 bg-surface-muted border border-border/50 h-100 flex items-center justify-center">
                <iframe className="h-full w-full" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.054845775392!2d90.41130062533578!3d23.7454235286738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b86188b13eb1%3A0x1625457e5bc99f7b!2z4Ka54KeL4Ka44Ka-4KarIOCmtuCmquCmv-CmgiDgppXgpq7gpqrgp43gprLgp4fgppXgp43gprg!5e0!3m2!1sen!2sbd!4v1787139714147!5m2!1sen!2sbd"></iframe>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

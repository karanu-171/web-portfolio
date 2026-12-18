import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { profile } from "../../data/profile";

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_PUBLIC_KEY
      )
      .then(
        () => {
          e.target.reset();
          toast.success("Message sent. I'll get back to you soon.");
        },
        (error) => {
          console.error(error.text);
          toast.error("Message not sent. Please email me directly.");
        }
      )
      .finally(() => setSending(false));
  };

  const direct = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Phone", value: profile.phone, href: profile.phoneHref },
    { label: "Based in", value: profile.location },
  ];

  return (
    <section id="contact" className="band bg-panel">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Contact</h2>
          <p className="self-end text-[17px] text-muted md:text-lg">
            Hiring for backend, fintech or identity work? Send a message and I'll reply by email.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <dl className="space-y-6">
              {direct.map((d) => (
                <div key={d.label}>
                  <dt className="text-sm font-semibold text-muted">{d.label}</dt>
                  <dd className="mt-1 break-words text-xl font-semibold">
                    {d.href ? (
                      <a href={d.href} className="link">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-line">
                <BsGithub size={18} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-line">
                <BsLinkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>

          <form ref={form} onSubmit={sendEmail} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold" htmlFor="userName">
                Name
              </label>
              <input className="field" name="user_name" id="userName" type="text" autoComplete="name" required />
            </div>
            <div>
              <label className="mb-2 block font-semibold" htmlFor="userEmail">
                Email
              </label>
              <input className="field" name="user_email" id="userEmail" type="email" autoComplete="email" required />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block font-semibold" htmlFor="message">
                Message
              </label>
              <textarea id="message" name="message" rows="6" className="field resize-y" required />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="btn-solid disabled:opacity-60" disabled={sending}>
                {sending ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

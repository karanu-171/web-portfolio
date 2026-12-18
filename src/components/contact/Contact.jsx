import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { profile } from "../../data/profile";

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        import.meta.env.REACT_APP_SERVICE_ID,
        import.meta.env.REACT_APP_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.REACT_APP_PUBLIC_KEY }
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

  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="h2">
            Let's build something <span className="serif italic tracking-normal text-accent">people can trust</span>
          </h2>
          <p className="mt-5 max-w-[44ch] text-[17px] text-muted">
            Working on backend, fintech or digital identity? Email me, call, or send a message here.
          </p>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="eyebrow">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${profile.email}`} className="link break-all text-[clamp(18px,2.2vw,24px)] font-semibold">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Phone</dt>
              <dd className="mt-1">
                <a href={profile.phoneHref} className="link text-[18px] font-semibold">
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd className="mt-1 text-[18px] font-semibold">{profile.location}</dd>
            </div>
          </dl>
        </div>

        <form ref={form} onSubmit={sendEmail} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <label className="mb-2 block text-[14px] font-semibold" htmlFor="userName">
              Name
            </label>
            <input className="field" name="user_name" id="userName" type="text" autoComplete="name" required />
          </div>
          <div>
            <label className="mb-2 block text-[14px] font-semibold" htmlFor="userEmail">
              Email
            </label>
            <input className="field" name="user_email" id="userEmail" type="email" autoComplete="email" required />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-2 block text-[14px] font-semibold" htmlFor="message">
              Message
            </label>
            <textarea id="message" name="message" rows="5" className="field resize-y" required />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary w-full disabled:opacity-60 sm:w-auto" disabled={sending}>
              {sending ? "Sending…" : "Send message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;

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

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <p className="text-[17px] md:text-lg">
        Hiring for backend, fintech or identity work? Email{" "}
        <a href={`mailto:${profile.email}`} className="link font-semibold">
          {profile.email}
        </a>
        , call{" "}
        <a href={profile.phoneHref} className="link font-semibold whitespace-nowrap">
          {profile.phone}
        </a>
        , or send a message here.
      </p>

      <form ref={form} onSubmit={sendEmail} className="mt-8 grid gap-5 sm:grid-cols-2">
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
          <textarea id="message" name="message" rows="5" className="field resize-y" required />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="btn-solid disabled:opacity-60" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";
import { FormStatusMessage, submitToWeb3Forms, type FormStatus } from "../lib/web3forms";
export const Route = createFileRoute("/contact")({ component: Contact });
function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setStatus("submitting");
    setStatus(
      (await submitToWeb3Forms(event, "New contact enquiry - RB Engineering", "contact_enquiry"))
        ? "success"
        : "error",
    );
  };
  return (
    <Page
      eyebrow="07 / Start a conversation"
      title={
        <>
          Let's build something <em>stronger.</em>
        </>
      }
      intro="Tell us what you're working on. Our team will help you find the right electrode solution for the job."
    >
      <section className="contact-page">
        <div className="get-in-touch-panel">
          <h2>GET IN TOUCH</h2>
          <div className="get-in-touch-details">
            <p>
              <b>Email:</b>
              <span>rbengineering1412@gmail.com</span>
            </p>
            <p>
              <b>Phone No:</b>
              <span>
                +91 12345 67890
                <br />
                +91 98765 43210
              </span>
            </p>
            <p>
              <b>Address:</b>
              <span>A-87/2, Phase 2, Nardana MIDC, Dhule, Maharashtra - 425406, India</span>
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Full name
              <input name="full_name" required placeholder="Your name" />
            </label>
            <label>
              Company name
              <input name="company" placeholder="Company" />
            </label>
          </div>
          <label>
            Email address
            <input name="email" type="email" required placeholder="you@company.com" />
          </label>
          <label>
            Interested product
            <select name="product" defaultValue="">
              <option value="" disabled>
                Select a product
              </option>
              <option>Mild Steel Welding Electrodes</option>
              <option>Stainless Steel Welding Electrodes</option>
              <option>Low Hydrogen Welding Electrodes</option>
              <option>Hard Facing Welding Electrodes</option>
            </select>
          </label>
          <label>
            How can we help?
            <textarea name="message" rows={5} placeholder="Tell us about your requirement" />
          </label>
          <button className="button button-orange" type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending..." : "Send enquiry"} <ArrowRight />
          </button>
          <FormStatusMessage status={status} />
        </form>
      </section>
    </Page>
  );
}

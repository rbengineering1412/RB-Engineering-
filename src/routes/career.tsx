import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";
import { FormStatusMessage, submitToWeb3Forms, type FormStatus } from "../lib/web3forms";

export const Route = createFileRoute("/career")({ component: Career });

function Career() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setStatus("submitting");
    setStatus(
      (await submitToWeb3Forms(event, "New career application - RB Engineering", "career_application"))
        ? "success"
        : "error",
    );
  };
  return (
    <div className="career-route">
      <Page title="CAREERS">
        <section className="career-page">
          <div className="career-copy">
            <div className="section-kicker">Join RB Engineering</div>
            <h2>
              Grow with <em>purpose.</em>
            </h2>
            <p>
              We welcome people who care about their craft, take ownership and want to contribute to
              dependable engineering.
            </p>
            <div className="career-points">
              <span>Quality-led work</span>
              <span>Collaborative culture</span>
              <span>Opportunity to grow</span>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Full name
                <input name="full_name" required placeholder="Your name" />
              </label>
              <label>
                Email address
                <input name="email" type="email" required placeholder="you@company.com" />
              </label>
            </div>
            <label>
              Position of interest
              <input name="position" placeholder="Role or department" />
            </label>
            <label>
              Resume / portfolio link
              <input name="resume_link" type="url" placeholder="https://" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} placeholder="Tell us about yourself" />
            </label>
            <button
              className="button button-orange"
              type="submit"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Sending..." : "Send application"} <ArrowRight />
            </button>
            <FormStatusMessage status={status} />
          </form>
        </section>
      </Page>
    </div>
  );
}

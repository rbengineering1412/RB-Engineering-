import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";
import { FormStatusMessage, submitToWeb3Forms, type FormStatus } from "../lib/web3forms";

export const Route = createFileRoute("/feedback/general")({ component: GeneralFeedback });

function GeneralFeedback() {
  return (
    <div className="feedback-general-page">
      <Page>
        <FeedbackForm />
      </Page>
    </div>
  );
}

function FeedbackForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setStatus("submitting");
    setStatus(
      (await submitToWeb3Forms(event, "General feedback - RB Engineering", "general_feedback")) ? "success" : "error",
    );
  };
  return (
    <section className="feedback-page">
      <div className="feedback-note">
        <div className="section-kicker">We value your input</div>
        <h2>
          Help us serve you <em>better.</em>
        </h2>
        <p>Your feedback is reviewed by our team and helps us improve our products and service.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Full name
            <input name="full_name" required aria-required="true" placeholder="Your name" />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              required
              aria-required="true"
              placeholder="you@company.com"
            />
          </label>
        </div>
        <label>
          Company name
          <input name="company" required aria-required="true" placeholder="Company" />
        </label>
        <label>
          Your feedback
          <textarea
            name="feedback"
            required
            aria-required="true"
            rows={6}
            placeholder="Tell us about your experience"
          />
        </label>
        <button className="button button-orange" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Submit feedback"} <ArrowRight />
        </button>
        <FormStatusMessage status={status} />
      </form>
    </section>
  );
}

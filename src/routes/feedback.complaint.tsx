import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Page } from "../lib/site";
import { FormStatusMessage, submitToWeb3Forms, type FormStatus } from "../lib/web3forms";

export const Route = createFileRoute("/feedback/complaint")({ component: ProductComplaint });

function ProductComplaint() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setStatus("submitting");
    setStatus(
      (await submitToWeb3Forms(event, "Product complaint - RB Engineering", "product_complaint")) ? "success" : "error",
    );
  };
  return (
    <div className="complaint-page-route">
      <Page>
        <section className="feedback-page">
          <div className="feedback-note">
            <div className="section-kicker">Product support</div>
            <h2>
              We take every concern <em>seriously.</em>
            </h2>
            <p>
              Please provide the product and issue details so our team can investigate and respond.
            </p>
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
            <div className="form-row">
              <label>
                Product
                <select name="product" required aria-required="true" defaultValue="">
                  <option value="" disabled>
                    Select a product
                  </option>
                  <option>Mild Steel Electrodes</option>
                  <option>Low Hydrogen Electrodes</option>
                  <option>Stainless Steel Electrodes</option>
                  <option>Hard Facing Electrodes</option>
                </select>
              </label>
              <label>
                Batch / invoice number
                <input
                  name="batch_number"
                  required
                  aria-required="true"
                  placeholder="Batch or invoice number"
                />
              </label>
            </div>
            <label>
              Complaint details
              <textarea
                name="complaint_details"
                required
                aria-required="true"
                rows={6}
                placeholder="Describe the product issue"
              />
            </label>
            <button
              className="button button-orange"
              type="submit"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Sending..." : "Submit complaint"} <ArrowRight />
            </button>
            <FormStatusMessage status={status} />
          </form>
        </section>
      </Page>
    </div>
  );
}

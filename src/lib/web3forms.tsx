import type { FormEvent } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "1b9fbbf1-cf3a-459c-b06e-bfb81ee2d392";

export type FormStatus = "idle" | "submitting" | "success" | "error";

export async function submitToWeb3Forms(
  event: FormEvent<HTMLFormElement>,
  subject: string,
): Promise<boolean> {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("subject", subject);
  formData.append("from_name", "RB Engineering Website");
  formData.append("botcheck", "");

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: formData });
    const result = (await response.json()) as { success?: boolean };
    if (!response.ok || !result.success) throw new Error("Web3Forms rejected the submission");
    form.reset();
    return true;
  } catch {
    return false;
  }
}

export function FormStatusMessage({ status }: { status: FormStatus }) {
  if (status === "success") return <p className="form-status form-status-success" role="status">Thank you. Your message has been sent successfully.</p>;
  if (status === "error") return <p className="form-status form-status-error" role="alert">Unable to send right now. Please try again or email us directly.</p>;
  return null;
}

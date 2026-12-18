import { useId, useState, type FormEvent, type CSSProperties } from "react";
import { createClient } from "@/lib/supabase/client";
import { getAuthCallbackUrl } from "@/lib/supabase/config";
import styles from "@/styles/Auth.module.css";

type SupabaseMagicLinkFormProps = {
  emailLabel?: string;
  inputPlaceholder?: string;
  buttonLabel?: string;
  sentMessage?: string;
  retryLabel?: string;
  className?: string;
  style?: CSSProperties;
};

const DEFAULT_SENT_MESSAGE =
  "If this email can be used, we’ll send a secure sign-in link. Open it to continue.";

export function SupabaseMagicLinkForm({
  emailLabel = "Email address",
  inputPlaceholder = "you@example.com",
  buttonLabel = "Send sign-in link",
  sentMessage = DEFAULT_SENT_MESSAGE,
  retryLabel = "Use a different email",
  className,
  style,
}: SupabaseMagicLinkFormProps) {
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const { error } = await createClient().auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: getAuthCallbackUrl() },
      });

      if (error) {
        const authError = error as { code?: string; status?: number };
        setErrorMessage(
          authError.status === 429 || authError.code === "over_email_send_rate_limit"
            ? "Too many requests. Please wait a moment before trying again."
            : "We couldn’t send a link right now. Check the address and try again."
        );
        return;
      }

      setIsSent(true);
    } catch {
      setErrorMessage("We couldn’t send a link right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setErrorMessage(null);
    setIsSent(false);
  }

  return (
    <div className={className} style={style}>
      {isSent ? (
        <div className={styles.form}>
          <p className={styles.notice} role="status" aria-live="polite">
            {sentMessage}
          </p>
          <button className={styles.textLink} onClick={resetForm} type="button">
            {retryLabel}
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor={emailId}>
              {emailLabel}
            </label>
            <input
              autoComplete="email"
              className={styles.input}
              id={emailId}
              inputMode="email"
              maxLength={320}
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder={inputPlaceholder}
              required
              type="email"
              value={email}
            />
          </div>
          {errorMessage ? (
            <p className={styles.error} role="alert" aria-live="polite">
              {errorMessage}
            </p>
          ) : null}
          <button className={styles.submit} disabled={isSubmitting} type="submit">
            {isSubmitting ? "Sending link…" : buttonLabel}
          </button>
        </form>
      )}
    </div>
  );
}

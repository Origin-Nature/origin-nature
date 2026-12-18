import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { AuthPanel } from "@/components/auth/AuthPanel";
import { SupabaseMagicLinkForm } from "@/components/auth/SupabaseMagicLinkForm";
import styles from "@/styles/Auth.module.css";

export default function LoginPage() {
  const router = useRouter();
  const callbackError = router.query.error === "callback";

  return (
    <>
      <Head>
        <title>Sign in | Origin Nature</title>
        <meta name="description" content="Sign in to your Origin Nature account with an email link." />
      </Head>
      <AuthPanel
        title="Welcome back"
        description="Enter your email and we’ll send you a secure sign-in link."
        footer={
          <>
            New here?{" "}
            <Link className={styles.textLink} href="/auth/sign-up">
              Create an account
            </Link>
          </>
        }
      >
        {callbackError ? (
          <p className={styles.error} role="alert" aria-live="polite">
            That link could not be verified. Request a new one to continue.
          </p>
        ) : null}
        <SupabaseMagicLinkForm buttonLabel="Email me a sign-in link" />
      </AuthPanel>
    </>
  );
}

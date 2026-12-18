import Head from "next/head";
import Link from "next/link";
import { AuthPanel } from "@/components/auth/AuthPanel";
import { SupabaseMagicLinkForm } from "@/components/auth/SupabaseMagicLinkForm";
import styles from "@/styles/Auth.module.css";

export default function SignUpPage() {
  return (
    <>
      <Head>
        <title>Create account | Origin Nature</title>
        <meta name="description" content="Create an Origin Nature account using an email link." />
      </Head>
      <AuthPanel
        title="Create your account"
        description="Enter your email and we’ll send you a secure link to get started."
        footer={
          <>
            Already have an account?{" "}
            <Link className={styles.textLink} href="/auth/login">
              Sign in
            </Link>
          </>
        }
      >
        <SupabaseMagicLinkForm buttonLabel="Email me a sign-up link" />
      </AuthPanel>
    </>
  );
}

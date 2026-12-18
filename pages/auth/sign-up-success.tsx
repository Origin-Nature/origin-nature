import Head from "next/head";
import Link from "next/link";
import { AuthPanel } from "@/components/auth/AuthPanel";
import styles from "@/styles/Auth.module.css";

export default function SignUpSuccessPage() {
  return (
    <>
      <Head>
        <title>Check your email | Origin Nature</title>
        <meta name="description" content="Use your email link to securely access your account." />
      </Head>
      <AuthPanel
        title="Check your inbox"
        description="If this email can be used, you’ll receive a secure link. Open it to finish signing in."
        footer={
          <Link className={styles.textLink} href="/auth/login">
            Return to sign in
          </Link>
        }
      >
        <p className={styles.notice}>
          New accounts are created automatically when you request a magic link.
        </p>
      </AuthPanel>
    </>
  );
}

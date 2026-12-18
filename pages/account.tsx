import Head from "next/head";
import type { GetServerSideProps } from "next";
import { AuthPanel } from "@/components/auth/AuthPanel";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { createPagesServerClient } from "@/lib/supabase/pages-server";
import styles from "@/styles/Auth.module.css";

type AccountPageProps = { email: string };

export const getServerSideProps: GetServerSideProps<AccountPageProps> = async ({
  req,
  res,
}) => {
  const supabase = createPagesServerClient(req, res);
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      redirect: { destination: "/auth/login", permanent: false },
    };
  }

  return { props: { email: user.email ?? "" } };
};

export default function AccountPage({ email }: AccountPageProps) {
  return (
    <>
      <Head>
        <title>Your account | Origin Nature</title>
        <meta name="description" content="Manage your Origin Nature account session." />
      </Head>
      <AuthPanel
        title="Your account"
        description="You are signed in."
      >
        <p className={styles.accountEmail}>
          Signed in as <strong>{email}</strong>
        </p>
        <SignOutButton />
      </AuthPanel>
    </>
  );
}

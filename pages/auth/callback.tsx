import type { GetServerSideProps } from "next";
import { AuthPanel } from "@/components/auth/AuthPanel";
import { createPagesServerClient } from "@/lib/supabase/pages-server";

export const getServerSideProps: GetServerSideProps = async ({ req, res, query }) => {
  const code = typeof query.code === "string" ? query.code : null;
  const requestedNext = typeof query.next === "string" ? query.next : "/account";
  const destination =
    requestedNext.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/account";

  if (!code) {
    return {
      redirect: { destination: "/auth/login?error=callback", permanent: false },
    };
  }

  const supabase = createPagesServerClient(req, res);
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return {
      redirect: { destination: "/auth/login?error=callback", permanent: false },
    };
  }

  return { redirect: { destination, permanent: false } };
};

export default function AuthCallbackPage() {
  return (
    <AuthPanel title="Verifying your email" description="Finishing sign-in…">
      <p role="status">Please wait while we verify your link.</p>
    </AuthPanel>
  );
}

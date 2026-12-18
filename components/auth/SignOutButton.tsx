import { useState } from "react";
import { useRouter } from "next/router";
import { createClient } from "@/lib/supabase/client";
import styles from "@/styles/Auth.module.css";

export function SignOutButton() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    setHasError(false);

    try {
      const { error } = await createClient().auth.signOut();
      if (error) {
        setHasError(true);
        return;
      }
      await router.replace("/auth/login");
    } catch {
      setHasError(true);
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className={styles.form}>
      <button
        className={styles.submit}
        disabled={isSigningOut}
        onClick={handleSignOut}
        type="button"
      >
        {isSigningOut ? "Signing out…" : "Sign out"}
      </button>
      {hasError ? (
        <p className={styles.notice} role="alert">
          We could not sign you out. Please try again.
        </p>
      ) : null}
    </div>
  );
}

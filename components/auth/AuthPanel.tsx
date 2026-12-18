import type { ReactNode } from "react";
import Link from "next/link";
import styles from "@/styles/Auth.module.css";

type AuthPanelProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthPanel({
  title,
  description,
  children,
  footer,
}: AuthPanelProps) {
  return (
    <main className={styles.page}>
      <section className={styles.panel} aria-labelledby="auth-title">
        <Link className={styles.wordmark} href="/">
          Origin Nature
        </Link>
        <div className={styles.intro}>
          <h1 className={styles.title} id="auth-title">
            {title}
          </h1>
          <p className={styles.description}>{description}</p>
        </div>
        {children}
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </section>
    </main>
  );
}

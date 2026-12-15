"use client";

import { useRouter } from "next/navigation";
import styles from "./dashboard.module.css";

export default function Dashboard() {
  const router = useRouter();

  function handleLogout() {
    router.push("/");
  }

  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <h2>My Dashboard</h2>

        <button className={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className={styles.content}>
        <h1>Welcome to Dashboard!</h1>
        <p>You have successfully logged in.</p>
      </section>
    </main>
  );
}

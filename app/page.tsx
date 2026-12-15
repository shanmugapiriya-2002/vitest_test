"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { useState } from "react";
import MswProvider from "../mock/msw-provider";

export default function Home() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();

    const form = event.currentTarget.form;
    if (!form) return;

    if (!form.reportValidity()) return;

    setLoading(true);
    setMessage("");

    const formData = new FormData(form);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // try {
    //   const response = await fetch(
    //     `http://localhost:4010/user/login?username=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
    //   );

    //   if (!response.ok) {
    //     throw new Error("Login API failed");
    //   }

    //   const data = await response.text();

    //   console.log("Mock API Response:", data);

    //   setMessage(`Mock API Response: ${data}`);

    //   router.push("/dashboard");
    // } catch (error) {
    //   console.error(error);
    //   setMessage("Unable to connect to Mock Server");
    // } finally {
    //   setLoading(false);
    // }

    try {
      const response = await fetch("http://localhost:4011/api/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      console.log("Mock API Response:", data);

      setMessage(data.message);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to Mock Server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <MswProvider />
      <main className={styles.container}>
        <div className={styles.loginCard}>
          <h1>Welcome Back!</h1>
          <p className={styles.subtitle}>Please login to your account</p>

          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className={styles.loginButton}
              disabled={loading}
              onClick={handleLogin}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {message && <p>{message}</p>}
          </form>
        </div>
      </main>
    </>
  );
}

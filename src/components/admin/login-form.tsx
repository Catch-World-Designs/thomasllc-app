"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CircleCheck, Eye, EyeOff, LockKeyhole, UserPlus } from "lucide-react";
import { executeRecaptcha, RecaptchaWidget } from "./recaptcha-widget";
import styles from "./login-form.module.css";

type Mode = "login" | "register";

export function LoginForm({
  recaptchaSiteKey,
  nonce,
  localDevelopment = false,
  initialMessage,
}: {
  recaptchaSiteKey: string;
  nonce?: string;
  localDevelopment?: boolean;
  initialMessage?: { type: "success" | "error"; text: string };
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [message, setMessage] = useState(initialMessage?.text || "");
  const [messageType, setMessageType] = useState<"success" | "error">(initialMessage?.type || "success");
  const [showPassword, setShowPassword] = useState(false);

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setMessage("");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    if (mode === "register" && data.password !== data.confirmPassword) {
      setMessageType("error");
      setMessage("Passwords match nahi kar rahe.");
      return;
    }
    setStatus("loading");
    setMessage("");
    let captchaToken = "";
    if (recaptchaSiteKey) {
      try {
        captchaToken = await executeRecaptcha(
          recaptchaSiteKey,
          mode === "login" ? "admin_login" : "admin_register",
        );
      } catch {
        setStatus("idle");
        setMessageType("error");
        setMessage("Security verification load nahi hui. Page refresh karke dobara try karein.");
        return;
      }
    }
    const response = await fetch(mode === "login" ? "/api/admin/login" : "/api/admin/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, captchaToken }),
    });
    const result = await response.json();
    setStatus("idle");

    if (!response.ok) {
      setMessageType("error");
      setMessage(result.error || (mode === "login" ? "Unable to sign in." : "Unable to register."));
      return;
    }

    if (mode === "login") {
      router.push("/admin");
      router.refresh();
      return;
    }

    form.reset();
    setMessageType("success");
    setMessage(result.message || "Verification email send ho gayi.");
  }

  return (
    <div className={styles.auth}>
      <div className={styles.tabs} role="tablist" aria-label="Account access">
        <button
          className={mode === "login" ? styles.activeTab : ""}
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          onClick={() => switchMode("login")}
        >
          Existing Account
        </button>
        <button
          className={mode === "register" ? styles.activeTab : ""}
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          onClick={() => switchMode("register")}
        >
          New Registration
        </button>
      </div>

      <div className={styles.intro}>
        <p>{mode === "login" ? "Authorized Access" : "Request Access"}</p>
        <h2>{mode === "login" ? "Welcome back." : "Create your account."}</h2>
        <span>
          {mode === "login"
            ? "Sign in with your approved administrator credentials."
            : "Verify your email first. An existing administrator will approve dashboard access."}
        </span>
      </div>

      {message ? (
        <p className={`${styles.message} ${messageType === "success" ? styles.success : styles.error}`} role="status">
          {messageType === "success" ? <CircleCheck aria-hidden="true" /> : null}
          {message}
        </p>
      ) : null}

      <form
        className={styles.form}
        method="post"
        action={mode === "login" ? "/api/admin/login" : "/api/admin/register"}
        onSubmit={submit}
      >
        {mode === "register" ? (
          <div>
            <label htmlFor="admin-name">Full Name</label>
            <input id="admin-name" name="name" autoComplete="name" minLength={2} required />
          </div>
        ) : null}

        <div>
          <label htmlFor="admin-email">Email</label>
          <input id="admin-email" name="email" type="email" autoComplete="email" required />
        </div>

        <div>
          <label htmlFor="admin-password">Password</label>
          <div className={styles.passwordField}>
            <input
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              minLength={mode === "register" ? 12 : 1}
              maxLength={128}
              pattern={mode === "register" ? "(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{12,128}" : undefined}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </button>
          </div>
          {mode === "register" ? <small>12+ characters with uppercase, lowercase, number and symbol.</small> : null}
        </div>

        {mode === "register" ? (
          <div>
            <label htmlFor="admin-confirm-password">Confirm Password</label>
            <input
              id="admin-confirm-password"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,128}"
              required
            />
          </div>
        ) : null}

        <RecaptchaWidget siteKey={recaptchaSiteKey} nonce={nonce} />

        {!recaptchaSiteKey && !localDevelopment ? (
          <p className={styles.captchaNotice}>
            reCAPTCHA development hook ready hai. Production protection ke liye Google Site Key aur Secret Key configure karein.
          </p>
        ) : null}

        <button className={styles.submit} type="submit" disabled={status === "loading"}>
          {mode === "login" ? <LockKeyhole aria-hidden="true" /> : <UserPlus aria-hidden="true" />}
          {status === "loading"
            ? mode === "login" ? "Signing in…" : "Sending verification…"
            : mode === "login" ? "Secure Sign In" : "Register & Verify Email"}
          <ArrowRight aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

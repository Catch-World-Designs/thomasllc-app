import styles from "./forms.module.css";

type FormStatusProps = {
  status: "idle" | "submitting" | "success" | "error";
  successMessage: string;
  errorMessage?: string;
};

export function FormStatus({ status, successMessage, errorMessage }: FormStatusProps) {
  if (status === "idle" || status === "submitting") return null;
  return (
    <div
      className={`${styles.status} ${status === "success" ? styles.statusSuccess : styles.statusError}`}
      role="status"
      aria-live="polite"
    >
      {status === "success" ? successMessage : errorMessage || "We could not submit the form. Please try again."}
    </div>
  );
}

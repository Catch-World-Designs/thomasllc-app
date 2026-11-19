"use client";

import { useState } from "react";
import { CircleCheck, MailCheck, Plus, Save, Send, Trash2, TriangleAlert } from "lucide-react";
import styles from "./notification-settings.module.css";

export type NotificationRecipientRow = {
  id: string;
  label: string | null;
  email: string;
  active: boolean;
  contactEnabled: boolean;
  investorEnabled: boolean;
  propertyEnabled: boolean;
};

type EditableFields = Omit<NotificationRecipientRow, "id">;

const blankRecipient: EditableFields = {
  label: "",
  email: "",
  active: true,
  contactEnabled: true,
  investorEnabled: true,
  propertyEnabled: true,
};

export function NotificationSettings({
  initialRecipients,
  deliveryConfigured,
  sender,
}: {
  initialRecipients: NotificationRecipientRow[];
  deliveryConfigured: boolean;
  sender: string;
}) {
  const [recipients, setRecipients] = useState(initialRecipients);
  const [newRecipient, setNewRecipient] = useState<EditableFields>(blankRecipient);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  function notify(text: string, type: "success" | "error" = "success") {
    setMessage(text);
    setMessageType(type);
  }

  function updateLocal(id: string, changes: Partial<EditableFields>) {
    setRecipients((current) =>
      current.map((recipient) => recipient.id === id ? { ...recipient, ...changes } : recipient),
    );
  }

  async function addRecipient(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusyId("new");
    setMessage("");
    const response = await fetch("/api/admin/notification-recipients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecipient),
    });
    const result = await response.json();
    setBusyId(null);
    if (!response.ok) {
      notify(result.error || "Recipient add nahi ho saka.", "error");
      return;
    }
    setRecipients((current) => [...current, result]);
    setNewRecipient(blankRecipient);
    notify(`${result.email} notification list mein add ho gaya.`);
  }

  async function saveRecipient(recipient: NotificationRecipientRow) {
    setBusyId(recipient.id);
    setMessage("");
    const response = await fetch(`/api/admin/notification-recipients/${recipient.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: recipient.label || "",
        email: recipient.email,
        active: recipient.active,
        contactEnabled: recipient.contactEnabled,
        investorEnabled: recipient.investorEnabled,
        propertyEnabled: recipient.propertyEnabled,
      }),
    });
    const result = await response.json();
    setBusyId(null);
    if (!response.ok) {
      notify(result.error || "Recipient save nahi ho saka.", "error");
      return;
    }
    setRecipients((current) => current.map((item) => item.id === result.id ? result : item));
    notify(`${result.email} ki settings save ho gayi hain.`);
  }

  async function deleteRecipient(recipient: NotificationRecipientRow) {
    if (!window.confirm(`${recipient.email} ko notification list se remove karna hai?`)) return;
    setBusyId(recipient.id);
    const response = await fetch(`/api/admin/notification-recipients/${recipient.id}`, { method: "DELETE" });
    setBusyId(null);
    if (!response.ok) {
      const result = await response.json();
      notify(result.error || "Recipient remove nahi ho saka.", "error");
      return;
    }
    setRecipients((current) => current.filter((item) => item.id !== recipient.id));
    notify(`${recipient.email} notification list se remove ho gaya.`);
  }

  async function sendTest(recipient: NotificationRecipientRow) {
    setBusyId(`test-${recipient.id}`);
    setMessage("");
    const response = await fetch("/api/admin/notification-recipients/test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: recipient.email }),
    });
    const result = await response.json();
    setBusyId(null);
    if (!response.ok) {
      notify(result.error || "Test email send nahi hui.", "error");
      return;
    }
    notify(`Test email ${recipient.email} par send ho gayi.`);
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p>Administration</p>
          <h1>Email Notifications</h1>
          <span>Website form submissions kin inboxes mein receive hongi, yahan manage karein.</span>
        </div>
        <div className={`${styles.deliveryStatus} ${deliveryConfigured ? styles.ready : styles.needsSetup}`}>
          {deliveryConfigured ? <CircleCheck aria-hidden="true" /> : <TriangleAlert aria-hidden="true" />}
          <div>
            <strong>{deliveryConfigured ? "Delivery service connected" : "Delivery service needs setup"}</strong>
            <span>{deliveryConfigured ? `Sender: ${sender}` : "Recipient settings save hongi, lekin email provider key required hai."}</span>
          </div>
        </div>
      </header>

      {message ? (
        <div className={`${styles.message} ${messageType === "error" ? styles.messageError : ""}`} role="status">
          {message}
        </div>
      ) : null}

      <section className={styles.summary}>
        <MailCheck aria-hidden="true" />
        <div>
          <strong>Dashboard + email delivery</strong>
          <p>Har valid submission database aur dashboard mein save hoti hai. Email notification active recipients ko uske baad send hoti hai.</p>
        </div>
        <span>{recipients.filter((recipient) => recipient.active).length} active inboxes</span>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <p>Recipients</p>
            <h2>Notification inboxes</h2>
          </div>
          <span>Har inbox ke liye required form categories select karein.</span>
        </div>

        <div className={styles.recipientList}>
          {recipients.map((recipient) => (
            <article className={styles.recipientCard} key={recipient.id}>
              <div className={styles.cardTop}>
                <div className={styles.field}>
                  <label htmlFor={`label-${recipient.id}`}>Inbox label</label>
                  <input
                    id={`label-${recipient.id}`}
                    value={recipient.label || ""}
                    onChange={(event) => updateLocal(recipient.id, { label: event.target.value })}
                    placeholder="e.g. Primary Operations"
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor={`email-${recipient.id}`}>Recipient email</label>
                  <input
                    id={`email-${recipient.id}`}
                    type="email"
                    value={recipient.email}
                    onChange={(event) => updateLocal(recipient.id, { email: event.target.value })}
                    required
                  />
                </div>
                <label className={styles.activeToggle}>
                  <input
                    type="checkbox"
                    checked={recipient.active}
                    onChange={(event) => updateLocal(recipient.id, { active: event.target.checked })}
                  />
                  <span aria-hidden="true" />
                  {recipient.active ? "Active" : "Paused"}
                </label>
              </div>

              <fieldset className={styles.categories}>
                <legend>Receive submissions from</legend>
                <label>
                  <input
                    type="checkbox"
                    checked={recipient.contactEnabled}
                    onChange={(event) => updateLocal(recipient.id, { contactEnabled: event.target.checked })}
                  />
                  Contact inquiries
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={recipient.investorEnabled}
                    onChange={(event) => updateLocal(recipient.id, { investorEnabled: event.target.checked })}
                  />
                  Investor inquiries
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={recipient.propertyEnabled}
                    onChange={(event) => updateLocal(recipient.id, { propertyEnabled: event.target.checked })}
                  />
                  Property submissions
                </label>
              </fieldset>

              <div className={styles.cardActions}>
                <button type="button" onClick={() => sendTest(recipient)} disabled={busyId !== null || !deliveryConfigured}>
                  <Send aria-hidden="true" /> {busyId === `test-${recipient.id}` ? "Sending…" : "Send Test"}
                </button>
                <button className={styles.save} type="button" onClick={() => saveRecipient(recipient)} disabled={busyId !== null}>
                  <Save aria-hidden="true" /> {busyId === recipient.id ? "Saving…" : "Save Changes"}
                </button>
                <button
                  className={styles.delete}
                  type="button"
                  onClick={() => deleteRecipient(recipient)}
                  disabled={busyId !== null}
                  aria-label={`Remove ${recipient.email}`}
                >
                  <Trash2 aria-hidden="true" /> Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <form className={styles.addPanel} onSubmit={addRecipient}>
        <div className={styles.addHeading}>
          <Plus aria-hidden="true" />
          <div>
            <p>Add recipient</p>
            <h2>Connect another inbox</h2>
          </div>
        </div>
        <div className={styles.addFields}>
          <div className={styles.field}>
            <label htmlFor="new-recipient-label">Inbox label</label>
            <input
              id="new-recipient-label"
              value={newRecipient.label || ""}
              onChange={(event) => setNewRecipient((current) => ({ ...current, label: event.target.value }))}
              placeholder="e.g. Acquisition Team"
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="new-recipient-email">Email address</label>
            <input
              id="new-recipient-email"
              type="email"
              value={newRecipient.email}
              onChange={(event) => setNewRecipient((current) => ({ ...current, email: event.target.value }))}
              placeholder="name@company.com"
              required
            />
          </div>
          <button type="submit" disabled={busyId !== null}>
            <Plus aria-hidden="true" /> {busyId === "new" ? "Adding…" : "Add Inbox"}
          </button>
        </div>
        <fieldset className={styles.categories}>
          <legend>Receive submissions from</legend>
          <label>
            <input
              type="checkbox"
              checked={newRecipient.contactEnabled}
              onChange={(event) => setNewRecipient((current) => ({ ...current, contactEnabled: event.target.checked }))}
            />
            Contact inquiries
          </label>
          <label>
            <input
              type="checkbox"
              checked={newRecipient.investorEnabled}
              onChange={(event) => setNewRecipient((current) => ({ ...current, investorEnabled: event.target.checked }))}
            />
            Investor inquiries
          </label>
          <label>
            <input
              type="checkbox"
              checked={newRecipient.propertyEnabled}
              onChange={(event) => setNewRecipient((current) => ({ ...current, propertyEnabled: event.target.checked }))}
            />
            Property submissions
          </label>
        </fieldset>
      </form>
    </div>
  );
}

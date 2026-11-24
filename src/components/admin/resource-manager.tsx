/* eslint-disable @next/next/no-html-link-for-pages -- Native anchor is required for the authenticated CSV download. */

"use client";

import { useMemo, useState } from "react";
import { Download, Edit3, Eye, ExternalLink, Facebook, Instagram, Linkedin, Plus, Save, Trash2, Upload, UserCheck, X } from "lucide-react";
import { siteConfig } from "@/lib/site";
import styles from "./resource-manager.module.css";

type Row = Record<string, unknown> & { id: string };
type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "select" | "number" | "email" | "password" | "checkbox";
  options?: string[];
  required?: boolean;
};

const fieldsBySection: Record<string, Field[]> = {
  pages: [
    { name: "title", label: "Page Title", required: true },
    { name: "slug", label: "URL Slug", required: true },
    { name: "heroTitle", label: "Hero Heading", required: true },
    { name: "heroSubtitle", label: "Hero Subtitle", type: "textarea" },
    { name: "bodyContent", label: "Body Content", type: "textarea" },
    { name: "seoTitle", label: "SEO Title" },
    { name: "seoDescription", label: "SEO Description", type: "textarea" },
    { name: "seoKeywords", label: "SEO Keywords", type: "textarea" },
    { name: "status", label: "Status", type: "select", options: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
  ],
  projects: [
    { name: "title", label: "Project Title", required: true },
    { name: "slug", label: "URL Slug", required: true },
    { name: "category", label: "Category", required: true },
    { name: "location", label: "Location" },
    { name: "summary", label: "Summary", type: "textarea", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "image", label: "Image URL" },
    { name: "featured", label: "Featured", type: "checkbox" },
    { name: "status", label: "Status", type: "select", options: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
  ],
  news: [
    { name: "title", label: "Post Title", required: true },
    { name: "slug", label: "URL Slug", required: true },
    { name: "category", label: "Category", required: true },
    { name: "excerpt", label: "Excerpt", type: "textarea", required: true },
    { name: "content", label: "Article Content", type: "textarea" },
    { name: "featuredImage", label: "Featured Image URL" },
    { name: "author", label: "Author" },
    { name: "seoTitle", label: "SEO Title" },
    { name: "seoDescription", label: "SEO Description", type: "textarea" },
    { name: "status", label: "Status", type: "select", options: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
  ],
  portfolio: [
    { name: "title", label: "Title", required: true },
    { name: "category", label: "Category", required: true },
    { name: "description", label: "Description", type: "textarea", required: true },
    { name: "image", label: "Image URL" },
    { name: "order", label: "Display Order", type: "number" },
  ],
  companies: [
    { name: "name", label: "Company Name", required: true },
    { name: "industry", label: "Industry", required: true },
    { name: "description", label: "Description", type: "textarea", required: true },
    { name: "website", label: "Website" },
    { name: "logo", label: "Logo URL" },
    { name: "order", label: "Display Order", type: "number" },
  ],
  users: [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "password", label: "Password", type: "password" },
    { name: "role", label: "Role", type: "select", options: ["SUPER_ADMIN", "ADMIN", "EDITOR", "VIEWER"] },
    {
      name: "approvalStatus",
      label: "Approval Status",
      type: "select",
      options: ["PENDING_EMAIL", "PENDING_APPROVAL", "APPROVED", "REJECTED"],
    },
    { name: "active", label: "Active", type: "checkbox" },
  ],
};

const leadTypes: Record<string, string> = {
  "contact-inquiries": "contact",
  "investor-inquiries": "investor",
  "property-submissions": "property",
};

const preferredColumns = [
  "title", "name", "ownerName", "email", "category", "propertyType",
  "inquiryType", "investmentInterest", "status", "approvalStatus", "role", "createdAt", "updatedAt",
];

const detailLabels: Record<string, string> = {
  ownerName: "Owner Name",
  name: "Name",
  email: "Email Address",
  phone: "Phone Number",
  company: "Company",
  propertyType: "Property Type",
  propertyAddress: "Property Address",
  city: "City",
  state: "State",
  askingPrice: "Asking Price",
  occupancyStatus: "Occupancy Status",
  preferredContactMethod: "Preferred Contact Method",
  propertyDetails: "Property Details",
  inquiryType: "Inquiry Type",
  investorType: "Investor Type",
  investmentInterest: "Investment Interest",
  investmentRange: "Estimated Investment Range",
  message: "Message",
  status: "Current Status",
  fileUploads: "Documents / Photos",
  createdAt: "Submitted At",
};

const detailOrder: Record<string, string[]> = {
  "property-submissions": [
    "ownerName", "email", "phone", "propertyType", "propertyAddress", "city", "state",
    "askingPrice", "occupancyStatus", "preferredContactMethod", "propertyDetails",
    "fileUploads", "status", "createdAt",
  ],
  "contact-inquiries": ["name", "email", "phone", "inquiryType", "message", "status", "createdAt"],
  "investor-inquiries": [
    "name", "email", "phone", "company", "investorType", "investmentInterest",
    "investmentRange", "message", "status", "createdAt",
  ],
};

function display(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  const text = typeof value === "object" ? JSON.stringify(value) : String(value);
  return text.length > 85 ? `${text.slice(0, 82)}…` : text;
}

function fullDisplay(key: string, value: unknown) {
  if (value === null || value === undefined || value === "") return "Not provided";
  if (key === "createdAt") {
    const date = new Date(String(value));
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    }
  }
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

function uploadedFiles(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (file): file is { name?: string; url: string; type?: string; size?: number } =>
      Boolean(file) && typeof file === "object" && typeof (file as { url?: unknown }).url === "string",
  );
}

function formPayload(form: HTMLFormElement, fields: Field[]) {
  const data = new FormData(form);
  const payload: Record<string, unknown> = {};
  for (const field of fields) {
    if (field.type === "checkbox") {
      payload[field.name] = data.get(field.name) === "on";
      continue;
    }
    const value = String(data.get(field.name) || "");
    if (field.name === "password" && !value) continue;
    if (field.type === "number") {
      payload[field.name] = Number(value || 0);
      continue;
    }
    if ((field.name === "bodyContent" || field.name === "content") && value) {
      try { payload[field.name] = JSON.parse(value); }
      catch { payload[field.name] = { text: value }; }
      continue;
    }
    payload[field.name] = value;
  }
  return payload;
}

export function ResourceManager({
  section,
  apiSection,
  title,
  description,
  initialRows,
}: {
  section: string;
  apiSection?: string;
  title: string;
  description: string;
  initialRows: Row[];
}) {
  const fields = fieldsBySection[section] || [];
  const endpointSection = apiSection || section;
  const leadType = leadTypes[section];
  const [rows, setRows] = useState(initialRows);
  const [editing, setEditing] = useState<Row | null>(null);
  const [viewing, setViewing] = useState<Row | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const columns = useMemo(
    () => preferredColumns.filter((column) => rows.some((row) => column in row)).slice(0, 6),
    [rows],
  );

  function openCreate() {
    setEditing(null);
    setMessage("");
    setEditorOpen(true);
  }

  function openEdit(row: Row) {
    setEditing(row);
    setMessage("");
    setEditorOpen(true);
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const payload = formPayload(event.currentTarget, fields);
    const endpoint = editing
      ? `/api/admin/${endpointSection}/${editing.id}`
      : `/api/admin/${endpointSection}`;
    const response = await fetch(endpoint, {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) {
      setMessage(result.error || "The record could not be saved.");
      return;
    }
    setRows((current) =>
      editing ? current.map((row) => row.id === editing.id ? result : row) : [result, ...current],
    );
    setEditorOpen(false);
    setEditing(null);
    setMessage("Record saved successfully.");
  }

  async function remove(row: Row) {
    if (!window.confirm("Permanently delete this record?")) return;
    const response = await fetch(`/api/admin/${endpointSection}/${row.id}`, { method: "DELETE" });
    if (response.ok) setRows((current) => current.filter((item) => item.id !== row.id));
    else setMessage("The record could not be deleted.");
  }

  async function updateStatus(row: Row, status: string) {
    const response = await fetch(`/api/admin/submissions/${row.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: leadType, status }),
    });
    if (response.ok) {
      setRows((current) => current.map((item) => item.id === row.id ? { ...item, status } : item));
    }
  }

  async function approveUser(row: Row) {
    setBusy(true);
    setMessage("");
    const response = await fetch(`/api/admin/users/${row.id}/approve`, { method: "PATCH" });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) {
      setMessage(result.error || "The user could not be approved.");
      return;
    }
    setRows((current) => current.map((item) => item.id === row.id ? result : item));
    setMessage(`${result.email} has been approved for dashboard access.`);
  }

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const form = event.currentTarget;
    const response = await fetch("/api/admin/media/upload", { method: "POST", body: new FormData(form) });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) {
      setMessage(result.error || "Upload failed.");
      return;
    }
    setRows((current) => [result, ...current]);
    form.reset();
    setMessage("File uploaded successfully.");
  }

  const isSettings = section === "settings";
  const isMedia = section === "media";
  const viewableLead = Boolean(leadType);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p>Administration</p>
          <h1>{title}</h1>
          <span>{description}</span>
        </div>
        <div className={styles.headerActions}>
          {leadType ? (
            <a href="/api/admin/export/leads"><Download aria-hidden="true" /> Export CSV</a>
          ) : null}
          {fields.length ? (
            <button type="button" onClick={openCreate}><Plus aria-hidden="true" /> Add New</button>
          ) : null}
        </div>
      </header>

      {message ? <div className={styles.message} role="status">{message}</div> : null}

      {isMedia ? (
        <form className={styles.upload} onSubmit={upload}>
          <div>
            <label htmlFor="media-file">File</label>
            <input id="media-file" name="file" type="file" required />
          </div>
          <div>
            <label htmlFor="media-alt">Alt Text</label>
            <input id="media-alt" name="altText" />
          </div>
          <button type="submit" disabled={busy}><Upload aria-hidden="true" /> Upload Media</button>
        </form>
      ) : null}

      {isSettings ? (
        <section className={styles.settings}>
          <h2>Company Settings</h2>
          <dl>
            <div><dt>Company</dt><dd>Thomas Everette Jr., LLC</dd></div>
            <div><dt>Email</dt><dd>{siteConfig.email}</dd></div>
            <div><dt>Phone</dt><dd>{siteConfig.phone}</dd></div>
            <div><dt>Office</dt><dd>{siteConfig.address}</dd></div>
            <div>
              <dt>Social Profiles</dt>
              <dd className={styles.socialProfiles}>
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer">
                  <Facebook aria-hidden="true" /> Facebook
                </a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram aria-hidden="true" /> Instagram
                </a>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin aria-hidden="true" /> LinkedIn
                </a>
              </dd>
            </div>
          </dl>
        </section>
      ) : (
        <section className={styles.tablePanel}>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  {columns.map((column) => <th key={column}>{column.replace(/([A-Z])/g, " $1")}</th>)}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    className={viewableLead ? styles.clickableRow : undefined}
                    key={row.id}
                    onClick={viewableLead ? () => setViewing(row) : undefined}
                    tabIndex={viewableLead ? 0 : undefined}
                    onKeyDown={viewableLead ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setViewing(row);
                      }
                    } : undefined}
                  >
                    {columns.map((column) => (
                      <td key={column}>
                        {column === "status" && leadType ? (
                          <select
                            value={String(row.status)}
                            onClick={(event) => event.stopPropagation()}
                            onChange={(event) => updateStatus(row, event.target.value)}
                          >
                            {["NEW", "REVIEWING", "CONTACTED", "QUALIFIED", "CLOSED", "ARCHIVED"].map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        ) : display(row[column])}
                      </td>
                    ))}
                    <td>
                      <div className={styles.actions}>
                        {viewableLead ? (
                          <button
                            className={styles.view}
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setViewing(row);
                            }}
                            aria-label="View complete submission"
                            title="View complete submission"
                          >
                            <Eye aria-hidden="true" />
                          </button>
                        ) : null}
                        {section === "users" && row.approvalStatus === "PENDING_APPROVAL" ? (
                          <button
                            className={styles.approve}
                            type="button"
                            onClick={() => approveUser(row)}
                            disabled={busy}
                            aria-label={`Approve ${String(row.email)}`}
                            title="Approve verified account"
                          >
                            <UserCheck aria-hidden="true" />
                          </button>
                        ) : null}
                        {fields.length ? (
                          <button type="button" onClick={() => openEdit(row)} aria-label="Edit record">
                            <Edit3 aria-hidden="true" />
                          </button>
                        ) : null}
                        {fields.length ? (
                          <button className={styles.delete} type="button" onClick={() => remove(row)} aria-label="Delete record">
                            <Trash2 aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!rows.length ? <div className={styles.empty}>There are no records in this section yet.</div> : null}
          </div>
        </section>
      )}

      {editorOpen ? (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label={editing ? "Edit record" : "Create record"}>
          <button className={styles.scrim} type="button" onClick={() => setEditorOpen(false)} aria-label="Close dialog" />
          <form className={styles.editor} onSubmit={save}>
            <div className={styles.editorHeader}>
              <div>
                <p>{editing ? "Edit Record" : "Create Record"}</p>
                <h2>{title}</h2>
              </div>
              <button type="button" onClick={() => setEditorOpen(false)} aria-label="Close">
                <X aria-hidden="true" />
              </button>
            </div>
            <div className={styles.editorFields}>
              {fields.map((field) => {
                const raw = editing?.[field.name];
                const value = typeof raw === "object" && raw !== null ? JSON.stringify(raw, null, 2) : String(raw ?? "");
                if (field.type === "textarea") {
                  return (
                    <div className={styles.wide} key={field.name}>
                      <label htmlFor={field.name}>{field.label}</label>
                      <textarea id={field.name} name={field.name} defaultValue={value} required={field.required} />
                    </div>
                  );
                }
                if (field.type === "select") {
                  return (
                    <div key={field.name}>
                      <label htmlFor={field.name}>{field.label}</label>
                      <select id={field.name} name={field.name} defaultValue={value || field.options?.[0]}>
                        {field.options?.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </div>
                  );
                }
                if (field.type === "checkbox") {
                  return (
                    <div className={styles.check} key={field.name}>
                      <input id={field.name} name={field.name} type="checkbox" defaultChecked={raw === undefined ? true : Boolean(raw)} />
                      <label htmlFor={field.name}>{field.label}</label>
                    </div>
                  );
                }
                return (
                  <div key={field.name}>
                    <label htmlFor={field.name}>{field.label}</label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type || "text"}
                      defaultValue={field.type === "password" ? "" : value}
                      minLength={field.type === "password" ? 12 : undefined}
                      maxLength={field.type === "password" ? 128 : undefined}
                      pattern={field.type === "password" ? "(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{12,128}" : undefined}
                      required={field.required && !(editing && field.name === "password")}
                    />
                  </div>
                );
              })}
            </div>
            {message ? <div className={styles.editorMessage}>{message}</div> : null}
            <div className={styles.editorFooter}>
              <button type="button" onClick={() => setEditorOpen(false)}>Cancel</button>
              <button className={styles.save} type="submit" disabled={busy}>
                <Save aria-hidden="true" /> {busy ? "Saving…" : "Save Record"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {viewing ? (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Complete submission details">
          <button className={styles.scrim} type="button" onClick={() => setViewing(null)} aria-label="Close details" />
          <section className={styles.detailPanel}>
            <div className={styles.editorHeader}>
              <div>
                <p>Complete Submission</p>
                <h2>
                  {String(viewing.ownerName || viewing.name || viewing.email || "Submission Details")}
                </h2>
              </div>
              <button type="button" onClick={() => setViewing(null)} aria-label="Close">
                <X aria-hidden="true" />
              </button>
            </div>
            <div className={styles.detailBody}>
              <div className={styles.detailSummary}>
                <span>{String(viewing.propertyType || viewing.inquiryType || viewing.investmentInterest || "Inquiry")}</span>
                <strong>{String(viewing.status || "NEW")}</strong>
              </div>
              <dl className={styles.detailGrid}>
                {(detailOrder[section] || Object.keys(viewing).filter((key) => key !== "id")).map((key) => {
                  const value = viewing[key];
                  const files = key === "fileUploads" ? uploadedFiles(value) : [];
                  const wide = ["propertyAddress", "propertyDetails", "message", "fileUploads"].includes(key);
                  return (
                    <div className={wide ? styles.detailWide : undefined} key={key}>
                      <dt>{detailLabels[key] || key.replace(/([A-Z])/g, " $1")}</dt>
                      <dd>
                        {key === "email" && value ? (
                          <a href={`mailto:${String(value)}`}>{String(value)}</a>
                        ) : key === "phone" && value ? (
                          <a href={`tel:${String(value).replace(/[^\d+]/g, "")}`}>{String(value)}</a>
                        ) : key === "fileUploads" ? (
                          files.length ? (
                            <div className={styles.fileList}>
                              {files.map((file, index) => (
                                <a href={file.url} target="_blank" rel="noreferrer" key={`${file.url}-${index}`}>
                                  <span>{file.name || `Attachment ${index + 1}`}</span>
                                  <ExternalLink aria-hidden="true" />
                                </a>
                              ))}
                            </div>
                          ) : "No files uploaded"
                        ) : (
                          fullDisplay(key, value)
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
            <div className={styles.detailFooter}>
              <button type="button" onClick={() => setViewing(null)}>Close</button>
              {viewing.email ? <a href={`mailto:${String(viewing.email)}`}>Email Submitter</a> : null}
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}

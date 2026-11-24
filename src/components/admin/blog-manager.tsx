"use client";

import { useMemo, useRef, useState } from "react";
import { Bold, Eye, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Pencil, Plus, Quote, Trash2, X } from "lucide-react";
import { Markdown } from "@/components/site/markdown";
import { parseBlogContent, slugify, stripMarkdown, type BlogSeo } from "@/lib/blog-content";
import { siteConfig } from "@/lib/site";
import styles from "./blog-manager.module.css";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: unknown;
  featuredImage: string | null;
  category: string;
  author: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  seoTitle: string;
  seoDescription: string;
  publishedAt: string | null;
  updatedAt: string;
};

type Draft = {
  title: string; slug: string; slugTouched: boolean; excerpt: string; markdown: string;
  featuredImage: string; category: string; author: string; status: Post["status"];
  seoTitle: string; seoDescription: string; publishedAt: string; seo: BlogSeo;
};

const CATEGORIES = ["Company Announcement", "Market Insights", "Acquisitions", "Development", "Affordable Housing", "Industry News"];

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function emptyDraft(author: string): Draft {
  return {
    title: "", slug: "", slugTouched: false, excerpt: "", markdown: "", featuredImage: "",
    category: CATEGORIES[0], author, status: "DRAFT", seoTitle: "", seoDescription: "",
    publishedAt: "", seo: {},
  };
}

function draftFrom(post: Post): Draft {
  const parsed = parseBlogContent(post.content);
  const legacyText = (post.content as { text?: unknown } | null)?.text;
  return {
    title: post.title, slug: post.slug, slugTouched: true, excerpt: post.excerpt,
    markdown: parsed?.markdown ?? (typeof legacyText === "string" ? legacyText : ""),
    featuredImage: post.featuredImage || "", category: post.category, author: post.author,
    status: post.status, seoTitle: post.seoTitle, seoDescription: post.seoDescription,
    publishedAt: toLocalInput(post.publishedAt), seo: parsed?.seo ?? {},
  };
}

function Counter({ value, min, max }: { value: number; min: number; max: number }) {
  const state = value === 0 ? "" : value > max ? styles.bad : value < min ? styles.warn : styles.good;
  return <span className={`${styles.counter} ${state}`}>{value}/{max}</span>;
}

export function BlogManager({ initialPosts, authorName, readOnly }: { initialPosts: Post[]; authorName: string; readOnly: boolean }) {
  const [posts, setPosts] = useState(initialPosts);
  const [editing, setEditing] = useState<Post | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const insertImage = useRef(false);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => (d ? { ...d, [key]: value } : d));
  }
  function setSeo<K extends keyof BlogSeo>(key: K, value: BlogSeo[K]) {
    setDraft((d) => (d ? { ...d, seo: { ...d.seo, [key]: value } } : d));
  }

  function openNew() { setEditing(null); setDraft(emptyDraft(authorName)); setTab("write"); setMessage(""); }
  function openEdit(post: Post) { setEditing(post); setDraft(draftFrom(post)); setTab("write"); setMessage(""); }

  function wrap(before: string, after = before, placeholder = "text") {
    const el = area.current;
    if (!el || !draft) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const chosen = value.slice(s, e) || placeholder;
    set("markdown", value.slice(0, s) + before + chosen + after + value.slice(e));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + chosen.length); });
  }
  function linePrefix(prefix: string) {
    const el = area.current;
    if (!el || !draft) return;
    const { selectionStart: s, value } = el;
    const start = value.lastIndexOf("\n", s - 1) + 1;
    set("markdown", value.slice(0, start) + prefix + value.slice(start));
    requestAnimationFrame(() => el.focus());
  }
  function addLink() {
    const url = window.prompt("Link URL (https://… or /page):");
    if (url) wrap("[", `](${url})`, "link text");
  }

  async function uploadFile(file: File, alt: string) {
    const body = new FormData();
    body.append("file", file);
    body.append("altText", alt);
    const response = await fetch("/api/admin/media/upload", { method: "POST", body });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Upload failed.");
    return result.url as string;
  }

  async function onPickImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !draft) return;
    setBusy(true);
    try {
      if (insertImage.current) {
        const alt = window.prompt("Image description (alt text, for SEO & accessibility):") || "";
        const url = await uploadFile(file, alt);
        const el = area.current;
        const pos = el ? el.selectionStart : draft.markdown.length;
        const snippet = `\n\n![${alt}](${url})\n\n`;
        set("markdown", draft.markdown.slice(0, pos) + snippet + draft.markdown.slice(pos));
      } else {
        const url = await uploadFile(file, draft.seo.imageAlt || draft.title);
        set("featuredImage", url);
      }
      setMessage("Image uploaded.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    }
    setBusy(false);
  }
  function pick(forBody: boolean) { insertImage.current = forBody; imageInput.current?.click(); }

  const checks = useMemo(() => {
    if (!draft) return [];
    const words = stripMarkdown(draft.markdown).split(" ").filter(Boolean).length;
    const kw = (draft.seo.focusKeyword || "").trim().toLowerCase();
    return [
      { ok: draft.seoTitle.length >= 30 && draft.seoTitle.length <= 60, text: "Meta title 30–60 characters" },
      { ok: draft.seoDescription.length >= 120 && draft.seoDescription.length <= 160, text: "Meta description 120–160 characters" },
      { ok: words >= 300, text: `Article length 300+ words (now ${words})` },
      { ok: Boolean(kw) && draft.seoTitle.toLowerCase().includes(kw), text: "Focus keyword in meta title" },
      { ok: Boolean(kw) && draft.seoDescription.toLowerCase().includes(kw), text: "Focus keyword in meta description" },
      { ok: Boolean(kw) && draft.slug.includes(slugify(kw)), text: "Focus keyword in URL slug" },
      { ok: Boolean(draft.featuredImage) && Boolean(draft.seo.imageAlt), text: "Featured image with alt text" },
      { ok: /\]\(\/[^)]*\)/.test(draft.markdown), text: "At least one internal link" },
    ];
  }, [draft]);

  async function save(status?: Post["status"]) {
    if (!draft) return;
    const nextStatus = status ?? draft.status;
    if (!draft.title.trim() || !draft.slug.trim() || !draft.excerpt.trim()) {
      setMessage("Title, URL slug and excerpt are required.");
      return;
    }
    setBusy(true);
    setMessage("");
    const seo: BlogSeo = { ...draft.seo, canonicalUrl: draft.seo.canonicalUrl?.trim() || undefined };
    const payload: Record<string, unknown> = {
      title: draft.title.trim(),
      slug: draft.slug.trim(),
      excerpt: draft.excerpt.trim(),
      content: { markdown: draft.markdown, seo },
      featuredImage: draft.featuredImage.trim(),
      category: draft.category.trim() || CATEGORIES[0],
      author: draft.author.trim() || authorName,
      status: nextStatus,
      seoTitle: (draft.seoTitle || draft.title).trim(),
      seoDescription: (draft.seoDescription || draft.excerpt).trim(),
    };
    if (draft.publishedAt) payload.publishedAt = new Date(draft.publishedAt).toISOString();
    const response = await fetch(editing ? `/api/admin/news/${editing.id}` : "/api/admin/news", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) { setMessage(result.error || "Could not save the post."); return; }
    setPosts((current) => editing ? current.map((p) => (p.id === result.id ? result : p)) : [result, ...current]);
    setEditing(result);
    setDraft((d) => (d ? { ...d, status: result.status, publishedAt: toLocalInput(result.publishedAt) } : d));
    setMessage(nextStatus === "PUBLISHED" ? "Published. The post is now live on the website." : "Saved.");
  }

  async function remove(post: Post) {
    if (!window.confirm(`"${post.title}" permanently delete this post?`)) return;
    const response = await fetch(`/api/admin/news/${post.id}`, { method: "DELETE" });
    if (response.ok) setPosts((current) => current.filter((p) => p.id !== post.id));
    else setMessage("Could not delete the post.");
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p>Administration</p>
          <h1>Blog Posts</h1>
          <span>Write posts, set SEO metadata and publish.</span>
        </div>
        {!readOnly ? <button type="button" className={styles.primary} onClick={openNew}><Plus size={16} /> New Post</button> : null}
      </header>
      {message && !draft ? <div className={styles.message} role="status">{message}</div> : null}

      <div className={styles.tableWrap}>
        <table>
          <thead><tr><th>Title</th><th>Status</th><th>Publish date</th><th>Meta</th><th /></tr></thead>
          <tbody>
            {posts.length === 0 ? <tr><td colSpan={5} className={styles.empty}>No blog posts yet. Click “New Post” to get started.</td></tr> : null}
            {posts.map((post) => {
              const metaOk = post.seoTitle.length >= 30 && post.seoTitle.length <= 60 && post.seoDescription.length >= 120 && post.seoDescription.length <= 160;
              return (
                <tr key={post.id}>
                  <td><strong>{post.title}</strong><small>/news/{post.slug}</small></td>
                  <td><span className={`${styles.badge} ${styles[post.status]}`}>{post.status.toLowerCase()}</span></td>
                  <td>{post.publishedAt ? new Date(post.publishedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "—"}</td>
                  <td>{metaOk ? "✓ Good" : "Needs work"}</td>
                  <td className={styles.rowActions}>
                    {post.status === "PUBLISHED" ? <a href={`/news/${post.slug}`} target="_blank" rel="noreferrer" aria-label="View live"><Eye size={15} /></a> : null}
                    <button type="button" onClick={() => openEdit(post)} aria-label="Edit"><Pencil size={15} /></button>
                    {!readOnly ? <button type="button" onClick={() => remove(post)} aria-label="Delete" className={styles.danger}><Trash2 size={15} /></button> : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={styles.note}>The older articles already on the website live in the code and cannot be edited here, but they keep showing on /news alongside new posts.</p>

      {draft ? (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Blog editor">
          <div className={styles.editorBar}>
            <strong>{editing ? "Edit post" : "New post"}</strong>
            <div className={styles.barActions}>
              {message ? <span className={styles.barMessage}>{message}</span> : null}
              {!readOnly ? (
                <>
                  <button type="button" disabled={busy} onClick={() => save("DRAFT")}>Save draft</button>
                  <button type="button" disabled={busy} className={styles.primary} onClick={() => save("PUBLISHED")}>
                    {draft.publishedAt && new Date(draft.publishedAt) > new Date() ? "Schedule" : "Publish"}
                  </button>
                </>
              ) : null}
              <button type="button" onClick={() => setDraft(null)} aria-label="Close editor"><X size={18} /></button>
            </div>
          </div>
          <div className={styles.editorGrid}>
            <div className={styles.main}>
              <input className={styles.titleInput} placeholder="Post title" value={draft.title}
                onChange={(e) => { set("title", e.target.value); if (!draft.slugTouched) set("slug", slugify(e.target.value)); }} />
              <div className={styles.slugRow}>
                <span>{siteUrl}/news/</span>
                <input value={draft.slug} onChange={(e) => { set("slugTouched", true); set("slug", slugify(e.target.value)); }} aria-label="URL slug" />
              </div>
              <div className={styles.toolbar}>
                <button type="button" onClick={() => linePrefix("## ")} aria-label="Heading 2"><Heading2 size={16} /></button>
                <button type="button" onClick={() => linePrefix("### ")} aria-label="Heading 3"><Heading3 size={16} /></button>
                <button type="button" onClick={() => wrap("**")} aria-label="Bold"><Bold size={16} /></button>
                <button type="button" onClick={() => wrap("*")} aria-label="Italic"><Italic size={16} /></button>
                <button type="button" onClick={() => linePrefix("- ")} aria-label="Bullet list"><List size={16} /></button>
                <button type="button" onClick={() => linePrefix("1. ")} aria-label="Numbered list"><ListOrdered size={16} /></button>
                <button type="button" onClick={() => linePrefix("> ")} aria-label="Quote"><Quote size={16} /></button>
                <button type="button" onClick={addLink} aria-label="Link"><Link2 size={16} /></button>
                <button type="button" onClick={() => pick(true)} aria-label="Insert image"><ImagePlus size={16} /></button>
                <span className={styles.spacer} />
                <button type="button" className={tab === "write" ? styles.on : ""} onClick={() => setTab("write")}>Write</button>
                <button type="button" className={tab === "preview" ? styles.on : ""} onClick={() => setTab("preview")}>Preview</button>
              </div>
              {tab === "write" ? (
                <textarea ref={area} className={styles.body} value={draft.markdown} onChange={(e) => set("markdown", e.target.value)}
                  placeholder={"Write your article here, or paste it from Word / Google Docs.\n\nStart a line with ## for a heading.\nLeave a blank line between paragraphs."} />
              ) : (
                <div className={styles.preview}><h1>{draft.title || "Untitled"}</h1><Markdown source={draft.markdown} /></div>
              )}
              <label className={styles.label}>Excerpt (shown in the blog list and used as a fallback description)</label>
              <textarea className={styles.small} rows={3} value={draft.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
            </div>

            <aside className={styles.side}>
              <section>
                <h3>Search preview</h3>
                <div className={styles.serp}>
                  <small>{siteUrl} › news › {draft.slug || "…"}</small>
                  <b>{draft.seoTitle || draft.title || "Meta title"}</b>
                  <p>{draft.seoDescription || draft.excerpt || "Your meta description will appear here."}</p>
                </div>
              </section>
              <section>
                <h3>SEO</h3>
                <label className={styles.label}>Meta title <Counter value={draft.seoTitle.length} min={30} max={60} /></label>
                <input value={draft.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} placeholder={draft.title} />
                <label className={styles.label}>Meta description <Counter value={draft.seoDescription.length} min={120} max={160} /></label>
                <textarea rows={3} value={draft.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
                <label className={styles.label}>Focus keyword</label>
                <input value={draft.seo.focusKeyword || ""} onChange={(e) => setSeo("focusKeyword", e.target.value)} />
                <label className={styles.label}>Meta keywords (comma-separated)</label>
                <input value={draft.seo.keywords || ""} onChange={(e) => setSeo("keywords", e.target.value)} />
                <label className={styles.label}>Canonical URL (optional)</label>
                <input value={draft.seo.canonicalUrl || ""} onChange={(e) => setSeo("canonicalUrl", e.target.value)} placeholder={`${siteUrl}/news/${draft.slug}`} />
                <label className={styles.check}>
                  <input type="checkbox" checked={Boolean(draft.seo.noindex)} onChange={(e) => setSeo("noindex", e.target.checked)} />
                  Hide from search engines (noindex)
                </label>
              </section>
              <section>
                <h3>Images</h3>
                <label className={styles.label}>Featured image</label>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {draft.featuredImage ? <img className={styles.thumb} src={draft.featuredImage} alt="" /> : null}
                <div className={styles.inline}>
                  <input value={draft.featuredImage} onChange={(e) => set("featuredImage", e.target.value)} placeholder="/uploads/… or https://…" />
                  <button type="button" onClick={() => pick(false)}>Upload</button>
                </div>
                <label className={styles.label}>Featured image alt text</label>
                <input value={draft.seo.imageAlt || ""} onChange={(e) => setSeo("imageAlt", e.target.value)} />
                <label className={styles.label}>Social share (OG) image (optional)</label>
                <input value={draft.seo.ogImage || ""} onChange={(e) => setSeo("ogImage", e.target.value)} placeholder="Leave empty to use the featured image" />
              </section>
              <section>
                <h3>Publishing</h3>
                <label className={styles.label}>Category</label>
                <input list="blog-categories" value={draft.category} onChange={(e) => set("category", e.target.value)} />
                <datalist id="blog-categories">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
                <label className={styles.label}>Author</label>
                <input value={draft.author} onChange={(e) => set("author", e.target.value)} />
                <label className={styles.label}>Publish date (a future date schedules the post)</label>
                <input type="datetime-local" value={draft.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} />
                <label className={styles.label}>Status</label>
                <select value={draft.status} onChange={(e) => set("status", e.target.value as Post["status"])}>
                  <option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ARCHIVED">Archived</option>
                </select>
              </section>
              <section>
                <h3>SEO checklist</h3>
                <ul className={styles.checks}>{checks.map((c) => <li key={c.text} className={c.ok ? styles.pass : ""}>{c.ok ? "✓" : "○"} {c.text}</li>)}</ul>
              </section>
            </aside>
          </div>
          <input ref={imageInput} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={onPickImage} />
        </div>
      ) : null}
    </div>
  );
}

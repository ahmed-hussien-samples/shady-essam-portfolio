'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from 'react';

type FieldKind = 'bi' | 'one' | 'tags' | 'bool';
type FieldDef = [path: string, label: string, kind?: FieldKind, area?: boolean];

type TabSchema = {
  title: string;
  hint: string;
  fields?: FieldDef[];
  list?: 'work' | 'experience' | 'education' | 'capabilities';
  itemFields?: FieldDef[];
  blank?: () => any;
};

const SCHEMA: Record<string, TabSchema> = {
  profile: {
    title: 'Profile',
    hint: 'Name, headline and the short intro on the home page. Arabic is optional: an empty Arabic field falls back to English.',
    fields: [
      ['profile.name', 'Name', 'bi'],
      ['profile.headline', 'Headline', 'bi'],
      ['profile.location', 'Location', 'bi'],
      ['profile.intro', 'Home intro', 'bi', true],
      ['profile.about', 'About page text', 'bi', true],
      ['profile.email', 'Public email', 'one'],
      ['profile.links.linkedin', 'LinkedIn URL', 'one'],
      ['profile.links.github', 'GitHub URL', 'one'],
      ['profile.links.behance', 'Behance URL', 'one'],
      ['profile.photo', 'Photo URL', 'one'],
      ['seo.title', 'Page title (SEO)', 'bi'],
      ['seo.description', 'Meta description', 'bi', true]
    ]
  },
  work: {
    title: 'Work',
    hint: 'Each entry gets its own page. Delete the samples once your own work is in.',
    list: 'work',
    itemFields: [
      ['title', 'Title', 'bi'],
      ['tagline', 'One-line description', 'bi'],
      ['year', 'Year', 'one'],
      ['role', 'Your role', 'bi'],
      ['summary', 'Summary paragraph', 'bi', true],
      ['body', 'Full text (blank line between paragraphs)', 'bi', true],
      ['stack', 'Stack (comma separated)', 'tags'],
      ['link', 'Live link', 'one'],
      ['cover', 'Cover image URL', 'one'],
      ['slug', 'URL slug', 'one'],
      ['sample', 'Marked as sample', 'bool']
    ],
    blank: () => ({
      id: `w-${Date.now().toString(36)}`,
      slug: `new-project-${Math.random().toString(36).slice(2, 6)}`,
      sample: false,
      title: { en: 'New project', ar: '' },
      tagline: { en: '', ar: '' },
      year: String(new Date().getFullYear()),
      role: { en: '', ar: '' },
      summary: { en: '', ar: '' },
      body: { en: '', ar: '' },
      stack: [],
      link: '',
      cover: '',
      gallery: []
    })
  },
  experience: {
    title: 'Experience',
    hint: 'Roles in order, newest first.',
    list: 'experience',
    itemFields: [
      ['role', 'Role', 'bi'],
      ['company', 'Company', 'bi'],
      ['type', 'Type (Full-time…)', 'bi'],
      ['location', 'Location', 'bi'],
      ['period', 'Period', 'bi'],
      ['summary', 'What you did', 'bi', true]
    ],
    blank: () => ({
      id: `e-${Date.now().toString(36)}`,
      role: { en: '', ar: '' },
      company: { en: '', ar: '' },
      type: { en: 'Full-time', ar: 'دوام كامل' },
      location: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
      period: { en: '', ar: '' },
      summary: { en: '', ar: '' }
    })
  },
  education: {
    title: 'Education',
    hint: 'School, degree and years.',
    list: 'education',
    itemFields: [
      ['school', 'School', 'bi'],
      ['degree', 'Degree / faculty', 'bi'],
      ['period', 'Years', 'bi'],
      ['note', 'Note', 'bi', true]
    ],
    blank: () => ({
      id: `ed-${Date.now().toString(36)}`,
      school: { en: '', ar: '' },
      degree: { en: '', ar: '' },
      period: { en: '', ar: '' },
      note: { en: '', ar: '' }
    })
  },
  capabilities: {
    title: 'Capabilities',
    hint: 'The four boxes on the home page and the About page.',
    list: 'capabilities',
    itemFields: [
      ['title', 'Heading', 'bi'],
      ['items', 'Line of detail', 'bi'],
      ['placeholder', 'Still needs your input', 'bool']
    ],
    blank: () => ({
      id: `c-${Date.now().toString(36)}`,
      title: { en: 'New capability', ar: '' },
      items: { en: '', ar: '' },
      placeholder: false
    })
  },
  contact: {
    title: 'Contact',
    hint: 'Text used on the contact page.',
    fields: [
      ['contact.note', 'Contact note', 'bi', true],
      ['contact.emailPlaceholder', 'Shown when no email is set', 'bi']
    ]
  }
};

function get(obj: any, path: string): any {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

function set(obj: any, path: string, value: any) {
  const parts = path.split('.');
  const last = parts.pop() as string;
  const target = parts.reduce((acc: any, key) => (acc[key] = acc[key] || {}), obj);
  target[last] = value;
}

type Message = { name: string; email: string; message: string; at: string };

export function AdminClient() {
  const [content, setContent] = useState<any>(null);
  const [tab, setTab] = useState<string>('profile');
  const [status, setStatus] = useState('');
  const [uploadNote, setUploadNote] = useState('Choose an image (max 3 MB). The link it returns can be pasted into any image field.');
  const [messages, setMessages] = useState<Message[] | null>(null);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => setContent(data))
      .catch(() => setStatus('Could not load content.'));
  }, []);

  const schema = SCHEMA[tab];

  function patch(path: string, value: any) {
    setContent((current: any) => {
      const next = structuredClone(current);
      set(next, path, value);
      return next;
    });
  }

  function move(listName: string, index: number, delta: number) {
    setContent((current: any) => {
      const next = structuredClone(current);
      const list = next[listName];
      const target = index + delta;
      if (target < 0 || target >= list.length) return current;
      [list[index], list[target]] = [list[target], list[index]];
      return next;
    });
  }

  function remove(listName: string, index: number) {
    if (!confirm('Delete this entry?')) return;
    setContent((current: any) => {
      const next = structuredClone(current);
      next[listName].splice(index, 1);
      return next;
    });
  }

  function add(listName: string) {
    const blank = schema.blank?.();
    setContent((current: any) => {
      const next = structuredClone(current);
      next[listName] = [...(next[listName] || []), blank];
      return next;
    });
  }

  async function save() {
    setStatus('Saving…');
    const res = await fetch('/api/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(content)
    });
    const out = (await res.json().catch(() => ({}))) as { error?: string; updatedAt?: string };
    setStatus(res.ok ? `Saved ${new Date().toLocaleTimeString()}` : `Not saved: ${out.error || res.status}`);
  }

  async function upload(file: File | undefined) {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setUploadNote('That file is over 3 MB.');
      return;
    }
    setUploadNote('Uploading…');
    const res = await fetch('/api/media', { method: 'POST', headers: { 'content-type': file.type }, body: file });
    const out = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    setUploadNote(res.ok && out.url ? `Link: ${out.url}` : `Upload failed: ${out.error || res.status}`);
  }

  async function loadMessages() {
    const res = await fetch('/api/messages');
    const out = (await res.json().catch(() => ({ messages: [] }))) as { messages?: Message[] };
    setMessages(out.messages || []);
  }

  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    location.reload();
  }

  const itemLabel = (item: any, index: number) => {
    const name =
      item.title?.en || item.title?.ar || item.role?.en || item.role?.ar || item.school?.en || item.company?.en || 'Entry';
    return `${index + 1}. ${name}`;
  };

  const tabs = useMemo(() => Object.keys(SCHEMA), []);

  if (!content) {
    return (
      <div className="admin">
        <div className="admin__bar">
          <strong>Shady Essam — admin</strong>
        </div>
        <div className="admin__panel">
          <p className="hint">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin">
      <div className="admin__bar">
        <strong>Shady Essam — admin</strong>
        <span className="mono">Edit, then Save. Changes go live immediately.</span>
      </div>
      <div className="admin__wrap">
        <div className="admin__tabs">
          {tabs.map((key) => (
            <button
              key={key}
              type="button"
              className={`admin__tab${key === tab && !messages ? ' is-active' : ''}`}
              onClick={() => {
                setTab(key);
                setMessages(null);
              }}
            >
              {SCHEMA[key].title}
            </button>
          ))}
          <button
            type="button"
            className={`admin__tab${messages ? ' is-active' : ''}`}
            onClick={() => {
              setMessages([]);
              void loadMessages();
            }}
          >
            Messages
          </button>
          <a className="admin__tab" href="/" target="_blank" rel="noopener">
            View site ↗
          </a>
          <button type="button" className="admin__tab" onClick={logout}>
            Sign out
          </button>
        </div>

        <div className="admin__panel">
          {messages ? (
            <>
              <h2>Messages</h2>
              <p className="hint">Sent through the contact form.</p>
              {messages.length === 0 ? <p className="mono">No messages yet.</p> : null}
              {messages.map((m) => (
                <div className="admin__item" key={`${m.at}-${m.email}`}>
                  <div className="admin__item-head">
                    <b>
                      {m.name} · {m.email}
                    </b>
                    <span className="mono">{new Date(m.at).toLocaleString()}</span>
                  </div>
                  <p style={{ whiteSpace: 'pre-wrap', fontSize: 14 }}>{m.message}</p>
                </div>
              ))}
            </>
          ) : (
            <>
              <h2>{schema.title}</h2>
              <p className="hint">{schema.hint}</p>

              {(schema.fields || []).map(([path, label, kind, area]) => {
                if (kind === 'bi') {
                  const value = get(content, path) || { en: '', ar: '' };
                  return (
                    <div className="field" key={path} style={{ marginBottom: 12 }}>
                      <label>{label}</label>
                      <input
                        value={value.en || ''}
                        onChange={(e) => patch(path, { ...value, en: e.target.value })}
                      />
                      <input
                        dir="rtl"
                        placeholder="العربية (اختياري)"
                        value={value.ar || ''}
                        onChange={(e) => patch(path, { ...value, ar: e.target.value })}
                      />
                    </div>
                  );
                }
                if (kind === 'tags') {
                  const value = (get(content, path) || []) as string[];
                  return (
                    <div className="field" key={path} style={{ marginBottom: 12 }}>
                      <label>{label}</label>
                      <input
                        value={value.join(', ')}
                        onChange={(e) =>
                          patch(
                            path,
                            e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          )
                        }
                      />
                    </div>
                  );
                }
                if (kind === 'bool') {
                  return (
                    <label className="field" key={path} style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
                      <input type="checkbox" checked={Boolean(get(content, path))} onChange={(e) => patch(path, e.target.checked)} />
                      {label}
                    </label>
                  );
                }
                return (
                  <div className="field" key={path} style={{ marginBottom: 12 }}>
                    <label>{label}</label>
                    {area ? (
                      <textarea value={get(content, path) || ''} onChange={(e) => patch(path, e.target.value)} />
                    ) : (
                      <input value={get(content, path) || ''} onChange={(e) => patch(path, e.target.value)} />
                    )}
                  </div>
                );
              })}

              {schema.list
                ? (content[schema.list] || []).map((item: any, index: number) => (
                    <div className="admin__item" key={item.id || index}>
                      <div className="admin__item-head">
                        <b>{itemLabel(item, index)}</b>
                        <div className="actions">
                          <button type="button" className="mini" onClick={() => move(schema.list as string, index, -1)}>
                            ↑
                          </button>
                          <button type="button" className="mini" onClick={() => move(schema.list as string, index, 1)}>
                            ↓
                          </button>
                          <button type="button" className="mini mini--danger" onClick={() => remove(schema.list as string, index)}>
                            Delete
                          </button>
                        </div>
                      </div>
                      {(schema.itemFields || []).map(([key, label, kind, area]) => {
                        const path = `${schema.list}.${index}.${key}`;
                        if (kind === 'bi') {
                          const value = get(content, path) || { en: '', ar: '' };
                          return (
                            <div className="field" key={key} style={{ marginBottom: 10 }}>
                              <label>{label}</label>
                              <input value={value.en || ''} onChange={(e) => patch(path, { ...value, en: e.target.value })} />
                              <input
                                dir="rtl"
                                placeholder="العربية (اختياري)"
                                value={value.ar || ''}
                                onChange={(e) => patch(path, { ...value, ar: e.target.value })}
                              />
                            </div>
                          );
                        }
                        if (kind === 'tags') {
                          const value = (get(content, path) || []) as string[];
                          return (
                            <div className="field" key={key} style={{ marginBottom: 10 }}>
                              <label>{label}</label>
                              <input
                                value={value.join(', ')}
                                onChange={(e) =>
                                  patch(
                                    path,
                                    e.target.value
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean)
                                  )
                                }
                              />
                            </div>
                          );
                        }
                        if (kind === 'bool') {
                          return (
                            <label className="field" key={key} style={{ marginBottom: 10, display: 'flex', gap: 8 }}>
                              <input
                                type="checkbox"
                                checked={Boolean(get(content, path))}
                                onChange={(e) => patch(path, e.target.checked)}
                              />
                              {label}
                            </label>
                          );
                        }
                        return (
                          <div className="field" key={key} style={{ marginBottom: 10 }}>
                            <label>{label}</label>
                            {area ? (
                              <textarea value={get(content, path) || ''} onChange={(e) => patch(path, e.target.value)} />
                            ) : (
                              <input value={get(content, path) || ''} onChange={(e) => patch(path, e.target.value)} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))
                : null}

              {schema.list ? (
                <button type="button" className="btn btn--dark" style={{ marginTop: 6 }} onClick={() => add(schema.list as string)}>
                  + Add entry
                </button>
              ) : null}

              <div className="admin__item" style={{ marginTop: 22 }}>
                <div className="admin__item-head">
                  <b>Image upload</b>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    void upload(e.target.files?.[0]);
                  }}
                />
                <div className="mono" style={{ marginTop: 8 }}>
                  {uploadNote}
                </div>
              </div>

              <div
                style={{
                  position: 'sticky',
                  bottom: 0,
                  background: 'var(--bg)',
                  padding: '14px 0',
                  borderTop: '1px solid var(--line)',
                  marginTop: 20,
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center'
                }}
              >
                <button type="button" className="btn btn--dark" onClick={save}>
                  Save changes
                </button>
                <span className="mono">{status}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

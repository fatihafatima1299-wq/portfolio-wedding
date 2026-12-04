import React, { useEffect, useState } from 'react';
import {
  loadSiteContent,
  saveSiteContent,
  resetSiteContent,
  readFileAsImageEntry
} from '../utils/siteContentStore';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'admin@amayrazaviyar.com';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'Shadi@123';
const AUTH_STORAGE_KEY = 'backoffice_auth_v1';

const CHAPTER_KEYS = ['mayoon', 'mehendi', 'nikkah', 'rukhsati', 'valima'];

export function TenthouseAdmin() {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true'
  );
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [content, setContent] = useState(null);
  const [activeTab, setActiveTab] = useState('hero');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (authenticated) {
      loadSiteContent().then((loaded) => setContent(loaded));
    }
  }, [authenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      emailInput.trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase() &&
      passwordInput === ADMIN_PASSWORD
    ) {
      sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
      setAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Incorrect email or password. Please try again.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthenticated(false);
  };

  const showToast = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const handleSave = async () => {
    if (!content) return;
    setSaving(true);
    try {
      await saveSiteContent(content);
      showToast('All changes saved.');
    } catch (err) {
      showToast('Failed to save changes: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset all text and images back to the original defaults?')) {
      return;
    }
    const defaults = await resetSiteContent();
    setContent(defaults);
    showToast('Restored original content.');
  };

  const updateText = (section, field, value) => {
    setContent((prev) => ({
      ...prev,
      text: {
        ...prev.text,
        [section]: {
          ...prev.text[section],
          [field]: value
        }
      }
    }));
  };

  const updateChapterText = (chapterKey, field, value) => {
    setContent((prev) => ({
      ...prev,
      images: {
        ...prev.images,
        celebrations: {
          ...prev.images.celebrations,
          [chapterKey]: {
            ...prev.images.celebrations[chapterKey],
            [field]: value
          }
        }
      }
    }));
  };

  const handleSingleImageUpload = async (target, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const entry = await readFileAsImageEntry(file);
      setContent((prev) => {
        const next = { ...prev, images: { ...prev.images } };
        if (target === 'hero') {
          next.images.hero = { ...prev.images.hero, ...entry };
        } else if (target === 'finalNoteBackdrop') {
          next.images.finalNote = {
            ...prev.images.finalNote,
            backdrop: { ...(prev.images.finalNote?.backdrop || {}), ...entry }
          };
        } else if (target === 'monogram') {
          next.images.monogram = entry.src;
        }
        return next;
      });
      showToast('Image uploaded. Click "Save Changes" to publish.');
    } catch (err) {
      showToast('Upload failed: ' + err.message);
    }
    e.target.value = '';
  };

  const handleDeleteSingleImage = (target) => {
    setContent((prev) => {
      const next = { ...prev, images: { ...prev.images } };
      if (target === 'hero') {
        next.images.hero = { ...prev.images.hero, src: '' };
      } else if (target === 'finalNoteBackdrop') {
        next.images.finalNote = {
          ...prev.images.finalNote,
          backdrop: { ...(prev.images.finalNote?.backdrop || {}), src: '' }
        };
      } else if (target === 'monogram') {
        next.images.monogram = '';
      }
      return next;
    });
    showToast('Image removed. Click "Save Changes" to publish.');
  };

  const handleArrayImageUpload = async (sectionKey, e, chapterKey = null) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    try {
      const entries = await Promise.all(files.map(readFileAsImageEntry));
      setContent((prev) => {
        const next = { ...prev, images: { ...prev.images } };
        if (chapterKey) {
          const chapter = next.images.celebrations[chapterKey];
          next.images.celebrations = {
            ...next.images.celebrations,
            [chapterKey]: {
              ...chapter,
              images: [...(chapter.images || []), ...entries]
            }
          };
        } else if (sectionKey === 'maktoob') {
          next.images.maktoob = [...(next.images.maktoob || []), ...entries];
        } else if (sectionKey === 'candidMoments') {
          next.images.candidMoments = {
            ...(next.images.candidMoments || {}),
            collage: [...(next.images.candidMoments?.collage || []), ...entries]
          };
        }
        return next;
      });
      showToast(`${entries.length} image(s) added. Click "Save Changes" to publish.`);
    } catch (err) {
      showToast('Upload failed: ' + err.message);
    }
    e.target.value = '';
  };

  const handleDeleteArrayImage = (sectionKey, index, chapterKey = null) => {
    setContent((prev) => {
      const next = { ...prev, images: { ...prev.images } };
      if (chapterKey) {
        const chapter = next.images.celebrations[chapterKey];
        next.images.celebrations = {
          ...next.images.celebrations,
          [chapterKey]: {
            ...chapter,
            images: chapter.images.filter((_, i) => i !== index)
          }
        };
      } else if (sectionKey === 'maktoob') {
        next.images.maktoob = next.images.maktoob.filter((_, i) => i !== index);
      } else if (sectionKey === 'candidMoments') {
        next.images.candidMoments = {
          ...(next.images.candidMoments || {}),
          collage: (next.images.candidMoments?.collage || []).filter((_, i) => i !== index)
        };
      }
      return next;
    });
    showToast('Image deleted. Click "Save Changes" to publish.');
  };

  if (!authenticated) {
    return (
      <div style={styles.loginPage}>
        <div style={styles.loginCard}>
          <div style={styles.loginEyebrow}>Backoffice Studio</div>
          <h1 style={styles.loginTitle}>Amayra &amp; Zaviyar</h1>
          <p style={styles.loginSubtitle}>Enter your email and password to manage text and photography.</p>
          <form onSubmit={handleLogin} style={styles.loginForm}>
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Email"
              autoFocus
              required
              style={styles.input}
            />
            <div style={styles.passwordWrap}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Password"
                required
                style={styles.input}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                style={styles.toggleBtn}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {authError && <div style={styles.errorText}>{authError}</div>}
            <button type="submit" style={styles.primaryBtn}>
              Unlock Backoffice
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div style={styles.loginPage}>
        <p style={{ color: '#641E2B', fontFamily: 'Georgia, serif' }}>Loading Tenthouse...</p>
      </div>
    );
  }

  const tabs = [
    { id: 'hero', label: 'Hero' },
    { id: 'maktoob', label: 'Maktoob' },
    { id: 'celebrations', label: 'Celebrations' },
    { id: 'candid', label: 'Candid Moments' },
    { id: 'finalNote', label: 'Final Note' }
  ];

  return (
    <div style={styles.page}>
      {/* Top Bar */}
      <header style={styles.header}>
        <div>
          <div style={styles.brand}>TENTHOUSE ADMIN</div>
          <div style={styles.brandSub}>Amayra &amp; Zaviyar — Content &amp; Gallery Manager</div>
        </div>
        <div style={styles.headerActions}>
          {statusMessage && <span style={styles.toast}>{statusMessage}</span>}
          <a href="/" target="_blank" rel="noreferrer" style={styles.secondaryBtn}>
            View Live Site
          </a>
          <button type="button" onClick={handleReset} style={styles.secondaryBtn}>
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            style={styles.primaryBtnInline}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" onClick={handleLogout} style={styles.dangerOutlineBtn}>
            Lock
          </button>
        </div>
      </header>

      {/* Section Tabs */}
      <nav style={styles.tabBar}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tabBtn,
              ...(activeTab === tab.id ? styles.tabBtnActive : {})
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        {activeTab === 'hero' && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Hero Section</h2>
            <div style={styles.grid2}>
              <TextField
                label="Title Line 1"
                value={content.text.hero.titleLine1}
                onChange={(v) => updateText('hero', 'titleLine1', v)}
              />
              <TextField
                label="Title Line 2 (Italic)"
                value={content.text.hero.titleLine2}
                onChange={(v) => updateText('hero', 'titleLine2', v)}
              />
              <TextField
                label="Couple Names"
                value={content.text.hero.names}
                onChange={(v) => updateText('hero', 'names', v)}
              />
              <TextField
                label="Wedding Date"
                value={content.text.hero.date}
                onChange={(v) => updateText('hero', 'date', v)}
              />
            </div>

            <h3 style={styles.subTitle}>Hero Background Image</h3>
            <div style={styles.singleImageRow}>
              {content.images.hero?.src ? (
                <img src={content.images.hero.src} alt="Hero" style={styles.previewThumb} />
              ) : (
                <div style={styles.emptyThumb}>No hero image</div>
              )}
              <div style={styles.imageActions}>
                <label style={styles.uploadLabel}>
                  Upload New Hero Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSingleImageUpload('hero', e)}
                    style={{ display: 'none' }}
                  />
                </label>
                {content.images.hero?.src && (
                  <button
                    type="button"
                    onClick={() => handleDeleteSingleImage('hero')}
                    style={styles.deleteBtn}
                  >
                    Delete Image
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'maktoob' && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Maktoob Section</h2>
            <div style={styles.grid2}>
              <TextField
                label="Heading"
                value={content.text.maktoob.heading}
                onChange={(v) => updateText('maktoob', 'heading', v)}
              />
              <TextField
                label="Subheading"
                value={content.text.maktoob.subheading}
                onChange={(v) => updateText('maktoob', 'subheading', v)}
              />
            </div>
            <TextAreaField
              label="Paragraph 1"
              value={content.text.maktoob.paragraph1}
              onChange={(v) => updateText('maktoob', 'paragraph1', v)}
            />
            <TextAreaField
              label="Paragraph 2"
              value={content.text.maktoob.paragraph2}
              onChange={(v) => updateText('maktoob', 'paragraph2', v)}
            />
            <TextField
              label="Solitary Italic Line"
              value={content.text.maktoob.solitaryLine}
              onChange={(v) => updateText('maktoob', 'solitaryLine', v)}
            />
            <TextAreaField
              label="Paragraph 3"
              value={content.text.maktoob.paragraph3}
              onChange={(v) => updateText('maktoob', 'paragraph3', v)}
            />

            <ImageGalleryManager
              title="Maktoob Images"
              images={content.images.maktoob || []}
              onUpload={(e) => handleArrayImageUpload('maktoob', e)}
              onDelete={(idx) => handleDeleteArrayImage('maktoob', idx)}
            />
          </section>
        )}

        {activeTab === 'celebrations' && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Celebrations Section</h2>
            <div style={styles.grid2}>
              <TextField
                label="Section Prefix"
                value={content.text.celebrations.sectionPrefix}
                onChange={(v) => updateText('celebrations', 'sectionPrefix', v)}
              />
              <TextField
                label="Section Title"
                value={content.text.celebrations.sectionTitle}
                onChange={(v) => updateText('celebrations', 'sectionTitle', v)}
              />
            </div>

            {CHAPTER_KEYS.map((key) => {
              const chapter = content.images.celebrations?.[key];
              if (!chapter) return null;
              return (
                <div key={key} style={styles.chapterBox}>
                  <h3 style={styles.subTitle}>{chapter.name} Chapter</h3>
                  <div style={styles.grid2}>
                    <TextField
                      label="Chapter Name"
                      value={chapter.name}
                      onChange={(v) => updateChapterText(key, 'name', v)}
                    />
                    <TextField
                      label="In-Gallery Subtitle Quote"
                      value={chapter.subtitleLine || ''}
                      onChange={(v) => updateChapterText(key, 'subtitleLine', v)}
                    />
                  </div>
                  <ImageGalleryManager
                    title={`${chapter.name} Images`}
                    images={chapter.images || []}
                    onUpload={(e) => handleArrayImageUpload('celebrations', e, key)}
                    onDelete={(idx) => handleDeleteArrayImage('celebrations', idx, key)}
                  />
                </div>
              );
            })}
          </section>
        )}

        {activeTab === 'candid' && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Candid Moments Section</h2>
            <div style={styles.grid2}>
              <TextField
                label="Section Prefix"
                value={content.text.candidMoments.sectionPrefix}
                onChange={(v) => updateText('candidMoments', 'sectionPrefix', v)}
              />
              <TextField
                label="Section Title"
                value={content.text.candidMoments.sectionTitle}
                onChange={(v) => updateText('candidMoments', 'sectionTitle', v)}
              />
            </div>
            <TextAreaField
              label="Intro Passage"
              value={content.text.candidMoments.introText}
              onChange={(v) => updateText('candidMoments', 'introText', v)}
            />
            <TextField
              label="Buffet Photo Caption"
              value={content.text.candidMoments.buffetCaption}
              onChange={(v) => updateText('candidMoments', 'buffetCaption', v)}
            />
            <TextField
              label="Closing Line"
              value={content.text.candidMoments.closingText}
              onChange={(v) => updateText('candidMoments', 'closingText', v)}
            />

            <ImageGalleryManager
              title="Candid Moments Images"
              images={content.images.candidMoments?.collage || []}
              onUpload={(e) => handleArrayImageUpload('candidMoments', e)}
              onDelete={(idx) => handleDeleteArrayImage('candidMoments', idx)}
            />
          </section>
        )}

        {activeTab === 'finalNote' && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Final Note Section</h2>
            <TextField
              label="Heading"
              value={content.text.finalNote.heading}
              onChange={(v) => updateText('finalNote', 'heading', v)}
            />
            <TextAreaField
              label="Paragraph 1"
              value={content.text.finalNote.paragraph1}
              onChange={(v) => updateText('finalNote', 'paragraph1', v)}
            />
            <TextAreaField
              label="Paragraph 2"
              value={content.text.finalNote.paragraph2}
              onChange={(v) => updateText('finalNote', 'paragraph2', v)}
            />
            <div style={styles.grid2}>
              <TextField
                label="Quranic / Closing Quote"
                value={content.text.finalNote.quranicLine}
                onChange={(v) => updateText('finalNote', 'quranicLine', v)}
              />
              <TextField
                label="Closing Names"
                value={content.text.finalNote.closingNames}
                onChange={(v) => updateText('finalNote', 'closingNames', v)}
              />
              <TextField
                label="Closing Date"
                value={content.text.finalNote.closingDate}
                onChange={(v) => updateText('finalNote', 'closingDate', v)}
              />
            </div>

            <div style={styles.grid2}>
              <div>
                <h3 style={styles.subTitle}>Backdrop Image</h3>
                <div style={styles.singleImageRow}>
                  {content.images.finalNote?.backdrop?.src ? (
                    <img
                      src={content.images.finalNote.backdrop.src}
                      alt="Backdrop"
                      style={styles.previewThumb}
                    />
                  ) : (
                    <div style={styles.emptyThumb}>No backdrop</div>
                  )}
                  <div style={styles.imageActions}>
                    <label style={styles.uploadLabel}>
                      Upload Backdrop
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSingleImageUpload('finalNoteBackdrop', e)}
                        style={{ display: 'none' }}
                      />
                    </label>
                    {content.images.finalNote?.backdrop?.src && (
                      <button
                        type="button"
                        onClick={() => handleDeleteSingleImage('finalNoteBackdrop')}
                        style={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h3 style={styles.subTitle}>AZ Monogram</h3>
                <div style={styles.singleImageRow}>
                  {content.images.monogram ? (
                    <img
                      src={content.images.monogram}
                      alt="Monogram"
                      style={{ ...styles.previewThumb, background: '#641E2B', objectFit: 'contain' }}
                    />
                  ) : (
                    <div style={styles.emptyThumb}>No monogram</div>
                  )}
                  <div style={styles.imageActions}>
                    <label style={styles.uploadLabel}>
                      Upload Monogram
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSingleImageUpload('monogram', e)}
                        style={{ display: 'none' }}
                      />
                    </label>
                    {content.images.monogram && (
                      <button
                        type="button"
                        onClick={() => handleDeleteSingleImage('monogram')}
                        style={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function TextField({ label, value, onChange }) {
  return (
    <label style={styles.field}>
      <span style={styles.fieldLabel}>{label}</span>
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={styles.input}
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange }) {
  return (
    <label style={styles.field}>
      <span style={styles.fieldLabel}>{label}</span>
      <textarea
        rows={3}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...styles.input, resize: 'vertical', lineHeight: 1.5 }}
      />
    </label>
  );
}

function ImageGalleryManager({ title, images, onUpload, onDelete }) {
  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div style={styles.galleryHeader}>
        <h3 style={{ ...styles.subTitle, margin: 0 }}>
          {title} ({images.length})
        </h3>
        <label style={styles.uploadLabel}>
          + Upload Image(s)
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={onUpload}
            style={{ display: 'none' }}
          />
        </label>
      </div>
      <div style={styles.imageGrid}>
        {images.map((img, i) => (
          <div key={(img.fileName || 'img') + i} style={styles.imageCard}>
            <img src={img.src} alt={img.alt || ''} style={styles.cardThumb} />
            <div style={styles.cardFooter}>
              <span style={styles.cardName} title={img.fileName}>
                {img.fileName || `Image ${i + 1}`}
              </span>
              <button
                type="button"
                onClick={() => onDelete(i)}
                style={styles.deleteBtnSmall}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  loginPage: {
    minHeight: '100vh',
    background: '#F7F1E8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.5rem',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  loginCard: {
    width: '100%',
    maxWidth: '420px',
    background: '#FFFDF9',
    border: '1px solid rgba(176, 138, 85, 0.35)',
    borderRadius: '10px',
    padding: '2.5rem',
    boxShadow: '0 20px 50px rgba(100, 30, 43, 0.12)'
  },
  loginEyebrow: {
    fontSize: '0.75rem',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: '#B08A55',
    marginBottom: '0.5rem'
  },
  loginTitle: {
    fontFamily: 'Cormorant Garamond, Georgia, serif',
    fontSize: '2rem',
    color: '#641E2B',
    margin: '0 0 0.5rem 0'
  },
  loginSubtitle: {
    fontSize: '0.95rem',
    color: 'rgba(100, 30, 43, 0.75)',
    margin: '0 0 1.5rem 0'
  },
  loginForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  passwordWrap: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center'
  },
  toggleBtn: {
    padding: '0.65rem 0.9rem',
    border: '1px solid rgba(176, 138, 85, 0.4)',
    background: '#F7F1E8',
    color: '#641E2B',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem'
  },
  errorText: {
    color: '#A61B2B',
    fontSize: '0.875rem'
  },
  primaryBtn: {
    padding: '0.8rem 1.25rem',
    background: '#641E2B',
    color: '#F7F1E8',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer'
  },
  page: {
    minHeight: '100vh',
    background: '#F7F1E8',
    color: '#641E2B',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  header: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.25rem 2rem',
    background: '#FFFDF9',
    borderBottom: '1px solid rgba(176, 138, 85, 0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 50
  },
  brand: {
    fontSize: '0.78rem',
    letterSpacing: '0.16em',
    fontWeight: 700,
    color: '#B08A55'
  },
  brandSub: {
    fontFamily: 'Cormorant Garamond, Georgia, serif',
    fontSize: '1.35rem',
    fontWeight: 600,
    color: '#641E2B'
  },
  headerActions: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.65rem'
  },
  toast: {
    fontSize: '0.85rem',
    color: '#2B6E3F',
    background: '#E8F5EC',
    padding: '0.4rem 0.75rem',
    borderRadius: '6px',
    fontWeight: 500
  },
  primaryBtnInline: {
    padding: '0.55rem 1.1rem',
    background: '#641E2B',
    color: '#F7F1E8',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.88rem',
    fontWeight: 600,
    cursor: 'pointer'
  },
  secondaryBtn: {
    padding: '0.55rem 0.95rem',
    background: '#F7F1E8',
    color: '#641E2B',
    border: '1px solid rgba(176, 138, 85, 0.45)',
    borderRadius: '6px',
    fontSize: '0.88rem',
    textDecoration: 'none',
    cursor: 'pointer'
  },
  dangerOutlineBtn: {
    padding: '0.55rem 0.95rem',
    background: 'transparent',
    color: '#9B2335',
    border: '1px solid rgba(155, 35, 53, 0.4)',
    borderRadius: '6px',
    fontSize: '0.88rem',
    cursor: 'pointer'
  },
  tabBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    padding: '1rem 2rem 0 2rem',
    borderBottom: '1px solid rgba(176, 138, 85, 0.25)',
    background: '#FAF5ED'
  },
  tabBtn: {
    padding: '0.65rem 1.2rem',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    color: 'rgba(100, 30, 43, 0.7)',
    fontSize: '0.92rem',
    fontWeight: 600,
    cursor: 'pointer'
  },
  tabBtnActive: {
    color: '#641E2B',
    borderBottom: '2px solid #B08A55'
  },
  main: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '2rem'
  },
  panel: {
    background: '#FFFDF9',
    border: '1px solid rgba(176, 138, 85, 0.28)',
    borderRadius: '10px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem'
  },
  panelTitle: {
    fontFamily: 'Cormorant Garamond, Georgia, serif',
    fontSize: '1.8rem',
    margin: 0,
    color: '#641E2B'
  },
  subTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#641E2B',
    margin: '0.5rem 0'
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '1rem'
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem'
  },
  fieldLabel: {
    fontSize: '0.82rem',
    fontWeight: 600,
    color: 'rgba(100, 30, 43, 0.8)'
  },
  input: {
    width: '100%',
    padding: '0.65rem 0.8rem',
    borderRadius: '6px',
    border: '1px solid rgba(176, 138, 85, 0.45)',
    background: '#FFFFFF',
    color: '#380C14',
    fontSize: '0.92rem',
    fontFamily: 'inherit'
  },
  chapterBox: {
    padding: '1.25rem',
    background: '#FAF5ED',
    border: '1px solid rgba(176, 138, 85, 0.25)',
    borderRadius: '8px'
  },
  singleImageRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
    flexWrap: 'wrap'
  },
  previewThumb: {
    width: '140px',
    height: '140px',
    objectFit: 'cover',
    borderRadius: '6px',
    border: '1px solid rgba(176, 138, 85, 0.35)'
  },
  emptyThumb: {
    width: '140px',
    height: '140px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#F7F1E8',
    borderRadius: '6px',
    border: '1px dashed rgba(176, 138, 85, 0.5)',
    fontSize: '0.85rem'
  },
  imageActions: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center'
  },
  galleryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    flexWrap: 'wrap',
    gap: '0.75rem'
  },
  uploadLabel: {
    display: 'inline-block',
    padding: '0.55rem 1rem',
    background: '#B08A55',
    color: '#FFFDF9',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer'
  },
  imageGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
    gap: '1rem'
  },
  imageCard: {
    background: '#FFFDF9',
    border: '1px solid rgba(176, 138, 85, 0.3)',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  },
  cardThumb: {
    width: '100%',
    height: '150px',
    objectFit: 'cover'
  },
  cardFooter: {
    padding: '0.55rem 0.65rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '0.5rem'
  },
  cardName: {
    fontSize: '0.75rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: 'rgba(100, 30, 43, 0.8)'
  },
  deleteBtn: {
    padding: '0.55rem 0.9rem',
    background: '#9B2335',
    color: '#FFFDF9',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.85rem',
    cursor: 'pointer'
  },
  deleteBtnSmall: {
    padding: '0.28rem 0.55rem',
    background: '#9B2335',
    color: '#FFFDF9',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.72rem',
    cursor: 'pointer',
    flexShrink: 0
  }
};

export default TenthouseAdmin;

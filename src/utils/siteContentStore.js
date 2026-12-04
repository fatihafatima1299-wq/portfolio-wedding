import imagesConfig from '../images.config';

const DB_NAME = 'amayra_zaviyar_cms';
const DB_VERSION = 1;
const STORE_NAME = 'content';
const CONTENT_KEY = 'site_content_v1';

export const DEFAULT_TEXT_CONTENT = {
  hero: {
    titleLine1: 'Written long',
    titleLine2: 'before we knew.',
    names: 'Amayra & Zaviyar',
    date: '1 December 2026'
  },
  maktoob: {
    heading: 'Maktoob.',
    subheading: 'It was written.',
    paragraph1:
      'In the quiet hush before dawn, before two families ever spoke each other’s names, their story had already been penned in gold.',
    paragraph2:
      'Every glance across a crowded room, every prayer whispered in stillness, was merely the ink drying on a promise made long ago.',
    solitaryLine: 'Before time had a name, you were already mine.',
    paragraph3:
      'What follows is not just a celebration of a wedding—it is the unfolding of a promise, frame by frame, breath by breath.'
  },
  celebrations: {
    sectionPrefix: 'The',
    sectionTitle: 'Celebrations'
  },
  candidMoments: {
    sectionPrefix: 'Our',
    sectionTitle: 'Candid Moments',
    introText:
      'Between the grand entrances and the quiet duas, the real wedding lived in the unguarded seconds—laughter caught mid-breath, hands held under the table, and glances no one else was meant to see.',
    buffetCaption: 'Even the late-night feast had its own quiet magic.',
    closingText: 'Every frame, a memory that refused to fade.'
  },
  finalNote: {
    heading: 'Before the beginning',
    paragraph1:
      'A wedding lasts a few evenings, but a marriage is a lifetime of returning to the same warmth, the same hand, the same quiet certainty.',
    paragraph2:
      'May every year ahead carry the light of these days—and the peace of knowing you were always meant to find each other.',
    quranicLine: 'Allah created everything in pairs.',
    closingNames: 'Amayra & Zaviyar',
    closingDate: '1 December 2026'
  }
};

export function getDefaultSiteContent() {
  return {
    text: JSON.parse(JSON.stringify(DEFAULT_TEXT_CONTENT)),
    images: JSON.parse(JSON.stringify(imagesConfig))
  };
}

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadSiteContent() {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(CONTENT_KEY);
      req.onsuccess = () => {
        if (req.result) {
          resolve(req.result);
        } else {
          resolve(getDefaultSiteContent());
        }
      };
      req.onerror = () => resolve(getDefaultSiteContent());
    });
  } catch {
    return getDefaultSiteContent();
  }
}

export async function saveSiteContent(content) {
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(content, CONTENT_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
  window.dispatchEvent(new CustomEvent('site-content-updated', { detail: content }));
}

export async function resetSiteContent() {
  const defaults = getDefaultSiteContent();
  await saveSiteContent(defaults);
  return defaults;
}

export function readFileAsImageEntry(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth || 800;
        const height = img.naturalHeight || 1000;
        const aspectRatio = Number((width / height).toFixed(3));
        const orientation = width >= height ? 'landscape' : 'portrait';
        resolve({
          fileName: file.name,
          src: dataUrl,
          width,
          height,
          aspectRatio,
          orientation,
          alt: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
          placeholder: '',
          offset: '',
          isHeroInTrack: false
        });
      };
      img.onerror = () => reject(new Error('Failed to load image dimensions'));
      img.src = dataUrl;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

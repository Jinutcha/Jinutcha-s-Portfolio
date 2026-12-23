function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

let currentMediaList = [];

function getDriveId(url) {
  if (!url) return '';
  const match = url.match(/\/d\/(.*?)\//);
  return match ? match[1] : url;
}

async function loadGlbFromZip(zipUrl) {
  const proxyUrl = 'https://corsproxy.io/?' + encodeURIComponent(zipUrl);
  const response = await fetch(proxyUrl);
  if (!response.ok) throw new Error("Failed to download zip via proxy");
  const blob = await response.blob();
  const zip = await JSZip.loadAsync(blob);

  const glbFile = Object.values(zip.files).find(file => file.name.toLowerCase().endsWith('.glb'));
  if (!glbFile) throw new Error("No .glb found in zip");

  const glbBlob = await glbFile.async("blob");
  return URL.createObjectURL(glbBlob);
}

async function switchMainMedia(index) {
  const displayContainer = document.getElementById('main-media-display');
  const media = currentMediaList[index];
  if (!displayContainer || !media) return;

  if (media.type === '3d') {
    displayContainer.innerHTML = `
      <div style="width:100%; height:400px; display:flex; align-items:center; justify-content:center; background:#111; border-radius:8px; color:#c456ba;">
        Loading 3D Model...
      </div>`;
    try {
      let modelSrc = media.src;
      if (modelSrc.toLowerCase().endsWith('.zip') || media.isZip) {
        if (!media.blobUrl) {
          media.blobUrl = await loadGlbFromZip(modelSrc);
        }
        modelSrc = media.blobUrl;
      }
      displayContainer.innerHTML = `
        <model-viewer src="${modelSrc}" auto-rotate camera-controls shadow-intensity="1"
                      style="width: 100%; height: 400px; background-color: #1a1a1a; border-radius: 8px;">
        </model-viewer>
      `;
    } catch (err) {
      console.error("3D model load error:", err);
      displayContainer.innerHTML = `<div class="error" style="height:200px; display:flex; align-items:center; justify-content:center;">Failed to load 3D Model</div>`;
    }
  } else if (media.type === 'video') {
    displayContainer.innerHTML = `<iframe src="https://drive.google.com/file/d/${media.src}/preview" width="100%" height="400" allow="autoplay" frameborder="0" style="border-radius:8px; border:none;"></iframe>`;
  } else {
    displayContainer.innerHTML = `<img src="${media.src}" alt="Portfolio Media" style="width:100%; border-radius:8px; display:block;">`;
  }

  const thumbnails = document.querySelectorAll('.media-thumbnail');
  thumbnails.forEach((thumb, i) => {
    thumb.classList.toggle('active-thumbnail', i === index);
  });
}

function setupProjectNavigation(currentId) {
  const total = Array.isArray(portfolioData) ? portfolioData.length : 0;
  const prevBtn = document.getElementById('prev-project-btn');
  const nextBtn = document.getElementById('next-project-btn');
  if (total === 0) return;

  const prevId = (currentId - 1 + total) % total;
  const nextId = (currentId + 1) % total;

  if (prevBtn) {
    prevBtn.textContent = '‹';
    prevBtn.href = `portfolio-detail.html?id=${prevId}`;
    prevBtn.title = portfolioData[prevId]?.title || `Project ${prevId}`;
  }

  if (nextBtn) {
    nextBtn.textContent = '›';
    nextBtn.href = `portfolio-detail.html?id=${nextId}`;
    nextBtn.title = portfolioData[nextId]?.title || `Project ${nextId}`;
  }

  if (!window.__portfolioDetailKeyNavBound) {
    window.__portfolioDetailKeyNavBound = true;
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowLeft') {
        window.location.href = `portfolio-detail.html?id=${prevId}`;
      } else if (e.key === 'ArrowRight') {
        window.location.href = `portfolio-detail.html?id=${nextId}`;
      }
    });
  }
}

function setupDetailLangToggle() {
  const container = document.getElementById('lang-toggle-btn');
  if (!container || typeof setLanguage !== 'function') return;

  container.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-lang-option]');
    if (opt) {
      const chosen = opt.getAttribute('data-lang-option');
      if (chosen === getCurrentLang()) return;
      setLanguage(chosen, () => {
        renderPortfolioDetail();
      });
    } else if (typeof toggleLanguage === 'function') {
      toggleLanguage(() => {
        renderPortfolioDetail();
      });
    }
  });
}

function buildToolsSectionHTML(item) {
  const rawTools = item.tools;
  const toolList = Array.isArray(rawTools)
    ? rawTools.filter(Boolean)
    : (rawTools ? [rawTools] : []);

  if (toolList.length === 0) return '';

  const heading = typeof t === 'function' ? t('toolsHeading') : 'Tools';
  const cards = toolList
    .map((src, idx) => `
      <div class="tool-icon-card">
        <img src="${src}" alt="${item.title} tool ${idx + 1}" onerror="this.parentElement.style.display='none'">
      </div>
    `)
    .join('');

  return `
    <div class="detail-section">
      <h3>${heading}</h3>
      <div class="tools-grid">${cards}</div>
    </div>
  `;
}

function renderDescriptionWithLinks(container, descRaw, lang) {
  if (!container) return;
  const rawText = typeof localizeField === 'function' ? localizeField(descRaw) : (descRaw || '');
  const links = Array.isArray(descRaw?.inlineLinks) ? descRaw.inlineLinks : [];

  container.textContent = '';
  if (!rawText) return;

  const matched = links
    .map((item) => {
      const label = item?.label;
      const text = typeof label === 'object' && label !== null
        ? (label[lang] || label.en || label.th || '')
        : (label || '');
      return { href: item?.href || '', text };
    })
    .filter((entry) => entry.href && entry.text && rawText.includes(entry.text));

  if (matched.length === 0) {
    container.textContent = rawText;
    return;
  }

  const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(matched.map((m) => escapeRegExp(m.text)).join('|'), 'g');

  let cursor = 0;
  for (const match of rawText.matchAll(pattern)) {
    const start = match.index ?? 0;
    const matchedText = match[0];

    if (start > cursor) {
      container.appendChild(document.createTextNode(rawText.slice(cursor, start)));
    }

    const linkCfg = matched.find((m) => m.text === matchedText);
    const anchor = document.createElement('a');
    anchor.className = 'detail-inline-link';
    anchor.href = linkCfg.href;
    anchor.textContent = matchedText;

    if (/^https?:\/\//i.test(linkCfg.href)) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }

    container.appendChild(anchor);
    cursor = start + matchedText.length;
  }

  if (cursor < rawText.length) {
    container.appendChild(document.createTextNode(rawText.slice(cursor)));
  }
}

function renderPortfolioDetail() {
  if (typeof applyStaticTranslations === 'function') {
    applyStaticTranslations();
  }

  const id = parseInt(getQueryParam('id'), 10);
  const contentDiv = document.getElementById('detail-content');
  const titleH1 = document.getElementById('detail-title');

  if (isNaN(id) || id < 0 || id >= portfolioData.length) {
    contentDiv.innerHTML = `<div class="error">${typeof t === 'function' ? t('notFound') : 'Portfolio item not found.'}</div>`;
    titleH1.textContent = 'Not Found';
    return;
  }

  setupProjectNavigation(id);

  const item = portfolioData[id];
  titleH1.textContent = item.title;

  const categoriesDiv = document.getElementById('detail-categories');
  if (categoriesDiv) {
    const itemCategories = item.categories || (item.category ? [item.category] : []);
    categoriesDiv.innerHTML = itemCategories.map(cat =>
      `<span class="category-badge">${getCategoryName(cat)}</span>`
    ).join('');
  }

  const tagsDiv = document.getElementById('detail-tags');
  if (tagsDiv) {
    const itemTags = Array.isArray(item.tags) ? item.tags : [];
    tagsDiv.innerHTML = itemTags
      .map(tag => `<span class="sub-tag-badge">${tag}</span>`)
      .join('');
  }

  currentMediaList = [];

  const rawModels = item.models || item.model3d;
  const modelList = Array.isArray(rawModels) ? rawModels : (rawModels ? [rawModels] : []);
  const rawModelCovers = item.modelCovers || item.modelCover || item.glbCovers || item.glbCover;

  modelList.forEach((mUrl, mIdx) => {
    let coverSrc = '';
    if (Array.isArray(rawModelCovers)) {
      coverSrc = rawModelCovers[mIdx] || '';
    } else if (typeof rawModelCovers === 'string') {
      coverSrc = rawModelCovers;
    }

    currentMediaList.push({
      type: '3d',
      src: mUrl,
      isZip: typeof mUrl === 'string' && mUrl.toLowerCase().endsWith('.zip'),
      label: modelList.length > 1 ? `3D Model ${mIdx + 1}` : '3D Model',
      thumb: coverSrc
    });
  });

  const rawVideos = item.videos || item.video;
  const videoList = Array.isArray(rawVideos) ? rawVideos : (rawVideos ? [rawVideos] : []);
  const rawCovers = item.videoCovers || item.videoCover;
  videoList.forEach((vUrl, vIdx) => {
    let coverSrc = '';
    if (Array.isArray(rawCovers)) {
      coverSrc = rawCovers[vIdx] || '';
    } else if (typeof rawCovers === 'string') {
      coverSrc = rawCovers;
    }
    currentMediaList.push({
      type: 'video',
      src: getDriveId(vUrl),
      label: videoList.length > 1 ? `Video ${vIdx + 1}` : 'Video',
      thumb: coverSrc
    });
  });

  const rawImages = item.imgs || item.img;
  const imageList = Array.isArray(rawImages) ? rawImages : (rawImages ? [rawImages] : []);

  imageList.forEach(imgSrc => {
    currentMediaList.push({
      type: 'image',
      src: imgSrc,
      thumb: imgSrc
    });
  });

  let thumbnailsHTML = '';
  if (currentMediaList.length > 1) {
    thumbnailsHTML = '<div class="media-gallery">';
    currentMediaList.forEach((media, index) => {
      if (media.type === '3d') {
        thumbnailsHTML += `
          <div class="media-thumbnail thumb-3d ${index === 0 ? 'active-thumbnail' : ''}" onclick="switchMainMedia(${index})">
            ${media.thumb ? `<img src="${media.thumb}" alt="3D Preview" onerror="this.style.display='none'">` : ''}
            <div class="play-badge">${media.label}</div>
          </div>`;
      } else if (media.type === 'video') {
        thumbnailsHTML += `
          <div class="media-thumbnail video-thumb ${index === 0 ? 'active-thumbnail' : ''}" onclick="switchMainMedia(${index})">
            ${media.thumb ? `<img src="${media.thumb}" alt="Video preview" onerror="this.style.display='none'">` : ''}
            <div class="play-badge">▶ ${media.label || 'Video'}</div>
          </div>`;
      } else {
        thumbnailsHTML += `
          <div class="media-thumbnail ${index === 0 ? 'active-thumbnail' : ''}" onclick="switchMainMedia(${index})">
            <img src="${media.thumb}" alt="Thumbnail ${index + 1}" onerror="this.style.display='none'">
          </div>`;
      }
    });
    thumbnailsHTML += '</div>';
  }

  let downloadGameHTML = '';
  if (item.load) {
    downloadGameHTML = `
      <div class="download-game-wrap">
        <a href="${item.load}" target="_blank" rel="noopener noreferrer" class="download-game-btn">Download Game</a>
      </div>
    `;
  }

  let statusHTML = '';
  if (item.status) {
    const isCompleted = item.status.toLowerCase().includes('complete') || item.status.includes('เสร็จ');
    const statusClass = isCompleted ? 'status-completed' : 'status-in-progress';
    const dateText = isCompleted && item.date
      ? `<span style="color: #ccc; font-size: 0.95rem; font-style: italic;">- ${item.date}</span>`
      : '';

    statusHTML = `
      <div class="detail-section status-section">
        <span class="status-badge ${statusClass}">${item.status}</span>
        ${dateText}
      </div>
    `;
  }

  const descRaw = item.fullDesc || item.desc;
  const descHeading = typeof t === 'function' ? t('descriptionHeading') : 'Description';

  let detailHTML = `
    <div class="detail-media">
      <div id="main-media-display" style="min-height: 250px; margin-bottom: 15px;"></div>
      ${thumbnailsHTML}
      ${downloadGameHTML}
    </div>
    <div class="detail-info">
      ${statusHTML}
      <div class="detail-section">
        <h3>${descHeading}</h3>
        <p id="detail-desc-text" class="detail-desc"></p>
      </div>
  `;

  if (item.link) {
    detailHTML += `
      <div class="detail-section">
        <h3>${typeof t === 'function' ? t('visitProject') : 'Visit Project'}</h3>
        <a href="${item.link}" target="_blank" class="external-link">${typeof t === 'function' ? t('openWebsite') : 'Open Website →'}</a>
      </div>
    `;
  }

  if (item.manualLink) {
    detailHTML += `
      <div class="detail-section">
        <h3>${typeof t === 'function' ? t('documentation') : 'Documentation'}</h3>
        <a href="${item.manualLink}" target="_blank" class="external-link">${typeof t === 'function' ? t('viewManual') : 'View Manual Book →'}</a>
      </div>
    `;
  }

  detailHTML += buildToolsSectionHTML(item);
  detailHTML += '</div>';
  contentDiv.innerHTML = detailHTML;

  const currentLang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'en';
  renderDescriptionWithLinks(document.getElementById('detail-desc-text'), descRaw, currentLang);

  if (currentMediaList.length > 0) {
    switchMainMedia(0);
  }
}

function getCategoryName(category) {
  const keyMap = {
    'character': 'catCharacter',
    'graphic': 'catGraphic',
    'animation': 'catAnimation',
    '3d': 'cat3d',
    'web': 'catWeb',
    'game': 'catGame',
    'activity': 'catActivity'
  };
  const key = keyMap[category];
  return key && typeof t === 'function' ? t(key) : category;
}

function initDetailPage() {
  setupDetailLangToggle();
  renderPortfolioDetail();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDetailPage);
} else {
  initDetailPage();
}
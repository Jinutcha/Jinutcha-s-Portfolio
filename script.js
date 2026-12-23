// portfolioData is loaded from portfolio-data.js

let grid;
let filterButtons;
let slideshowIntervals = [];

function clearSlideshows() {
  slideshowIntervals.forEach(clearInterval);
  slideshowIntervals = [];
}

function buildCoverMediaHTML(item, coverSrc) {
  if (!coverSrc) return '';

  if (Array.isArray(coverSrc)) {
    const firstCover = coverSrc[0];
    if (!firstCover) return '';
    return buildCoverMediaHTML(item, firstCover);
  }

  if (typeof coverSrc === 'string' && coverSrc.toLowerCase().endsWith('.glb')) {
    return `<model-viewer src="${coverSrc}" auto-rotate style="width:100%; height:250px; background:#111;"></model-viewer>`;
  }

  if (typeof coverSrc === 'string' && coverSrc.includes('drive.google.com')) {
    const match = coverSrc.match(/\/d\/(.*?)\//);
    const driveId = match ? match[1] : coverSrc;
    return `<iframe src="https://drive.google.com/file/d/${driveId}/preview" width="100%" height="250" allow="autoplay" frameborder="0"></iframe>`;
  }

  return `<img src="${coverSrc}" alt="${item.title}">`;
}

function renderPortfolio(filter = 'all') {
  if (!grid) return;
  clearSlideshows();
  grid.innerHTML = '';

  portfolioData.forEach((item, index) => {
    const itemCategories = item.categories || (item.category ? [item.category] : []);

    if (filter === 'all' || itemCategories.includes(filter)) {
      const div = document.createElement('div');
      div.className = 'grid-item';
      div.dataset.index = index;

      let mediaHTML = '';

      if (item.cover) {
        mediaHTML = buildCoverMediaHTML(item, item.cover);
      } else {
        const rawModels = item.models || item.model3d;
        const firstModel = Array.isArray(rawModels) ? rawModels[0] : rawModels;
        const rawModelCovers = item.modelCovers || item.modelCover || item.glbCovers || item.glbCover;
        const firstModelCover = Array.isArray(rawModelCovers) ? rawModelCovers[0] : (rawModelCovers || '');

        if (firstModelCover) {
          mediaHTML = `<img src="${firstModelCover}" alt="${item.title}">`;
        } else if (firstModel && typeof firstModel === 'string' && !firstModel.toLowerCase().endsWith('.zip')) {
          mediaHTML = `<model-viewer src="${firstModel}" auto-rotate style="width:100%; height:250px; background:#111;"></model-viewer>`;
        } else if (item.imgs && item.imgs.length > 0) {
          mediaHTML = `<img src="${item.imgs[0]}" alt="${item.title}">`;
        } else if (item.img) {
          mediaHTML = `<img src="${item.img}" alt="${item.title}">`;
        } else {
          let firstVideo = null;
          if (Array.isArray(item.video) && item.video.length > 0) {
            firstVideo = item.video[0];
          } else if (Array.isArray(item.videos) && item.videos.length > 0) {
            firstVideo = item.videos[0];
          } else if (typeof item.video === 'string') {
            firstVideo = item.video;
          }

          if (firstVideo) {
            const match = firstVideo.match(/\/d\/(.*?)\//);
            const driveId = match ? match[1] : firstVideo;
            mediaHTML = `<iframe src="https://drive.google.com/file/d/${driveId}/preview" width="100%" height="250" allow="autoplay" frameborder="0"></iframe>`;
          }
        }
      }

      const descText = typeof localizeField === 'function' ? localizeField(item.desc) : item.desc;

      div.innerHTML = `
        ${mediaHTML}
        <div class="overlay">
          <h3>${item.title}</h3>
          <p>${descText}</p>
        </div>
      `;
      grid.appendChild(div);
    }
  });

  startPortfolioSlideshow();
}

function startPortfolioSlideshow() {
  const container = document.getElementById('portfolio-grid');
  if (!container) return;
  const items = container.querySelectorAll('.grid-item');

  items.forEach(item => {
    const index = item.dataset.index;
    const data = portfolioData[index];
    if (!data) return;

    const slideImgs = Array.isArray(data.cover)
      ? data.cover
      : (!data.cover && data.imgs && data.imgs.length > 1 ? data.imgs : null);

    if (slideImgs && slideImgs.length > 1) {
      let i = 0;
      const imgEl = item.querySelector('img');
      if (!imgEl) return;
      const intervalId = setInterval(() => {
        i = (i + 1) % slideImgs.length;
        imgEl.src = slideImgs[i];
      }, 3000);
      slideshowIntervals.push(intervalId);
    }
  });
}

function startHobbySlideshow() {
  const hobbies = document.querySelectorAll('.hobby');
  hobbies.forEach(hobby => {
    const imgEl = hobby.querySelector('img');
    const imgs = JSON.parse(hobby.dataset.imgs || '[]');
    if (imgs.length > 1) {
      let i = 0;
      setInterval(() => {
        i = (i + 1) % imgs.length;
        imgEl.src = imgs[i];
      }, 3000);
    }
  });
}

function HobbySlideshow() {
  startHobbySlideshow();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', HobbySlideshow);
} else {
  HobbySlideshow();
}

function setupFilterButtons() {
  if (!filterButtons || filterButtons.length === 0) return;

  filterButtons.forEach(btn => {
    if (btn.getAttribute('data-category') === 'all') {
      btn.classList.add('active');
      btn.style.background = '#e341d3';
    }
  });

  filterButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.style.background = '#812377';
      });
      this.classList.add('active');
      this.style.background = '#e341d3';

      const category = this.getAttribute('data-category').trim();
      try {
        renderPortfolio(category);
      } catch (err) {
        console.error("Render portfolio error:", err);
      }
    });
  });
}

function setupOverlayTap() {
  if (!grid) return;
  grid.addEventListener('click', (e) => {
    const item = e.target.closest('.grid-item');
    if (!item) return;
    const index = item.dataset.index;
    if (index !== undefined) {
      window.location.href = `portfolio-detail.html?id=${index}`;
    }
  });
}

function setupAboutToggle() {
  const btn = document.getElementById('btn-toggle-about');
  const moreContent = document.getElementById('aboutMe-more');
  if (!btn || !moreContent) return;

  moreContent.style.display = 'none';
  moreContent.style.opacity = '1';
  moreContent.style.maxHeight = 'none';

  btn.addEventListener('click', () => {
    const isHidden = moreContent.style.display === 'none';
    moreContent.style.display = isHidden ? 'block' : 'none';
    const labelKey = isHidden ? 'btnShowLess' : 'btnLearnMore';
    btn.setAttribute('data-i18n', labelKey);
    btn.textContent = typeof t === 'function' ? t(labelKey) : (isHidden ? 'Show Less' : 'Learn More About Me');
  });
}

function setupLangToggle() {
  const container = document.getElementById('lang-toggle-btn');
  if (!container || typeof setLanguage !== 'function') return;

  const refreshDynamic = () => {
    const moreContent = document.getElementById('aboutMe-more');
    const aboutBtn = document.getElementById('btn-toggle-about');
    if (moreContent && aboutBtn) {
      const isExpanded = moreContent.style.display === 'block';
      aboutBtn.textContent = t(isExpanded ? 'btnShowLess' : 'btnLearnMore');
    }
    const activeBtn = document.querySelector('.filter-buttons .filter-btn.active');
    const currentFilter = activeBtn ? activeBtn.getAttribute('data-category').trim() : 'all';
    renderPortfolio(currentFilter);
  };

  container.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-lang-option]');
    if (opt) {
      const chosen = opt.getAttribute('data-lang-option');
      if (chosen === getCurrentLang()) return;
      setLanguage(chosen, refreshDynamic);
    } else if (typeof toggleLanguage === 'function') {
      toggleLanguage(refreshDynamic);
    }
  });
}

function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      try {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;

        if (targetId === '#aboutMe') {
          const moreContent = document.getElementById('aboutMe-more');
          const btn = document.getElementById('btn-toggle-about');
          if (moreContent && moreContent.style.display === 'none') {
            moreContent.style.display = 'block';
            if (btn) {
              btn.setAttribute('data-i18n', 'btnShowLess');
              btn.textContent = typeof t === 'function' ? t('btnShowLess') : 'Show Less';
            }
          }
        }

        const offsetTop = targetElement.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      } catch (err) {
        console.error("Navigation error:", err);
      }
    });
  });
}

function setupScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  if (navLinks.length === 0 || sections.length === 0) return;

  const onScroll = () => {
    let currentSection = null;
    let minDistance = Infinity;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const distance = Math.abs(rect.top - 120);

      if (rect.top < window.innerHeight * 0.5 && rect.bottom > 120) {
        if (distance < minDistance) {
          minDistance = distance;
          currentSection = section;
        }
      }
    });

    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection && portfolioSection.getBoundingClientRect().bottom < 120) {
      currentSection = document.getElementById('contact');
    }

    if (currentSection) {
      const currentId = currentSection.getAttribute('id');
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll();
}

function setupPortfolioHint() {
  const hint = document.getElementById('portfolio-hint');
  const portfolioSection = document.getElementById('portfolio');
  if (!hint || !portfolioSection) return;

  const onScroll = () => {
    const rect = portfolioSection.getBoundingClientRect();
    const isTopInActiveRange = rect.top <= 0;
    const isBottomStillAboveScreenBottom = rect.bottom >= window.innerHeight;

    if (isTopInActiveRange && isBottomStillAboveScreenBottom) {
      hint.classList.add('show');
    } else {
      hint.classList.remove('show');
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll();
}

function Start() {
  if (typeof applyStaticTranslations === 'function') {
    applyStaticTranslations();
  }
  setupLangToggle();
  setupAboutToggle();
  setupNavigation();
  setupScrollSpy();
  setupPortfolioHint();

  grid = document.getElementById('portfolio-grid');
  filterButtons = document.querySelectorAll('.filter-btn');

  if (grid) {
    try {
      setupFilterButtons();
      renderPortfolio();
      setupOverlayTap();
    } catch (e) {
      console.error("Portfolio render error:", e);
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', Start);
} else {
  Start();
}
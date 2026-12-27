const STORAGE_KEY = "ltt_portfolio_config_v1";

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const DEFAULT_SECTIONS = [
  { id: "featured", label: "Featured Project (Phim nổi bật)", navLabel: "Featured", visible: true },
  { id: "work", label: "Selected Works (Danh sách dự án)", navLabel: "Selected Works", visible: true },
  { id: "credits", label: "TV Show Credits (Zoom Media)", navLabel: "TV Credits", visible: true },
  { id: "about", label: "Profile & Experience (Hồ sơ cá nhân)", navLabel: "Profile", visible: true },
  { id: "cr3w", label: "CR3W Production (Nhóm sản xuất)", navLabel: "CR3W", visible: true },
  { id: "contact", label: "Contact & Booking (Liên hệ)", navLabel: "Contact", visible: true }
];

function normalizeSections(input) {
  const byId = new Map(DEFAULT_SECTIONS.map(s => [s.id, s]));
  const result = [];
  const seen = new Set();
  if (Array.isArray(input)) {
    input.forEach(item => {
      if (!item || !item.id || seen.has(item.id)) return;
      if (byId.has(item.id)) {
        const def = byId.get(item.id);
        result.push({
          id: def.id,
          label: item.label || def.label,
          navLabel: item.navLabel || def.navLabel,
          visible: item.visible !== false
        });
        seen.add(def.id);
      } else if (item.isCustom) {
        result.push({
          id: item.id,
          isCustom: true,
          label: item.label || item.heading || "Mục tuỳ chỉnh",
          navLabel: item.navLabel || item.heading || "Custom",
          kicker: item.kicker || "CUSTOM SECTION",
          heading: item.heading || "Mục nội dung mới",
          body: item.body || "",
          image: item.image || "",
          ctaLabel: item.ctaLabel || "",
          ctaUrl: item.ctaUrl || "",
          visible: item.visible !== false
        });
        seen.add(item.id);
      }
    });
  }
  DEFAULT_SECTIONS.forEach(def => {
    if (!seen.has(def.id)) {
      result.push(cloneData(def));
    }
  });
  return result;
}

const DEFAULT_PROFILE = {
  avatar: "assets/portrait.png",
  heroMode: "portrait",
  caption: "LÊ THIỆN TRUNG • HCMC",
  roleBadge: "DIRECTOR / DOP",
  firstName: "Lê Thiện",
  lastName: "Trung",
  eyebrow: "DIRECTOR • EDITOR • DOP • GAFFER // HCMC",
  heroDesc:
    "Hands-on production crew thuộc CR3W Production. Kinh nghiệm thực chiến từ tiền kỳ đến hậu kỳ: dựng phim (Editor), quay phim (DOP / Camera Operator), ánh sáng (Gaffer / AC) và đạo diễn phim ngắn.",
  statAwards: "10+",
  statAwardsLabel: "LHP & Giải thưởng",
  location: "Ho Chi Minh City, Vietnam",
  quote:
    "Skilled in camera & lighting setup, equipment handling, footage management, on-set workflows, and post-production.",
  skills: [
    "Film Directing",
    "Video Editing",
    "Cinematography (DOP)",
    "Camera Operation",
    "Lighting & Gaffer",
    "Assistant Camera",
    "Equipment Handling",
    "Footage Management",
    "On-set Workflows",
    "Post-Production"
  ],
  experience: [
    {
      period: "2024 — NOW",
      title: "Freelance Editor & Camera Operator",
      desc: "Ho Chi Minh City, Vietnam · Phim ngắn, TVC thương mại, MV & nội dung mạng xã hội."
    },
    {
      period: "2025 — 2026",
      title: "Video Editor — MOCO & Tatler",
      desc: "Ho Chi Minh City, Vietnam · Dựng hậu kỳ các chiến dịch thời trang & thương hiệu (Grand Hour, Heritage Fashion Icons...)."
    },
    {
      period: "2023 — 2025",
      title: "Freelance Camera Assistant — Zoom Media",
      desc: "Ho Chi Minh City, Vietnam · Hỗ trợ máy quay trên trường quay các đại show truyền hình hàng đầu."
    }
  ],
  education: [
    {
      period: "2021 — 2026",
      title: "Media Production & Management",
      desc: "Đại học Hoa Sen (Hoa Sen University) — TP. Hồ Chí Minh, Việt Nam"
    },
    {
      period: "2019 — 2020",
      title: "Graphic Design",
      desc: "George Brown College — Toronto, Canada"
    }
  ],
  tvCompany: "ZOOM MEDIA — HO CHI MINH CITY",
  tvPeriod: "2023 — 2025",
  tvRole: "ASSISTANT CAMERA",
  tvShows: [
    { title: "Anh Trai Say Hi", meta: "Mùa 1 · Assistant Camera" },
    { title: "Anh Trai Vượt Ngàn Chông Gai", meta: "Mùa 1 · Assistant Camera" },
    { title: "Rap Việt", meta: "Mùa 3 · Assistant Camera" },
    { title: "Em Xinh Say Hi", meta: "TV Show · Assistant Camera" },
    { title: "Chiến Sĩ Quả Cảm", meta: "TV Show · Assistant Camera" },
    { title: "Gia Đình Haha", meta: "TV Show · Assistant Camera" }
  ],
  cr3wBio:
    "Phi hành đoàn quay dựng nhận sản xuất các thể loại sản phẩm truyền thông nghe nhìn với tất cả các giai đoạn.",
  cr3wSub:
    "Từ phim ngắn độc lập chinh chiến các liên hoan phim châu Á đến TVC, MV và dự án sáng tạo — CR3W vận hành trọn gói tiền kỳ, sản xuất và hậu kỳ tại TP. Hồ Chí Minh.",
  cr3wLogo: "assets/cr3w-logo.jpg",
  cr3wBanner: "assets/cr3w-banner.png",
  cr3wKicker: "COLLECTIVE // SINCE 2022",
  cr3wHeading: "CR3W Production",
  cr3wEmail: "crewproduction.since2022@gmail.com",
  cr3wFacebook: "https://www.facebook.com/crewproduction.2022",
  cr3wInstagram: "https://www.instagram.com/cr3wproduction/",
  cr3wBehance: "https://www.behance.net/crewproduction",
  email: "lthientrung@gmail.com",
  phone: "0346511650",
  phoneDisplay: "0346 511 650",
  facebook: "https://www.facebook.com/le.thien.trung.19826",
  contactKicker: "BOOKING & COLLABORATION // OPEN FOR PROJECTS",
  contactHeading: "Cùng tạo nên khung hình tiếp theo.",
  contactSub:
    "Nhận hợp tác dự án Đạo diễn, Dựng phim (Editor), Quay phim (DOP / Camera Op) và Ánh sáng (Gaffer / AC) tại TP. Hồ Chí Minh và các dự án quốc tế.",
  workKicker: "STANDALONE PORTFOLIO // 2024 — 2026",
  workHeading: "Selected Works",
  workHint:
    "Nhấn vào bất kỳ dự án nào để xem chi tiết đầy đủ, phát video trực tiếp và duyệt thư viện khung hình (stills).",
  marqueeText:
    "CR3W PRODUCTION ★ NGƯỜI MẸ CỦA CON NỢ ★ HOW AN APOCALYPSE ENDS ★ HERITAGE FASHION ICONS ★ WECHOICE AWARDS ★ HILTON SAIGON ★ ANH TRAI SAY HI ★ RAP VIỆT ★ HCMC ★",
  aboutKicker: "DOSSIER // PROFILE",
  aboutHeading: "About & Experience",
  featuredHeading: "Featured Project",
  tvHeading: "TV Show Credits",
  btsPhotos: [
    { src: "assets/projects/zoom-bts-1.jpg", caption: "Zoom Media TV Show — Behind the Scenes (Assistant Camera)" },
    { src: "assets/projects/zoom-bts-2.png", caption: "Zoom Media TV Show — On-set Production" }
  ],
  footerText: "© 2026 Lê Thiện Trung — CR3W Production • Ho Chi Minh City, Vietnam"
};

function normalizeProfile(input) {
  const src = input && typeof input === "object" ? input : {};
  return {
    ...cloneData(DEFAULT_PROFILE),
    ...src,
    avatar: src.avatar || DEFAULT_PROFILE.avatar,
    heroMode: src.heroMode === "cr3w" ? "cr3w" : "portrait",
    skills: Array.isArray(src.skills) ? src.skills : cloneData(DEFAULT_PROFILE.skills),
    experience: Array.isArray(src.experience) ? src.experience : cloneData(DEFAULT_PROFILE.experience),
    education: Array.isArray(src.education) ? src.education : cloneData(DEFAULT_PROFILE.education),
    tvShows: Array.isArray(src.tvShows) ? src.tvShows : cloneData(DEFAULT_PROFILE.tvShows),
    btsPhotos: Array.isArray(src.btsPhotos) ? src.btsPhotos : cloneData(DEFAULT_PROFILE.btsPhotos)
  };
}

const DEFAULT_CONFIG = cloneData(
  window.PORTFOLIO_CONFIG || {
    featuredProjectId: "",
    hideStudioButton: false,
    profile: DEFAULT_PROFILE,
    sections: DEFAULT_SECTIONS,
    projects: []
  }
);
DEFAULT_CONFIG.sections = normalizeSections(DEFAULT_CONFIG.sections);
DEFAULT_CONFIG.profile = normalizeProfile(DEFAULT_CONFIG.profile);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.projects)) {
        return {
          featuredProjectId: parsed.featuredProjectId || (parsed.projects[0] && parsed.projects[0].id) || "",
          hideStudioButton: Boolean(parsed.hideStudioButton),
          profile: normalizeProfile(parsed.profile),
          sections: normalizeSections(parsed.sections),
          projects: parsed.projects
        };
      }
    }
  } catch (err) {
    console.warn("Could not read saved portfolio state:", err);
  }
  return cloneData(DEFAULT_CONFIG);
}

let state = loadState();
let activeFilter = "all";
let currentProjectIndex = -1;
let lightboxItems = [];
let lightboxIndex = 0;
let localSaveAvailable = false;

// Form working buffers
let formStills = [];
let formLinks = [];

// DOM refs
const grid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const toast = document.getElementById("toast");

// Project Sheet refs
const sheetBg = document.getElementById("projectSheetBg");
const psBackBtn = document.getElementById("psBackBtn");
const psCloseBtn = document.getElementById("psCloseBtn");
const psShareBtn = document.getElementById("psShareBtn");
const psEditThisBtn = document.getElementById("psEditThisBtn");
const psPrevBtn = document.getElementById("psPrevBtn");
const psNextBtn = document.getElementById("psNextBtn");

// Lightbox refs
const lightboxBg = document.getElementById("lightboxBg");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

// Studio CMS refs
const studioBg = document.getElementById("studioBg");
const openStudioHeaderBtn = document.getElementById("openStudioHeaderBtn");
const openStudioMobileBtn = document.getElementById("openStudioMobileBtn");
const openStudioFooterBtn = document.getElementById("openStudioFooterBtn");
const closeStudioBtn = document.getElementById("closeStudioBtn");
const localSaveStatus = document.getElementById("localSaveStatus");
const studioCountEl = document.getElementById("studioCount");
const studioTabs = document.querySelectorAll(".studio-tab");
const studioSearchInput = document.getElementById("studioSearchInput");
const studioCatFilter = document.getElementById("studioCatFilter");
const studioProjectList = document.getElementById("studioProjectList");
const studioLayoutList = document.getElementById("studioLayoutList");
const studioNewProjectBtn = document.getElementById("studioNewProjectBtn");
const sectionsContainer = document.getElementById("sectionsContainer");
const desktopNavLinks = document.getElementById("desktopNavLinks");
const mobileNavLinks = document.getElementById("mobileNavLinks");
const toggleHideStudioBtn = document.getElementById("toggleHideStudioBtn");

// Form refs
const projectEditorForm = document.getElementById("projectEditorForm");
const pfEditId = document.getElementById("pfEditId");
const formModeTitle = document.getElementById("formModeTitle");
const pfTitle = document.getElementById("pfTitle");
const pfYear = document.getElementById("pfYear");
const pfTypeLabel = document.getElementById("pfTypeLabel");
const pfRole = document.getElementById("pfRole");
const pfFormat = document.getElementById("pfFormat");
const pfClient = document.getElementById("pfClient");
const pfHighlights = document.getElementById("pfHighlights");
const pfPinFeatured = document.getElementById("pfPinFeatured");
const pfDesc = document.getElementById("pfDesc");
const pfEnNote = document.getElementById("pfEnNote");
const pfExtraContent = document.getElementById("pfExtraContent");
const pfEmbedInput = document.getElementById("pfEmbedInput");
const embedPreviewHint = document.getElementById("embedPreviewHint");
const pfCover = document.getElementById("pfCover");
const pfCoverFile = document.getElementById("pfCoverFile");
const pfUseAsPoster = document.getElementById("pfUseAsPoster");
const pfCoverPreview = document.getElementById("pfCoverPreview");
const pfStillsFiles = document.getElementById("pfStillsFiles");
const pfStillUrlInput = document.getElementById("pfStillUrlInput");
const pfAddStillUrlBtn = document.getElementById("pfAddStillUrlBtn");
const pfStillsList = document.getElementById("pfStillsList");
const pfStillsCount = document.getElementById("pfStillsCount");
const pfAddLinkBtn = document.getElementById("pfAddLinkBtn");
const pfLinksList = document.getElementById("pfLinksList");
const resetFormBtn = document.getElementById("resetFormBtn");
const pfCancelBtn = document.getElementById("pfCancelBtn");

// Storage buttons
const saveToDiskBtn = document.getElementById("saveToDiskBtn");
const downloadDataJsBtn = document.getElementById("downloadDataJsBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonInput = document.getElementById("importJsonInput");
const resetDefaultsBtn = document.getElementById("resetDefaultsBtn");

// Helpers & Security Sanitizers
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(raw) {
  const val = String(raw || "").trim();
  if (!val) return "#";
  if (val.startsWith("#") || val.startsWith("assets/")) return val;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(val)) return val;
  return "#";
}

function safeImgSrc(raw) {
  const val = String(raw || "").trim();
  if (!val) return "";
  if (val.startsWith("assets/")) return val;
  if (/^https?:\/\//i.test(val)) return val;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(val)) return val;
  return "";
}

function safeEmbedUrl(raw) {
  const normalized = normalizeEmbedUrl(raw);
  if (!normalized) return "";
  if (/^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com)\/embed\/[A-Za-z0-9_-]{11}(\?[^"<>]*)?$/i.test(normalized)) {
    return normalized;
  }
  if (/^https:\/\/drive\.google\.com\/file\/d\/[A-Za-z0-9_-]+\/preview(\?[^"<>]*)?$/i.test(normalized)) {
    return normalized;
  }
  return "";
}

function slugify(text) {
  return String(text || "project")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";
}

function normalizeEmbedUrl(raw) {
  const url = String(raw || "").trim();
  if (!url) return "";

  // Already an embed or preview link
  if (url.includes("youtube.com/embed/") || url.includes("drive.google.com/file/d/") && url.includes("/preview")) {
    return url;
  }

  // YouTube watch / shorts / youtu.be
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }

  // Google Drive file link
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }

  return url;
}

function countProjectStills(item) {
  let total = (item.stills || []).length;
  if (item.chapters) {
    item.chapters.forEach(ch => {
      total += (ch.stills || []).length;
    });
  }
  return total;
}

// Toast
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2700);
}

// Persistence
function saveLocalBrowserState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    showToast("Cảnh báo: bộ nhớ trình duyệt đầy, hãy dùng Lưu vào file projects-data.js!");
  }
}

async function saveToDiskServer(silent = false) {
  if (!localSaveAvailable) {
    if (!silent) {
      showToast("Đang chạy chế độ tĩnh — dùng nút Tải file projects-data.js để lưu!");
    }
    return false;
  }
  try {
    const res = await fetch("/api/save-projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      if (!silent) showToast("Đã lưu vĩnh viễn vào file projects-data.js!");
      return true;
    }
  } catch (err) {
    console.warn("Local disk save failed:", err);
  }
  if (!silent) showToast("Không thể ghi trực tiếp — hãy tải file projects-data.js.");
  return false;
}

async function persistAll(toastMsg) {
  saveLocalBrowserState();
  applyStudioVisibility();
  renderAll();
  const savedDisk = await saveToDiskServer(true);
  if (toastMsg) {
    showToast(savedDisk ? `${toastMsg} (đã ghi file)` : toastMsg);
  }
}

async function checkLocalServerHealth() {
  const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (!isLocal) {
    localSaveAvailable = false;
    localSaveStatus.textContent = "● Lưu trình duyệt + Xuất file";
    return;
  }
  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data && data.localSave) {
        localSaveAvailable = true;
        localSaveStatus.textContent = "● Auto-save trực tiếp vào file";
        return;
      }
    }
  } catch {}
  localSaveAvailable = false;
  localSaveStatus.textContent = "● Lưu trình duyệt + Xuất file";
}

// Compress or upload image
function readFileAsResizedDataUrl(file, maxWidth = 1400, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
        resolve(canvas.toDataURL(mime, quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleImageFileUpload(file) {
  const dataUrl = await readFileAsResizedDataUrl(file);
  if (localSaveAvailable) {
    try {
      const res = await fetch("/api/upload-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name, dataUrl })
      });
      const json = await res.json();
      if (res.ok && json.ok && json.path) {
        return json.path;
      }
    } catch (err) {
      console.warn("Image upload endpoint failed, falling back to inline data URL:", err);
    }
  }
  return dataUrl;
}

// Visibility of top-bar Studio button
function applyStudioVisibility() {
  if (openStudioHeaderBtn) {
    openStudioHeaderBtn.classList.toggle("hidden-mode", Boolean(state.hideStudioButton));
  }
  if (toggleHideStudioBtn) {
    toggleHideStudioBtn.checked = Boolean(state.hideStudioButton);
  }
}

// Render dynamic counts & Hero metric
function updateCounts() {
  const projects = state.projects;
  const counts = {
    all: projects.length,
    editor: projects.filter(p => (p.cats || []).includes("editor")).length,
    camera: projects.filter(p => (p.cats || []).includes("camera")).length,
    gaffer: projects.filter(p => (p.cats || []).includes("gaffer")).length,
    film: projects.filter(p => (p.cats || []).includes("film")).length
  };
  document.querySelectorAll(".f-count").forEach(el => {
    const key = el.dataset.count;
    if (counts[key] !== undefined) {
      el.textContent = `(${counts[key]})`;
    }
  });
  const heroCountEl = document.getElementById("heroProjectCount");
  if (heroCountEl) heroCountEl.textContent = `${projects.length}+`;
  if (studioCountEl) studioCountEl.textContent = String(projects.length);
}

// Render Dynamic Featured Spotlight
function renderFeatured() {
  const card = document.getElementById("featuredCard");
  if (!card) return;
  const item =
    state.projects.find(p => p.id === state.featuredProjectId) ||
    state.projects[0];
  if (!item) {
    card.innerHTML = `<p style="color:var(--text-muted)">Chưa có dự án nào được ghim.</p>`;
    return;
  }

  document.getElementById("featuredKicker").textContent = `SPOTLIGHT // ${item.year || "2026"}`;
  document.getElementById("featuredMetaTag").textContent = `${(item.role || "DIRECTOR").toUpperCase()} — LÊ THIỆN TRUNG`;

  const imgSrc = item.poster || item.cover || "assets/cr3w-banner.png";
  const topLinks = (item.links || []).slice(0, 3);

  card.innerHTML = `
    <div class="featured-poster-wrap viewfinder" id="featuredPosterTrigger" role="button" tabindex="0" aria-label="Phóng to ảnh ${escapeHtml(item.title)}">
      <img
        src="${escapeHtml(imgSrc)}"
        alt="${escapeHtml(item.title)}"
        class="featured-poster"
        loading="lazy"
      />
      <span class="vf-tag vf-tl">${escapeHtml(item.year || "")}</span>
      <span class="vf-tag vf-br">${escapeHtml(item.typeLabel || "FEATURED")}</span>
    </div>

    <div class="featured-info">
      <div class="badge-row">
        <span class="pill pill-bright">${escapeHtml(item.typeLabel || "PROJECT")} • ${escapeHtml(item.year || "")}</span>
        <span class="pill">${escapeHtml(item.role || "")}</span>
        ${item.client ? `<span class="pill">${escapeHtml(item.client)}</span>` : ""}
      </div>

      <h3 class="featured-title">${escapeHtml(item.title)}</h3>
      <p class="featured-synopsis">${escapeHtml(item.desc || "")}</p>
      ${item.enNote ? `<p class="featured-logline-en">“${escapeHtml(item.enNote)}”</p>` : ""}

      ${
        topLinks.length > 0
          ? `
            <div class="laurels-block">
              <span class="block-label">FESTIVALS &amp; HIGHLIGHTS</span>
              <div class="laurel-list">
                ${topLinks
                  .map(
                    l => `
                      <a href="${escapeHtml(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer" class="laurel-item">
                        <span class="laurel-icon">✦</span>
                        <div><strong>${escapeHtml(l.label)}</strong></div>
                        <span class="ext-arrow">↗</span>
                      </a>
                    `
                  )
                  .join("")}
              </div>
            </div>
          `
          : ""
      }

      <div class="actions">
        <button type="button" class="btn btn-primary" id="openFeaturedDetail">
          Mở hồ sơ chi tiết dự án →
        </button>
        <button type="button" class="btn btn-ghost" id="jumpFilmBtn">
          Xem tất cả Phim ngắn ↓
        </button>
      </div>
    </div>
  `;

  document.getElementById("openFeaturedDetail").addEventListener("click", () => openProjectById(item.id));
  document.getElementById("jumpFilmBtn").addEventListener("click", () => {
    setActiveFilter("film");
    document.getElementById("work").scrollIntoView({ behavior: "smooth" });
  });

  const posterTrigger = document.getElementById("featuredPosterTrigger");
  const openPoster = () => {
    openLightbox([{ src: imgSrc, caption: `${item.title} (${item.year})` }], 0);
  };
  posterTrigger.addEventListener("click", openPoster);
  posterTrigger.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPoster();
    }
  });
}

// Render Selected Works Grid
function renderProjects(filter = activeFilter) {
  activeFilter = filter;
  grid.innerHTML = "";
  const list =
    filter === "all"
      ? state.projects
      : state.projects.filter(p => (p.cats || []).includes(filter));

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:var(--text-muted);font-size:0.86rem;">Chưa có dự án nào trong mục này. Mở <strong>⚙ Studio</strong> để thêm ngay!</p>`;
    return;
  }

  list.forEach(item => {
    const card = document.createElement("article");
    card.className = "p-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Mở chi tiết dự án ${item.title}`);

    const stillCount = countProjectStills(item);
    const frameTag = stillCount > 0 ? `<span class="frame-count-badge">${stillCount} stills</span>` : "";
    const actionBadge = item.embedUrl
      ? `<span class="play-badge">▶ WATCH</span>`
      : item.poster
      ? `<span class="play-badge">✦ POSTER</span>`
      : `<span class="play-badge">VIEW DETAILS</span>`;

    const thumbHtml = item.cover
      ? `
        <div class="p-thumb-wrap">
          <img
            src="${escapeHtml(item.cover)}"
            alt="${escapeHtml(item.title)}"
            class="p-thumb"
            style="${item.coverPosition ? `object-position:${escapeHtml(item.coverPosition)};` : ""}"
            loading="lazy"
          />
          ${frameTag}
          ${actionBadge}
        </div>
      `
      : `
        <div class="p-thumb-wrap">
          <div class="p-slate-thumb">
            <span class="slate-code">${escapeHtml(item.typeLabel)} // ${escapeHtml(item.year)}</span>
            <span class="slate-title">${escapeHtml(item.title)}</span>
          </div>
          ${actionBadge}
        </div>
      `;

    const highlightsHtml = (item.highlights || [])
      .map(tag => `<span class="p-tag">${escapeHtml(tag)}</span>`)
      .join("");

    card.innerHTML = `
      <div>
        ${thumbHtml}
        <div class="p-meta">
          <span>${escapeHtml(item.typeLabel)}</span>
          <span>${escapeHtml(item.year)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <div class="p-submeta">${escapeHtml(item.format)}</div>
        <p>${escapeHtml(item.desc)}</p>
        <div class="p-tags">${highlightsHtml}</div>
      </div>
      <div class="p-foot">
        <span>${escapeHtml(item.role)}</span>
        <span>${item.embedUrl ? "Xem phim & chi tiết →" : "Chi tiết dự án →"}</span>
      </div>
    `;

    card.addEventListener("click", () => openProjectById(item.id));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectById(item.id);
      }
    });

    grid.appendChild(card);
  });
}

function applySectionLayout() {
  if (!sectionsContainer) return;
  const sections = normalizeSections(state.sections);
  state.sections = sections;

  // Remove stale custom sections no longer in state
  const activeCustomIds = new Set(sections.filter(s => s.isCustom).map(s => s.id));
  sectionsContainer.querySelectorAll("section[data-custom-section='true']").forEach(el => {
    if (!activeCustomIds.has(el.id)) el.remove();
  });

  sections.forEach(sec => {
    let el = document.getElementById(sec.id);
    if (sec.isCustom) {
      if (!el) {
        el = document.createElement("section");
        el.id = sec.id;
        el.className = "section container reveal visible";
        el.dataset.customSection = "true";
      }
      el.innerHTML = `
        <div class="sec-head">
          <div>
            <span class="sec-kicker">${escapeHtml(sec.kicker || "CUSTOM SECTION")}</span>
            <h2 class="sec-title">${formatAccentHeading(sec.heading || sec.label)}</h2>
          </div>
        </div>
        <div class="custom-sec-card ${sec.image ? "has-image" : ""}">
          <div>
            <p class="custom-sec-body">${escapeHtml(sec.body || "")}</p>
            ${
              sec.ctaLabel && sec.ctaUrl
                ? `<a href="${escapeHtml(safeUrl(sec.ctaUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHtml(sec.ctaLabel)} ↗</a>`
                : ""
            }
          </div>
          ${
            safeImgSrc(sec.image)
              ? `<div class="custom-sec-media"><img src="${escapeHtml(safeImgSrc(sec.image))}" alt="${escapeHtml(sec.heading || "")}" loading="lazy" /></div>`
              : ""
          }
        </div>
      `;
      const img = el.querySelector(".custom-sec-media img");
      if (img) {
        img.addEventListener("click", () =>
          openLightbox([{ src: sec.image, caption: sec.heading || sec.label }], 0)
        );
      }
    }
    if (!el) return;
    el.classList.toggle("section-hidden", sec.visible === false);
    sectionsContainer.appendChild(el);
  });

  const visibleSections = sections.filter(s => s.visible !== false);

  if (desktopNavLinks) {
    desktopNavLinks.innerHTML = visibleSections
      .map(s => `<a href="#${escapeHtml(s.id)}">${escapeHtml(s.navLabel)}</a>`)
      .join("");
  }

  if (mobileNavLinks) {
    mobileNavLinks.innerHTML = visibleSections
      .map(
        (s, idx) =>
          `<a href="#${escapeHtml(s.id)}" class="mobile-link">${String(idx + 1).padStart(2, "0")}. ${escapeHtml(s.navLabel)}</a>`
      )
      .join("");
    mobileNavLinks.querySelectorAll(".mobile-link").forEach(link => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.setAttribute("aria-hidden", "true");
      });
    });
  }
}

const studioProfilePreview = document.getElementById("studioProfilePreview");
const studioProfileAvatarInput = document.getElementById("studioProfileAvatarInput");
const studioProfileFile = document.getElementById("studioProfileFile");
const headerAvatarImg = document.getElementById("headerAvatarImg");
const aboutPortraitImg = document.getElementById("aboutPortraitImg");
const heroScreenWrap = document.getElementById("heroScreenWrap");
const heroPortraitCaption = document.getElementById("heroPortraitCaption");

function formatAccentHeading(text) {
  const str = String(text || "").trim();
  const parts = str.split(/\s+/);
  if (parts.length <= 1) return escapeHtml(str);
  const last = parts.pop();
  return `${escapeHtml(parts.join(" "))} <em class="accent-italic">${escapeHtml(last)}</em>`;
}

function applyProfileVisuals() {
  const prof = normalizeProfile(state.profile);
  state.profile = prof;

  const fullName = `${prof.firstName || ""} ${prof.lastName || ""}`.trim() || "Lê Thiện Trung";

  // Marquee
  const marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack && prof.marqueeText) {
    const safeMarquee = escapeHtml(prof.marqueeText);
    marqueeTrack.innerHTML = `<span>${safeMarquee}</span><span>${safeMarquee}</span>`;
  }

  // Section headings & kickers
  const featuredHeadingTitle = document.getElementById("featuredHeadingTitle");
  const workKickerText = document.getElementById("workKickerText");
  const workHeadingTitle = document.getElementById("workHeadingTitle");
  const workHintText = document.getElementById("workHintText");
  const tvHeadingTitle = document.getElementById("tvHeadingTitle");
  const aboutKickerText = document.getElementById("aboutKickerText");
  const aboutHeadingTitle = document.getElementById("aboutHeadingTitle");
  const cr3wKickerText = document.getElementById("cr3wKickerText");
  const cr3wHeadingTitle = document.getElementById("cr3wHeadingTitle");
  const cr3wLogoImg = document.getElementById("cr3wLogoImg");
  const cr3wBannerImg = document.getElementById("cr3wBannerImg");
  const contactKickerText = document.getElementById("contactKickerText");
  const footerCopyrightText = document.getElementById("footerCopyrightText");

  if (featuredHeadingTitle) featuredHeadingTitle.innerHTML = formatAccentHeading(prof.featuredHeading || "Featured Project");
  if (workKickerText) workKickerText.textContent = prof.workKicker || "";
  if (workHeadingTitle) workHeadingTitle.innerHTML = formatAccentHeading(prof.workHeading || "Selected Works");
  if (workHintText) workHintText.textContent = prof.workHint || "";
  if (tvHeadingTitle) tvHeadingTitle.innerHTML = formatAccentHeading(prof.tvHeading || "TV Show Credits");
  if (aboutKickerText) aboutKickerText.textContent = prof.aboutKicker || "";
  if (aboutHeadingTitle) aboutHeadingTitle.innerHTML = formatAccentHeading(prof.aboutHeading || "About & Experience");
  if (cr3wKickerText) cr3wKickerText.textContent = prof.cr3wKicker || "";
  if (cr3wHeadingTitle) cr3wHeadingTitle.innerHTML = formatAccentHeading(prof.cr3wHeading || "CR3W Production");
  if (cr3wLogoImg && prof.cr3wLogo) cr3wLogoImg.src = prof.cr3wLogo;
  if (cr3wBannerImg && prof.cr3wBanner) cr3wBannerImg.src = prof.cr3wBanner;
  if (contactKickerText) contactKickerText.textContent = prof.contactKicker || "";
  if (footerCopyrightText) footerCopyrightText.textContent = prof.footerText || "";

  // TV BTS Photos (dynamic + Lightbox)
  const tvBtsGrid = document.getElementById("tvBtsGrid");
  if (tvBtsGrid) {
    const bts = prof.btsPhotos || [];
    const btsWrap = tvBtsGrid.closest(".bts-strip");
    if (btsWrap) btsWrap.style.display = bts.length > 0 ? "" : "none";
    tvBtsGrid.innerHTML = bts
      .map(
        (photo, idx) => `
          <figure class="bts-photo" data-bts-idx="${idx}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption || "BTS Photo")}" loading="lazy" />
          </figure>
        `
      )
      .join("");
    tvBtsGrid.querySelectorAll(".bts-photo").forEach((el, idx) => {
      el.addEventListener("click", () => openLightbox(bts, idx));
    });
  }

  // Header
  if (headerAvatarImg) headerAvatarImg.src = prof.avatar;
  const headerBrandName = document.getElementById("headerBrandName");
  if (headerBrandName) headerBrandName.textContent = fullName.toUpperCase();

  // Hero text & metrics
  const heroEyebrow = document.getElementById("heroEyebrow");
  const heroFirstName = document.getElementById("heroFirstName");
  const heroLastName = document.getElementById("heroLastName");
  const heroDescText = document.getElementById("heroDescText");
  const heroTvCount = document.getElementById("heroTvCount");
  const heroAwardsCount = document.getElementById("heroAwardsCount");
  const heroAwardsLabel = document.getElementById("heroAwardsLabel");
  const heroEmailBtn = document.getElementById("heroEmailBtn");
  const heroRoleBadge = document.getElementById("heroRoleBadge");

  if (heroEyebrow) heroEyebrow.textContent = prof.eyebrow;
  if (heroFirstName) heroFirstName.textContent = prof.firstName;
  if (heroLastName) heroLastName.textContent = prof.lastName;
  if (heroDescText) heroDescText.textContent = prof.heroDesc;
  if (heroTvCount) heroTvCount.textContent = String((prof.tvShows || []).length).padStart(2, "0");
  if (heroAwardsCount) heroAwardsCount.textContent = prof.statAwards;
  if (heroAwardsLabel) heroAwardsLabel.textContent = prof.statAwardsLabel;
  if (heroEmailBtn) {
    heroEmailBtn.dataset.copy = prof.email;
    heroEmailBtn.textContent = `⧉ ${prof.email}`;
  }
  if (heroRoleBadge) heroRoleBadge.textContent = prof.roleBadge || "DIRECTOR / DOP";

  // About & Profile
  if (aboutPortraitImg) aboutPortraitImg.src = prof.avatar;
  const aboutLocationTag = document.getElementById("aboutLocationTag");
  const aboutQuoteText = document.getElementById("aboutQuoteText");
  const aboutSkillsList = document.getElementById("aboutSkillsList");
  const aboutExperienceList = document.getElementById("aboutExperienceList");
  const aboutEducationList = document.getElementById("aboutEducationList");

  if (aboutLocationTag) aboutLocationTag.textContent = (prof.location || "").toUpperCase();
  if (aboutQuoteText) aboutQuoteText.textContent = `“${prof.quote}”`;
  if (aboutSkillsList) {
    aboutSkillsList.innerHTML = (prof.skills || [])
      .map(s => `<span>${escapeHtml(s)}</span>`)
      .join("");
  }
  if (aboutExperienceList) {
    aboutExperienceList.innerHTML = (prof.experience || [])
      .map(
        exp => `
          <div class="tl-item">
            <span class="tl-year">${escapeHtml(exp.period)}</span>
            <div class="tl-body">
              <h3>${escapeHtml(exp.title)}</h3>
              <p>${escapeHtml(exp.desc)}</p>
            </div>
          </div>
        `
      )
      .join("");
  }
  if (aboutEducationList) {
    aboutEducationList.innerHTML = (prof.education || [])
      .map(
        edu => `
          <div class="tl-item">
            <span class="tl-year">${escapeHtml(edu.period)}</span>
            <div class="tl-body">
              <h3>${escapeHtml(edu.title)}</h3>
              <p>${escapeHtml(edu.desc)}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  // TV Show Credits
  const tvKicker = document.getElementById("tvKicker");
  const tvRoleTag = document.getElementById("tvRoleTag");
  const tvCompanyLabel = document.getElementById("tvCompanyLabel");
  const tvShowsGrid = document.getElementById("tvShowsGrid");
  if (tvKicker) tvKicker.textContent = `BROADCAST // ${(prof.tvCompany || "ZOOM MEDIA").split("—")[0].trim()} (${prof.tvPeriod || ""})`;
  if (tvRoleTag) tvRoleTag.textContent = `POSITION: ${prof.tvRole || "ASSISTANT CAMERA"}`;
  if (tvCompanyLabel) tvCompanyLabel.textContent = prof.tvCompany || "";
  if (tvShowsGrid) {
    tvShowsGrid.innerHTML = (prof.tvShows || [])
      .map(
        (show, idx) => `
          <div class="tv-item">
            <span class="tv-ch">CH-${String(idx + 1).padStart(2, "0")}</span>
            <h3>${escapeHtml(show.title)}</h3>
            <span class="tv-meta">${escapeHtml(show.meta)}</span>
          </div>
        `
      )
      .join("");
  }

  // CR3W Production
  const cr3wBioText = document.getElementById("cr3wBioText");
  const cr3wSubText = document.getElementById("cr3wSubText");
  const cr3wFbLink = document.getElementById("cr3wFbLink");
  const cr3wIgLink = document.getElementById("cr3wIgLink");
  const cr3wBeLink = document.getElementById("cr3wBeLink");
  const cr3wEmailBtn = document.getElementById("cr3wEmailBtn");
  const cr3wEmailDisplay = document.getElementById("cr3wEmailDisplay");

  if (cr3wBioText) cr3wBioText.textContent = `“${prof.cr3wBio}”`;
  if (cr3wSubText) cr3wSubText.textContent = prof.cr3wSub;
  if (cr3wFbLink) cr3wFbLink.href = prof.cr3wFacebook;
  if (cr3wIgLink) cr3wIgLink.href = prof.cr3wInstagram;
  if (cr3wBeLink) cr3wBeLink.href = prof.cr3wBehance;
  if (cr3wEmailBtn) cr3wEmailBtn.dataset.copy = prof.cr3wEmail;
  if (cr3wEmailDisplay) cr3wEmailDisplay.textContent = prof.cr3wEmail;

  // Contact
  const contactHeadingText = document.getElementById("contactHeadingText");
  const contactSubText = document.getElementById("contactSubText");
  const contactEmailCard = document.getElementById("contactEmailCard");
  const contactEmailVal = document.getElementById("contactEmailVal");
  const contactPhoneCard = document.getElementById("contactPhoneCard");
  const contactPhoneVal = document.getElementById("contactPhoneVal");
  const contactFbCard = document.getElementById("contactFbCard");
  const contactFbName = document.getElementById("contactFbName");
  const contactCr3wCard = document.getElementById("contactCr3wCard");

  if (contactHeadingText) contactHeadingText.textContent = prof.contactHeading;
  if (contactSubText) contactSubText.textContent = prof.contactSub;
  if (contactEmailCard) contactEmailCard.dataset.copy = prof.email;
  if (contactEmailVal) contactEmailVal.textContent = prof.email;
  if (contactPhoneCard) contactPhoneCard.dataset.copy = (prof.phone || "").replace(/\s+/g, "");
  if (contactPhoneVal) contactPhoneVal.textContent = prof.phoneDisplay || prof.phone;
  if (contactFbCard) contactFbCard.href = prof.facebook;
  if (contactFbName) contactFbName.textContent = `${fullName} ↗`;
  if (contactCr3wCard) contactCr3wCard.href = prof.cr3wFacebook;

  // Studio layout preview sync
  if (studioProfilePreview) studioProfilePreview.src = prof.avatar;
  if (studioProfileAvatarInput && document.activeElement !== studioProfileAvatarInput) {
    studioProfileAvatarInput.value = prof.avatar;
  }
  document.querySelectorAll('input[name="heroVisualMode"]').forEach(r => {
    r.checked = r.value === prof.heroMode;
  });

  // Hero right-hand CRT frame
  if (crtCard && heroScreenWrap) {
    if (prof.heroMode === "cr3w") {
      crtCard.classList.remove("crt-portrait-card");
      crtCard.classList.add("crt-banner-mode");
      heroScreenWrap.innerHTML = `
        <img src="assets/cr3w-banner.png" alt="CR3W Production CRT Banner" class="crt-banner-img" />
        <div class="crt-hud-top">
          <span>CH-01 // AV</span>
          <span>24FPS</span>
        </div>
      `;
      if (heroPortraitCaption) heroPortraitCaption.textContent = "CR3W PRODUCTION";
    } else {
      crtCard.classList.add("crt-portrait-card");
      crtCard.classList.remove("crt-banner-mode");
      heroScreenWrap.innerHTML = `
        <img
          src="${escapeHtml(prof.avatar)}"
          alt="${escapeHtml(fullName)}"
          class="crt-portrait-img"
          id="heroProfileImg"
        />
        <div class="crt-hud-top">
          <span>REC // ISO 800</span>
          <span>24FPS</span>
        </div>
        <a href="#cr3w" class="hero-cr3w-chip" title="Xem nhóm CR3W Production">
          <img src="assets/cr3w-logo.jpg" alt="CR3W" />
          <div>
            <strong>CR3W PRODUCTION</strong>
            <span>MEMBER • EST. 2022</span>
          </div>
        </a>
      `;
      if (heroPortraitCaption) heroPortraitCaption.textContent = prof.caption || `${fullName.toUpperCase()} • HCMC`;
    }
  }
}

function renderAll() {
  applyProfileVisuals();
  applySectionLayout();
  updateCounts();
  renderFeatured();
  renderProjects(activeFilter);
  if (studioBg.classList.contains("open")) {
    renderStudioList();
    renderStudioLayoutList();
  }
}

// Full-Page Standalone Project Detail
function openProjectById(id, updateHash = true) {
  const projects = state.projects;
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return;
  currentProjectIndex = idx;
  const item = projects[idx];

  document.getElementById("psCounter").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  document.getElementById("psKicker").textContent = `${item.typeLabel || "PROJECT"} // ${item.year || ""}`;
  document.getElementById("psTitle").textContent = item.title;

  const badgesEl = document.getElementById("psBadges");
  badgesEl.innerHTML = [
    `<span class="pill pill-bright">${escapeHtml((item.role || "").toUpperCase())}</span>`,
    item.format ? `<span class="pill">${escapeHtml(item.format)}</span>` : "",
    ...(item.highlights || []).map(h => `<span class="pill">${escapeHtml(h)}</span>`)
  ].join("");

  const safeEmbed = safeEmbedUrl(item.embedUrl);
  const safePoster = safeImgSrc(item.poster);
  const stageEl = document.getElementById("psStage");
  if (safeEmbed) {
    stageEl.innerHTML = `
      <div class="ps-video-wrap">
        <iframe
          src="${escapeHtml(safeEmbed)}"
          title="${escapeHtml(item.title)}"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    `;
  } else if (safePoster) {
    stageEl.innerHTML = `
      <div class="ps-poster-stage">
        <img src="${escapeHtml(safePoster)}" alt="Poster ${escapeHtml(item.title)}" />
      </div>
    `;
    stageEl.querySelector("img").addEventListener("click", () => {
      openLightbox([{ src: safePoster, caption: `${item.title} — Official Poster (${item.year})` }], 0);
    });
  } else {
    stageEl.innerHTML = "";
  }

  document.getElementById("psStory").innerHTML = `
    <span class="block-label">TỔNG QUAN DỰ ÁN</span>
    <p>${escapeHtml(item.desc)}</p>
    ${item.enNote ? `<p class="en-note">“${escapeHtml(item.enNote)}”</p>` : ""}
    ${
      item.extraContent
        ? `
          <div class="ps-extra-box">
            <span class="block-label" style="margin-bottom:8px;">CREDITS &amp; GHI CHÚ CHI TIẾT</span>
            <p>${escapeHtml(item.extraContent)}</p>
          </div>
        `
        : ""
    }
  `;

  document.getElementById("psSpecs").innerHTML = `
    <div class="ps-spec-row"><span>Vai trò</span><strong>${escapeHtml(item.role)}</strong></div>
    <div class="ps-spec-row"><span>Định dạng</span><strong>${escapeHtml(item.format)}</strong></div>
    <div class="ps-spec-row"><span>Đơn vị / Dự án</span><strong>${escapeHtml(item.client || "Independent")}</strong></div>
    <div class="ps-spec-row"><span>Năm phát hành</span><strong>${escapeHtml(item.year)}</strong></div>
  `;

  const linksEl = document.getElementById("psLinksSection");
  if (item.links && item.links.length > 0) {
    const labelText = (item.cats || []).includes("film")
      ? "LIÊN HOAN PHIM, GIẢI THƯỞNG &amp; LIÊN KẾT"
      : "XEM VIDEO &amp; LIÊN KẾT LIÊN QUAN";
    linksEl.innerHTML = `
      <span class="block-label">${labelText}</span>
      <div class="ps-links-grid">
        ${item.links
          .map(
            l => `
              <a
                href="${escapeHtml(safeUrl(l.url))}"
                target="_blank"
                rel="noopener noreferrer"
                class="ps-ext-link ${l.isWatch ? "is-watch" : ""}"
              >
                <span>${escapeHtml(l.label)}</span>
                <span>↗</span>
              </a>
            `
          )
          .join("")}
      </div>
    `;
  } else {
    linksEl.innerHTML = "";
  }

  const galleryEl = document.getElementById("psGallerySection");
  const allGalleryFrames = [];

  if (item.chapters && item.chapters.length > 0) {
    galleryEl.innerHTML = `<span class="block-label">THƯ VIỆN KHUNG HÌNH THEO PHẦN (NHẤN ĐỂ PHÓNG TO)</span>`;
    item.chapters.forEach(ch => {
      const startIndex = allGalleryFrames.length;
      ch.stills.forEach(s => allGalleryFrames.push(s));

      const block = document.createElement("div");
      block.className = "chapter-block";
      block.innerHTML = `
        <div class="chapter-head">
          <div>
            <h3 class="chapter-title">${escapeHtml(ch.title)}</h3>
            <span class="chapter-role">Position: ${escapeHtml(ch.role)}</span>
          </div>
          ${
            ch.watchUrl
              ? `<a href="${escapeHtml(ch.watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="padding:7px 12px;font-size:0.74rem;">${escapeHtml(ch.watchLabel || "Xem video ↗")}</a>`
              : ""
          }
        </div>
        <div class="stills-grid ${ch.stills.length === 2 ? "cols-2" : ""}">
          ${ch.stills
            .map(
              (s, i) => `
                <figure class="still-card" data-frame-idx="${startIndex + i}">
                  <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption)}" loading="lazy" />
                  <span class="still-zoom-hint">⤢ Zoom</span>
                </figure>
              `
            )
            .join("")}
        </div>
      `;
      galleryEl.appendChild(block);
    });
  } else if (item.stills && item.stills.length > 0) {
    item.stills.forEach(s => allGalleryFrames.push(s));
    galleryEl.innerHTML = `
      <span class="block-label">PRODUCTION STILLS &amp; FRAMES (${item.stills.length} ẢNH — NHẤN ĐỂ PHÓNG TO)</span>
      <div class="stills-grid ${item.stills.length <= 2 ? "cols-2" : ""}">
        ${item.stills
          .map(
            (s, i) => `
              <figure class="still-card" data-frame-idx="${i}">
                <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption)}" loading="lazy" />
                <span class="still-zoom-hint">⤢ Zoom</span>
              </figure>
            `
          )
          .join("")}
      </div>
    `;
  } else {
    galleryEl.innerHTML = "";
  }

  galleryEl.querySelectorAll(".still-card").forEach(fig => {
    fig.addEventListener("click", () => {
      openLightbox(allGalleryFrames, Number(fig.dataset.frameIdx || 0));
    });
  });

  // Hide Quick Edit button if public mode hides studio
  if (psEditThisBtn) {
    psEditThisBtn.style.display = state.hideStudioButton ? "none" : "inline-flex";
    psEditThisBtn.onclick = () => {
      closeProjectSheet();
      openStudio("form");
      populateEditorForm(item);
    };
  }

  const prevItem = projects[(idx - 1 + projects.length) % projects.length];
  const nextItem = projects[(idx + 1) % projects.length];
  document.getElementById("psPrevTitle").textContent = prevItem.title;
  document.getElementById("psNextTitle").textContent = nextItem.title;
  psPrevBtn.onclick = () => openProjectById(prevItem.id);
  psNextBtn.onclick = () => openProjectById(nextItem.id);

  sheetBg.classList.add("open");
  sheetBg.scrollTop = 0;
  document.body.style.overflow = "hidden";

  if (updateHash) {
    history.replaceState(null, "", `#project/${item.id}`);
  }
}

function closeProjectSheet() {
  sheetBg.classList.remove("open");
  document.body.style.overflow = "";
  document.getElementById("psStage").innerHTML = "";
  currentProjectIndex = -1;
  if (window.location.hash.startsWith("#project/")) {
    history.replaceState(null, "", "#work");
  }
}

psBackBtn.addEventListener("click", closeProjectSheet);
psCloseBtn.addEventListener("click", closeProjectSheet);
sheetBg.addEventListener("click", e => {
  if (e.target === sheetBg) closeProjectSheet();
});

psShareBtn.addEventListener("click", async () => {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    showToast("Đã copy đường dẫn dự án!");
  } catch {
    showToast(url);
  }
});

// ====================================
// STUDIO CMS / SETTINGS DRAWER
// ====================================
function switchStudioTab(tabName) {
  studioTabs.forEach(t => t.classList.toggle("active", t.dataset.studioTab === tabName));
  document.getElementById("studioPaneList").classList.toggle("active", tabName === "list");
  document.getElementById("studioPaneForm").classList.toggle("active", tabName === "form");
  document.getElementById("studioPaneProfile").classList.toggle("active", tabName === "profile");
  document.getElementById("studioPaneLayout").classList.toggle("active", tabName === "layout");
  document.getElementById("studioPaneStorage").classList.toggle("active", tabName === "storage");
  if (tabName === "list") renderStudioList();
  if (tabName === "profile") populateProfileContentForm();
  if (tabName === "layout") renderStudioLayoutList();
}

function openStudio(initialTab = "list") {
  closeProjectSheet();
  studioBg.classList.add("open");
  studioBg.scrollTop = 0;
  document.body.style.overflow = "hidden";
  switchStudioTab(initialTab);
  renderStudioList();
  renderStudioLayoutList();
}

function closeStudio() {
  studioBg.classList.remove("open");
  document.body.style.overflow = "";
  if (window.location.hash === "#studio") {
    history.replaceState(null, "", "#top");
  }
}

if (openStudioHeaderBtn) openStudioHeaderBtn.addEventListener("click", () => openStudio("list"));
if (openStudioFooterBtn) openStudioFooterBtn.addEventListener("click", () => openStudio("list"));
if (openStudioMobileBtn) {
  openStudioMobileBtn.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    openStudio("list");
  });
}
closeStudioBtn.addEventListener("click", closeStudio);
studioBg.addEventListener("click", e => {
  if (e.target === studioBg) closeStudio();
});

studioTabs.forEach(tab => {
  tab.addEventListener("click", () => switchStudioTab(tab.dataset.studioTab));
});

studioNewProjectBtn.addEventListener("click", () => {
  resetEditorForm();
  switchStudioTab("form");
});

const CAT_LABELS = {
  editor: "Editor",
  camera: "DOP & Cam Op",
  gaffer: "Gaffer & AC",
  film: "Phim ngắn"
};

function renderStudioList() {
  const q = (studioSearchInput.value || "").trim().toLowerCase();
  const cat = studioCatFilter.value || "all";

  const filtered = state.projects
    .map((p, index) => ({ p, index }))
    .filter(({ p }) => {
      if (cat !== "all" && !(p.cats || []).includes(cat)) return false;
      if (q) {
        const hay = `${p.title} ${p.role} ${p.year} ${p.client || ""} ${p.typeLabel || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

  if (filtered.length === 0) {
    studioProjectList.innerHTML = `<p style="color:var(--text-muted);font-size:0.84rem;padding:12px 0;">Không tìm thấy dự án phù hợp.</p>`;
    return;
  }

  studioProjectList.innerHTML = "";
  filtered.forEach(({ p, index }) => {
    const isFeatured = p.id === state.featuredProjectId;
    const catText = (p.cats || []).map(c => CAT_LABELS[c] || c).join(" · ");

    const row = document.createElement("div");
    row.className = "studio-row";
    row.innerHTML = `
      <div class="studio-row-thumb">
        ${p.cover ? `<img src="${escapeHtml(p.cover)}" alt="" />` : `<span>${escapeHtml(p.year)}</span>`}
      </div>
      <div class="studio-row-info">
        <h4>${escapeHtml(p.title)}</h4>
        <div class="studio-row-meta">
          ${isFeatured ? `<span class="featured-star-badge">✦ FEATURED</span>` : ""}
          <span>${escapeHtml(p.year)}</span>
          <span>•</span>
          <span>${escapeHtml(p.role)}</span>
          <span>•</span>
          <span>${escapeHtml(catText)}</span>
        </div>
      </div>
      <div class="studio-row-actions">
        <button type="button" class="mini-btn ${isFeatured ? "is-pinned" : ""}" data-act="pin" title="Ghim lên mục Featured">★</button>
        <button type="button" class="mini-btn" data-act="up" title="Đưa lên" ${index === 0 ? "disabled" : ""}>↑</button>
        <button type="button" class="mini-btn" data-act="down" title="Đưa xuống" ${index === state.projects.length - 1 ? "disabled" : ""}>↓</button>
        <button type="button" class="mini-btn" data-act="edit">✎ Sửa</button>
        <button type="button" class="mini-btn danger" data-act="delete">✕ Xoá</button>
      </div>
    `;

    row.querySelector('[data-act="pin"]').addEventListener("click", () => {
      state.featuredProjectId = p.id;
      persistAll(`Đã ghim "${p.title}" làm Featured Project`);
    });

    row.querySelector('[data-act="up"]').addEventListener("click", () => {
      if (index > 0) {
        const tmp = state.projects[index - 1];
        state.projects[index - 1] = state.projects[index];
        state.projects[index] = tmp;
        persistAll("Đã cập nhật thứ tự dự án");
      }
    });

    row.querySelector('[data-act="down"]').addEventListener("click", () => {
      if (index < state.projects.length - 1) {
        const tmp = state.projects[index + 1];
        state.projects[index + 1] = state.projects[index];
        state.projects[index] = tmp;
        persistAll("Đã cập nhật thứ tự dự án");
      }
    });

    row.querySelector('[data-act="edit"]').addEventListener("click", () => {
      populateEditorForm(p);
      switchStudioTab("form");
    });

    row.querySelector('[data-act="delete"]').addEventListener("click", () => {
      if (confirm(`Bạn chắc chắn muốn xoá dự án "${p.title}"?`)) {
        state.projects.splice(index, 1);
        if (state.featuredProjectId === p.id) {
          state.featuredProjectId = state.projects[0] ? state.projects[0].id : "";
        }
        persistAll(`Đã xoá dự án "${p.title}"`);
      }
    });

    studioProjectList.appendChild(row);
  });
}

studioSearchInput.addEventListener("input", renderStudioList);
studioCatFilter.addEventListener("change", renderStudioList);

// Layout / Section Reorder + Inline Content Editor UI
let draggedSecIndex = null;
let expandedSectionId = null;

function buildInlineSectionEditor(sec, idx) {
  const prof = normalizeProfile(state.profile);
  const panel = document.createElement("div");
  panel.className = "layout-inline-editor";

  if (sec.isCustom) {
    panel.innerHTML = `
      <div class="form-grid-3">
        <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
        <label class="form-field"><span>Dòng Kicker (nhãn nhỏ)</span><input type="text" class="studio-input" data-f="kicker" value="${escapeHtml(sec.kicker || "")}" /></label>
        <label class="form-field"><span>Tiêu đề mục</span><input type="text" class="studio-input" data-f="heading" value="${escapeHtml(sec.heading || "")}" /></label>
      </div>
      <label class="form-field">
        <span>Nội dung mục (hỗ trợ xuống dòng)</span>
        <textarea class="studio-textarea" rows="4" data-f="body" placeholder="Viết nội dung của mục này (VD: Danh sách thiết bị, Dịch vụ, Báo chí, Giải thưởng...)">${escapeHtml(sec.body || "")}</textarea>
      </label>
      <div class="form-grid-2">
        <label class="form-field"><span>Tên nút bấm (tuỳ chọn)</span><input type="text" class="studio-input" data-f="ctaLabel" value="${escapeHtml(sec.ctaLabel || "")}" placeholder="VD: Xem Showreel" /></label>
        <label class="form-field"><span>Đường dẫn nút bấm (URL)</span><input type="url" class="studio-input" data-f="ctaUrl" value="${escapeHtml(sec.ctaUrl || "")}" placeholder="https://..." /></label>
      </div>
      <div class="form-field">
        <span>Ảnh minh hoạ (tuỳ chọn)</span>
        <div class="inline-add-row" style="margin-bottom:0;">
          <input type="text" class="studio-input" data-f="image" value="${escapeHtml(sec.image || "")}" placeholder="assets/projects/... hoặc chọn file" />
          <label class="upload-pill">⬆ Chọn ảnh<input type="file" accept="image/*" hidden data-upload="customImg" /></label>
        </div>
      </div>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-save-sec="custom">💾 Lưu mục này</button>
        <button type="button" class="btn btn-danger-ghost" data-del-custom="true">✕ Xoá mục này</button>
      </div>
    `;

    panel.querySelector('[data-upload="customImg"]').addEventListener("change", async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      showToast("Đang tải ảnh...");
      const path = await handleImageFileUpload(file);
      panel.querySelector('[data-f="image"]').value = path;
      showToast("Đã tải ảnh xong — bấm Lưu mục này!");
    });

    panel.querySelector('[data-save-sec="custom"]').addEventListener("click", async () => {
      const get = f => (panel.querySelector(`[data-f="${f}"]`)?.value || "").trim();
      const heading = get("heading") || "Mục nội dung mới";
      state.sections[idx] = {
        ...state.sections[idx],
        navLabel: get("navLabel") || heading,
        label: heading,
        kicker: get("kicker") || "CUSTOM SECTION",
        heading,
        body: get("body"),
        ctaLabel: get("ctaLabel"),
        ctaUrl: get("ctaUrl"),
        image: get("image")
      };
      await persistAll(`Đã lưu nội dung mục "${heading}"`);
    });

    panel.querySelector('[data-del-custom="true"]').addEventListener("click", async () => {
      if (!confirm(`Xoá mục "${sec.label}"?`)) return;
      state.sections.splice(idx, 1);
      expandedSectionId = null;
      await persistAll(`Đã xoá mục "${sec.label}"`);
    });
    return panel;
  }

  if (sec.id === "featured") {
    const opts = state.projects
      .map(p => `<option value="${escapeHtml(p.id)}" ${p.id === state.featuredProjectId ? "selected" : ""}>${escapeHtml(p.title)} (${escapeHtml(p.year)})</option>`)
      .join("");
    panel.innerHTML = `
      <div class="form-grid-2">
        <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
        <label class="form-field"><span>Tiêu đề mục</span><input type="text" class="studio-input" data-f="featuredHeading" value="${escapeHtml(prof.featuredHeading)}" /></label>
      </div>
      <label class="form-field">
        <span>Chọn dự án hiển thị nổi bật (Featured)</span>
        <select class="studio-select" data-f="featuredProjectId">${opts}</select>
      </label>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-save-sec="featured">💾 Lưu mục Featured</button>
        <button type="button" class="btn btn-ghost" data-edit-featured="true">✎ Sửa chi tiết dự án đang ghim →</button>
      </div>
    `;
    panel.querySelector('[data-save-sec="featured"]').addEventListener("click", async () => {
      state.sections[idx].navLabel = panel.querySelector('[data-f="navLabel"]').value.trim() || "Featured";
      state.featuredProjectId = panel.querySelector('[data-f="featuredProjectId"]').value;
      state.profile = normalizeProfile({
        ...state.profile,
        featuredHeading: panel.querySelector('[data-f="featuredHeading"]').value.trim() || "Featured Project"
      });
      await persistAll("Đã lưu mục Featured Project!");
    });
    panel.querySelector('[data-edit-featured="true"]').addEventListener("click", () => {
      const target = state.projects.find(p => p.id === state.featuredProjectId) || state.projects[0];
      if (target) {
        populateEditorForm(target);
        switchStudioTab("form");
      }
    });
    return panel;
  }

  if (sec.id === "work") {
    panel.innerHTML = `
      <div class="form-grid-3">
        <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
        <label class="form-field"><span>Dòng Kicker</span><input type="text" class="studio-input" data-f="workKicker" value="${escapeHtml(prof.workKicker)}" /></label>
        <label class="form-field"><span>Tiêu đề mục</span><input type="text" class="studio-input" data-f="workHeading" value="${escapeHtml(prof.workHeading)}" /></label>
      </div>
      <label class="form-field"><span>Dòng hướng dẫn dưới tiêu đề</span><input type="text" class="studio-input" data-f="workHint" value="${escapeHtml(prof.workHint)}" /></label>
      <label class="form-field"><span>Dải chữ chạy ngang (Marquee)</span><input type="text" class="studio-input" data-f="marqueeText" value="${escapeHtml(prof.marqueeText)}" /></label>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-save-sec="work">💾 Lưu mục Selected Works</button>
        <button type="button" class="btn btn-ghost" data-jump-projects="true">＋ Thêm / Sửa các dự án →</button>
      </div>
    `;
    panel.querySelector('[data-save-sec="work"]').addEventListener("click", async () => {
      state.sections[idx].navLabel = panel.querySelector('[data-f="navLabel"]').value.trim() || "Selected Works";
      state.profile = normalizeProfile({
        ...state.profile,
        workKicker: panel.querySelector('[data-f="workKicker"]').value.trim(),
        workHeading: panel.querySelector('[data-f="workHeading"]').value.trim() || "Selected Works",
        workHint: panel.querySelector('[data-f="workHint"]').value.trim(),
        marqueeText: panel.querySelector('[data-f="marqueeText"]').value.trim()
      });
      await persistAll("Đã lưu nội dung mục Selected Works!");
    });
    panel.querySelector('[data-jump-projects="true"]').addEventListener("click", () => switchStudioTab("list"));
    return panel;
  }

  if (sec.id === "cr3w") {
    panel.innerHTML = `
      <div class="form-grid-3">
        <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
        <label class="form-field"><span>Dòng Kicker</span><input type="text" class="studio-input" data-f="cr3wKicker" value="${escapeHtml(prof.cr3wKicker)}" /></label>
        <label class="form-field"><span>Tiêu đề mục</span><input type="text" class="studio-input" data-f="cr3wHeading" value="${escapeHtml(prof.cr3wHeading)}" /></label>
      </div>
      <label class="form-field"><span>Câu giới thiệu chính CR3W</span><textarea class="studio-textarea" rows="2" data-f="cr3wBio">${escapeHtml(prof.cr3wBio)}</textarea></label>
      <label class="form-field"><span>Mô tả chi tiết CR3W</span><textarea class="studio-textarea" rows="2" data-f="cr3wSub">${escapeHtml(prof.cr3wSub)}</textarea></label>
      <div class="form-grid-2">
        <div class="form-field">
          <span>Ảnh Logo CR3W</span>
          <div class="inline-add-row" style="margin-bottom:0;">
            <input type="text" class="studio-input" data-f="cr3wLogo" value="${escapeHtml(prof.cr3wLogo)}" />
            <label class="upload-pill">⬆ Đổi logo<input type="file" accept="image/*" hidden data-upload="cr3wLogo" /></label>
          </div>
        </div>
        <div class="form-field">
          <span>Ảnh Banner CR3W</span>
          <div class="inline-add-row" style="margin-bottom:0;">
            <input type="text" class="studio-input" data-f="cr3wBanner" value="${escapeHtml(prof.cr3wBanner)}" />
            <label class="upload-pill">⬆ Đổi banner<input type="file" accept="image/*" hidden data-upload="cr3wBanner" /></label>
          </div>
        </div>
      </div>
      <div class="form-grid-2">
        <label class="form-field"><span>Email CR3W</span><input type="email" class="studio-input" data-f="cr3wEmail" value="${escapeHtml(prof.cr3wEmail)}" /></label>
        <label class="form-field"><span>Facebook CR3W</span><input type="url" class="studio-input" data-f="cr3wFacebook" value="${escapeHtml(prof.cr3wFacebook)}" /></label>
      </div>
      <div class="form-grid-2">
        <label class="form-field"><span>Instagram CR3W</span><input type="url" class="studio-input" data-f="cr3wInstagram" value="${escapeHtml(prof.cr3wInstagram)}" /></label>
        <label class="form-field"><span>Behance CR3W</span><input type="url" class="studio-input" data-f="cr3wBehance" value="${escapeHtml(prof.cr3wBehance)}" /></label>
      </div>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-save-sec="cr3w">💾 Lưu mục CR3W Production</button>
      </div>
    `;
    ["cr3wLogo", "cr3wBanner"].forEach(field => {
      panel.querySelector(`[data-upload="${field}"]`).addEventListener("change", async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        showToast("Đang tải ảnh...");
        const path = await handleImageFileUpload(file);
        panel.querySelector(`[data-f="${field}"]`).value = path;
        showToast("Đã tải ảnh xong — bấm Lưu mục CR3W!");
      });
    });
    panel.querySelector('[data-save-sec="cr3w"]').addEventListener("click", async () => {
      const get = f => (panel.querySelector(`[data-f="${f}"]`)?.value || "").trim();
      state.sections[idx].navLabel = get("navLabel") || "CR3W";
      state.profile = normalizeProfile({
        ...state.profile,
        cr3wKicker: get("cr3wKicker"),
        cr3wHeading: get("cr3wHeading") || "CR3W Production",
        cr3wBio: get("cr3wBio"),
        cr3wSub: get("cr3wSub"),
        cr3wLogo: get("cr3wLogo") || "assets/cr3w-logo.jpg",
        cr3wBanner: get("cr3wBanner") || "assets/cr3w-banner.png",
        cr3wEmail: get("cr3wEmail"),
        cr3wFacebook: get("cr3wFacebook"),
        cr3wInstagram: get("cr3wInstagram"),
        cr3wBehance: get("cr3wBehance")
      });
      await persistAll("Đã lưu nội dung mục CR3W Production!");
    });
    return panel;
  }

  if (sec.id === "credits") {
    let localBts = cloneData(prof.btsPhotos || []);
    panel.innerHTML = `
      <div class="form-grid-2">
        <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
        <label class="form-field"><span>Tiêu đề mục</span><input type="text" class="studio-input" data-f="tvHeading" value="${escapeHtml(prof.tvHeading)}" /></label>
      </div>
      <div class="form-grid-3">
        <label class="form-field"><span>Đơn vị sản xuất</span><input type="text" class="studio-input" data-f="tvCompany" value="${escapeHtml(prof.tvCompany)}" /></label>
        <label class="form-field"><span>Giai đoạn</span><input type="text" class="studio-input" data-f="tvPeriod" value="${escapeHtml(prof.tvPeriod)}" /></label>
        <label class="form-field"><span>Vị trí chung</span><input type="text" class="studio-input" data-f="tvRole" value="${escapeHtml(prof.tvRole)}" /></label>
      </div>
      <div class="form-section-box" style="padding:12px;">
        <div class="form-box-head">
          <span>Ảnh hậu trường TV Show (BTS)</span>
          <label class="upload-pill">⬆ Thêm ảnh BTS<input type="file" accept="image/*" multiple hidden data-upload="btsFiles" /></label>
        </div>
        <div class="editor-stills-list" data-bts-list="true"></div>
      </div>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-save-sec="credits">💾 Lưu mục TV Show Credits</button>
        <button type="button" class="btn btn-ghost" data-open-tv-list="true">✎ Thêm / Sửa danh sách TV Shows →</button>
      </div>
    `;
    const btsListEl = panel.querySelector('[data-bts-list="true"]');
    const renderBtsEditor = () => {
      btsListEl.innerHTML = "";
      localBts.forEach((b, bIdx) => {
        const d = document.createElement("div");
        d.className = "editor-still-item";
        d.innerHTML = `
          <img src="${escapeHtml(b.src)}" alt="" />
          <div class="editor-still-foot">
            <input type="text" value="${escapeHtml(b.caption || "")}" placeholder="Chú thích..." />
            <button type="button" class="mini-btn danger">✕</button>
          </div>
        `;
        d.querySelector("input").addEventListener("input", e => (localBts[bIdx].caption = e.target.value));
        d.querySelector("button").addEventListener("click", () => {
          localBts.splice(bIdx, 1);
          renderBtsEditor();
        });
        btsListEl.appendChild(d);
      });
    };
    renderBtsEditor();

    panel.querySelector('[data-upload="btsFiles"]').addEventListener("change", async e => {
      const files = Array.from(e.target.files || []);
      for (const file of files) {
        const path = await handleImageFileUpload(file);
        localBts.push({ src: path, caption: "TV Show — Behind the Scenes" });
      }
      renderBtsEditor();
      showToast(`Đã thêm ${files.length} ảnh BTS — bấm Lưu mục TV Show Credits!`);
    });

    panel.querySelector('[data-save-sec="credits"]').addEventListener("click", async () => {
      const get = f => (panel.querySelector(`[data-f="${f}"]`)?.value || "").trim();
      state.sections[idx].navLabel = get("navLabel") || "TV Credits";
      state.profile = normalizeProfile({
        ...state.profile,
        tvHeading: get("tvHeading") || "TV Show Credits",
        tvCompany: get("tvCompany"),
        tvPeriod: get("tvPeriod"),
        tvRole: get("tvRole"),
        btsPhotos: localBts
      });
      await persistAll("Đã lưu nội dung mục TV Show Credits!");
    });
    panel.querySelector('[data-open-tv-list="true"]').addEventListener("click", () => switchStudioTab("profile"));
    return panel;
  }

  if (sec.id === "about") {
    panel.innerHTML = `
      <div class="form-grid-3">
        <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
        <label class="form-field"><span>Dòng Kicker</span><input type="text" class="studio-input" data-f="aboutKicker" value="${escapeHtml(prof.aboutKicker)}" /></label>
        <label class="form-field"><span>Tiêu đề mục</span><input type="text" class="studio-input" data-f="aboutHeading" value="${escapeHtml(prof.aboutHeading)}" /></label>
      </div>
      <label class="form-field"><span>Câu trích dẫn (Quote)</span><textarea class="studio-textarea" rows="2" data-f="quote">${escapeHtml(prof.quote)}</textarea></label>
      <label class="form-field"><span>Kỹ năng (ngăn cách dấu phẩy)</span><input type="text" class="studio-input" data-f="skills" value="${escapeHtml((prof.skills || []).join(", "))}" /></label>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-save-sec="about">💾 Lưu mục Profile</button>
        <button type="button" class="btn btn-ghost" data-open-full-profile="true">✎ Sửa Kinh nghiệm &amp; Học vấn đầy đủ →</button>
      </div>
    `;
    panel.querySelector('[data-save-sec="about"]').addEventListener("click", async () => {
      const get = f => (panel.querySelector(`[data-f="${f}"]`)?.value || "").trim();
      state.sections[idx].navLabel = get("navLabel") || "Profile";
      state.profile = normalizeProfile({
        ...state.profile,
        aboutKicker: get("aboutKicker"),
        aboutHeading: get("aboutHeading") || "About & Experience",
        quote: get("quote"),
        skills: get("skills").split(",").map(s => s.trim()).filter(Boolean)
      });
      await persistAll("Đã lưu nội dung mục Profile!");
    });
    panel.querySelector('[data-open-full-profile="true"]').addEventListener("click", () => switchStudioTab("profile"));
    return panel;
  }

  // Contact section
  panel.innerHTML = `
    <div class="form-grid-2">
      <label class="form-field"><span>Tên trên thanh menu</span><input type="text" class="studio-input" data-f="navLabel" value="${escapeHtml(sec.navLabel)}" /></label>
      <label class="form-field"><span>Dòng Kicker</span><input type="text" class="studio-input" data-f="contactKicker" value="${escapeHtml(prof.contactKicker)}" /></label>
    </div>
    <div class="form-grid-2">
      <label class="form-field"><span>Tiêu đề mục Contact</span><input type="text" class="studio-input" data-f="contactHeading" value="${escapeHtml(prof.contactHeading)}" /></label>
      <label class="form-field"><span>Dòng bản quyền chân trang (Footer)</span><input type="text" class="studio-input" data-f="footerText" value="${escapeHtml(prof.footerText)}" /></label>
    </div>
    <label class="form-field"><span>Mô tả ngắn Contact</span><textarea class="studio-textarea" rows="2" data-f="contactSub">${escapeHtml(prof.contactSub)}</textarea></label>
    <div class="form-grid-3">
      <label class="form-field"><span>Email cá nhân</span><input type="email" class="studio-input" data-f="email" value="${escapeHtml(prof.email)}" /></label>
      <label class="form-field"><span>Số điện thoại</span><input type="text" class="studio-input" data-f="phone" value="${escapeHtml(prof.phoneDisplay || prof.phone)}" /></label>
      <label class="form-field"><span>Facebook cá nhân</span><input type="url" class="studio-input" data-f="facebook" value="${escapeHtml(prof.facebook)}" /></label>
    </div>
    <div class="actions">
      <button type="button" class="btn btn-primary" data-save-sec="contact">💾 Lưu mục Contact &amp; Footer</button>
    </div>
  `;
  panel.querySelector('[data-save-sec="contact"]').addEventListener("click", async () => {
    const get = f => (panel.querySelector(`[data-f="${f}"]`)?.value || "").trim();
    const phoneRaw = get("phone");
    state.sections[idx].navLabel = get("navLabel") || "Contact";
    state.profile = normalizeProfile({
      ...state.profile,
      contactKicker: get("contactKicker"),
      contactHeading: get("contactHeading"),
      contactSub: get("contactSub"),
      footerText: get("footerText"),
      email: get("email"),
      phone: phoneRaw.replace(/\s+/g, ""),
      phoneDisplay: phoneRaw,
      facebook: get("facebook")
    });
    await persistAll("Đã lưu nội dung mục Contact & Footer!");
  });
  return panel;
}

function renderStudioLayoutList() {
  if (!studioLayoutList) return;
  const sections = normalizeSections(state.sections);
  state.sections = sections;
  studioLayoutList.innerHTML = "";

  sections.forEach((sec, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "layout-row-wrap";

    const isEditing = expandedSectionId === sec.id;
    const row = document.createElement("div");
    row.className = `layout-row ${sec.visible === false ? "is-hidden-sec" : ""} ${isEditing ? "is-editing" : ""}`;
    row.draggable = !isEditing;
    row.dataset.secIdx = String(idx);

    row.innerHTML = `
      <div class="drag-handle" title="Kéo thả để sắp xếp">⋮⋮</div>
      <div class="layout-order-num">${String(idx + 1).padStart(2, "0")}</div>
      <div class="layout-row-info">
        <strong>${escapeHtml(sec.label)} ${sec.isCustom ? '<span class="featured-star-badge" style="margin-left:6px;">CUSTOM</span>' : ""}</strong>
        <span>#${escapeHtml(sec.id)} · Menu: "${escapeHtml(sec.navLabel)}" · ${sec.visible === false ? "Đang ẩn" : "Đang hiển thị"}</span>
      </div>
      <div class="layout-row-actions">
        <button type="button" class="mini-btn ${isEditing ? "is-pinned" : ""}" data-sec-act="edit">
          ${isEditing ? "▲ Đóng" : "✎ Sửa nội dung"}
        </button>
        <button type="button" class="mini-btn" data-sec-act="up" title="Đưa mục lên" ${idx === 0 ? "disabled" : ""}>↑</button>
        <button type="button" class="mini-btn" data-sec-act="down" title="Đưa mục xuống" ${idx === sections.length - 1 ? "disabled" : ""}>↓</button>
        <button type="button" class="mini-btn ${sec.visible === false ? "vis-off" : "is-pinned"}" data-sec-act="toggle">
          ${sec.visible === false ? "✕ Đang ẩn" : "👁 Hiển thị"}
        </button>
      </div>
    `;

    row.addEventListener("dragstart", () => {
      draggedSecIndex = idx;
      row.classList.add("dragging");
    });

    row.addEventListener("dragend", () => {
      draggedSecIndex = null;
      row.classList.remove("dragging");
      studioLayoutList.querySelectorAll(".layout-row").forEach(r => r.classList.remove("drag-over"));
    });

    row.addEventListener("dragover", e => {
      e.preventDefault();
      if (draggedSecIndex !== null && draggedSecIndex !== idx) {
        row.classList.add("drag-over");
      }
    });

    row.addEventListener("dragleave", () => {
      row.classList.remove("drag-over");
    });

    row.addEventListener("drop", e => {
      e.preventDefault();
      row.classList.remove("drag-over");
      if (draggedSecIndex === null || draggedSecIndex === idx) return;
      const [moved] = state.sections.splice(draggedSecIndex, 1);
      state.sections.splice(idx, 0, moved);
      persistAll(`Đã chuyển "${moved.navLabel}" sang vị trí #${idx + 1}`);
    });

    row.querySelector('[data-sec-act="edit"]').addEventListener("click", () => {
      expandedSectionId = isEditing ? null : sec.id;
      renderStudioLayoutList();
    });

    row.querySelector('[data-sec-act="up"]').addEventListener("click", () => {
      if (idx > 0) {
        const tmp = state.sections[idx - 1];
        state.sections[idx - 1] = state.sections[idx];
        state.sections[idx] = tmp;
        persistAll(`Đã đưa "${sec.navLabel}" lên vị trí #${idx}`);
      }
    });

    row.querySelector('[data-sec-act="down"]').addEventListener("click", () => {
      if (idx < state.sections.length - 1) {
        const tmp = state.sections[idx + 1];
        state.sections[idx + 1] = state.sections[idx];
        state.sections[idx] = tmp;
        persistAll(`Đã đưa "${sec.navLabel}" xuống vị trí #${idx + 2}`);
      }
    });

    row.querySelector('[data-sec-act="toggle"]').addEventListener("click", () => {
      state.sections[idx].visible = state.sections[idx].visible === false;
      persistAll(
        state.sections[idx].visible
          ? `Đã bật hiển thị mục "${sec.navLabel}"`
          : `Đã tạm ẩn mục "${sec.navLabel}"`
      );
    });

    wrap.appendChild(row);
    if (isEditing) {
      wrap.appendChild(buildInlineSectionEditor(sec, idx));
    }
    studioLayoutList.appendChild(wrap);
  });
}

const addCustomSectionBtn = document.getElementById("addCustomSectionBtn");
if (addCustomSectionBtn) {
  addCustomSectionBtn.addEventListener("click", async () => {
    const id = `custom-${Date.now().toString(36)}`;
    const newSec = {
      id,
      isCustom: true,
      label: "Mục mới (Custom)",
      navLabel: "Mục mới",
      kicker: "NEW SECTION // 2026",
      heading: "Mục nội dung mới",
      body: "Nhập nội dung giới thiệu, thiết bị quay, dịch vụ hoặc giải thưởng của bạn tại đây...",
      image: "",
      ctaLabel: "",
      ctaUrl: "",
      visible: true
    };
    state.sections.push(newSec);
    expandedSectionId = id;
    await persistAll("Đã thêm mục mới — hãy nhập nội dung và bấm Lưu!");
  });
}

const LAYOUT_PRESETS = {
  cinema: ["featured", "work", "credits", "about", "cr3w", "contact"],
  profile: ["about", "work", "featured", "credits", "cr3w", "contact"],
  projects: ["work", "featured", "cr3w", "credits", "about", "contact"]
};

document.querySelectorAll("[data-layout-preset]").forEach(btn => {
  btn.addEventListener("click", () => {
    const order = LAYOUT_PRESETS[btn.dataset.layoutPreset];
    if (!order) return;
    const all = normalizeSections(state.sections);
    const map = new Map(all.map(s => [s.id, s]));
    const customs = all.filter(s => s.isCustom);
    state.sections = [...order.map(id => ({ ...map.get(id), visible: true })), ...customs];
    persistAll("Đã áp dụng bố cục mới cho trang!");
  });
});

if (studioProfileAvatarInput) {
  studioProfileAvatarInput.addEventListener("change", () => {
    const val = (studioProfileAvatarInput.value || "").trim();
    if (!val) return;
    state.profile = normalizeProfile({ ...state.profile, avatar: val });
    persistAll("Đã cập nhật ảnh Profile cá nhân!");
  });
}

if (studioProfileFile) {
  studioProfileFile.addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    showToast("Đang tải ảnh Profile...");
    try {
      const path = await handleImageFileUpload(file);
      state.profile = normalizeProfile({ ...state.profile, avatar: path, heroMode: "portrait" });
      await persistAll("Đã đổi ảnh Profile mới!");
    } catch {
      showToast("Không đọc được file ảnh này.");
    }
    studioProfileFile.value = "";
  });
}

document.querySelectorAll('input[name="heroVisualMode"]').forEach(radio => {
  radio.addEventListener("change", () => {
    if (!radio.checked) return;
    state.profile = normalizeProfile({ ...state.profile, heroMode: radio.value });
    persistAll(
      radio.value === "portrait"
        ? "Đã đặt Ảnh Profile cá nhân làm ảnh chính đầu trang!"
        : "Đã chuyển Hero sang Banner CR3W!"
    );
  });
});

// Editor Form helpers
function renderFormCoverPreview() {
  const src = (pfCover.value || "").trim();
  if (!src) {
    pfCoverPreview.innerHTML = "";
    return;
  }
  pfCoverPreview.innerHTML = `<img src="${escapeHtml(src)}" alt="Preview ảnh bìa" />`;
}

function renderFormStills() {
  pfStillsCount.textContent = String(formStills.length);
  pfStillsList.innerHTML = "";
  formStills.forEach((s, idx) => {
    const div = document.createElement("div");
    div.className = "editor-still-item";
    div.innerHTML = `
      <img src="${escapeHtml(s.src)}" alt="" />
      <div class="editor-still-foot">
        <input type="text" value="${escapeHtml(s.caption || "")}" placeholder="Chú thích ảnh..." />
        <button type="button" class="mini-btn danger" title="Xoá ảnh">✕</button>
      </div>
    `;
    div.querySelector("input").addEventListener("input", e => {
      formStills[idx].caption = e.target.value;
    });
    div.querySelector("button").addEventListener("click", () => {
      formStills.splice(idx, 1);
      renderFormStills();
    });
    pfStillsList.appendChild(div);
  });
}

function renderFormLinks() {
  pfLinksList.innerHTML = "";
  if (formLinks.length === 0) {
    pfLinksList.innerHTML = `<p class="field-tip">Chưa có liên kết ngoài hoặc giải thưởng LHP nào. Bấm "+ Thêm liên kết" để thêm.</p>`;
    return;
  }
  formLinks.forEach((l, idx) => {
    const row = document.createElement("div");
    row.className = "editor-link-row";
    row.innerHTML = `
      <input type="text" class="studio-input" value="${escapeHtml(l.label || "")}" placeholder="Tên hiển thị (VD: Official Selection...)" />
      <input type="url" class="studio-input" value="${escapeHtml(l.url || "")}" placeholder="https://..." />
      <label class="cat-check" style="padding:7px 10px;font-size:0.7rem;">
        <input type="checkbox" ${l.isWatch ? "checked" : ""} /> Nút xem
      </label>
      <button type="button" class="mini-btn danger">✕</button>
    `;
    const inputs = row.querySelectorAll("input");
    inputs[0].addEventListener("input", e => (formLinks[idx].label = e.target.value));
    inputs[1].addEventListener("input", e => (formLinks[idx].url = e.target.value));
    inputs[2].addEventListener("change", e => (formLinks[idx].isWatch = e.target.checked));
    row.querySelector("button").addEventListener("click", () => {
      formLinks.splice(idx, 1);
      renderFormLinks();
    });
    pfLinksList.appendChild(row);
  });
}

function resetEditorForm() {
  projectEditorForm.reset();
  pfEditId.value = "";
  pfYear.value = String(new Date().getFullYear());
  pfTypeLabel.value = "SHORT FILM";
  formModeTitle.textContent = "Thêm dự án mới vào Portfolio";
  document.querySelectorAll('input[name="pfCats"]').forEach(cb => (cb.checked = cb.value === "film"));
  formStills = [];
  formLinks = [];
  renderFormCoverPreview();
  renderFormStills();
  renderFormLinks();
  embedPreviewHint.textContent = "Hỗ trợ: youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/..., drive.google.com/file/d/...";
}

function populateEditorForm(item) {
  pfEditId.value = item.id;
  formModeTitle.textContent = `Đang chỉnh sửa: ${item.title}`;
  pfTitle.value = item.title || "";
  pfYear.value = item.year || "2026";
  pfTypeLabel.value = item.typeLabel || "SHORT FILM";
  pfRole.value = item.role || "";
  pfFormat.value = item.format || "";
  pfClient.value = item.client || "";
  pfHighlights.value = (item.highlights || []).join(", ");
  pfPinFeatured.checked = item.id === state.featuredProjectId;
  pfDesc.value = item.desc || "";
  pfEnNote.value = item.enNote || "";
  if (pfExtraContent) pfExtraContent.value = item.extraContent || "";
  pfEmbedInput.value = item.embedUrl || "";
  pfCover.value = item.cover || item.poster || "";
  pfUseAsPoster.checked = Boolean(item.poster);

  document.querySelectorAll('input[name="pfCats"]').forEach(cb => {
    cb.checked = (item.cats || []).includes(cb.value);
  });

  formStills = cloneData(item.stills || []);
  formLinks = cloneData(item.links || []);
  renderFormCoverPreview();
  renderFormStills();
  renderFormLinks();
}

pfCover.addEventListener("input", renderFormCoverPreview);

pfEmbedInput.addEventListener("input", () => {
  const converted = normalizeEmbedUrl(pfEmbedInput.value);
  if (converted && converted !== pfEmbedInput.value.trim()) {
    embedPreviewHint.textContent = `✓ Sẽ tự động chuyển thành Embed: ${converted}`;
  } else {
    embedPreviewHint.textContent = "Hỗ trợ: youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/..., drive.google.com/file/d/...";
  }
});

pfCoverFile.addEventListener("change", async e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  showToast("Đang xử lý ảnh bìa...");
  try {
    const path = await handleImageFileUpload(file);
    pfCover.value = path;
    renderFormCoverPreview();
    showToast("Đã tải ảnh bìa xong!");
  } catch {
    showToast("Không đọc được file ảnh này.");
  }
  pfCoverFile.value = "";
});

pfStillsFiles.addEventListener("change", async e => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  showToast(`Đang tải ${files.length} ảnh still...`);
  for (const file of files) {
    try {
      const path = await handleImageFileUpload(file);
      formStills.push({
        src: path,
        caption: `${pfTitle.value || "Project"} — Still #${formStills.length + 1}`
      });
    } catch {}
  }
  renderFormStills();
  showToast(`Đã thêm ${files.length} ảnh still!`);
  pfStillsFiles.value = "";
});

pfAddStillUrlBtn.addEventListener("click", () => {
  const url = (pfStillUrlInput.value || "").trim();
  if (!url) return;
  formStills.push({
    src: url,
    caption: `${pfTitle.value || "Project"} — Still #${formStills.length + 1}`
  });
  pfStillUrlInput.value = "";
  renderFormStills();
});

pfAddLinkBtn.addEventListener("click", () => {
  formLinks.push({ label: "", url: "", isWatch: false });
  renderFormLinks();
});

resetFormBtn.addEventListener("click", resetEditorForm);
pfCancelBtn.addEventListener("click", () => switchStudioTab("list"));

projectEditorForm.addEventListener("submit", async e => {
  e.preventDefault();
  const checkedCats = Array.from(document.querySelectorAll('input[name="pfCats"]:checked')).map(cb => cb.value);
  if (checkedCats.length === 0) {
    showToast("Vui lòng chọn ít nhất 1 mục hiển thị (Editor / DOP / Gaffer / Phim ngắn)!");
    return;
  }

  const editId = pfEditId.value.trim();
  const existing = editId ? state.projects.find(p => p.id === editId) : null;

  let projectId = editId;
  if (!projectId) {
    const base = slugify(pfTitle.value);
    projectId = base;
    let counter = 2;
    while (state.projects.some(p => p.id === projectId)) {
      projectId = `${base}-${counter++}`;
    }
  }

  const coverVal = (pfCover.value || "").trim();
  const embedVal = normalizeEmbedUrl(pfEmbedInput.value);
  const highlights = (pfHighlights.value || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  const cleanLinks = formLinks
    .filter(l => l.label.trim() && l.url.trim())
    .map(l => ({ label: l.label.trim(), url: l.url.trim(), ...(l.isWatch ? { isWatch: true } : {}) }));
  const cleanStills = formStills
    .filter(s => s.src && s.src.trim())
    .map(s => ({ src: s.src.trim(), caption: (s.caption || pfTitle.value).trim() }));

  const record = {
    ...(existing ? existing : {}),
    id: projectId,
    title: pfTitle.value.trim(),
    cats: checkedCats,
    typeLabel: pfTypeLabel.value.trim().toUpperCase(),
    year: pfYear.value.trim(),
    role: pfRole.value.trim(),
    format: pfFormat.value.trim(),
    client: pfClient.value.trim() || "CR3W Production",
    desc: pfDesc.value.trim(),
    highlights
  };

  if (pfEnNote.value.trim()) record.enNote = pfEnNote.value.trim();
  else delete record.enNote;

  if (pfExtraContent && pfExtraContent.value.trim()) record.extraContent = pfExtraContent.value.trim();
  else delete record.extraContent;

  if (coverVal) record.cover = coverVal;
  else delete record.cover;

  if (pfUseAsPoster.checked && coverVal) {
    record.poster = coverVal;
    record.coverPosition = "center 22%";
  } else {
    delete record.poster;
  }

  if (embedVal) record.embedUrl = embedVal;
  else delete record.embedUrl;

  if (cleanLinks.length > 0) record.links = cleanLinks;
  else delete record.links;

  if (cleanStills.length > 0) record.stills = cleanStills;
  else delete record.stills;

  if (existing) {
    const idx = state.projects.findIndex(p => p.id === editId);
    state.projects[idx] = record;
  } else {
    // Put newly added films/projects right at the top so they shine immediately!
    state.projects.unshift(record);
  }

  if (pfPinFeatured.checked) {
    state.featuredProjectId = record.id;
  }

  await persistAll(existing ? `Đã cập nhật "${record.title}"` : `Đã thêm dự án mới "${record.title}"`);
  resetEditorForm();
  switchStudioTab("list");
});

// ====================================
// PROFILE CONTENT EDITOR TAB
// ====================================
let editExpList = [];
let editEduList = [];
let editTvList = [];

const profileContentForm = document.getElementById("profileContentForm");
const pcExpListEl = document.getElementById("pcExpList");
const pcEduListEl = document.getElementById("pcEduList");
const pcTvListEl = document.getElementById("pcTvList");

function renderDynamicTimelineEditor(container, list, periodPlaceholder, titlePlaceholder, descPlaceholder) {
  if (!container) return;
  container.innerHTML = "";
  list.forEach((entry, idx) => {
    const card = document.createElement("div");
    card.className = "dyn-entry-card";
    card.innerHTML = `
      <div class="dyn-entry-top">
        <input type="text" class="studio-input" value="${escapeHtml(entry.period || "")}" placeholder="${periodPlaceholder}" />
        <input type="text" class="studio-input" value="${escapeHtml(entry.title || "")}" placeholder="${titlePlaceholder}" />
        <button type="button" class="mini-btn danger" title="Xoá mục">✕</button>
      </div>
      <input type="text" class="studio-input" value="${escapeHtml(entry.desc || "")}" placeholder="${descPlaceholder}" />
    `;
    const inputs = card.querySelectorAll("input");
    inputs[0].addEventListener("input", e => (list[idx].period = e.target.value));
    inputs[1].addEventListener("input", e => (list[idx].title = e.target.value));
    inputs[2].addEventListener("input", e => (list[idx].desc = e.target.value));
    card.querySelector("button").addEventListener("click", () => {
      list.splice(idx, 1);
      renderDynamicTimelineEditor(container, list, periodPlaceholder, titlePlaceholder, descPlaceholder);
    });
    container.appendChild(card);
  });
}

function renderDynamicTvEditor() {
  if (!pcTvListEl) return;
  pcTvListEl.innerHTML = "";
  editTvList.forEach((show, idx) => {
    const row = document.createElement("div");
    row.className = "dyn-tv-row";
    row.innerHTML = `
      <input type="text" class="studio-input" value="${escapeHtml(show.title || "")}" placeholder="Tên TV Show (VD: Rap Việt)" />
      <input type="text" class="studio-input" value="${escapeHtml(show.meta || "")}" placeholder="Vai trò / Mùa (VD: Mùa 3 · Assistant Camera)" />
      <button type="button" class="mini-btn danger" title="Xoá show">✕</button>
    `;
    const inputs = row.querySelectorAll("input");
    inputs[0].addEventListener("input", e => (editTvList[idx].title = e.target.value));
    inputs[1].addEventListener("input", e => (editTvList[idx].meta = e.target.value));
    row.querySelector("button").addEventListener("click", () => {
      editTvList.splice(idx, 1);
      renderDynamicTvEditor();
    });
    pcTvListEl.appendChild(row);
  });
}

function populateProfileContentForm() {
  const p = normalizeProfile(state.profile);
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v || "";
  };
  setVal("pcFirstName", p.firstName);
  setVal("pcLastName", p.lastName);
  setVal("pcEyebrow", p.eyebrow);
  setVal("pcRoleBadge", p.roleBadge);
  setVal("pcHeroDesc", p.heroDesc);
  setVal("pcLocation", p.location);
  setVal("pcStatAwards", p.statAwards);
  setVal("pcStatAwardsLabel", p.statAwardsLabel);
  setVal("pcQuote", p.quote);
  setVal("pcSkills", (p.skills || []).join(", "));
  setVal("pcTvCompany", p.tvCompany);
  setVal("pcTvPeriod", p.tvPeriod);
  setVal("pcTvRole", p.tvRole);
  setVal("pcCr3wBio", p.cr3wBio);
  setVal("pcCr3wSub", p.cr3wSub);
  setVal("pcEmail", p.email);
  setVal("pcPhone", p.phoneDisplay || p.phone);
  setVal("pcFacebook", p.facebook);
  setVal("pcCr3wEmail", p.cr3wEmail);
  setVal("pcCr3wFb", p.cr3wFacebook);
  setVal("pcCr3wIg", p.cr3wInstagram);
  setVal("pcCr3wBe", p.cr3wBehance);
  setVal("pcContactHeading", p.contactHeading);
  setVal("pcContactSub", p.contactSub);

  editExpList = cloneData(p.experience || []);
  editEduList = cloneData(p.education || []);
  editTvList = cloneData(p.tvShows || []);

  renderDynamicTimelineEditor(pcExpListEl, editExpList, "2024 — NOW", "Chức danh / Công ty", "Mô tả công việc...");
  renderDynamicTimelineEditor(pcEduListEl, editEduList, "2021 — 2026", "Ngành học", "Trường / Thành phố...");
  renderDynamicTvEditor();
}

const pcAddExpBtn = document.getElementById("pcAddExpBtn");
if (pcAddExpBtn) {
  pcAddExpBtn.addEventListener("click", () => {
    editExpList.unshift({ period: "2026 — NOW", title: "", desc: "" });
    renderDynamicTimelineEditor(pcExpListEl, editExpList, "2024 — NOW", "Chức danh / Công ty", "Mô tả công việc...");
  });
}

const pcAddEduBtn = document.getElementById("pcAddEduBtn");
if (pcAddEduBtn) {
  pcAddEduBtn.addEventListener("click", () => {
    editEduList.unshift({ period: "2026", title: "", desc: "" });
    renderDynamicTimelineEditor(pcEduListEl, editEduList, "2021 — 2026", "Ngành học", "Trường / Thành phố...");
  });
}

const pcAddTvBtn = document.getElementById("pcAddTvBtn");
if (pcAddTvBtn) {
  pcAddTvBtn.addEventListener("click", () => {
    editTvList.push({ title: "", meta: "TV Show · Assistant Camera" });
    renderDynamicTvEditor();
  });
}

const pcCancelBtn = document.getElementById("pcCancelBtn");
if (pcCancelBtn) pcCancelBtn.addEventListener("click", closeStudio);

if (profileContentForm) {
  profileContentForm.addEventListener("submit", async e => {
    e.preventDefault();
    const getVal = id => (document.getElementById(id)?.value || "").trim();
    const firstName = getVal("pcFirstName") || "Lê Thiện";
    const lastName = getVal("pcLastName") || "Trung";
    const phoneRaw = getVal("pcPhone");

    state.profile = normalizeProfile({
      ...state.profile,
      firstName,
      lastName,
      caption: `${firstName} ${lastName}`.toUpperCase() + " • HCMC",
      eyebrow: getVal("pcEyebrow"),
      roleBadge: getVal("pcRoleBadge"),
      heroDesc: getVal("pcHeroDesc"),
      location: getVal("pcLocation"),
      statAwards: getVal("pcStatAwards"),
      statAwardsLabel: getVal("pcStatAwardsLabel"),
      quote: getVal("pcQuote"),
      skills: getVal("pcSkills")
        .split(",")
        .map(s => s.trim())
        .filter(Boolean),
      experience: editExpList.filter(x => x.title.trim() || x.period.trim()),
      education: editEduList.filter(x => x.title.trim() || x.period.trim()),
      tvCompany: getVal("pcTvCompany"),
      tvPeriod: getVal("pcTvPeriod"),
      tvRole: getVal("pcTvRole"),
      tvShows: editTvList.filter(x => x.title.trim()),
      cr3wBio: getVal("pcCr3wBio"),
      cr3wSub: getVal("pcCr3wSub"),
      email: getVal("pcEmail"),
      phone: phoneRaw.replace(/\s+/g, ""),
      phoneDisplay: phoneRaw,
      facebook: getVal("pcFacebook"),
      cr3wEmail: getVal("pcCr3wEmail"),
      cr3wFacebook: getVal("pcCr3wFb"),
      cr3wInstagram: getVal("pcCr3wIg"),
      cr3wBehance: getVal("pcCr3wBe"),
      contactHeading: getVal("pcContactHeading"),
      contactSub: getVal("pcContactSub")
    });

    await persistAll("Đã lưu toàn bộ nội dung Profile & Trang!");
  });
}

// Storage & Publish Actions
saveToDiskBtn.addEventListener("click", () => saveToDiskServer(false));

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

downloadDataJsBtn.addEventListener("click", () => {
  const content = `window.PORTFOLIO_CONFIG = ${JSON.stringify(state, null, 2)};\n`;
  triggerDownload("projects-data.js", content, "application/javascript;charset=utf-8");
  showToast("Đã tải file projects-data.js!");
});

exportJsonBtn.addEventListener("click", () => {
  const content = JSON.stringify(state, null, 2);
  triggerDownload("portfolio-backup.json", content, "application/json;charset=utf-8");
  showToast("Đã xuất file sao lưu portfolio-backup.json!");
});

importJsonInput.addEventListener("change", async e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || !Array.isArray(parsed.projects)) {
      throw new Error("Invalid JSON");
    }
    state = {
      featuredProjectId: parsed.featuredProjectId || (parsed.projects[0] && parsed.projects[0].id) || "",
      hideStudioButton: Boolean(parsed.hideStudioButton),
      profile: normalizeProfile(parsed.profile),
      sections: normalizeSections(parsed.sections),
      projects: parsed.projects
    };
    await persistAll(`Đã nhập thành công ${state.projects.length} dự án!`);
  } catch {
    showToast("File JSON không hợp lệ.");
  }
  importJsonInput.value = "";
});

if (toggleHideStudioBtn) {
  toggleHideStudioBtn.addEventListener("change", () => {
    state.hideStudioButton = toggleHideStudioBtn.checked;
    persistAll(
      state.hideStudioButton
        ? "Đã ẩn nút Studio trên menu (dùng Cmd+Shift+E hoặc #studio để mở lại)"
        : "Đã hiện lại nút ⚙ Studio trên menu"
    );
  });
}

resetDefaultsBtn.addEventListener("click", async () => {
  if (!confirm("Khôi phục toàn bộ danh sách về mặc định trong projects-data.js?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = cloneData(DEFAULT_CONFIG);
  await persistAll("Đã khôi phục dữ liệu mặc định!");
});

// Lightbox viewer
function openLightbox(items, startIndex = 0) {
  lightboxItems = items;
  lightboxIndex = startIndex;
  updateLightboxView();
  lightboxBg.classList.add("open");
}

function updateLightboxView() {
  const current = lightboxItems[lightboxIndex];
  if (!current) return;
  lbImg.src = current.src;
  lbImg.alt = current.caption || "";
  const counter = lightboxItems.length > 1 ? ` (${lightboxIndex + 1}/${lightboxItems.length})` : "";
  lbCaption.textContent = `${current.caption || ""}${counter}`;
  const showNav = lightboxItems.length > 1 ? "flex" : "none";
  lbPrev.style.display = showNav;
  lbNext.style.display = showNav;
}

function closeLightbox() {
  lightboxBg.classList.remove("open");
  lbImg.src = "";
}

lbClose.addEventListener("click", closeLightbox);
lightboxBg.addEventListener("click", e => {
  if (e.target === lightboxBg) closeLightbox();
});
lbPrev.addEventListener("click", () => {
  lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
  updateLightboxView();
});
lbNext.addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
  updateLightboxView();
});

// Keyboard shortcuts (including Cmd/Ctrl + Shift + E for Studio)
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "e") {
    e.preventDefault();
    if (studioBg.classList.contains("open")) closeStudio();
    else openStudio("list");
    return;
  }

  if (lightboxBg.classList.contains("open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lightboxItems.length > 1) lbPrev.click();
    if (e.key === "ArrowRight" && lightboxItems.length > 1) lbNext.click();
    return;
  }

  if (studioBg.classList.contains("open") && e.key === "Escape") {
    closeStudio();
    return;
  }

  if (sheetBg.classList.contains("open") && e.key === "Escape") {
    closeProjectSheet();
  }
});

// Zoom Media BTS Lightbox triggers
const btsPhotos = Array.from(document.querySelectorAll(".bts-photo"));
const btsItems = btsPhotos.map(el => ({
  src: el.dataset.lightboxSrc,
  caption: el.dataset.lightboxCaption
}));
btsPhotos.forEach((el, idx) => {
  el.addEventListener("click", () => openLightbox(btsItems, idx));
});

// Filter interactions
function setActiveFilter(filter) {
  activeFilter = filter;
  filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
  renderProjects(filter);
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => setActiveFilter(btn.dataset.filter));
});

document.querySelectorAll(".role-jump-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const targetFilter = btn.dataset.jumpFilter;
    setActiveFilter(targetFilter);
    const workSec = document.getElementById("work");
    if (workSec) workSec.scrollIntoView({ behavior: "smooth" });
  });
});

// Copy to clipboard triggers
document.querySelectorAll(".copy-trigger").forEach(btn => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Đã copy: ${value}`);
    } catch {
      showToast(`Thông tin: ${value}`);
    }
  });
});

// Mobile menu drawer
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  });
  document.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.setAttribute("aria-hidden", "true");
    });
  });
}

// 24fps Cinema Timecode
let frameCount = 0;
const tcEl = document.getElementById("timecode");
setInterval(() => {
  frameCount++;
  const ff = String(frameCount % 24).padStart(2, "0");
  const totalSec = Math.floor(frameCount / 24);
  const ss = String(totalSec % 60).padStart(2, "0");
  const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, "0");
  const hh = String(Math.floor(totalSec / 3600) % 24).padStart(2, "0");
  if (tcEl) tcEl.textContent = `${hh}:${mm}:${ss}:${ff}`;
}, 1000 / 24);

// Subtle 3D mouse tilt on CRT Card
const crtStage = document.getElementById("crtStage");
const crtCard = document.getElementById("crtCard");
if (crtStage && crtCard && window.matchMedia("(pointer: fine)").matches) {
  crtStage.addEventListener("mousemove", e => {
    const rect = crtStage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    crtCard.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg) scale(1.02)`;
  });
  crtStage.addEventListener("mouseleave", () => {
    crtCard.style.transform = "rotateY(-7deg) rotateX(3deg) rotateZ(-1.2deg)";
  });
}

// Scroll reveal observer
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("visible"));
}

// Hash routing (#project/<id> or #studio)
function checkHashRoute() {
  if (window.location.hash === "#studio") {
    openStudio("list");
    return;
  }
  if (window.location.hash.startsWith("#project/")) {
    const targetId = window.location.hash.replace("#project/", "").trim();
    if (state.projects.some(p => p.id === targetId)) {
      openProjectById(targetId, false);
    }
  }
}

window.addEventListener("hashchange", checkHashRoute);

// Init
applyStudioVisibility();
resetEditorForm();
renderAll();
checkLocalServerHealth();
checkHashRoute();

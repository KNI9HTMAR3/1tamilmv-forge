(function () {
  console.log("TamilBlasters UI Enhancer: Loaded with Pagination");

  if (!document.querySelector("#tb-custom-styles")) {
    const style = document.createElement("style");
    style.id = "tb-custom-styles";
    style.textContent = `
      /* Responsive Grid */
      .tb-banger-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 16px;
        margin: 15px 15px 15px 15px;
      }
      /* Card Styling */
      .tb-card {
        display: flex;
        background: rgba(0, 0, 0, 0.03);
        border: 1px solid rgba(0, 0, 0, 0.05);
        border-radius: 8px;
        overflow: hidden;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        height: 100%;
        align-items: stretch;
      }
      html[data-theme="dark"] .tb-card {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.1);
      }
      .tb-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.15);
      }
      /* Image Container & Skeleton */
      .tb-image-wrap {
        flex: 0 0 120px;
        min-height: 180px;
        background: #e0e0e0;
        position: relative;
        overflow: hidden;
      }
      html[data-theme="dark"] .tb-image-wrap { background: #2a2a2a; }
      
      .tb-skeleton::after {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        animation: tb-shimmer 1.5s infinite;
      }
      @keyframes tb-shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      /* Image Styling */
      .tb-poster {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
        position: absolute;
        top: 0; left: 0;
      }
      .tb-poster.loaded { opacity: 1; }
      /* Content Area */
      .tb-content {
        padding: 12px;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        font-size: 14px;
        line-height: 1.5;
        word-break: break-word;
      }
      .tb-content a { text-decoration: none !important; display: inline-block; margin-top: 4px; }
      .tb-content a:hover { text-decoration: underline !important; }

      /* Buttons */
      .tb-btn-primary {
        background-color: #3498db;
        color: #fff !important;
        border: none;
        padding: 5px 12px;
        font-size: 11px;
        font-weight: bold;
        border-radius: 4px;
        cursor: pointer;
        display: inline-block;
        margin: 0;
        transition: background 0.2s;
        text-align: center;
        width: auto;
      }
      .tb-btn-primary:hover { background-color: #2980b9; color: #fff !important;}
      .tb-btn-primary:disabled { background-color: #95a5a6; cursor: not-allowed; }

      /* Header Integration */
      .tb-header-flex {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding-right: 10px !important;
      }
    `;
    document.head.appendChild(style);
  }

  const bangerContainers = document.querySelectorAll(".banger-container");
  if (bangerContainers.length === 0) return;

  const DEFAULT_IMG = "https://placehold.co/120x180/333/FFF?text=No+Poster";
  const ITEMS_PER_PAGE = 24;

  bangerContainers.forEach((container, containerIndex) => {
    const listContainer =
      container.querySelector("p") || container.querySelector(".banger-row");
    if (!listContainer) return;

    const startBtn = document.createElement("button");
    startBtn.className = "tb-btn-primary";
    startBtn.textContent = "Grid View";

    const header = container.querySelector(".banger-header");
    if (header) {
      const titleWrapper = document.createElement("span");
      titleWrapper.style.display = "flex";
      titleWrapper.style.alignItems = "center";
      while (header.firstChild) {
        titleWrapper.appendChild(header.firstChild);
      }
      header.appendChild(titleWrapper);
      header.appendChild(startBtn);
      header.classList.add("tb-header-flex");
    } else {
      startBtn.style.width = "100%";
      startBtn.style.margin = "15px 0";
      listContainer.parentNode.insertBefore(startBtn, listContainer);
    }

    let extractedMovies = [];
    let currentPage = 0;
    let gridWrapper = null;
    let loadMoreBtn = null;
    let loadMoreContainer = null;

    startBtn.addEventListener("click", (e) => {
      e.preventDefault();

      startBtn.style.display = "none";
      listContainer.style.display = "none";

      extractedMovies = parseMovieData(listContainer.innerHTML);
      console.log(
        `Found ${extractedMovies.length} valid movies in container ${containerIndex}.`,
      );

      if (extractedMovies.length === 0) {
        listContainer.style.display = "block";
        return;
      }

      gridWrapper = document.createElement("div");
      gridWrapper.className = "tb-banger-grid";
      listContainer.parentNode.insertBefore(
        gridWrapper,
        listContainer.nextSibling,
      );

      if (extractedMovies.length > ITEMS_PER_PAGE) {
        loadMoreContainer = document.createElement("div");
        loadMoreContainer.className = "banger-header tb-header-flex";
        loadMoreContainer.style.marginTop = "30px";

        const loadMoreTitle = document.createElement("span");
        loadMoreTitle.style.display = "flex";
        loadMoreTitle.style.alignItems = "center";
        loadMoreTitle.innerHTML = `
          <span style="color:#ff0000;"> <span class="shimmer-text">WANT MORE RELEASES</span></span>
        `;

        loadMoreBtn = document.createElement("button");
        loadMoreBtn.className = "tb-btn-primary";
        loadMoreBtn.textContent = "Load More...";
        loadMoreBtn.addEventListener("click", () => {
          currentPage++;
          renderPageChunk();
        });

        loadMoreContainer.appendChild(loadMoreTitle);
        loadMoreContainer.appendChild(loadMoreBtn);

        gridWrapper.parentNode.insertBefore(
          loadMoreContainer,
          gridWrapper.nextSibling,
        );
      }

      renderPageChunk();
    });

    function parseMovieData(rawHtml) {
      const lines = rawHtml.split(/<br\s*\/?>/i);
      const validMovies = [];

      lines.forEach((lineHtml) => {
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = lineHtml.trim();

        const aTag = tempDiv.querySelector('a[href*="/forums/topic/"]');
        if (!aTag) return;

        const subPageUrl = aTag.href;

        tempDiv
          .querySelectorAll('a:not([href*="/forums/topic/"])')
          .forEach((ext) => ext.remove());

        const walker = document.createTreeWalker(
          tempDiv,
          NodeFilter.SHOW_TEXT,
          null,
          false,
        );
        let node;
        while ((node = walker.nextNode())) {
          node.textContent = node.textContent.replace(/[-\s\u00A0]+$/, "");
        }

        validMovies.push({
          url: subPageUrl,
          htmlContent: tempDiv.innerHTML,
        });
      });

      return validMovies;
    }

    function renderPageChunk() {
      const startIndex = currentPage * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const chunk = extractedMovies.slice(startIndex, endIndex);

      chunk.forEach((movie) => {
        const card = document.createElement("div");
        card.className = "tb-card";

        const imgWrap = document.createElement("div");
        imgWrap.className = "tb-image-wrap tb-skeleton";

        const img = document.createElement("img");
        img.className = "tb-poster";
        img.loading = "lazy";

        img.onerror = () => {
          img.src = DEFAULT_IMG;
          img.classList.add("loaded");
          imgWrap.classList.remove("tb-skeleton");
        };

        const contentWrap = document.createElement("div");
        contentWrap.className = "tb-content";
        contentWrap.innerHTML = movie.htmlContent;

        imgWrap.appendChild(img);
        card.appendChild(imgWrap);
        card.appendChild(contentWrap);
        gridWrapper.appendChild(card);

        fetchPosterData(movie.url, img, imgWrap, DEFAULT_IMG);
      });

      if (loadMoreContainer) {
        const totalRendered = startIndex + chunk.length;
        const totalAvailable = extractedMovies.length;

        if (totalRendered >= totalAvailable) {
          loadMoreContainer.style.display = "none";
        } else {
          loadMoreContainer.style.display = "flex";
          const remaining = totalAvailable - totalRendered;
          loadMoreBtn.textContent = `Load More (${remaining} left)`;
        }
      }
    }
  });

  async function fetchPosterData(url, imgElement, wrapperElement, fallbackUrl) {
    const CACHE_EXPIRATION_MS = 24 * 60 * 60 * 1000;
    const cacheKey = `tb_poster_${url}`;

    try {
      const cachedItem = localStorage.getItem(cacheKey);
      if (cachedItem) {
        const { src, timestamp } = JSON.parse(cachedItem);
        if (Date.now() - timestamp < CACHE_EXPIRATION_MS) {
          imgElement.src = src;
          imgElement.onload = () => {
            wrapperElement.classList.remove("tb-skeleton");
            imgElement.classList.add("loaded");
          };
          return;
        } else {
          localStorage.removeItem(cacheKey);
        }
      }
    } catch (e) {}

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("HTTP error");

      const htmlText = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, "text/html");

      const contentDiv = doc.querySelector("div[data-role='commentContent']");
      let extractedSrc = null;

      if (contentDiv) {
        const targetImg = contentDiv.querySelector("img");
        if (targetImg)
          extractedSrc =
            targetImg.getAttribute("data-src") || targetImg.getAttribute("src");
      }

      imgElement.src = extractedSrc || fallbackUrl;

      if (extractedSrc) {
        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ src: extractedSrc, timestamp: Date.now() }),
          );
        } catch (e) {}
      }

      imgElement.onload = () => {
        wrapperElement.classList.remove("tb-skeleton");
        imgElement.classList.add("loaded");
      };
    } catch (error) {
      imgElement.src = fallbackUrl;
      wrapperElement.classList.remove("tb-skeleton");
      imgElement.classList.add("loaded");
    }
  }
})();

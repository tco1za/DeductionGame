"use strict";

(function runRuntimePlayer() {
  const runtimeConfig = normalizeRuntimeConfig(window.__DGE_RUNTIME_CONFIG__);
  const publishedState = normalizePublishedState(window.__DGE_PUBLISHED_STATE__);
  const levels = Array.isArray(publishedState.levels) ? publishedState.levels.filter(Boolean) : [];
  if (!levels.length) {
    renderFatal("No levels were found in this published game.");
    return;
  }

  const elements = {
    prevEvidenceBtn: document.getElementById("prev-evidence-btn"),
    nextEvidenceBtn: document.getElementById("next-evidence-btn"),
    levelTitle: document.getElementById("level-title"),
    evidenceTitle: document.getElementById("evidence-title"),
    stageCanvas: document.getElementById("stage-canvas"),
    overlay: document.getElementById("overlay"),
    overlayCloseBtn: document.getElementById("overlay-close-btn"),
    overlayImage: document.getElementById("overlay-image"),
    overlayMessage: document.getElementById("overlay-message"),
    inventoryPanel: document.getElementById("inventory-panel"),
    inventoryItems: document.getElementById("inventory-items"),
  };

  const stageCtx = elements.stageCanvas.getContext("2d");
  const interfaceImageById = new Map(
    (Array.isArray(publishedState.interfaceImageLibrary) ? publishedState.interfaceImageLibrary : [])
      .filter((entry) => entry && entry.id && entry.image)
      .map((entry) => [String(entry.id), entry])
  );
  const imageCache = new Map();
  const stageBitmapCache = new Map();
  const stageBitmapImageIds = new WeakMap();
  const STAGE_BITMAP_CACHE_MAX = 64;
  const stageHitRegions = [];
  let hoveredHotspotId = "";
  let frameRequestId = 0;
  let stageBitmapNextImageId = 1;

  const runtime = {
    level: chooseLevel(levels, runtimeConfig.startLevelId, publishedState.selectedLevelId),
    evidenceIndex: 0,
    overlayOpen: false,
    overlayMode: "none",
    overlayInterfaces: [],
    overlayActiveInterfaceId: "",
  };

  const currentEvidenceId = typeof publishedState.selectedEvidenceId === "string" ? publishedState.selectedEvidenceId : "";
  runtime.evidenceIndex = findEvidenceIndexById(runtime.level, currentEvidenceId);
  if (runtime.evidenceIndex < 0) {
    runtime.evidenceIndex = 0;
  }

  bindEvents();
  syncHud();
  queueDraw();

  function bindEvents() {
    window.addEventListener("resize", queueDraw);
    elements.prevEvidenceBtn.addEventListener("click", () => cycleEvidence(-1));
    elements.nextEvidenceBtn.addEventListener("click", () => cycleEvidence(1));
    elements.stageCanvas.addEventListener("mousemove", handleStagePointerMove);
    elements.stageCanvas.addEventListener("mouseleave", () => {
      hoveredHotspotId = "";
      elements.stageCanvas.style.cursor = "default";
      queueDraw();
    });
    elements.stageCanvas.addEventListener("click", handleStageClick);
    elements.overlayCloseBtn.addEventListener("click", closeOverlay);
    elements.overlay.addEventListener("click", (event) => {
      if (event.target === elements.overlay || event.target.classList.contains("overlay-backdrop")) {
        closeOverlay();
      }
    });
    elements.overlayImage.addEventListener("click", handleOverlayImageClick);
    elements.inventoryItems.addEventListener("click", handleInventoryItemClick);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && runtime.overlayOpen) {
        closeOverlay();
      } else if (event.key === "ArrowLeft") {
        cycleEvidence(-1);
      } else if (event.key === "ArrowRight") {
        cycleEvidence(1);
      }
    });
  }

  function cycleEvidence(delta) {
    const evidenceEntries = getLevelEvidence(runtime.level);
    if (evidenceEntries.length < 2) {
      return;
    }
    runtime.evidenceIndex = (runtime.evidenceIndex + delta + evidenceEntries.length) % evidenceEntries.length;
    hoveredHotspotId = "";
    closeOverlay();
    syncHud();
    queueDraw();
  }

  function handleStagePointerMove(event) {
    if (runtime.overlayOpen) {
      return;
    }
    const point = getCanvasPoint(event, elements.stageCanvas);
    const hit = findHitRegion(point);
    const nextHotspotId = hit ? hit.hotspotId : "";
    if (nextHotspotId !== hoveredHotspotId) {
      hoveredHotspotId = nextHotspotId;
      queueDraw();
    }
    elements.stageCanvas.style.cursor = hit ? "pointer" : "default";
  }

  function handleStageClick(event) {
    if (runtime.overlayOpen) {
      return;
    }
    const point = getCanvasPoint(event, elements.stageCanvas);
    const hit = findHitRegion(point);
    if (!hit || !hit.hotspot) {
      return;
    }
    openHotspot(hit.hotspot);
  }

  function handleOverlayImageClick(event) {
    if (!runtime.overlayOpen || !runtime.overlayInterfaces.length || !runtime.overlayActiveInterfaceId) {
      return;
    }
    const activeInterface = runtime.overlayInterfaces.find(
      (entry) => entry && String(entry.id) === runtime.overlayActiveInterfaceId
    );
    if (!activeInterface || !activeInterface.triggerRect || !isFiniteRect(activeInterface.triggerRect)) {
      return;
    }
    const naturalPoint = mapOverlayPointerToImageSpace(event, elements.overlayImage);
    if (!naturalPoint) {
      return;
    }
    const nextInterface = runtime.overlayInterfaces.find((entry) => {
      if (!entry || !entry.triggerRect || !isFiniteRect(entry.triggerRect)) {
        return false;
      }
      const rect = entry.triggerRect;
      return (
        naturalPoint.x >= rect.x &&
        naturalPoint.x <= rect.x + rect.width &&
        naturalPoint.y >= rect.y &&
        naturalPoint.y <= rect.y + rect.height
      );
    });
    if (!nextInterface || String(nextInterface.id) === runtime.overlayActiveInterfaceId) {
      return;
    }
    setOverlayInterface(nextInterface);
  }

  function handleInventoryItemClick(event) {
    const button = event.target.closest("button[data-item-id]");
    if (!button) {
      return;
    }
    const hotspot = getCurrentHotspotById(String(button.dataset.hotspotId || ""));
    if (!hotspot || !Array.isArray(hotspot.inventoryItems)) {
      return;
    }
    const itemId = String(button.dataset.itemId || "");
    const item = hotspot.inventoryItems.find((entry) => entry && String(entry.id) === itemId);
    if (!item) {
      return;
    }

    const interfaceIds = Array.isArray(item.computerInterfaceImageIds) ? item.computerInterfaceImageIds : [];
    const interfaces = getInterfaceEntriesByIds(interfaceIds);
    if (interfaces.length) {
      runtime.overlayInterfaces = interfaces;
      setOverlayInterface(interfaces[0], `${item.fileName || "Inventory item"} (computer interface)`);
      return;
    }

    if (!itemCanOpenLargeView(item)) {
      return;
    }

    runtime.overlayInterfaces = [];
    runtime.overlayActiveInterfaceId = "";
    setOverlayImage(item.image || "", item.fileName || "Inventory item");
  }

  function openHotspot(hotspot) {
    const type = normalizeHotspotType(hotspot.type);
    if (type === "inventory") {
      openInventoryHotspot(hotspot);
      return;
    }
    if (type === "computer") {
      openComputerHotspot(hotspot);
      return;
    }
    const closeupImage = String(hotspot.closeupImage || "");
    setOverlayOpen(true);
    hideInventoryPanel();
    runtime.overlayInterfaces = [];
    runtime.overlayActiveInterfaceId = "";
    setOverlayImage(closeupImage, hotspot.closeupFileName || "Close-up view");
  }

  function openInventoryHotspot(hotspot) {
    setOverlayOpen(true);
    showInventoryPanel();
    runtime.overlayInterfaces = [];
    runtime.overlayActiveInterfaceId = "";
    const backgroundImage = String(hotspot.inventoryBackgroundImage || "");
    setOverlayImage(backgroundImage, hotspot.inventoryBackgroundFileName || "Inventory");
    renderInventoryItems(hotspot);
  }

  function openComputerHotspot(hotspot) {
    setOverlayOpen(true);
    hideInventoryPanel();
    const interfaces = getInterfaceEntriesByIds(Array.isArray(hotspot.computerInterfaceImageIds) ? hotspot.computerInterfaceImageIds : []);
    runtime.overlayInterfaces = interfaces;
    if (interfaces.length) {
      setOverlayInterface(interfaces[0], "Computer interface");
      return;
    }
    runtime.overlayActiveInterfaceId = "";
    const fallbackImage = String(hotspot.computerBackgroundImage || "");
    setOverlayImage(fallbackImage, hotspot.computerBackgroundFileName || "Computer interface");
  }

  function setOverlayInterface(entry, messagePrefix) {
    runtime.overlayActiveInterfaceId = String(entry.id);
    const hasTriggerRect = isFiniteRect(entry.triggerRect);
    const message = `${messagePrefix || "Computer interface"}${hasTriggerRect ? " - click highlighted regions to navigate." : ""}`;
    setOverlayImage(entry.image || "", message);
    elements.overlayImage.style.cursor = hasTriggerRect ? "pointer" : "default";
  }

  function setOverlayImage(source, message) {
    elements.overlayImage.style.cursor = "default";
    elements.overlayImage.src = source || "";
    elements.overlayMessage.textContent = message || "";
    if (!source) {
      elements.overlayMessage.textContent = message || "No image assigned.";
    }
  }

  function setOverlayOpen(isOpen) {
    runtime.overlayOpen = Boolean(isOpen);
    elements.overlay.classList.toggle("hidden", !runtime.overlayOpen);
    elements.overlay.setAttribute("aria-hidden", runtime.overlayOpen ? "false" : "true");
    elements.stageCanvas.style.cursor = runtime.overlayOpen ? "default" : elements.stageCanvas.style.cursor;
  }

  function closeOverlay() {
    runtime.overlayInterfaces = [];
    runtime.overlayActiveInterfaceId = "";
    hideInventoryPanel();
    setOverlayOpen(false);
  }

  function showInventoryPanel() {
    elements.inventoryPanel.classList.remove("hidden");
  }

  function hideInventoryPanel() {
    elements.inventoryPanel.classList.add("hidden");
    elements.inventoryItems.innerHTML = "";
  }

  function renderInventoryItems(hotspot) {
    const items = Array.isArray(hotspot.inventoryItems) ? hotspot.inventoryItems.filter(Boolean) : [];
    if (!items.length) {
      elements.inventoryItems.innerHTML = '<p class="overlay-message">No inventory items assigned.</p>';
      return;
    }
    const hotspotId = String(hotspot.id || "");
    elements.inventoryItems.innerHTML = items
      .map((item) => {
        const itemId = String(item.id || "");
        const itemName = escapeHtml(item.fileName || "Inventory item");
        const itemImage = escapeHtml(item.image || "");
        const interfaceIds = Array.isArray(item.computerInterfaceImageIds) ? item.computerInterfaceImageIds : [];
        const hasInterfaceImages = getInterfaceEntriesByIds(interfaceIds).length > 0;
        const canOpenLargeView = itemCanOpenLargeView(item);
        const isInteractive = hasInterfaceImages || canOpenLargeView;
        const disabledAttribute = isInteractive ? "" : " disabled";
        const computerBadge = item.isComputerInterface
          ? '<div class="inventory-item-badge">Computer Interface</div>'
          : "";
        const largeViewBadge = canOpenLargeView
          ? '<div class="inventory-item-badge inventory-item-badge-large">Large View</div>'
          : "";
        return (
          `<button type="button" class="inventory-item" data-hotspot-id="${escapeHtml(hotspotId)}" data-item-id="${escapeHtml(itemId)}"${disabledAttribute}>` +
          `<img src="${itemImage}" alt="${itemName}">` +
          `<div><div class="inventory-item-name">${itemName}</div>${computerBadge}${largeViewBadge}</div>` +
          "</button>"
        );
      })
      .join("");
  }

  function getInterfaceEntriesByIds(ids) {
    return ids
      .map((id) => interfaceImageById.get(String(id)))
      .filter((entry) => Boolean(entry && entry.image));
  }

  function getCurrentHotspotById(hotspotId) {
    const evidence = getCurrentEvidence();
    if (!evidence || !Array.isArray(evidence.hotspots)) {
      return null;
    }
    return evidence.hotspots.find((entry) => entry && String(entry.id) === hotspotId) || null;
  }

  function syncHud() {
    const evidence = getCurrentEvidence();
    const levelName = runtime.level && runtime.level.name ? runtime.level.name : "Untitled Level";
    elements.levelTitle.textContent = levelName;
    if (!evidence) {
      elements.evidenceTitle.textContent = "No evidence available";
    } else {
      const evidenceEntries = getLevelEvidence(runtime.level);
      const evidenceNumber = runtime.evidenceIndex + 1;
      const evidenceName = evidence.name ? String(evidence.name) : `Evidence ${evidenceNumber}`;
      elements.evidenceTitle.textContent = `${evidenceName} (${evidenceNumber}/${evidenceEntries.length})`;
    }

    const evidenceCount = getLevelEvidence(runtime.level).length;
    const disableNav = evidenceCount <= 1;
    elements.prevEvidenceBtn.disabled = disableNav;
    elements.nextEvidenceBtn.disabled = disableNav;
  }

  function queueDraw() {
    if (frameRequestId) {
      return;
    }
    frameRequestId = window.requestAnimationFrame(() => {
      frameRequestId = 0;
      drawStage();
    });
  }

  function getStageBitmapImageId(image) {
    if (!image || typeof image !== "object") {
      return 0;
    }
    const existingId = stageBitmapImageIds.get(image);
    if (existingId) {
      return existingId;
    }
    const nextId = stageBitmapNextImageId;
    stageBitmapNextImageId += 1;
    stageBitmapImageIds.set(image, nextId);
    return nextId;
  }

  function getStageBitmap(image, targetWidthPx, targetHeightPx) {
    if (!image || !image.naturalWidth || !image.naturalHeight) {
      return null;
    }
    const sourceWidth = Math.max(1, Number(image.naturalWidth || image.width || 1));
    const sourceHeight = Math.max(1, Number(image.naturalHeight || image.height || 1));
    const targetWidth = Math.max(1, Math.round(Number(targetWidthPx) || 1));
    const targetHeight = Math.max(1, Math.round(Number(targetHeightPx) || 1));
    if (sourceWidth === targetWidth && sourceHeight === targetHeight) {
      return image;
    }
    const imageId = getStageBitmapImageId(image);
    if (!imageId) {
      return image;
    }
    const cacheKey = `${imageId}:${targetWidth}x${targetHeight}`;
    if (stageBitmapCache.has(cacheKey)) {
      const cached = stageBitmapCache.get(cacheKey);
      stageBitmapCache.delete(cacheKey);
      stageBitmapCache.set(cacheKey, cached);
      return cached;
    }

    let workingSource = image;
    let workingWidth = sourceWidth;
    let workingHeight = sourceHeight;
    if (targetWidth < sourceWidth || targetHeight < sourceHeight) {
      while (workingWidth > targetWidth * 2 || workingHeight > targetHeight * 2) {
        const nextWidth = Math.max(targetWidth, Math.round(workingWidth * 0.5));
        const nextHeight = Math.max(targetHeight, Math.round(workingHeight * 0.5));
        if (nextWidth === workingWidth && nextHeight === workingHeight) {
          break;
        }
        const stepCanvas = document.createElement("canvas");
        stepCanvas.width = nextWidth;
        stepCanvas.height = nextHeight;
        const stepCtx = stepCanvas.getContext("2d");
        if (!stepCtx) {
          break;
        }
        stepCtx.imageSmoothingEnabled = true;
        stepCtx.imageSmoothingQuality = "high";
        stepCtx.drawImage(workingSource, 0, 0, workingWidth, workingHeight, 0, 0, nextWidth, nextHeight);
        workingSource = stepCanvas;
        workingWidth = nextWidth;
        workingHeight = nextHeight;
      }
    }

    const finalCanvas = document.createElement("canvas");
    finalCanvas.width = targetWidth;
    finalCanvas.height = targetHeight;
    const finalCtx = finalCanvas.getContext("2d");
    if (!finalCtx) {
      return image;
    }
    finalCtx.imageSmoothingEnabled = true;
    finalCtx.imageSmoothingQuality = "high";
    finalCtx.drawImage(workingSource, 0, 0, workingWidth, workingHeight, 0, 0, targetWidth, targetHeight);
    stageBitmapCache.set(cacheKey, finalCanvas);
    while (stageBitmapCache.size > STAGE_BITMAP_CACHE_MAX) {
      const oldestKey = stageBitmapCache.keys().next().value;
      if (!oldestKey) {
        break;
      }
      stageBitmapCache.delete(oldestKey);
    }
    return finalCanvas;
  }

  function drawStageImageAtRect(context, image, rect) {
    if (!context || !image || !rect) {
      return;
    }
    const drawRect = {
      x: Number(rect.x) || 0,
      y: Number(rect.y) || 0,
      width: Math.max(1, Number(rect.width) || 1),
      height: Math.max(1, Number(rect.height) || 1),
    };
    const drawSource = getStageBitmap(image, drawRect.width, drawRect.height) || image;
    context.save();
    if (drawSource !== image) {
      context.imageSmoothingEnabled = false;
    } else {
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
    }
    context.drawImage(drawSource, drawRect.x, drawRect.y, drawRect.width, drawRect.height);
    context.restore();
  }

  function drawStage() {
    const dpr = Math.max(1, Number(window.devicePixelRatio) || 1);
    const canvasWidth = Math.max(1, Math.floor(elements.stageCanvas.clientWidth * dpr));
    const canvasHeight = Math.max(1, Math.floor(elements.stageCanvas.clientHeight * dpr));
    if (elements.stageCanvas.width !== canvasWidth || elements.stageCanvas.height !== canvasHeight) {
      elements.stageCanvas.width = canvasWidth;
      elements.stageCanvas.height = canvasHeight;
    }
    stageCtx.setTransform(1, 0, 0, 1, 0, 0);
    stageCtx.imageSmoothingEnabled = true;
    stageCtx.imageSmoothingQuality = "high";
    stageCtx.clearRect(0, 0, canvasWidth, canvasHeight);
    stageCtx.fillStyle = "#000";
    stageCtx.fillRect(0, 0, canvasWidth, canvasHeight);

    const evidence = getCurrentEvidence();
    if (!evidence || !evidence.sourceImage) {
      drawCenteredText("No evidence image assigned.");
      return;
    }

    const evidenceImage = getCachedImage(evidence.sourceImage);
    if (!evidenceImage || !evidenceImage.complete || !evidenceImage.naturalWidth || !evidenceImage.naturalHeight) {
      drawCenteredText("Loading evidence image...");
      return;
    }

    const drawRect = fitRectInside(
      evidenceImage.naturalWidth,
      evidenceImage.naturalHeight,
      canvasWidth,
      canvasHeight
    );

    drawStageImageAtRect(stageCtx, evidenceImage, drawRect);
    stageHitRegions.length = 0;

    const hotspots = Array.isArray(evidence.hotspots) ? evidence.hotspots.filter(Boolean) : [];
    hotspots.forEach((hotspot) => {
      const centerX = drawRect.x + Number(hotspot.x || 0) * drawRect.scale;
      const centerY = drawRect.y + Number(hotspot.y || 0) * drawRect.scale;
      const radius = Math.max(4, Number(hotspot.radius || 0) * drawRect.scale);
      const type = normalizeHotspotType(hotspot.type);
      const color =
        type === "computer" ? "#5db7ff" : type === "inventory" ? "#4de0bc" : "#ffb66c";
      const hovered = String(hotspot.id || "") === hoveredHotspotId;

      stageCtx.beginPath();
      stageCtx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      stageCtx.fillStyle = hovered ? "rgba(255, 255, 255, 0.12)" : "rgba(12, 20, 27, 0.08)";
      stageCtx.fill();
      stageCtx.lineWidth = hovered ? 3 : 2;
      stageCtx.strokeStyle = hovered ? "#ffffff" : color;
      stageCtx.stroke();

      stageHitRegions.push({
        hotspotId: String(hotspot.id || ""),
        hotspot,
        x: centerX,
        y: centerY,
        radius,
      });
    });
  }

  function findHitRegion(point) {
    for (let index = stageHitRegions.length - 1; index >= 0; index -= 1) {
      const region = stageHitRegions[index];
      const dx = point.x - region.x;
      const dy = point.y - region.y;
      if (dx * dx + dy * dy <= region.radius * region.radius) {
        return region;
      }
    }
    return null;
  }

  function drawCenteredText(message) {
    stageCtx.fillStyle = "#dbe8f5";
    stageCtx.font = "18px Segoe UI";
    stageCtx.textAlign = "center";
    stageCtx.textBaseline = "middle";
    stageCtx.fillText(message, elements.stageCanvas.width / 2, elements.stageCanvas.height / 2);
  }

  function getCachedImage(source) {
    if (!source) {
      return null;
    }
    const key = String(source);
    const cached = imageCache.get(key);
    if (cached) {
      return cached;
    }
    const image = new Image();
    image.onload = queueDraw;
    image.onerror = queueDraw;
    image.src = key;
    imageCache.set(key, image);
    return image;
  }

  function getCurrentEvidence() {
    const evidenceEntries = getLevelEvidence(runtime.level);
    if (!evidenceEntries.length) {
      return null;
    }
    if (runtime.evidenceIndex < 0 || runtime.evidenceIndex >= evidenceEntries.length) {
      runtime.evidenceIndex = 0;
    }
    return evidenceEntries[runtime.evidenceIndex];
  }

  function getLevelEvidence(level) {
    return Array.isArray(level && level.evidence) ? level.evidence.filter(Boolean) : [];
  }
})();

function chooseLevel(levels, startLevelId, selectedLevelId) {
  const wantedStartId = typeof startLevelId === "string" ? startLevelId : "";
  const wantedSelectedId = typeof selectedLevelId === "string" ? selectedLevelId : "";
  if (wantedStartId) {
    const explicit = levels.find((entry) => entry && String(entry.id) === wantedStartId);
    if (explicit) {
      return explicit;
    }
  }
  if (wantedSelectedId) {
    const selected = levels.find((entry) => entry && String(entry.id) === wantedSelectedId);
    if (selected) {
      return selected;
    }
  }
  return levels[0];
}

function findEvidenceIndexById(level, evidenceId) {
  if (!level || !Array.isArray(level.evidence) || !evidenceId) {
    return -1;
  }
  return level.evidence.findIndex((entry) => entry && String(entry.id) === evidenceId);
}

function fitRectInside(sourceWidth, sourceHeight, maxWidth, maxHeight) {
  const safeSourceWidth = Math.max(1, Number(sourceWidth) || 1);
  const safeSourceHeight = Math.max(1, Number(sourceHeight) || 1);
  const scale = Math.min(maxWidth / safeSourceWidth, maxHeight / safeSourceHeight);
  const width = safeSourceWidth * scale;
  const height = safeSourceHeight * scale;
  return {
    x: (maxWidth - width) / 2,
    y: (maxHeight - height) / 2,
    width,
    height,
    scale,
  };
}

function getCanvasPoint(event, canvasElement) {
  const rect = canvasElement.getBoundingClientRect();
  const scaleX = rect.width ? canvasElement.width / rect.width : 1;
  const scaleY = rect.height ? canvasElement.height / rect.height : 1;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function mapOverlayPointerToImageSpace(event, imageElement) {
  const rect = imageElement.getBoundingClientRect();
  const naturalWidth = imageElement.naturalWidth || 0;
  const naturalHeight = imageElement.naturalHeight || 0;
  if (!rect.width || !rect.height || !naturalWidth || !naturalHeight) {
    return null;
  }

  const imageAspect = naturalWidth / naturalHeight;
  const boxAspect = rect.width / rect.height;
  let renderedWidth = rect.width;
  let renderedHeight = rect.height;
  let offsetX = 0;
  let offsetY = 0;
  if (imageAspect > boxAspect) {
    renderedHeight = rect.width / imageAspect;
    offsetY = (rect.height - renderedHeight) / 2;
  } else {
    renderedWidth = rect.height * imageAspect;
    offsetX = (rect.width - renderedWidth) / 2;
  }

  const localX = event.clientX - rect.left - offsetX;
  const localY = event.clientY - rect.top - offsetY;
  if (localX < 0 || localY < 0 || localX > renderedWidth || localY > renderedHeight) {
    return null;
  }
  return {
    x: (localX / renderedWidth) * naturalWidth,
    y: (localY / renderedHeight) * naturalHeight,
  };
}

function normalizeRuntimeConfig(rawConfig) {
  if (!rawConfig || typeof rawConfig !== "object") {
    return { startLevelId: "" };
  }
  return {
    startLevelId: typeof rawConfig.startLevelId === "string" ? rawConfig.startLevelId : "",
  };
}

function normalizePublishedState(rawState) {
  if (!rawState || typeof rawState !== "object") {
    return { levels: [], interfaceImageLibrary: [], selectedLevelId: "", selectedEvidenceId: "" };
  }
  return {
    levels: Array.isArray(rawState.levels) ? rawState.levels : [],
    interfaceImageLibrary: Array.isArray(rawState.interfaceImageLibrary) ? rawState.interfaceImageLibrary : [],
    selectedLevelId: typeof rawState.selectedLevelId === "string" ? rawState.selectedLevelId : "",
    selectedEvidenceId: typeof rawState.selectedEvidenceId === "string" ? rawState.selectedEvidenceId : "",
  };
}

function normalizeHotspotType(rawType) {
  const normalized = String(rawType || "").toLowerCase();
  if (normalized === "inventory" || normalized === "computer") {
    return normalized;
  }
  return "closeup";
}

function isFiniteRect(rect) {
  if (!rect || typeof rect !== "object") {
    return false;
  }
  const x = Number(rect.x);
  const y = Number(rect.y);
  const width = Number(rect.width);
  const height = Number(rect.height);
  return Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0;
}

function itemCanOpenLargeView(item) {
  if (!item || typeof item !== "object") {
    return false;
  }
  return Boolean(item.allowLargeView || item.canViewLargeImage || item.canViewLargerImage);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderFatal(message) {
  document.body.innerHTML =
    '<main style="display:grid;place-items:center;width:100%;height:100%;font-family:Segoe UI,Tahoma,sans-serif;background:#030508;color:#f0f3f7;">' +
    `<section style="max-width:680px;padding:1rem 1.25rem;border:1px solid #2b3c49;border-radius:12px;background:#0d141b;"><h1 style="margin:0 0 .5rem;font-size:1.1rem;">Runtime Error</h1><p style="margin:0;color:#b7c8d6;">${escapeHtml(
      message
    )}</p></section></main>`;
}

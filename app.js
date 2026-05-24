"use strict";

const STORAGE_KEY = "deduction_editor_state_v1";
const RUNTIME_PROGRESS_STORAGE_KEY = "deduction_runtime_progress_v1";
const DB_NAME = "deduction_editor_db";
const DB_VERSION = 1;
const DB_STORE_NAME = "key_value";
const DB_STATE_KEY = "editor_state_v1";
const RUNTIME_DEFAULT_PREVIEW_SIZE = "1920x1080";
const DEFAULT_GAME_TITLE = "Deduction Game";
const RUNTIME_CONFIG = normalizeRuntimeConfig(window.__DGE_RUNTIME_CONFIG__);
const IS_RUNTIME_MODE = Boolean(RUNTIME_CONFIG.enabled);
const MIN_RADIUS = 8;
const MAX_RADIUS = 600;
const DEFAULT_RADIUS_FACTOR = 0.08;
const RESIZE_HANDLE_SIZE = 8;
const DELETE_HANDLE_SIZE = 10;
const EDIT_HANDLE_SIZE = 10;
const HOTSPOT_TYPE_CLOSEUP = "closeup";
const HOTSPOT_TYPE_INVENTORY = "inventory";
const HOTSPOT_TYPE_COMPUTER = "computer";
const ANSWER_SHEET_DRAW_MODE_SLOT = "slot";
const ANSWER_SHEET_DRAW_MODE_TOKEN = "token";
const ANSWER_SHEET_DRAW_MODE_CHECKBOX = "checkbox";
const ANSWER_SHEET_DRAW_MODE_LABEL = "label";
const ANSWER_SHEET_DRAW_MODE_GROUPBOX = "groupbox";
const ANSWER_SHEET_DRAW_MODE_NONE = "none";
const ANSWER_SHEET_ITEM_TYPE_IMAGE = "image";
const ANSWER_SHEET_DEFAULT_WIDTH = 60;
const ANSWER_SHEET_DEFAULT_HEIGHT = 40;
const ANSWER_SHEET_MIN_DIMENSION = 8;
const ANSWER_SHEET_MAX_DIMENSION = 4096;
const ANSWER_SHEET_GRID_SNAP = 1;
const ANSWER_SHEET_NEW_ITEM_DEFAULT_WIDTH_UNITS = 5;
const ANSWER_SHEET_NEW_ITEM_DEFAULT_HEIGHT_UNITS = 1;
const ANSWER_SHEET_MIN_ZOOM = 1;
const ANSWER_SHEET_MAX_ZOOM = 8;
const ANSWER_SHEET_VIEW_PADDING = 20;
const ANSWER_SHEET_RESIZE_HANDLE_HALF = 5;
const ANSWER_SHEET_DELETE_HANDLE_RADIUS = 10;
const ANSWER_SHEET_GROUPBOX_DEFAULT_WIDTH_UNITS = 12;
const ANSWER_SHEET_GROUPBOX_DEFAULT_HEIGHT_UNITS = 8;
const ANSWER_SHEET_GROUPBOX_SELECT_ICON_MAX_UNITS = 3;
const ANSWER_SHEET_GROUPBOX_SELECT_ICON_SCALE = 0.5;
const ANSWER_SHEET_GROUPBOX_LABEL_EDGE_GAP_OVERHANG = 8;
const ANSWER_SHEET_GROUPBOX_LABEL_LEFT_PADDING = 14;
const ANSWER_SHEET_SLOT_COLOR = "rgba(30, 107, 117, 0.95)";
const ANSWER_SHEET_SLOT_FILL = "rgba(30, 107, 117, 0.20)";
const ANSWER_SHEET_TEST_SLOT_OUTLINE_DEFAULT_COLOR = "#1e6b75";
const ANSWER_SHEET_TOKEN_COLOR = "rgba(179, 79, 50, 0.96)";
const ANSWER_SHEET_TOKEN_FILL = "rgba(179, 79, 50, 0.20)";
const ANSWER_SHEET_CHECKBOX_COLOR = "rgba(58, 71, 87, 0.96)";
const ANSWER_SHEET_CHECKBOX_FILL = "rgba(58, 71, 87, 0.10)";
const ANSWER_SHEET_TEST_CHECKBOX_OUTLINE_DEFAULT_COLOR = "#3a4757";
const ANSWER_SHEET_CHECKBOX_CHECK_COLOR = "rgba(34, 56, 79, 0.98)";
const ANSWER_SHEET_TEST_TOKEN_HOVER_VALUE_BOOST = 0.32;
const ANSWER_SHEET_TEST_SLOT_CHECKBOX_HOVER_VALUE_BOOST = 0.55;
const ANSWER_SHEET_LABEL_COLOR = "rgba(69, 95, 127, 0.96)";
const ANSWER_SHEET_LABEL_FILL = "rgba(69, 95, 127, 0.20)";
const ANSWER_SHEET_GROUPBOX_COLOR = "rgba(24, 52, 79, 0.95)";
const ANSWER_SHEET_GROUPBOX_FILL = "rgba(24, 52, 79, 0.06)";
const ANSWER_SHEET_IMAGE_COLOR = "rgba(31, 42, 46, 0.92)";
const ANSWER_SHEET_IMAGE_PLACEHOLDER_FILL = "rgba(255, 255, 255, 0.88)";
const ANSWER_SHEET_SELECTION_OUTLINE = "rgba(255, 255, 255, 0.98)";
const ANSWER_SHEET_TEST_RESULT_CORRECT_COLOR = "#22ff66";
const ANSWER_SHEET_TEST_RESULT_WRONG_COLOR = "#ff2a2a";
const ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_PULSE_PERIOD_MS = 420;
const ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_PRIMARY_LAP_MS = 240;
const ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_SECONDARY_LAP_MS = 330;
const ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_SPARK_LAP_MS = 160;
const ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_GLOW_BLUR_UNITS = 9.4;
const ANSWER_SHEET_RUNTIME_COMPLETION_HOLD_INPUT_DEBOUNCE_MS = 120;
const ANSWER_SHEET_RUNTIME_COMPLETION_HOLD_CINEMATIC_DURATION_MS = 1200;
const ANSWER_SHEET_RUNTIME_COMPLETION_HOLD_OUTER_FADE_MAX_ALPHA = 1;
const ANSWER_SHEET_MASK_ALPHA_MIN = 24;
const ANSWER_SHEET_MASK_BLACK_MAX = 42;
const ANSWER_SHEET_MASK_WHITE_MIN = 213;
const ANSWER_SHEET_MASK_MIN_COMPONENT_PIXELS = 12;
const ANSWER_SHEET_MASK_MIN_COMPONENT_EDGE = 3;
const ANSWER_SHEET_MASK_MAX_COMPONENT_RATIO = 0.68;
const ANSWER_SHEET_MASK_RECT_EXPAND = 0;
const ANSWER_SHEET_TEXT_DEFAULT_FAMILY = '"VT323", monospace';
const ANSWER_SHEET_TEXT_DEFAULT_SIZE = 22;
const ANSWER_SHEET_TEXT_DEFAULT_WEIGHT = "600";
const ANSWER_SHEET_TEXT_DEFAULT_ALIGN = "center";
const ANSWER_SHEET_TEXT_DEFAULT_COLOR = "#1f2a2e";
const ANSWER_SHEET_TEXT_GLOW_RADIUS_MIN = 0;
const ANSWER_SHEET_TEXT_GLOW_RADIUS_MAX = 40;
const ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT = 0;
const ANSWER_SHEET_TEXT_GLOW_OPACITY_MIN = 0;
const ANSWER_SHEET_TEXT_GLOW_OPACITY_MAX = 100;
const ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT = 100;
const ANSWER_SHEET_TEXT_MIN_SIZE = 8;
const ANSWER_SHEET_TEXT_MAX_SIZE = 180;
const ANSWER_SHEET_FONT_OPTIONS = [
  { value: '"VT323", monospace', label: "VT323" },
  { value: '"Space Grotesk", sans-serif', label: "Space Grotesk" },
  { value: '"IBM Plex Mono", monospace', label: "IBM Plex Mono" },
  { value: '"Trebuchet MS", sans-serif', label: "Trebuchet MS" },
  { value: '"Times New Roman", serif', label: "Times New Roman" },
  { value: '"Courier New", monospace', label: "Courier New" },
];
const ANSWER_SHEET_FONT_OPTION_VALUES = new Set(ANSWER_SHEET_FONT_OPTIONS.map((option) => option.value));
const ANSWER_SHEET_FONT_WEIGHT_OPTIONS = ["400", "500", "600", "700", "800"];
const ANSWER_SHEET_TEXT_ALIGN_OPTIONS = ["left", "center", "right"];
const ANSWER_SHEET_TOKEN_TEXT_MAX_LENGTH = 300;
const HOTSPOT_TYPE_LABELS = {
  [HOTSPOT_TYPE_CLOSEUP]: "Close-up View",
  [HOTSPOT_TYPE_INVENTORY]: "Character Inventory",
  [HOTSPOT_TYPE_COMPUTER]: "Computer Interface",
};
const HOTSPOT_TYPE_HINTS = {
  [HOTSPOT_TYPE_CLOSEUP]: "Opens a close-up image of an object or clue.",
  [HOTSPOT_TYPE_INVENTORY]:
    "Opens a character inventory screen. Assign saved inventory images below, then choose which items allow larger viewing and which act as computer interfaces.",
  [HOTSPOT_TYPE_COMPUTER]:
    "Opens a computer UI image (screen, desktop, terminal, etc.). Assign saved computer use images. Trigger rectangles are managed in the Computer Use Images panel.",
};
const HOTSPOT_BACKGROUND_FIELDS = {
  [HOTSPOT_TYPE_CLOSEUP]: {
    imageKey: "closeupImage",
    fileNameKey: "closeupFileName",
    label: "Close-up background image",
  },
  [HOTSPOT_TYPE_INVENTORY]: {
    imageKey: "inventoryBackgroundImage",
    fileNameKey: "inventoryBackgroundFileName",
    label: "Inventory background image",
  },
  [HOTSPOT_TYPE_COMPUTER]: {
    imageKey: "computerBackgroundImage",
    fileNameKey: "computerBackgroundFileName",
    label: "Computer interface background image",
  },
};
const LEVEL_PREVIEW_SIZE_PRESETS = [
  { value: "1536x864", width: 1536, height: 864 },
  { value: "1280x1200", width: 1280, height: 1200 },
  { value: "1920x1080", width: 1920, height: 1080 },
  { value: "2560x1440", width: 2560, height: 1440 },
  { value: "3440x1440", width: 3440, height: 1440 },
];
const LEVEL_PREVIEW_SIZE_PRESET_MAP = new Map(
  LEVEL_PREVIEW_SIZE_PRESETS.map((preset) => [preset.value, preset])
);
const LEVEL_PREVIEW_EVIDENCE_COLUMNS = 3;
const LEVEL_PREVIEW_SIX_EVIDENCE_COLUMNS = 3;
const LEVEL_PREVIEW_EVIDENCE_THUMB_HOVER_SCALE = 1.02;
const LEVEL_PREVIEW_STAGE_LABEL_COLOR = "#69ffd7";
const LEVEL_PREVIEW_BOXING_COLOR = "#2a2a2a";
const LEVEL_PREVIEW_GAME_NATIVE_WIDTH = 1920;
const LEVEL_PREVIEW_GAME_NATIVE_HEIGHT = 1080;
const LEVEL_PREVIEW_STAGE_TEXT_SHADOW_1 = "rgba(129, 255, 224, 0.72)";
const LEVEL_PREVIEW_STAGE_TEXT_SHADOW_2 = "rgba(84, 247, 219, 0.5)";
const LEVEL_PREVIEW_STAGE_TEXT_SHADOW_3 = "rgba(52, 206, 186, 0.3)";
const SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_X = 1023;
const SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_Y = 432;
const SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_WIDTH = 300;
const SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_HEIGHT = 30;
const SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_WIDTH = 42;
const SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_HEIGHT = 42;
const SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_CANONICAL_X = 921;
const SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_CANONICAL_Y = 554;
const SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_FALLBACK_CANONICAL_WIDTH = 44;
const SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_FALLBACK_CANONICAL_HEIGHT = 44;
const SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_X = 730;
const SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_Y = 801;
const SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_WIDTH = 463;
const SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_HEIGHT = 87;
const EVIDENCE_PREVIEW_MEDIA_CANONICAL_X = 235;
const EVIDENCE_PREVIEW_MEDIA_CANONICAL_Y = 29;
const EVIDENCE_PREVIEW_MEDIA_CANONICAL_WIDTH = 1655;
const EVIDENCE_PREVIEW_MEDIA_CANONICAL_HEIGHT = 1021;
const INVENTORY_PREVIEW_SURFACE_CANONICAL_X = EVIDENCE_PREVIEW_MEDIA_CANONICAL_X;
const INVENTORY_PREVIEW_SURFACE_CANONICAL_Y = EVIDENCE_PREVIEW_MEDIA_CANONICAL_Y;
const INVENTORY_PREVIEW_SURFACE_CANONICAL_WIDTH = EVIDENCE_PREVIEW_MEDIA_CANONICAL_WIDTH;
const INVENTORY_PREVIEW_SURFACE_CANONICAL_HEIGHT = EVIDENCE_PREVIEW_MEDIA_CANONICAL_HEIGHT;
const LEVEL_PREVIEW_INVENTORY_OVERLAY_OPEN_DURATION_MS = 320;
const LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE = 0.14;
const LEVEL_PREVIEW_INVENTORY_OVERLAY_BACK_OVERSHOOT = 1.15;
const LEVEL_PREVIEW_INVENTORY_OVERLAY_POSITION_SETTLE_PORTION = 0.72;
const LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_SIZE = 42;
const LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_X = 2;
const LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_Y = 2;
const LEVEL_PREVIEW_TEXT_BITMAP_CACHE_MAX = 256;
const LEVEL_PREVIEW_HOTSPOT_PARTICLE_BASE_COUNT = 18;
const LEVEL_PREVIEW_HOTSPOT_PARTICLE_PER_RADIUS = 0.58;
const LEVEL_PREVIEW_HOTSPOT_PARTICLE_HOVER_BONUS = 7;
const LEVEL_PREVIEW_HOTSPOT_PARTICLE_MIN_SIZE = 1.05;
const LEVEL_PREVIEW_HOTSPOT_PARTICLE_MAX_SIZE = 4.6;
const LEVEL_PREVIEW_HOTSPOT_PARTICLE_EDGE_PADDING = 0.8;
const ANSWER_SHEET_CANONICAL_BITMAP_MAX_WIDTH = 1658;
const ANSWER_SHEET_CANONICAL_BITMAP_MAX_HEIGHT = 1024;
const ANSWER_SHEET_RESULTS_BUTTON_HOLD_DURATION_MS = 1000;
const LEVEL_PREVIEW_HINT_NEXT_BUTTON_HOLD_DURATION_MS = ANSWER_SHEET_RESULTS_BUTTON_HOLD_DURATION_MS * 4;
const ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_WIDTH = 170;
const ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_HEIGHT = 170;
const ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_MARGIN = 10;
const LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_WIDTH = ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_WIDTH;
const LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_HEIGHT = ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_HEIGHT;
const LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_INSET_X = 5;
const LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_INSET_Y = 5;
const LEVEL_PREVIEW_STAGE_SECTION_ORDER = ["evidence", "answers", "settings"];
const LEVEL_PREVIEW_STAGE_SECTION_LABELS = {
  evidence: "Evidence",
  answers: "Answer Sheet",
  settings: "Settings",
};
const LEVEL_PREVIEW_STAGE_SECTION_IMAGE_KEYWORDS = {
  evidence: ["evidence", "photo", "photos"],
  answers: ["answer sheet", "answers", "answer", "sheet"],
  settings: ["settings", "setting", "config", "configuration"],
};
const LEVEL_PREVIEW_INVENTORY_SLOT_COUNT = 5;
const LEVEL_PREVIEW_INVENTORY_INTERFACE_LERP_TO_SURFACE = 0.66;
const LEVEL_PREVIEW_INVENTORY_LARGE_VIEW_ANIMATION_ID = "__inventory_large_view__";
const GUI_TITLE_SCREEN_SLOT_KEY = "titleBackground";
const GUI_TITLE_SCREEN_SECTION_ID = "title";
const GUI_QUIT_WINDOW_SLOT_KEY = "quitWindow";
const GUI_MEDAL_CABINET_SLOT_KEY = "medalCabinetFrames";
const GUI_DEMO_MEDAL_CABINET_SLOT_KEY = "demoMedalCabinetFrames";
const GUI_VIEW_MEDALS_BUTTON_SLOT_KEY = "viewMedalsButton";
const RUNTIME_FRONT_FLOW_PHASE_TITLE = "title";
const RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT = "level-select";
const RUNTIME_FRONT_FLOW_PHASE_GAME = "game";
const RUNTIME_LEVEL_SELECT_UNLOCK_CHEAT_CODE = "007";
const RUNTIME_LEVEL_SELECT_CARD_HEIGHT_SCALE = 0.8;
const RUNTIME_LEVEL_SELECT_CAROUSEL_GAP_CANONICAL = 29.4;
const RUNTIME_LEVEL_SELECT_CAROUSEL_MIN_SCALE = 0.66;
const RUNTIME_LEVEL_SELECT_CAROUSEL_SIDE_SCALE = 0.78;
const RUNTIME_LEVEL_SELECT_CAROUSEL_ANIMATION_LERP = 0.22;
const RUNTIME_LEVEL_SELECT_CAROUSEL_WHEEL_THROTTLE_MS = 120;
const RUNTIME_LEVEL_SELECT_CAROUSEL_SETTLE_EPSILON = 0.0015;
const RUNTIME_LEVEL_SELECT_CAROUSEL_QUALITY_ENDPOINT_EPSILON = 0.004;
const RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_CANONICAL_X = 24;
const RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_CANONICAL_Y = 24;
const RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_FALLBACK_CANONICAL_WIDTH = 280;
const RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_FALLBACK_CANONICAL_HEIGHT = 88;
const LEVEL_PREVIEW_FRONT_FLOW_BITMAP_CACHE_MAX = 96;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_ENABLED = false;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_CONTRAST = 1.06;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_SATURATION = 1.08;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_BRIGHTNESS = 0.99;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_ENABLED = false;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_BLACK_POINT = 0.018;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_GAMMA = 1.05;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_SATURATION = 1.18;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_CONTRAST = 1.08;
const LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_GAIN = 1;
const LEVEL_PREVIEW_FRONT_FLOW_SHARPEN_ENABLED = true;
const LEVEL_PREVIEW_FRONT_FLOW_SHARPEN_AMOUNT = 0.58;
const LEVEL_PREVIEW_IMAGE_RESAMPLE_DEFAULT = true;
const LEVEL_PREVIEW_IMAGE_RESAMPLE_COLOR_TUNE_DEFAULT = false;
const LEVEL_PREVIEW_IMAGE_RESAMPLE_SHARPEN_DEFAULT = false;
const RUNTIME_MEDALS_OVERLAY_CANONICAL_RECT = Object.freeze({ x: 269, y: 151, width: 1382, height: 778 });
const RUNTIME_MEDALS_OVERLAY_BACKDROP_ALPHA = 0.62;
const RUNTIME_MEDALS_OVERLAY_SLIDE_IN_DURATION_MS = 420;
const RUNTIME_MEDALS_OVERLAY_SLIDE_IN_OVERSHOOT = 1.08;
const LEVEL_PREVIEW_QUIT_WINDOW_YES_BUTTON_RECT = Object.freeze({ x: 162, y: 203, width: 114, height: 72 });
const LEVEL_PREVIEW_QUIT_WINDOW_NO_BUTTON_RECT = Object.freeze({ x: 427, y: 203, width: 114, height: 72 });
const LEVEL_PREVIEW_QUIT_WINDOW_BACKDROP_BLUR_PX = 4;
const LEVEL_PREVIEW_QUIT_WINDOW_BACKDROP_DARKEN_ALPHA = 0.42;
const GUI_BACKGROUND_RECT_MODAL_DEFAULT_TITLE = "GUI Background Click Rectangle";
const GUI_IMAGE_SLOT_DEFINITIONS = [
  { key: "checkmark", label: "Checkbox checkmark", kind: "asset" },
  { key: "sliderFill", label: "Slider fill", kind: "asset" },
  { key: "sliderHandle", label: "Slider handle", kind: "asset" },
  { key: "closeButton", label: "Close button", kind: "asset" },
  { key: GUI_QUIT_WINDOW_SLOT_KEY, label: "Quit window", kind: "asset" },
  { key: GUI_MEDAL_CABINET_SLOT_KEY, label: "Medals", kind: "asset" },
  { key: GUI_DEMO_MEDAL_CABINET_SLOT_KEY, label: "Demo Medals", kind: "asset" },
  { key: GUI_VIEW_MEDALS_BUTTON_SLOT_KEY, label: "View Medals Button", kind: "asset" },
  { key: "hintsButtonIdle", label: "Hints (idle)", kind: "asset" },
  { key: "hintsButtonPressed", label: "Hints (pressed)", kind: "asset" },
  { key: "checkAnswersFillIdleFrames", label: "New Hint (idle)", kind: "asset" },
  { key: "checkAnswersFillPressedFrames", label: "New Hint (pressed)", kind: "asset" },
  { key: "cursorDefault", label: "Mouse cursor (default)", kind: "asset" },
  { key: "cursorPointer", label: "Mouse cursor (clickable)", kind: "asset" },
  { key: "cursorGrabbing", label: "Mouse cursor (grabbing)", kind: "asset" },
  {
    key: GUI_TITLE_SCREEN_SLOT_KEY,
    label: "Title screen",
    kind: "background",
    sectionId: GUI_TITLE_SCREEN_SECTION_ID,
  },
  { key: "settingsBackground", label: "Settings background", kind: "background", sectionId: "settings" },
  { key: "evidenceBackground", label: "Evidence background", kind: "background", sectionId: "evidence" },
  { key: "answersBackground", label: "Answers background", kind: "background", sectionId: "answers" },
  { key: "inventoryBackground", label: "Inventory background", kind: "background", sectionId: "inventory" },
];
const GUI_IMAGE_SLOT_DEFINITION_MAP = new Map(GUI_IMAGE_SLOT_DEFINITIONS.map((definition) => [definition.key, definition]));
const SETTINGS_GUI_ASSET_SLOT_ORDER = [
  "sliderFill",
  "sliderHandle",
  "checkmark",
  "closeButton",
  GUI_QUIT_WINDOW_SLOT_KEY,
  GUI_MEDAL_CABINET_SLOT_KEY,
  GUI_DEMO_MEDAL_CABINET_SLOT_KEY,
  GUI_VIEW_MEDALS_BUTTON_SLOT_KEY,
  "hintsButtonIdle",
  "hintsButtonPressed",
  "checkAnswersFillIdleFrames",
  "checkAnswersFillPressedFrames",
  "cursorDefault",
  "cursorPointer",
  "cursorGrabbing",
];
const SETTINGS_GUI_ASSET_SLOT_LABELS = {
  sliderFill: "Slider Fill",
  sliderHandle: "Slider Handle",
  checkmark: "Checkbox Checkmark",
  closeButton: "Close Button",
  [GUI_QUIT_WINDOW_SLOT_KEY]: "Quit Window",
  [GUI_MEDAL_CABINET_SLOT_KEY]: "Medals",
  [GUI_DEMO_MEDAL_CABINET_SLOT_KEY]: "Demo Medals",
  [GUI_VIEW_MEDALS_BUTTON_SLOT_KEY]: "View Medals Button",
  hintsButtonIdle: "Hints (Idle)",
  hintsButtonPressed: "Hints (Pressed)",
  checkAnswersFillIdleFrames: "New Hint (Idle)",
  checkAnswersFillPressedFrames: "New Hint (Pressed)",
  cursorDefault: "Mouse Cursor (Default)",
  cursorPointer: "Mouse Cursor (Clickable)",
  cursorGrabbing: "Mouse Cursor (Grabbing)",
};
const GUI_MULTI_FRAME_SLOT_KEYS = new Set([
  "checkAnswersFillIdleFrames",
  "checkAnswersFillPressedFrames",
  GUI_MEDAL_CABINET_SLOT_KEY,
  GUI_DEMO_MEDAL_CABINET_SLOT_KEY,
]);
const GUI_FRAME_FILE_NAME_COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
const GUI_BACKGROUND_SLOT_SECTION_BY_KEY = {
  [GUI_TITLE_SCREEN_SLOT_KEY]: GUI_TITLE_SCREEN_SECTION_ID,
  settingsBackground: "settings",
  evidenceBackground: "evidence",
  answersBackground: "answers",
  inventoryBackground: "inventory",
};
const GUI_BACKGROUND_SLOT_KEY_BY_SECTION = {
  [GUI_TITLE_SCREEN_SECTION_ID]: GUI_TITLE_SCREEN_SLOT_KEY,
  settings: "settingsBackground",
  evidence: "evidenceBackground",
  answers: "answersBackground",
  inventory: "inventoryBackground",
};
const GUI_BACKGROUND_SECTION_IDS = Object.freeze(Object.keys(GUI_BACKGROUND_SLOT_KEY_BY_SECTION));
function isGuiBackgroundTriggerRectEditableDefinition(definition) {
  return Boolean(
    definition &&
      definition.kind === "background" &&
      String(definition.sectionId || "") !== GUI_TITLE_SCREEN_SECTION_ID
  );
}
const LEVEL_PREVIEW_CURSOR_SLOT_KEY_BY_MODE = Object.freeze({
  default: "cursorDefault",
  pointer: "cursorPointer",
  grabbing: "cursorGrabbing",
});
const LEVEL_PREVIEW_CURSOR_FALLBACK_BY_MODE = Object.freeze({
  default: "default",
  pointer: "pointer",
  grabbing: "grabbing",
});
const LEVEL_PREVIEW_STAGE_POINTER_HIT_TYPES = Object.freeze(
  new Set([
    "thumb",
    "viewer-close",
    "section-tab",
    "hotspot",
    "dialog-close",
    "dialog-backdrop",
    "inventory-item",
    "dialog-interface-trigger",
    "hints-button",
    "background-target",
    "settings-slider-track",
    "settings-slider-handle",
    "settings-fullscreen-checkbox",
    "settings-exit-to-desktop",
  ])
);
const SOUND_EFFECT_VOLUME_MIN = 0;
const SOUND_EFFECT_VOLUME_MAX = 1;
const SOUND_EFFECT_VOLUME_STEP = 0.01;
const SOUND_EFFECT_DEFAULT_VOLUME = 1;
const LEVEL_PREVIEW_SETTINGS_VOLUME_FEEDBACK_COOLDOWN_MS = 90;
const SOUND_EFFECT_SLOT_DEFINITIONS = [
  { key: "tokenPickup", label: "Token Pickup" },
  { key: "tokenSlotPlace", label: "Token Slot Placement" },
  { key: "checkboxClick", label: "Checkbox Check" },
  { key: "checkboxUncheck", label: "Checkbox Uncheck" },
  { key: "newHintReveal", label: "New Hint Revealed" },
  { key: "answerSheetAllCorrect", label: "Answer Sheet All Correct" },
  { key: "medalsCaseOpen", label: "Medals Case Open" },
  { key: "medalsCaseClose", label: "Medals Case Close" },
];
const SOUND_EFFECT_SLOT_DEFINITION_MAP = new Map(SOUND_EFFECT_SLOT_DEFINITIONS.map((definition) => [definition.key, definition]));

const elements = {
  levelList: document.getElementById("level-list"),
  addLevelBtn: document.getElementById("add-level-btn"),
  removeLevelBtn: document.getElementById("remove-level-btn"),
  levelNameInput: document.getElementById("level-name-input"),
  levelDemoIncludeInput: document.getElementById("level-demo-include-input"),
  sidebarTabLevelsBtn: document.getElementById("sidebar-tab-levels"),
  sidebarTabComputerUseBtn: document.getElementById("sidebar-tab-computer-use"),
  sidebarTabInventoryImagesBtn: document.getElementById("sidebar-tab-inventory-images"),
  sidebarTabGuiImagesBtn: document.getElementById("sidebar-tab-gui-images"),
  sidebarTabSoundEffectsBtn: document.getElementById("sidebar-tab-sound-effects"),
  sidebarPaneLevels: document.getElementById("sidebar-pane-levels"),
  sidebarPaneComputerUse: document.getElementById("sidebar-pane-computer-use"),
  sidebarPaneInventoryImages: document.getElementById("sidebar-pane-inventory-images"),
  sidebarPaneGuiImages: document.getElementById("sidebar-pane-gui-images"),
  sidebarPaneSoundEffects: document.getElementById("sidebar-pane-sound-effects"),
  answerSheetSummary: document.getElementById("answer-sheet-summary"),
  answerSheetGroupMaskUploadInput: document.getElementById("answer-sheet-group-mask-upload-input"),
  answerSheetGroupMaskSummary: document.getElementById("answer-sheet-group-mask-summary"),
  editAnswerSheetBtn: document.getElementById("edit-answer-sheet-btn"),
  removeAnswerSheetBtn: document.getElementById("remove-answer-sheet-btn"),
  levelHintsUploadInput: document.getElementById("level-hints-upload-input"),
  levelHintsSummary: document.getElementById("level-hints-summary"),
  levelHintsList: document.getElementById("level-hints-list"),
  levelSelectionImageUploadInput: document.getElementById("level-selection-image-upload-input"),
  levelSelectionImageSummary: document.getElementById("level-selection-image-summary"),
  levelSelectionImagePreview: document.getElementById("level-selection-image-preview"),
  removeLevelSelectionImageBtn: document.getElementById("remove-level-selection-image-btn"),

  evidenceList: document.getElementById("evidence-list"),
  evidenceUploadInput: document.getElementById("evidence-upload-input"),
  evidenceReplaceInput: document.getElementById("evidence-replace-input"),
  removeEvidenceBtn: document.getElementById("remove-evidence-btn"),
  replaceEvidenceBtn: document.getElementById("replace-evidence-btn"),
  evidenceNameInput: document.getElementById("evidence-name-input"),

  previewToggleBtn: document.getElementById("preview-toggle-btn"),
  canvas: document.getElementById("evidence-canvas"),
  canvasTip: document.getElementById("canvas-tip"),

  hotspotTypeSelect: document.getElementById("hotspot-type-select"),
  hotspotTypeHint: document.getElementById("hotspot-type-hint"),
  dialogImageLabel: document.getElementById("dialog-image-label"),
  dialogImageInput: document.getElementById("dialog-image-input"),
  removeDialogImageBtn: document.getElementById("remove-dialog-image-btn"),
  dialogPreviewShell: document.getElementById("dialog-preview-shell"),
  dialogPreviewImage: document.getElementById("dialog-preview-image"),
  dialogPreviewEmpty: document.getElementById("dialog-preview-empty"),
  inventoryItemsSection: document.getElementById("inventory-items-section"),
  inventoryLibrarySelect: document.getElementById("inventory-library-select"),
  assignInventoryItemBtn: document.getElementById("assign-inventory-item-btn"),
  inventoryItemList: document.getElementById("inventory-item-list"),
  inventoryLibraryUploadInput: document.getElementById("inventory-library-upload-input"),
  inventoryLibraryReplaceInput: document.getElementById("inventory-library-replace-input"),
  inventoryLibraryList: document.getElementById("inventory-library-list"),
  guiLibraryUploadInput: document.getElementById("gui-library-upload-input"),
  guiLibraryReplaceInput: document.getElementById("gui-library-replace-input"),
  guiLibraryList: document.getElementById("gui-library-list"),
  soundEffectSetInput: document.getElementById("sound-effect-set-input"),
  soundEffectReplaceInput: document.getElementById("sound-effect-replace-input"),
  soundEffectLibraryList: document.getElementById("sound-effect-library-list"),
  interfaceLibraryUploadInput: document.getElementById("interface-library-upload-input"),
  interfaceLibraryReplaceInput: document.getElementById("interface-library-replace-input"),
  interfaceLibraryList: document.getElementById("interface-library-list"),
  computerInterfaceImagesSection: document.getElementById("computer-interface-images-section"),
  computerInterfaceLibrarySelect: document.getElementById("computer-interface-library-select"),
  assignComputerInterfaceBtn: document.getElementById("assign-computer-interface-btn"),
  computerInterfaceImageList: document.getElementById("computer-interface-image-list"),

  exportJsonBtn: document.getElementById("export-json-btn"),
  importJsonBtn: document.getElementById("import-json-btn"),
  importJsonInput: document.getElementById("import-json-input"),
  resetDataBtn: document.getElementById("reset-data-btn"),
  gameTitleInput: document.getElementById("game-title-input"),
  gameIconInput: document.getElementById("game-icon-input"),
  gameIconSetBtn: document.getElementById("game-icon-set-btn"),
  gameIconClearBtn: document.getElementById("game-icon-clear-btn"),
  gameIconName: document.getElementById("game-icon-name"),
  previewLevelBtn: document.getElementById("preview-level-btn"),
  publishGameBtn: document.getElementById("publish-game-btn"),
  publishDemoBtn: document.getElementById("publish-demo-btn"),

  hotspotEditorModal: document.getElementById("hotspot-editor-modal"),
  closeHotspotEditorBtn: document.getElementById("close-hotspot-editor-btn"),

  dialogModal: document.getElementById("dialog-modal"),
  dialogModalInventoryPanel: document.getElementById("dialog-modal-inventory-panel"),
  dialogModalInventoryHint: document.getElementById("dialog-modal-inventory-hint"),
  dialogModalInventoryList: document.getElementById("dialog-modal-inventory-list"),
  dialogModalImage: document.getElementById("dialog-modal-image"),
  dialogModalMessage: document.getElementById("dialog-modal-message"),
  closeDialogModalBtn: document.getElementById("close-dialog-modal-btn"),

  levelPreviewModal: document.getElementById("level-preview-modal"),
  levelPreviewHeader: document.getElementById("level-preview-header"),
  closeLevelPreviewBtn: document.getElementById("close-level-preview-btn"),
  levelPreviewSizeSelect: document.getElementById("level-preview-size-select"),
  levelPreviewSummary: document.getElementById("level-preview-summary"),
  levelPreviewStageCanvas: document.getElementById("level-preview-stage-canvas"),

  computerInterfaceRectModal: document.getElementById("computer-interface-rect-modal"),
  computerInterfaceRectCanvas: document.getElementById("computer-interface-rect-canvas"),
  computerInterfaceRectHint: document.getElementById("computer-interface-rect-hint"),
  closeComputerInterfaceRectBtn: document.getElementById("close-computer-interface-rect-btn"),
  clearComputerInterfaceRectBtn: document.getElementById("clear-computer-interface-rect-btn"),
  guiBackgroundRectModal: document.getElementById("gui-background-rect-modal"),
  guiBackgroundRectCanvas: document.getElementById("gui-background-rect-canvas"),
  guiBackgroundRectTitle: document.getElementById("gui-background-rect-title"),
  guiBackgroundRectHint: document.getElementById("gui-background-rect-hint"),
  closeGuiBackgroundRectBtn: document.getElementById("close-gui-background-rect-btn"),
  clearGuiBackgroundRectBtn: document.getElementById("clear-gui-background-rect-btn"),

  answerSheetEditorModal: document.getElementById("answer-sheet-editor-modal"),
  closeAnswerSheetEditorBtn: document.getElementById("close-answer-sheet-editor-btn"),
  answerSheetEditorHint: document.getElementById("answer-sheet-editor-hint"),
  answerSheetModeSlotBtn: document.getElementById("answer-sheet-mode-slot-btn"),
  answerSheetModeTokenBtn: document.getElementById("answer-sheet-mode-token-btn"),
  answerSheetModeCheckboxBtn: document.getElementById("answer-sheet-mode-checkbox-btn"),
  duplicateAnswerTokenBtn: document.getElementById("duplicate-answer-token-btn"),
  answerSheetModeLabelBtn: document.getElementById("answer-sheet-mode-label-btn"),
  answerSheetModeGroupBoxBtn: document.getElementById("answer-sheet-mode-groupbox-btn"),
  addAnswerSheetOverlayBtn: document.getElementById("add-answer-sheet-overlay-btn"),
  answerSheetOverlayUploadInput: document.getElementById("answer-sheet-overlay-upload-input"),
  answerSheetGroupMultiSlotInput: document.getElementById("answer-sheet-group-multi-slot-input"),
  answerSheetFontFamilySelect: document.getElementById("answer-sheet-font-family-select"),
  answerSheetFontWeightSelect: document.getElementById("answer-sheet-font-weight-select"),
  answerSheetTextColorInput: document.getElementById("answer-sheet-text-color-input"),
  answerSheetTextGlowRadiusInput: document.getElementById("answer-sheet-text-glow-radius-input"),
  answerSheetTextGlowOpacityInput: document.getElementById("answer-sheet-text-glow-opacity-input"),
  answerSheetGroupBoxFontSizeInput: document.getElementById("answer-sheet-groupbox-font-size-input"),
  answerSheetLabelAlignSelect: document.getElementById("answer-sheet-label-align-select"),
  answerSheetWidthInput: document.getElementById("answer-sheet-width-input"),
  answerSheetHeightInput: document.getElementById("answer-sheet-height-input"),
  answerSheetCanvas: document.getElementById("answer-sheet-canvas"),
  answerSlotList: document.getElementById("answer-slot-list"),
  answerTokenList: document.getElementById("answer-token-list"),
  answerLabelList: document.getElementById("answer-label-list"),
  createAnswerGroupBtn: document.getElementById("create-answer-group-btn"),
  createAnswerCheckboxGroupBtn: document.getElementById("create-answer-checkbox-group-btn"),
  selectAnswerGroupBtn: document.getElementById("select-answer-group-btn"),
  deleteAnswerGroupBtn: document.getElementById("delete-answer-group-btn"),
  setCorrectAnswerBtn: document.getElementById("set-correct-answer-btn"),
  setCorrectCheckboxBtn: document.getElementById("set-correct-checkbox-btn"),
  showAnswerPairsBtn: document.getElementById("show-answer-pairs-btn"),
  answerSheetGridThemeToggleBtn: document.getElementById("answer-sheet-grid-theme-toggle-btn"),
  testAnswerSheetBtn: document.getElementById("test-answer-sheet-btn"),
  answerGroupList: document.getElementById("answer-group-list"),
  answerPairList: document.getElementById("answer-pair-list"),
};

const ctx = elements.canvas.getContext("2d");
const computerInterfaceRectCtx = elements.computerInterfaceRectCanvas.getContext("2d");
const guiBackgroundRectCtx = elements.guiBackgroundRectCanvas
  ? elements.guiBackgroundRectCanvas.getContext("2d")
  : null;
const levelPreviewStageCtx = elements.levelPreviewStageCanvas
  ? getLevelPreviewStageCanvasContext(elements.levelPreviewStageCanvas)
  : null;
const answerSheetEditorCanvas = elements.answerSheetCanvas;
const answerSheetEditorCtx = answerSheetEditorCanvas ? answerSheetEditorCanvas.getContext("2d") : null;
let answerSheetCtx = answerSheetEditorCtx;
const answerSheetCanvasShell = answerSheetEditorCanvas
  ? answerSheetEditorCanvas.closest(".answer-sheet-canvas-shell")
  : null;
const answerSheetCanvasShellHomeParent = answerSheetCanvasShell ? answerSheetCanvasShell.parentElement : null;

let state = loadState();
let canvasViewport = null;
const imageCache = new Map();
const answerSheetImageSourceCache = new Map();
let activeAnswerSheetCanvas = answerSheetEditorCanvas;
let answerSheetCanvasRedrawRafId = null;
let storageWarningShown = false;
let disableLocalStorageSaves = false;
let persistenceDbPromise = null;
let indexedDbSnapshotPending = null;
let indexedDbSaveLoopActive = false;
let indexedDbWarningShown = false;
let lastKnownPersistedAt = 0;
let canvasInteraction = {
  mode: null,
  hotspotId: null,
  offsetX: 0,
  offsetY: 0,
  dirty: false,
};
let levelDragState = {
  draggingId: null,
  overId: null,
  placement: null,
};
let suppressLevelClickUntil = 0;
let evidenceDragState = {
  draggingId: null,
  overId: null,
  placement: null,
};
let suppressEvidenceClickUntil = 0;
let pendingInventoryLibraryReplacementId = "";
let pendingGuiSlotSetKey = "";
let pendingGuiSlotReplaceKey = "";
let pendingSoundEffectSetKey = "";
let pendingSoundEffectReplaceKey = "";
let pendingInterfaceLibraryReplacementId = "";
let pendingEvidenceReplacementId = "";
let dialogModalState = {
  hotspotId: null,
  evidenceId: null,
  computerImageId: null,
  inventoryItemId: null,
};
let levelPreviewState = {
  levelId: null,
  evidenceId: null,
  isViewerOpen: false,
  activeSection: "evidence",
  hintsButtonPressed: false,
  hintOverlayOpen: false,
  hintImageIndex: -1,
  hintNextButtonPressed: false,
  hintNextHoldActive: false,
  hintNextHoldStartedAtMs: 0,
  hintNextReleaseReverseActive: false,
  hintNextReleaseReverseStartedAtMs: 0,
  hintNextReleaseReverseStartProgress: 0,
  suppressHintOverlayClick: false,
  quitWindowOpen: false,
  dialogHotspotId: null,
  dialogInventoryItemId: null,
  dialogInventoryInterfaceImageId: null,
  backgroundImageIdsBySection: {
    evidence: null,
    answers: null,
    settings: null,
  },
  answerSheetTestStateLevelId: null,
  answerSheetTestState: null,
};
let runtimeFrontFlowState = {
  phase: RUNTIME_FRONT_FLOW_PHASE_GAME,
  hoveredLevelId: "",
  hoveredViewMedalsButton: false,
  medalsOverlayOpen: false,
  medalsOverlayClosing: false,
  medalsOverlayOpenedAtMs: 0,
  levelSelectCheatBuffer: "",
  levelSelectCheatUnlockAllLevels: false,
  levelSelectCarouselIndex: 0,
  levelSelectCarouselTargetIndex: 0,
  levelSelectCarouselStepPx: 540,
  levelSelectCarouselWheelLastAtMs: 0,
};
let runtimePlayerProgress = {
  currentLevelId: "",
  completedLevelIds: [],
  unlockedLevelIds: [],
  answerSheetByLevelId: {},
};
let levelPreviewSettingsSliderState = {
  value: 1,
  dragging: false,
  pointerOffsetX: 0,
  movedDuringDrag: false,
  suppressClickUntil: 0,
  lastSoundPreviewAt: 0,
  renderMetrics: null,
};
let levelPreviewSettingsCheckboxState = {
  checked: true,
  renderRect: null,
};
let levelPreviewDialogDragState = {
  active: false,
  startClientX: 0,
  startClientY: 0,
  startLeft: 16,
  startTop: 16,
};
let levelPreviewStageCanvasRafId = null;
let levelPreviewStageHitRegions = [];
let levelPreviewStageHoveredHotspotId = "";
let levelPreviewStageHoveredThumbEvidenceId = "";
let levelPreviewStageHoveredInventoryItemId = "";
let levelPreviewStageHoveredInventoryInterfaceTabId = "";
let levelPreviewStageCursorOverlayState = {
  mode: "default",
  x: 0,
  y: 0,
  visible: false,
};
let levelPreviewInventoryOverlayAnimation = {
  hotspotId: null,
  startedAtMs: 0,
};
let levelPreviewInventoryInterfaceOpenAnimation = {
  hotspotId: null,
  itemId: null,
  interfaceImageId: null,
  startedAtMs: 0,
  originX: 0,
  originY: 0,
};
let levelPreviewEvidenceViewerOpenAnimation = {
  evidenceId: null,
  startedAtMs: 0,
  originX: 0,
  originY: 0,
};
let levelPreviewLayoutObserver = null;
const levelPreviewSoundEffectAudioBySlot = new Map();
const levelPreviewGlowTextBitmapCache = new Map();
const levelPreviewFrontFlowBitmapCache = new Map();
const levelPreviewFrontFlowImageIds = new WeakMap();
let levelPreviewFrontFlowNextImageId = 1;
let levelPreviewEvidenceViewerLayerCanvas = null;
let levelPreviewEvidenceViewerLayerCtx = null;
let levelPreviewQuitWindowBackdropCanvas = null;
let levelPreviewQuitWindowBackdropCtx = null;
let runtimeQuitRequestInFlight = false;
let computerInterfaceRectEditor = {
  imageId: null,
  image: null,
  viewport: null,
  draftRect: null,
  drawing: false,
  startX: 0,
  startY: 0,
};
let guiBackgroundRectEditor = {
  imageId: null,
  slotKey: "",
  image: null,
  viewport: null,
  draftRect: null,
  drawing: false,
  startX: 0,
  startY: 0,
};
let answerSheetEditor = {
  levelId: null,
  viewport: null,
  previewOnly: false,
  drawMode: ANSWER_SHEET_DRAW_MODE_NONE,
  draftRect: null,
  drawing: false,
  panning: false,
  resizing: false,
  moving: false,
  startX: 0,
  startY: 0,
  panStartX: 0,
  panStartY: 0,
  panOriginX: 0,
  panOriginY: 0,
  panX: 0,
  panY: 0,
  zoom: 1,
  resizeTargetType: null,
  resizeTargetId: null,
  resizeCorner: null,
  resizeStartRect: null,
  resizeDirty: false,
  moveStartX: 0,
  moveStartY: 0,
  moveStartRects: null,
  moveDirty: false,
  moveStartItemType: null,
  moveStartItemId: "",
  groupSelecting: false,
  groupSelectStartX: 0,
  groupSelectStartY: 0,
  groupSelectAppend: false,
  groupSelectRect: null,
  selectedSlotIds: [],
  selectedTokenIds: [],
  selectedCheckboxIds: [],
  selectedLabelIds: [],
  selectedGroupBoxIds: [],
  selectedPlacedImageIds: [],
  selectGroupMode: false,
  hoveredGroupId: "",
  selectedGroupId: "",
  hoveredCheckboxGroupId: "",
  selectedCheckboxGroupId: "",
  showAnswerPairsMode: false,
  hoveredAnswerPairSlotId: "",
  darkGridTheme: false,
  testMode: false,
  testState: createAnswerSheetEditorTestState(),
  editingTokenType: ANSWER_SHEET_DRAW_MODE_TOKEN,
  editingTokenId: "",
  editingTokenOriginalText: "",
  inlineTokenInput: null,
  suppressInlineTokenBlur: false,
  inlineTokenFocusRequestId: 0,
  placedImageCache: new Map(),
};
let activeSidebarTab = "levels";

function setActiveAnswerSheetCanvasTarget(canvasElement) {
  const fallbackCanvas = answerSheetEditorCanvas;
  const targetCanvas = canvasElement || fallbackCanvas;
  if (!targetCanvas || typeof targetCanvas.getContext !== "function") {
    return;
  }
  if (activeAnswerSheetCanvas === targetCanvas && elements.answerSheetCanvas === targetCanvas && answerSheetCtx) {
    return;
  }
  activeAnswerSheetCanvas = targetCanvas;
  elements.answerSheetCanvas = targetCanvas;
  answerSheetCtx = targetCanvas.getContext("2d");
}

function attachAnswerSheetCanvasListeners(canvasElement) {
  if (!canvasElement) {
    return;
  }
  canvasElement.addEventListener("mousedown", handleAnswerSheetPointerDown);
  canvasElement.addEventListener("mousemove", handleAnswerSheetPointerMove);
  canvasElement.addEventListener("mouseup", handleAnswerSheetPointerUp);
  canvasElement.addEventListener("mouseleave", handleAnswerSheetPointerUp);
  canvasElement.addEventListener("wheel", handleAnswerSheetCanvasWheel, { passive: false });
  canvasElement.addEventListener("contextmenu", (event) => {
    if (!elements.answerSheetEditorModal.classList.contains("hidden") || answerSheetEditor.previewOnly) {
      event.preventDefault();
    }
  });
}

initialize();
if (!IS_RUNTIME_MODE) {
  hydrateStateFromIndexedDb();
}
renderAll();
if (IS_RUNTIME_MODE) {
  startRuntimePlayerExperience();
}

function initialize() {
  setActiveAnswerSheetCanvasTarget(answerSheetEditorCanvas);
  elements.addLevelBtn.addEventListener("click", addLevel);
  elements.removeLevelBtn.addEventListener("click", removeSelectedLevel);
  elements.levelNameInput.addEventListener("input", renameSelectedLevel);
  if (elements.levelDemoIncludeInput) {
    elements.levelDemoIncludeInput.addEventListener("change", toggleSelectedLevelDemoInclusion);
  }
  elements.sidebarTabLevelsBtn.addEventListener("click", () => switchSidebarTab("levels"));
  elements.sidebarTabComputerUseBtn.addEventListener("click", () => switchSidebarTab("computer_use"));
  elements.sidebarTabInventoryImagesBtn.addEventListener("click", () => switchSidebarTab("inventory_images"));
  elements.sidebarTabGuiImagesBtn.addEventListener("click", () => switchSidebarTab("gui_images"));
  elements.sidebarTabSoundEffectsBtn.addEventListener("click", () => switchSidebarTab("sound_effects"));
  elements.levelList.addEventListener("click", selectLevelFromList);
  elements.levelList.addEventListener("dragstart", handleLevelDragStart);
  elements.levelList.addEventListener("dragover", handleLevelDragOver);
  elements.levelList.addEventListener("drop", handleLevelDrop);
  elements.levelList.addEventListener("dragend", handleLevelDragEnd);
  elements.answerSheetGroupMaskUploadInput.addEventListener("change", uploadLevelAnswerSheetGroupMaskImage);
  elements.editAnswerSheetBtn.addEventListener("click", openAnswerSheetEditorModalForSelectedLevel);
  elements.removeAnswerSheetBtn.addEventListener("click", removeSelectedLevelAnswerSheetImage);
  elements.levelHintsUploadInput.addEventListener("change", uploadLevelHintImages);
  elements.levelHintsList.addEventListener("click", handleLevelHintsListClick);
  elements.levelSelectionImageUploadInput.addEventListener("change", uploadSelectedLevelSelectionImage);
  elements.removeLevelSelectionImageBtn.addEventListener("click", removeSelectedLevelSelectionImage);

  elements.evidenceUploadInput.addEventListener("change", uploadEvidencePhotos);
  elements.evidenceReplaceInput.addEventListener("change", replaceSelectedEvidencePhotoFromPicker);
  elements.replaceEvidenceBtn.addEventListener("click", triggerSelectedEvidencePhotoReplacement);
  elements.removeEvidenceBtn.addEventListener("click", removeSelectedEvidence);
  elements.evidenceNameInput.addEventListener("input", renameSelectedEvidence);
  elements.evidenceNameInput.addEventListener("change", renameSelectedEvidence);
  elements.evidenceList.addEventListener("click", selectEvidenceFromList);
  elements.evidenceList.addEventListener("dragstart", handleEvidenceDragStart);
  elements.evidenceList.addEventListener("dragover", handleEvidenceDragOver);
  elements.evidenceList.addEventListener("drop", handleEvidenceDrop);
  elements.evidenceList.addEventListener("dragend", handleEvidenceDragEnd);

  elements.previewToggleBtn.addEventListener("click", togglePreviewMode);
  elements.canvas.addEventListener("click", handleCanvasClick);
  elements.canvas.addEventListener("mousedown", handleCanvasPointerDown);
  elements.canvas.addEventListener("mousemove", handleCanvasPointerMove);
  elements.canvas.addEventListener("mouseup", handleCanvasPointerUp);
  elements.canvas.addEventListener("mouseleave", handleCanvasPointerUp);

  elements.hotspotTypeSelect.addEventListener("change", handleHotspotTypeChange);
  elements.dialogImageInput.addEventListener("change", uploadDialogImage);
  elements.removeDialogImageBtn.addEventListener("click", removeDialogImage);
  elements.assignInventoryItemBtn.addEventListener("click", assignSelectedInventoryImageToHotspot);
  elements.inventoryItemList.addEventListener("click", removeInventoryItemFromList);
  elements.inventoryItemList.addEventListener("change", handleInventoryItemListChange);
  elements.inventoryLibraryUploadInput.addEventListener("change", uploadInventoryLibraryImages);
  elements.inventoryLibraryReplaceInput.addEventListener("change", replaceInventoryLibraryImageFromPicker);
  elements.inventoryLibraryList.addEventListener("click", handleInventoryLibraryListClick);
  elements.guiLibraryUploadInput.addEventListener("change", handleGuiSlotSetInputChange);
  elements.guiLibraryReplaceInput.addEventListener("change", handleGuiSlotReplaceInputChange);
  elements.guiLibraryList.addEventListener("click", handleGuiLibraryListClick);
  elements.soundEffectSetInput.addEventListener("change", handleSoundEffectSetInputChange);
  elements.soundEffectReplaceInput.addEventListener("change", handleSoundEffectReplaceInputChange);
  elements.soundEffectLibraryList.addEventListener("input", handleSoundEffectLibraryListInput);
  elements.soundEffectLibraryList.addEventListener("change", handleSoundEffectLibraryListChange);
  elements.soundEffectLibraryList.addEventListener("click", handleSoundEffectLibraryListClick);
  elements.interfaceLibraryUploadInput.addEventListener("change", uploadInterfaceLibraryImages);
  elements.interfaceLibraryReplaceInput.addEventListener("change", replaceInterfaceLibraryImageFromPicker);
  elements.interfaceLibraryList.addEventListener("click", handleInterfaceLibraryListClick);
  elements.assignComputerInterfaceBtn.addEventListener("click", assignSelectedInterfaceImageToComputerHotspot);
  elements.computerInterfaceImageList.addEventListener("click", handleComputerInterfaceImageListClick);

  elements.exportJsonBtn.addEventListener("click", exportLevelsJson);
  elements.importJsonBtn.addEventListener("click", triggerImportJsonPicker);
  elements.importJsonInput.addEventListener("change", importLevelsJson);
  elements.resetDataBtn.addEventListener("click", resetAllData);
  if (elements.gameTitleInput) {
    elements.gameTitleInput.addEventListener("input", handleGameTitleInput);
    elements.gameTitleInput.addEventListener("change", handleGameTitleInput);
  }
  if (elements.gameIconSetBtn) {
    elements.gameIconSetBtn.addEventListener("click", triggerGameIconPicker);
  }
  if (elements.gameIconInput) {
    elements.gameIconInput.addEventListener("change", handleGameIconInputChange);
  }
  if (elements.gameIconClearBtn) {
    elements.gameIconClearBtn.addEventListener("click", clearGameIconSelection);
  }
  elements.previewLevelBtn.addEventListener("click", openLevelPreviewModal);
  if (elements.publishGameBtn) {
    elements.publishGameBtn.addEventListener("click", publishGameBuild);
    if (canPublishGameBuild()) {
      elements.publishGameBtn.title = "Publish game (hold Shift while clicking to choose a different output folder).";
    } else {
      elements.publishGameBtn.disabled = true;
      elements.publishGameBtn.title = "Run in the Electron desktop app to publish a distributable build.";
    }
  }
  if (elements.publishDemoBtn) {
    elements.publishDemoBtn.addEventListener("click", publishDemoBuild);
    if (canPublishGameBuild()) {
      elements.publishDemoBtn.title =
        "Publish demo using levels flagged for the demo (hold Shift while clicking to choose a different output folder).";
    } else {
      elements.publishDemoBtn.disabled = true;
      elements.publishDemoBtn.title = "Run in the Electron desktop app to publish a demo build.";
    }
  }

  elements.closeHotspotEditorBtn.addEventListener("click", closeHotspotEditorModal);
  elements.hotspotEditorModal.addEventListener("click", (event) => {
    if (event.target === elements.hotspotEditorModal) {
      closeHotspotEditorModal();
    }
  });
  elements.closeDialogModalBtn.addEventListener("click", closeDialogModal);
  elements.dialogModalImage.addEventListener("click", handleDialogModalImageClick);
  elements.dialogModalInventoryList.addEventListener("click", handleDialogModalInventoryListClick);
  elements.dialogModal.addEventListener("click", (event) => {
    if (event.target === elements.dialogModal) {
      closeDialogModal();
    }
  });
  if (elements.closeLevelPreviewBtn && !IS_RUNTIME_MODE) {
    elements.closeLevelPreviewBtn.addEventListener("click", closeLevelPreviewModal);
  }
  if (elements.levelPreviewSizeSelect) {
    if (!LEVEL_PREVIEW_SIZE_PRESET_MAP.has(elements.levelPreviewSizeSelect.value)) {
      elements.levelPreviewSizeSelect.value = LEVEL_PREVIEW_SIZE_PRESETS[0].value;
    }
    elements.levelPreviewSizeSelect.addEventListener("change", handleLevelPreviewSizePresetChange);
  }
  if (elements.levelPreviewStageCanvas) {
    elements.levelPreviewStageCanvas.addEventListener("mousedown", handleLevelPreviewStageCanvasMouseDown);
    elements.levelPreviewStageCanvas.addEventListener("mouseup", handleLevelPreviewStageCanvasMouseUp);
    elements.levelPreviewStageCanvas.addEventListener("click", handleLevelPreviewStageCanvasClick);
    elements.levelPreviewStageCanvas.addEventListener("mousemove", handleLevelPreviewStageCanvasMouseMove);
    elements.levelPreviewStageCanvas.addEventListener("mouseleave", handleLevelPreviewStageCanvasMouseLeave);
    elements.levelPreviewStageCanvas.addEventListener("wheel", handleLevelPreviewStageCanvasWheel, { passive: false });
  }
  initializeLevelPreviewDialogDrag();
  initializeLevelPreviewThumbLayoutObserver();
  elements.closeComputerInterfaceRectBtn.addEventListener("click", closeComputerInterfaceRectModal);
  elements.clearComputerInterfaceRectBtn.addEventListener("click", clearComputerInterfaceRectForCurrentImage);
  elements.computerInterfaceRectModal.addEventListener("click", (event) => {
    if (event.target === elements.computerInterfaceRectModal) {
      closeComputerInterfaceRectModal();
    }
  });
  elements.computerInterfaceRectCanvas.addEventListener("mousedown", handleComputerInterfaceRectPointerDown);
  elements.computerInterfaceRectCanvas.addEventListener("mousemove", handleComputerInterfaceRectPointerMove);
  elements.computerInterfaceRectCanvas.addEventListener("mouseup", handleComputerInterfaceRectPointerUp);
  elements.computerInterfaceRectCanvas.addEventListener("mouseleave", handleComputerInterfaceRectPointerUp);
  if (elements.closeGuiBackgroundRectBtn) {
    elements.closeGuiBackgroundRectBtn.addEventListener("click", closeGuiBackgroundRectModal);
  }
  if (elements.clearGuiBackgroundRectBtn) {
    elements.clearGuiBackgroundRectBtn.addEventListener("click", clearGuiBackgroundRectForCurrentImage);
  }
  if (elements.guiBackgroundRectModal) {
    elements.guiBackgroundRectModal.addEventListener("click", (event) => {
      if (event.target === elements.guiBackgroundRectModal) {
        closeGuiBackgroundRectModal();
      }
    });
  }
  if (elements.guiBackgroundRectCanvas) {
    elements.guiBackgroundRectCanvas.addEventListener("mousedown", handleGuiBackgroundRectPointerDown);
    elements.guiBackgroundRectCanvas.addEventListener("mousemove", handleGuiBackgroundRectPointerMove);
    elements.guiBackgroundRectCanvas.addEventListener("mouseup", handleGuiBackgroundRectPointerUp);
    elements.guiBackgroundRectCanvas.addEventListener("mouseleave", handleGuiBackgroundRectPointerUp);
  }

  elements.closeAnswerSheetEditorBtn.addEventListener("click", closeAnswerSheetEditorModal);
  elements.answerSheetEditorModal.addEventListener("click", (event) => {
    if (event.target === elements.answerSheetEditorModal) {
      closeAnswerSheetEditorModal();
    }
  });
  elements.answerSheetEditorHint.hidden = true;
  elements.deleteAnswerGroupBtn.hidden = true;
  elements.answerSheetWidthInput.addEventListener("change", handleAnswerSheetDimensionInputChange);
  elements.answerSheetHeightInput.addEventListener("change", handleAnswerSheetDimensionInputChange);
  elements.answerSheetFontFamilySelect.addEventListener("change", handleAnswerSheetFontFamilyChange);
  elements.answerSheetFontWeightSelect.addEventListener("change", handleAnswerSheetFontWeightChange);
  elements.answerSheetTextColorInput.addEventListener("change", handleAnswerSheetTextColorChange);
  elements.answerSheetTextGlowRadiusInput.addEventListener("input", handleAnswerSheetTextGlowRadiusChange);
  elements.answerSheetTextGlowRadiusInput.addEventListener("change", handleAnswerSheetTextGlowRadiusChange);
  elements.answerSheetTextGlowOpacityInput.addEventListener("input", handleAnswerSheetTextGlowOpacityChange);
  elements.answerSheetTextGlowOpacityInput.addEventListener("change", handleAnswerSheetTextGlowOpacityChange);
  elements.answerSheetGroupBoxFontSizeInput.addEventListener("change", handleAnswerSheetGroupBoxFontSizeChange);
  elements.answerSheetLabelAlignSelect.addEventListener("change", handleAnswerSheetLabelAlignChange);
  elements.addAnswerSheetOverlayBtn.addEventListener("click", triggerAnswerSheetOverlayUpload);
  elements.answerSheetOverlayUploadInput.addEventListener("change", uploadAnswerSheetOverlayImage);
  elements.answerSheetModeSlotBtn.addEventListener("click", toggleAnswerSheetSlotDrawMode);
  elements.answerSheetModeTokenBtn.addEventListener("click", toggleAnswerSheetTokenDrawMode);
  elements.answerSheetModeCheckboxBtn.addEventListener("click", toggleAnswerSheetCheckboxDrawMode);
  elements.duplicateAnswerTokenBtn.addEventListener("click", duplicateSelectedAnswerSheetTokens);
  elements.answerSheetModeLabelBtn.addEventListener("click", toggleAnswerSheetLabelDrawMode);
  elements.answerSheetModeGroupBoxBtn.addEventListener("click", toggleAnswerSheetGroupBoxDrawMode);
  attachAnswerSheetCanvasListeners(answerSheetEditorCanvas);
  attachAnswerSheetCanvasListeners(elements.levelPreviewStageCanvas);
  elements.answerSlotList.addEventListener("click", handleAnswerSlotListClick);
  elements.answerSlotList.addEventListener("input", handleAnswerSlotListInput);
  elements.answerSlotList.addEventListener("change", handleAnswerSlotListChange);
  elements.answerTokenList.addEventListener("click", handleAnswerTokenListClick);
  elements.answerTokenList.addEventListener("input", handleAnswerTokenListInput);
  elements.answerTokenList.addEventListener("change", handleAnswerTokenListChange);
  elements.answerLabelList.addEventListener("click", handleAnswerLabelListClick);
  elements.answerLabelList.addEventListener("input", handleAnswerLabelListInput);
  elements.answerLabelList.addEventListener("change", handleAnswerLabelListChange);
  elements.createAnswerGroupBtn.addEventListener("click", createAnswerSheetGroupRuleFromSelection);
  elements.answerSheetGroupMultiSlotInput.addEventListener("change", handleAnswerSheetGroupMultiSlotChange);
  elements.createAnswerCheckboxGroupBtn.addEventListener("click", createAnswerSheetCheckboxGroupRuleFromSelection);
  elements.selectAnswerGroupBtn.addEventListener("click", toggleAnswerSheetGroupSelectionMode);
  elements.deleteAnswerGroupBtn.addEventListener("click", deleteSelectedAnswerSheetGroup);
  elements.setCorrectAnswerBtn.addEventListener("click", setAnswerSheetCorrectAnswerFromSelection);
  elements.setCorrectCheckboxBtn.addEventListener("click", setAnswerSheetCorrectCheckboxFromSelection);
  elements.showAnswerPairsBtn.addEventListener("click", showAnswerSheetAnswerPairs);
  elements.answerSheetGridThemeToggleBtn.addEventListener("click", toggleAnswerSheetGridTheme);
  elements.testAnswerSheetBtn.addEventListener("click", toggleAnswerSheetTestMode);

  window.addEventListener("keydown", (event) => {
    if (tryHandleRuntimeAnswerSheetCompletionHoldInput(event)) {
      return;
    }
    if (tryHandleRuntimeTitleScreenAdvanceInput(event)) {
      return;
    }
    if (tryHandleRuntimeLevelSelectCheatKeyDown(event)) {
      return;
    }
    if (tryHandleRuntimeLevelSelectCarouselKeyDown(event)) {
      return;
    }
    if (event.key !== "Escape") {
      return;
    }
    if (handleRuntimeEscapeKeyDown(event)) {
      return;
    }
    closeHotspotEditorModal();
    closeDialogModal();
    if (!IS_RUNTIME_MODE) {
      closeLevelPreviewModal();
    }
    closeComputerInterfaceRectModal();
    closeGuiBackgroundRectModal();
    closeAnswerSheetEditorModal();
  });
  window.addEventListener("mousedown", (event) => {
    if (tryHandleRuntimeAnswerSheetCompletionHoldInput(event)) {
      return;
    }
    tryHandleRuntimeTitleScreenAdvanceInput(event);
  });
  window.addEventListener("contextmenu", (event) => {
    if (IS_RUNTIME_MODE) {
      event.preventDefault();
    }
  });

  window.addEventListener("resize", () => {
    if (IS_RUNTIME_MODE) {
      renderLevelPreviewModal();
      return;
    }
    drawCanvas();
    drawComputerInterfaceRectCanvas();
    drawGuiBackgroundRectCanvas();
    drawAnswerSheetCanvas();
  });
}

function buildDefaultState() {
  const level = createLevel(1);
  return {
    gameTitle: DEFAULT_GAME_TITLE,
    gameIconFileName: "",
    gameIconDataUrl: "",
    levels: [level],
    inventoryImageLibrary: [],
    guiImageLibrary: [],
    soundEffectSlots: createDefaultSoundEffectSlots(),
    settingsGuiAssets: createDefaultSettingsGuiAssets(),
    guiBackgroundSlots: createDefaultGuiBackgroundSlots(),
    interfaceImageLibrary: [],
    selectedLevelId: level.id,
    selectedEvidenceId: null,
    selectedHotspotId: null,
    previewMode: false,
  };
}

function loadState() {
  const fallback = buildDefaultState();
  const runtimeState = getRuntimePublishedState();
  if (runtimeState) {
    try {
      return normalizeLoadedState(runtimeState, fallback);
    } catch (error) {
      console.warn("Could not load published runtime state:", error);
    }
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw);
    const loaded = normalizeLoadedState(parsed, fallback);
    if (Number.isFinite(Number(parsed.__updatedAt))) {
      lastKnownPersistedAt = Math.max(lastKnownPersistedAt, Number(parsed.__updatedAt));
    }
    return loaded;
  } catch (error) {
    console.warn("Could not load saved editor data:", error);
    return fallback;
  }
}

function saveState() {
  const persistedAt = Date.now();
  lastKnownPersistedAt = Math.max(lastKnownPersistedAt, persistedAt);

  const snapshot = buildStateSnapshot();
  queueIndexedDbSave({ updatedAt: persistedAt, state: snapshot });

  if (disableLocalStorageSaves) {
    return;
  }

  try {
    const localPayload = { ...snapshot, __updatedAt: persistedAt };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(localPayload));
  } catch (error) {
    disableLocalStorageSaves = true;
    console.warn("LocalStorage save failed; using IndexedDB auto-save instead.", error);
    if (!storageWarningShown) {
      storageWarningShown = true;
      window.alert(
        "LocalStorage is full. Auto-save will continue using IndexedDB. " +
          "Use Export Levels JSON as an extra backup."
      );
    }
  }
}

function normalizeLoadedState(parsed, fallback) {
  const levels = Array.isArray(parsed.levels) ? parsed.levels.map(normalizeLevel).filter(Boolean) : [];
  if (!levels.length) {
    return fallback;
  }
  const gameIcon = normalizeGameIconSelection(parsed);

  const loaded = {
    gameTitle: cleanName(parsed.gameTitle || parsed.gameName, DEFAULT_GAME_TITLE),
    gameIconFileName: gameIcon.fileName,
    gameIconDataUrl: gameIcon.dataUrl,
    levels,
    inventoryImageLibrary: Array.isArray(parsed.inventoryImageLibrary)
      ? parsed.inventoryImageLibrary.map(normalizeInventoryImageLibraryEntry).filter(Boolean)
      : [],
    guiImageLibrary: Array.isArray(parsed.guiImageLibrary)
      ? parsed.guiImageLibrary.map(normalizeGuiImageLibraryEntry).filter(Boolean)
      : [],
    soundEffectSlots: normalizeSoundEffectSlots(
      parsed.soundEffectSlots || parsed.soundEffects || parsed.sfx,
      parsed.soundEffectLibrary
    ),
    settingsGuiAssets: normalizeSettingsGuiAssets(
      parsed.settingsGuiAssets || parsed.guiSettingsAssets || parsed.settingsAssets
    ),
    guiBackgroundSlots: normalizeGuiBackgroundSlots(
      parsed.guiBackgroundSlots || parsed.guiSectionBackgrounds || parsed.backgroundGuiSlots
    ),
    interfaceImageLibrary: Array.isArray(parsed.interfaceImageLibrary)
      ? parsed.interfaceImageLibrary.map(normalizeInterfaceImageLibraryEntry).filter(Boolean)
      : [],
    selectedLevelId: parsed.selectedLevelId || levels[0].id,
    selectedEvidenceId: parsed.selectedEvidenceId || null,
    selectedHotspotId: parsed.selectedHotspotId || null,
    previewMode: Boolean(parsed.previewMode),
  };
  migrateLegacyInventoryImagesInState(loaded);
  migrateLegacyInterfaceImagesInState(loaded);
  pruneMissingSettingsGuiAssetIds(loaded);
  pruneMissingGuiBackgroundSlotIds(loaded);
  ensureSelections(loaded);
  return loaded;
}

function buildStateSnapshot() {
  if (typeof window.structuredClone === "function") {
    return window.structuredClone(state);
  }
  return JSON.parse(JSON.stringify(state));
}

async function hydrateStateFromIndexedDb() {
  try {
    const record = await loadFromIndexedDb(DB_STATE_KEY);
    if (!record || typeof record !== "object" || !record.state) {
      return;
    }
    const recordUpdatedAt = Number(record.updatedAt) || 0;
    if (recordUpdatedAt && recordUpdatedAt < lastKnownPersistedAt) {
      return;
    }
    const normalized = normalizeLoadedState(record.state, buildDefaultState());
    state = normalized;
    lastKnownPersistedAt = Math.max(lastKnownPersistedAt, recordUpdatedAt);
    renderAll();
  } catch (error) {
    console.warn("IndexedDB state hydration failed:", error);
  }
}

function queueIndexedDbSave(record) {
  indexedDbSnapshotPending = record;
  if (indexedDbSaveLoopActive) {
    return;
  }
  indexedDbSaveLoopActive = true;
  (async () => {
    while (indexedDbSnapshotPending) {
      const nextRecord = indexedDbSnapshotPending;
      indexedDbSnapshotPending = null;
      try {
        await saveToIndexedDb(DB_STATE_KEY, nextRecord);
      } catch (error) {
        console.error("IndexedDB save failed:", error);
        if (!indexedDbWarningShown) {
          indexedDbWarningShown = true;
          window.alert("Auto-save failed in IndexedDB. Use Export Levels JSON to keep your work.");
        }
      }
    }
    indexedDbSaveLoopActive = false;
  })();
}

function openPersistenceDb() {
  if (!("indexedDB" in window)) {
    return Promise.reject(new Error("IndexedDB is not available in this browser."));
  }
  if (persistenceDbPromise) {
    return persistenceDbPromise;
  }

  persistenceDbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DB_STORE_NAME)) {
        db.createObjectStore(DB_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Failed to open IndexedDB."));
  });
  return persistenceDbPromise;
}

function saveToIndexedDb(key, value) {
  return openPersistenceDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE_NAME, "readwrite");
        const store = tx.objectStore(DB_STORE_NAME);
        store.put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error("IndexedDB write transaction failed."));
        tx.onabort = () => reject(tx.error || new Error("IndexedDB write transaction aborted."));
      })
  );
}

function loadFromIndexedDb(key) {
  return openPersistenceDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE_NAME, "readonly");
        const store = tx.objectStore(DB_STORE_NAME);
        const request = store.get(key);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error("IndexedDB read failed."));
      })
  );
}

function createEmptyAnswerSheet() {
  return {
    groupMaskImage: "",
    groupMaskFileName: "",
    groupMaskWidth: ANSWER_SHEET_DEFAULT_WIDTH,
    groupMaskHeight: ANSWER_SHEET_DEFAULT_HEIGHT,
    width: ANSWER_SHEET_DEFAULT_WIDTH,
    height: ANSWER_SHEET_DEFAULT_HEIGHT,
    fontFamily: ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
    fontWeight: ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
    textColor: ANSWER_SHEET_TEXT_DEFAULT_COLOR,
    slots: [],
    tokens: [],
    checkboxes: [],
    labels: [],
    groupBoxes: [],
    placedImages: [],
    groups: [],
    checkboxGroups: [],
  };
}

function createAnswerSheetEditorTestState() {
  return {
    tokenRects: {},
    tokenToSlot: {},
    slotToToken: {},
    checkedCheckboxIds: [],
    showResults: false,
    runtimeCompletionHoldActive: false,
    runtimeCompletionHoldStartedAtMs: 0,
    resultsButtonRect: null,
    resultsButtonHoldActive: false,
    resultsButtonHoldStartedAtMs: 0,
    resultsButtonReleaseReverseActive: false,
    resultsButtonReleaseReverseStartedAtMs: 0,
    resultsButtonReleaseReverseStartProgress: 0,
    resultsButtonPreloadKey: "",
    resultsButtonLastFrameSource: "",
    draggingTokenId: "",
    draggingTokenReusable: false,
    dragRect: null,
    dragOffsetX: 0,
    dragOffsetY: 0,
    dragOriginSlotId: "",
    hoveredSlotId: "",
    hoveredTokenId: "",
    hoveredCheckboxId: "",
    staticLayerBitmapCanvas: null,
    staticLayerBitmapKey: "",
    interactionLayerBitmapCanvas: null,
    tokenBitmapCache: new Map(),
  };
}

function loadImageFromSource(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not decode image."));
    image.src = source;
  });
}

function getLevelPreviewStageCanvasContext(canvas) {
  if (!canvas || typeof canvas.getContext !== "function") {
    return null;
  }
  const contextOptionCandidates = [{ alpha: false, desynchronized: false }, { alpha: false }, {}];
  for (const options of contextOptionCandidates) {
    try {
      const context = canvas.getContext("2d", options);
      if (context) {
        return context;
      }
    } catch (_error) {
      // Fall back through progressively more compatible context options.
    }
  }
  try {
    return canvas.getContext("2d");
  } catch (_error) {
    return null;
  }
}

function queueAnswerSheetCanvasRedraw() {
  if (answerSheetCanvasRedrawRafId) {
    return;
  }
  answerSheetCanvasRedrawRafId = window.requestAnimationFrame(() => {
    answerSheetCanvasRedrawRafId = null;
    if (isAnswerSheetCanvasActive()) {
      drawAnswerSheetCanvas();
    }
  });
}

function getOrLoadAnswerSheetImageSource(source, onComplete = null) {
  const normalizedSource = String(source || "");
  if (!normalizedSource) {
    return null;
  }
  let record = answerSheetImageSourceCache.get(normalizedSource);
  if (!record) {
    const image = new Image();
    image.decoding = "async";
    record = {
      image,
      ready: false,
      failed: false,
      listeners: new Set(),
    };
    answerSheetImageSourceCache.set(normalizedSource, record);
    image.onload = () => {
      record.ready = true;
      record.failed = false;
      const listeners = [...record.listeners];
      record.listeners.clear();
      listeners.forEach((listener) => listener(true, image));
    };
    image.onerror = () => {
      record.ready = false;
      record.failed = true;
      const listeners = [...record.listeners];
      record.listeners.clear();
      listeners.forEach((listener) => listener(false, null));
    };
    image.src = normalizedSource;
  }
  if (typeof onComplete === "function") {
    if (record.ready || record.failed) {
      onComplete(record.ready, record.ready ? record.image : null);
    } else {
      record.listeners.add(onComplete);
    }
  }
  return record.ready ? record.image : null;
}

function classifyAnswerSheetMaskPixel(r, g, b, a) {
  if (a < ANSWER_SHEET_MASK_ALPHA_MIN) {
    return 0;
  }
  if (r <= ANSWER_SHEET_MASK_BLACK_MAX && g <= ANSWER_SHEET_MASK_BLACK_MAX && b <= ANSWER_SHEET_MASK_BLACK_MAX) {
    return 1;
  }
  if (r >= ANSWER_SHEET_MASK_WHITE_MIN && g >= ANSWER_SHEET_MASK_WHITE_MIN && b >= ANSWER_SHEET_MASK_WHITE_MIN) {
    return 2;
  }
  return 3;
}

function quantizeAnswerSheetMaskColorChannel(value) {
  return clamp(Math.round(value), 0, 255);
}

function getAnswerSheetHueFromRgb(r, g, b) {
  const red = clamp(Number(r), 0, 255) / 255;
  const green = clamp(Number(g), 0, 255) / 255;
  const blue = clamp(Number(b), 0, 255) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  if (delta <= 0.0001) {
    return null;
  }
  let hue = 0;
  if (max === red) {
    hue = ((green - blue) / delta) % 6;
  } else if (max === green) {
    hue = (blue - red) / delta + 2;
  } else {
    hue = (red - green) / delta + 4;
  }
  const degrees = hue * 60;
  return degrees < 0 ? degrees + 360 : degrees;
}

function getAnswerSheetGroupingColorKey(r, g, b) {
  return `${r}_${g}_${b}`;
}

function collectAnswerSheetMaskComponents(maskTypes, imageData, imageWidth, imageHeight, interiorType) {
  const totalPixels = imageWidth * imageHeight;
  const visitedOutline = new Uint8Array(totalPixels);
  const components = [];
  const maxComponentPixels = Math.max(1, Math.round(totalPixels * ANSWER_SHEET_MASK_MAX_COMPONENT_RATIO * 1.4));

  const getNeighborIndexes8 = (pixelIndex, width = imageWidth, height = imageHeight) => {
    const x = pixelIndex % width;
    const y = (pixelIndex - x) / width;
    const neighbors = [];
    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        if (dx === 0 && dy === 0) {
          continue;
        }
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) {
          continue;
        }
        neighbors.push(ny * width + nx);
      }
    }
    return neighbors;
  };

  const getNeighborIndexes4 = (pixelIndex, width, height) => {
    const x = pixelIndex % width;
    const y = (pixelIndex - x) / width;
    const neighbors = [];
    if (x > 0) {
      neighbors.push(pixelIndex - 1);
    }
    if (x < width - 1) {
      neighbors.push(pixelIndex + 1);
    }
    if (y > 0) {
      neighbors.push(pixelIndex - width);
    }
    if (y < height - 1) {
      neighbors.push(pixelIndex + width);
    }
    return neighbors;
  };

  const getOutlineColorKey = (pixelIndex) => {
    if (pixelIndex < 0 || pixelIndex >= totalPixels || maskTypes[pixelIndex] !== 3) {
      return "";
    }
    const offset = pixelIndex * 4;
    const r = quantizeAnswerSheetMaskColorChannel(imageData[offset]);
    const g = quantizeAnswerSheetMaskColorChannel(imageData[offset + 1]);
    const b = quantizeAnswerSheetMaskColorChannel(imageData[offset + 2]);
    return `${r}_${g}_${b}`;
  };

  const collectOutlineShapeComponents = () => {
    const outlineShapes = [];
    for (let pixelIndex = 0; pixelIndex < totalPixels; pixelIndex += 1) {
      if (visitedOutline[pixelIndex] || maskTypes[pixelIndex] !== 3) {
        continue;
      }
      const colorKey = getOutlineColorKey(pixelIndex);
      if (!colorKey) {
        continue;
      }
      const queue = [pixelIndex];
      visitedOutline[pixelIndex] = 1;
      let queueIndex = 0;
      let minX = imageWidth;
      let minY = imageHeight;
      let maxX = -1;
      let maxY = -1;
      const pixelIndexes = [];
      while (queueIndex < queue.length) {
        const current = queue[queueIndex];
        queueIndex += 1;
        pixelIndexes.push(current);
        const x = current % imageWidth;
        const y = (current - x) / imageWidth;
        if (x < minX) {
          minX = x;
        }
        if (y < minY) {
          minY = y;
        }
        if (x > maxX) {
          maxX = x;
        }
        if (y > maxY) {
          maxY = y;
        }
        const neighbors = getNeighborIndexes8(current);
        for (const neighborIndex of neighbors) {
          if (visitedOutline[neighborIndex] || maskTypes[neighborIndex] !== 3) {
            continue;
          }
          if (getOutlineColorKey(neighborIndex) !== colorKey) {
            continue;
          }
          visitedOutline[neighborIndex] = 1;
          queue.push(neighborIndex);
        }
      }
      const boxWidth = maxX - minX + 1;
      const boxHeight = maxY - minY + 1;
      if (pixelIndexes.length < ANSWER_SHEET_MASK_MIN_COMPONENT_PIXELS) {
        continue;
      }
      if (boxWidth < ANSWER_SHEET_MASK_MIN_COMPONENT_EDGE || boxHeight < ANSWER_SHEET_MASK_MIN_COMPONENT_EDGE) {
        continue;
      }
      if (pixelIndexes.length > maxComponentPixels) {
        continue;
      }
      outlineShapes.push({
        colorKey,
        pixelIndexes,
        minX,
        minY,
        maxX,
        maxY,
        boxWidth,
        boxHeight,
      });
    }
    return outlineShapes;
  };

  const outlineShapes = collectOutlineShapeComponents();
  for (const shape of outlineShapes) {
    const localWidth = shape.boxWidth;
    const localHeight = shape.boxHeight;
    const localSize = localWidth * localHeight;
    const localOutline = new Uint8Array(localSize);
    for (const globalPixelIndex of shape.pixelIndexes) {
      const x = globalPixelIndex % imageWidth;
      const y = (globalPixelIndex - x) / imageWidth;
      const lx = x - shape.minX;
      const ly = y - shape.minY;
      localOutline[ly * localWidth + lx] = 1;
    }

    const outside = new Uint8Array(localSize);
    const floodQueue = [];
    const enqueueOutsideSeed = (localPixelIndex) => {
      if (localPixelIndex < 0 || localPixelIndex >= localSize) {
        return;
      }
      if (outside[localPixelIndex] || localOutline[localPixelIndex]) {
        return;
      }
      outside[localPixelIndex] = 1;
      floodQueue.push(localPixelIndex);
    };

    for (let x = 0; x < localWidth; x += 1) {
      enqueueOutsideSeed(x);
      enqueueOutsideSeed((localHeight - 1) * localWidth + x);
    }
    for (let y = 0; y < localHeight; y += 1) {
      enqueueOutsideSeed(y * localWidth);
      enqueueOutsideSeed(y * localWidth + (localWidth - 1));
    }

    let floodIndex = 0;
    while (floodIndex < floodQueue.length) {
      const current = floodQueue[floodIndex];
      floodIndex += 1;
      const neighbors = getNeighborIndexes4(current, localWidth, localHeight);
      for (const neighborIndex of neighbors) {
        if (outside[neighborIndex] || localOutline[neighborIndex]) {
          continue;
        }
        outside[neighborIndex] = 1;
        floodQueue.push(neighborIndex);
      }
    }

    let enclosedBlack = 0;
    let enclosedWhite = 0;
    for (let localPixelIndex = 0; localPixelIndex < localSize; localPixelIndex += 1) {
      if (localOutline[localPixelIndex] || outside[localPixelIndex]) {
        continue;
      }
      const lx = localPixelIndex % localWidth;
      const ly = (localPixelIndex - lx) / localWidth;
      const globalX = shape.minX + lx;
      const globalY = shape.minY + ly;
      const globalIndex = globalY * imageWidth + globalX;
      if (maskTypes[globalIndex] === 1) {
        enclosedBlack += 1;
        continue;
      }
      if (maskTypes[globalIndex] === 2) {
        enclosedWhite += 1;
      }
    }

    const dominantFill = interiorType === 1 ? enclosedBlack : enclosedWhite;
    const otherFill = interiorType === 1 ? enclosedWhite : enclosedBlack;
    if (dominantFill < ANSWER_SHEET_MASK_MIN_COMPONENT_PIXELS) {
      continue;
    }
    if (dominantFill <= otherFill) {
      continue;
    }
    const [r, g, b] = shape.colorKey.split("_").map((value) => Number(value));
    const expandedRect = clampAnswerSheetRectToImageBounds(
      {
        x: shape.minX - ANSWER_SHEET_MASK_RECT_EXPAND,
        y: shape.minY - ANSWER_SHEET_MASK_RECT_EXPAND,
        width: shape.boxWidth + ANSWER_SHEET_MASK_RECT_EXPAND * 2,
        height: shape.boxHeight + ANSWER_SHEET_MASK_RECT_EXPAND * 2,
      },
      imageWidth,
      imageHeight
    );
    if (!expandedRect) {
      continue;
    }

    components.push({
      rect: expandedRect,
      colorKey: getAnswerSheetGroupingColorKey(r, g, b),
    });
  }

  components.sort((a, b) => a.rect.y - b.rect.y || a.rect.x - b.rect.x);
  return components;
}

function extractAnswerSheetMappingsFromMaskPixels(imageData, imageWidth, imageHeight) {
  const totalPixels = imageWidth * imageHeight;
  const maskTypes = new Uint8Array(totalPixels);
  for (let pixelIndex = 0; pixelIndex < totalPixels; pixelIndex += 1) {
    const offset = pixelIndex * 4;
    maskTypes[pixelIndex] = classifyAnswerSheetMaskPixel(
      imageData[offset],
      imageData[offset + 1],
      imageData[offset + 2],
      imageData[offset + 3]
    );
  }

  const slotComponents = collectAnswerSheetMaskComponents(maskTypes, imageData, imageWidth, imageHeight, 1);
  const tokenComponents = collectAnswerSheetMaskComponents(maskTypes, imageData, imageWidth, imageHeight, 2);
  const slots = slotComponents.map((component) => ({
    id: createId("answer_slot"),
    rect: component.rect,
    correctTokenId: "",
  }));
  const tokens = tokenComponents.map((component) => ({
    id: createId("answer_token"),
    rect: component.rect,
  }));

  const groupsByColor = new Map();
  let colorOrder = 0;
  const registerItemGroup = (colorKey, itemType, itemId) => {
    if (!colorKey || !itemId) {
      return;
    }
    let group = groupsByColor.get(colorKey);
    if (!group) {
      group = {
        colorKey,
        slotIds: [],
        tokenIds: [],
        order: colorOrder,
      };
      groupsByColor.set(colorKey, group);
      colorOrder += 1;
    }
    if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
      group.slotIds.push(itemId);
      return;
    }
    if (itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
      group.tokenIds.push(itemId);
    }
  };

  for (let index = 0; index < slotComponents.length; index += 1) {
    registerItemGroup(slotComponents[index].colorKey, ANSWER_SHEET_DRAW_MODE_SLOT, slots[index].id);
  }
  for (let index = 0; index < tokenComponents.length; index += 1) {
    registerItemGroup(tokenComponents[index].colorKey, ANSWER_SHEET_DRAW_MODE_TOKEN, tokens[index].id);
  }

  const groups = [...groupsByColor.values()]
    .sort((a, b) => a.order - b.order)
    .filter((group) => group.slotIds.length && group.tokenIds.length)
    .map((group, index) => ({
      id: createId("answer_group"),
      name: `Group ${index + 1}`,
      tokenIds: group.tokenIds,
      slotIds: group.slotIds,
      allowTokenReuse: false,
    }));

  return {
    slots,
    tokens,
    groups,
  };
}

async function extractAnswerSheetMappingsFromImageSource(source) {
  const image = await loadImageFromSource(source);
  const imageWidth = image.naturalWidth || image.width || 1;
  const imageHeight = image.naturalHeight || image.height || 1;
  const canvas = document.createElement("canvas");
  canvas.width = imageWidth;
  canvas.height = imageHeight;
  const extractionContext =
    canvas.getContext("2d", { willReadFrequently: true }) || canvas.getContext("2d");
  if (!extractionContext) {
    throw new Error("Could not create an image extraction context.");
  }
  extractionContext.clearRect(0, 0, imageWidth, imageHeight);
  extractionContext.drawImage(image, 0, 0, imageWidth, imageHeight);
  const imageData = extractionContext.getImageData(0, 0, imageWidth, imageHeight).data;
  const mappings = extractAnswerSheetMappingsFromMaskPixels(imageData, imageWidth, imageHeight);
  return {
    ...mappings,
    width: imageWidth,
    height: imageHeight,
  };
}

function calculateAnswerSheetRectOverlap(a, b) {
  const rectA = normalizeAnswerSheetRect(a);
  const rectB = normalizeAnswerSheetRect(b);
  if (!rectA || !rectB) {
    return 0;
  }
  const intersectLeft = Math.max(rectA.x, rectB.x);
  const intersectTop = Math.max(rectA.y, rectB.y);
  const intersectRight = Math.min(rectA.x + rectA.width, rectB.x + rectB.width);
  const intersectBottom = Math.min(rectA.y + rectA.height, rectB.y + rectB.height);
  const intersectWidth = Math.max(0, intersectRight - intersectLeft);
  const intersectHeight = Math.max(0, intersectBottom - intersectTop);
  if (intersectWidth <= 0 || intersectHeight <= 0) {
    return 0;
  }
  const intersectionArea = intersectWidth * intersectHeight;
  const areaA = rectA.width * rectA.height;
  const areaB = rectB.width * rectB.height;
  const unionArea = areaA + areaB - intersectionArea;
  if (unionArea <= 0) {
    return 0;
  }
  return intersectionArea / unionArea;
}

function mapAnswerSheetItemsByRectOverlap(previousItems, nextItems, minimumOverlap = 0.2) {
  const previous = Array.isArray(previousItems) ? previousItems : [];
  const next = Array.isArray(nextItems) ? nextItems : [];
  const pairings = [];
  for (const previousItem of previous) {
    if (!previousItem || !previousItem.id) {
      continue;
    }
    for (const nextItem of next) {
      if (!nextItem || !nextItem.id) {
        continue;
      }
      const overlap = calculateAnswerSheetRectOverlap(previousItem.rect, nextItem.rect);
      if (overlap >= minimumOverlap) {
        pairings.push({
          previousId: previousItem.id,
          nextId: nextItem.id,
          overlap,
        });
      }
    }
  }
  pairings.sort((a, b) => b.overlap - a.overlap);
  const claimedPreviousIds = new Set();
  const claimedNextIds = new Set();
  const idMap = new Map();
  for (const pairing of pairings) {
    if (claimedPreviousIds.has(pairing.previousId) || claimedNextIds.has(pairing.nextId)) {
      continue;
    }
    claimedPreviousIds.add(pairing.previousId);
    claimedNextIds.add(pairing.nextId);
    idMap.set(pairing.previousId, pairing.nextId);
  }
  return idMap;
}

function transferAnswerSheetCorrectAnswersByRectOverlap(previousSheet, nextSheet) {
  if (!previousSheet || !nextSheet) {
    return;
  }
  const previousSlots = Array.isArray(previousSheet.slots) ? previousSheet.slots : [];
  const previousTokens = Array.isArray(previousSheet.tokens) ? previousSheet.tokens : [];
  const nextSlots = Array.isArray(nextSheet.slots) ? nextSheet.slots : [];
  const nextTokens = Array.isArray(nextSheet.tokens) ? nextSheet.tokens : [];
  if (!previousSlots.length || !previousTokens.length || !nextSlots.length || !nextTokens.length) {
    return;
  }
  const slotIdMap = mapAnswerSheetItemsByRectOverlap(previousSlots, nextSlots);
  const tokenIdMap = mapAnswerSheetItemsByRectOverlap(previousTokens, nextTokens);
  const nextSlotsById = new Map(nextSlots.map((slot) => [slot.id, slot]));
  const claimedTokenIds = new Set();
  for (const previousSlot of previousSlots) {
    const previousTokenId = previousSlot.correctTokenId;
    if (!previousTokenId) {
      continue;
    }
    const mappedSlotId = slotIdMap.get(previousSlot.id);
    const mappedTokenId = tokenIdMap.get(previousTokenId);
    if (!mappedSlotId || !mappedTokenId) {
      continue;
    }
    const reusablePair = isAnswerSheetSlotTokenPairReusable(nextSheet, mappedSlotId, mappedTokenId);
    if (claimedTokenIds.has(mappedTokenId) && !reusablePair) {
      continue;
    }
    const nextSlot = nextSlotsById.get(mappedSlotId);
    if (!nextSlot) {
      continue;
    }
    nextSlot.correctTokenId = mappedTokenId;
    if (!reusablePair) {
      claimedTokenIds.add(mappedTokenId);
    }
  }
}

async function regenerateAnswerSheetMappingsFromSource(answerSheet, source, options = {}) {
  if (!answerSheet || !source) {
    return {
      slotCount: 0,
      tokenCount: 0,
      groupCount: 0,
    };
  }
  const preserveCorrectAnswers = options.preserveCorrectAnswers !== false;
  const previousSheetSnapshot = preserveCorrectAnswers ? normalizeAnswerSheet(answerSheet) : null;
  const extracted = await extractAnswerSheetMappingsFromImageSource(source);
  const targetWidth =
    Number.isFinite(Number(answerSheet.width)) && Number(answerSheet.width) > 0
      ? Number(answerSheet.width)
      : extracted.width;
  const targetHeight =
    Number.isFinite(Number(answerSheet.height)) && Number(answerSheet.height) > 0
      ? Number(answerSheet.height)
      : extracted.height;
  const remappedSheet = {
    slots: extracted.slots,
    tokens: extracted.tokens,
    groups: extracted.groups,
  };
  if (targetWidth !== extracted.width || targetHeight !== extracted.height) {
    remapAnswerSheetRectsForImageResize(remappedSheet, extracted.width, extracted.height, targetWidth, targetHeight);
  }
  answerSheet.width = targetWidth;
  answerSheet.height = targetHeight;
  answerSheet.slots = remappedSheet.slots;
  answerSheet.tokens = remappedSheet.tokens.map((token) => {
    const rect = normalizeAnswerSheetRect(token && token.rect);
    if (!rect) {
      return token;
    }
    const grownRect =
      clampAnswerSheetRectToImageBounds(
        {
          x: rect.x,
          y: rect.y,
          width: rect.width + 1,
          height: rect.height + 1,
        },
        targetWidth,
        targetHeight
      ) || rect;
    return {
      ...token,
      rect: grownRect,
    };
  });
  answerSheet.groups = remappedSheet.groups;
  if (previousSheetSnapshot) {
    transferAnswerSheetCorrectAnswersByRectOverlap(previousSheetSnapshot, answerSheet);
  }
  pruneAnswerSheetLinks(answerSheet);
  return {
    slotCount: answerSheet.slots.length,
    tokenCount: answerSheet.tokens.length,
    groupCount: answerSheet.groups.length,
    sourceWidth: extracted.width,
    sourceHeight: extracted.height,
  };
}

async function regenerateAnswerSheetMappingsFromGroupMask(answerSheet, options = {}) {
  if (!answerSheet || !answerSheet.groupMaskImage) {
    return {
      slotCount: 0,
      tokenCount: 0,
      groupCount: 0,
      sourceWidth: 0,
      sourceHeight: 0,
    };
  }
  return regenerateAnswerSheetMappingsFromSource(answerSheet, answerSheet.groupMaskImage, options);
}

function normalizeAnswerSheetRect(rawRect) {
  const normalized = normalizeInterfaceTriggerRect(rawRect);
  if (!normalized) {
    return null;
  }
  if (isAnswerSheetEditorTestModeActive()) {
    return normalized;
  }
  return snapAnswerSheetRectToGrid(normalized);
}

function isAnswerSheetEditorTestModeActive() {
  try {
    return Boolean(answerSheetEditor && answerSheetEditor.testMode);
  } catch (error) {
    return false;
  }
}

function normalizeAnswerSheetItemRect(rawRect) {
  const rect = normalizeAnswerSheetRect(rawRect);
  if (!rect) {
    return null;
  }
  return {
    x: rect.x,
    y: rect.y,
    width: Math.max(ANSWER_SHEET_GRID_SNAP, rect.width),
    height: ANSWER_SHEET_GRID_SNAP,
  };
}

function snapAnswerSheetValueToGrid(value) {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.round(value / ANSWER_SHEET_GRID_SNAP) * ANSWER_SHEET_GRID_SNAP;
}

function snapAnswerSheetPointToGrid(point) {
  if (!point || typeof point !== "object") {
    return null;
  }
  return {
    x: snapAnswerSheetValueToGrid(Number(point.x)),
    y: snapAnswerSheetValueToGrid(Number(point.y)),
  };
}

function snapAnswerSheetRectToGrid(rect) {
  if (!rect || typeof rect !== "object") {
    return null;
  }
  const x = snapAnswerSheetValueToGrid(Number(rect.x));
  const y = snapAnswerSheetValueToGrid(Number(rect.y));
  const width = Math.max(ANSWER_SHEET_GRID_SNAP, snapAnswerSheetValueToGrid(Number(rect.width)));
  const height = Math.max(ANSWER_SHEET_GRID_SNAP, snapAnswerSheetValueToGrid(Number(rect.height)));
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(width) || !Number.isFinite(height)) {
    return null;
  }
  return { x, y, width, height };
}

function createAnswerSheetDefaultRectAtPoint(imagePoint, imageWidth, imageHeight, options = {}) {
  const snappedPoint = snapAnswerSheetPointToGrid(imagePoint);
  if (!snappedPoint) {
    return null;
  }
  const defaultWidth = clamp(
    Math.round(Number(options.widthUnits) || ANSWER_SHEET_NEW_ITEM_DEFAULT_WIDTH_UNITS),
    ANSWER_SHEET_GRID_SNAP,
    Math.max(ANSWER_SHEET_GRID_SNAP, Number(imageWidth) || ANSWER_SHEET_NEW_ITEM_DEFAULT_WIDTH_UNITS)
  );
  const defaultHeight = clamp(
    Math.round(Number(options.heightUnits) || ANSWER_SHEET_NEW_ITEM_DEFAULT_HEIGHT_UNITS),
    ANSWER_SHEET_GRID_SNAP,
    Math.max(ANSWER_SHEET_GRID_SNAP, Number(imageHeight) || ANSWER_SHEET_NEW_ITEM_DEFAULT_HEIGHT_UNITS)
  );
  return clampAnswerSheetRectToImageBounds(
    {
      x: snappedPoint.x,
      y: snappedPoint.y,
      width: defaultWidth,
      height: defaultHeight,
    },
    imageWidth,
    imageHeight
  );
}

function normalizeAnswerSheetItemText(rawText, fallback = "") {
  if (rawText === null || rawText === undefined) {
    return fallback;
  }
  return String(rawText).replace(/\r\n/g, "\n").slice(0, 300);
}

function normalizeAnswerSheetFontFamily(rawFamily) {
  const value = String(rawFamily || "").trim();
  if (ANSWER_SHEET_FONT_OPTION_VALUES.has(value)) {
    return value;
  }
  return ANSWER_SHEET_TEXT_DEFAULT_FAMILY;
}

function normalizeAnswerSheetFontSize(rawSize) {
  const numeric = Number(rawSize);
  if (!Number.isFinite(numeric)) {
    return ANSWER_SHEET_TEXT_DEFAULT_SIZE;
  }
  return clamp(Math.round(numeric), ANSWER_SHEET_TEXT_MIN_SIZE, ANSWER_SHEET_TEXT_MAX_SIZE);
}

function normalizeAnswerSheetFontWeight(rawWeight) {
  const normalized = String(rawWeight || "").trim();
  if (ANSWER_SHEET_FONT_WEIGHT_OPTIONS.includes(normalized)) {
    return normalized;
  }
  return ANSWER_SHEET_TEXT_DEFAULT_WEIGHT;
}

function normalizeAnswerSheetTextAlign(rawAlign) {
  const normalized = String(rawAlign || "").trim().toLowerCase();
  if (ANSWER_SHEET_TEXT_ALIGN_OPTIONS.includes(normalized)) {
    return normalized;
  }
  return ANSWER_SHEET_TEXT_DEFAULT_ALIGN;
}

function normalizeAnswerSheetTextColor(rawColor) {
  const normalized = String(rawColor || "").trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/i.test(normalized)) {
    return normalized;
  }
  return ANSWER_SHEET_TEXT_DEFAULT_COLOR;
}

function normalizeAnswerSheetCheckboxOutlineColor(rawColor) {
  const normalized = String(rawColor || "").trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/i.test(normalized)) {
    return normalized;
  }
  return ANSWER_SHEET_TEST_CHECKBOX_OUTLINE_DEFAULT_COLOR;
}

function normalizeAnswerSheetTextGlowRadius(rawRadius) {
  const numeric = Number(rawRadius);
  if (!Number.isFinite(numeric)) {
    return ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT;
  }
  return clamp(Math.round(numeric), ANSWER_SHEET_TEXT_GLOW_RADIUS_MIN, ANSWER_SHEET_TEXT_GLOW_RADIUS_MAX);
}

function normalizeAnswerSheetTextGlowOpacity(rawOpacity) {
  const numeric = Number(rawOpacity);
  if (!Number.isFinite(numeric)) {
    return ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT;
  }
  if (numeric >= 0 && numeric <= 1 && String(rawOpacity).includes(".")) {
    return clamp(
      Math.round(numeric * 100),
      ANSWER_SHEET_TEXT_GLOW_OPACITY_MIN,
      ANSWER_SHEET_TEXT_GLOW_OPACITY_MAX
    );
  }
  return clamp(Math.round(numeric), ANSWER_SHEET_TEXT_GLOW_OPACITY_MIN, ANSWER_SHEET_TEXT_GLOW_OPACITY_MAX);
}

function getEffectiveAnswerSheetTextGlowRadius(item) {
  if (!item || typeof item !== "object") {
    return ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT;
  }
  if (item.textGlowRadius !== undefined && item.textGlowRadius !== null) {
    return normalizeAnswerSheetTextGlowRadius(item.textGlowRadius);
  }
  if (item.textGlow !== undefined && item.textGlow !== null) {
    return normalizeAnswerSheetTextGlowRadius(item.textGlow);
  }
  return ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT;
}

function getEffectiveAnswerSheetTextGlowOpacity(item) {
  if (!item || typeof item !== "object") {
    return ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT;
  }
  if (item.textGlowOpacity !== undefined && item.textGlowOpacity !== null) {
    return normalizeAnswerSheetTextGlowOpacity(item.textGlowOpacity);
  }
  return getEffectiveAnswerSheetTextGlowRadius(item) > 0
    ? ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT
    : ANSWER_SHEET_TEXT_GLOW_OPACITY_MIN;
}

function getAnswerSheetPreviewRenderScale() {
  if (!answerSheetEditor.previewOnly) {
    return 1;
  }
  const viewport = answerSheetEditor.viewport;
  const canvasWidth =
    viewport && Number.isFinite(Number(viewport.canvasWidth))
      ? Number(viewport.canvasWidth)
      : Number(elements.answerSheetCanvas && elements.answerSheetCanvas.clientWidth);
  const canvasHeight =
    viewport && Number.isFinite(Number(viewport.canvasHeight))
      ? Number(viewport.canvasHeight)
      : Number(elements.answerSheetCanvas && elements.answerSheetCanvas.clientHeight);
  if (!Number.isFinite(canvasWidth) || !Number.isFinite(canvasHeight) || canvasWidth <= 0 || canvasHeight <= 0) {
    return 1;
  }
  const widthScale = canvasWidth / 1920;
  const heightScale = canvasHeight / 1080;
  return clamp(Math.min(widthScale, heightScale), 0.2, 4);
}

function getAnswerSheetPreviewTextCompensationFactor() {
  if (!answerSheetEditor.previewOnly) {
    return 1;
  }
  const previewScale = getAnswerSheetPreviewRenderScale();
  if (!Number.isFinite(previewScale) || previewScale <= 0) {
    return 1;
  }
  // Lower-resolution previews can make rasterized text read a bit undersized
  // even when the geometry matches, so nudge the glyph fit upward slightly.
  return clamp(1 + (0.64 - previewScale) * 0.24, 1, 1.08);
}

function getAnswerSheetPreviewTextWidthAllowanceFactor() {
  if (!answerSheetEditor.previewOnly) {
    return 1;
  }
  const previewTextCompensation = getAnswerSheetPreviewTextCompensationFactor();
  return clamp(1 + (previewTextCompensation - 1) * 0.75, 1, 1.06);
}

function scaleAnswerSheetCanvasValue(baseValue, options = {}) {
  const numeric = Number(baseValue);
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  const scaled = numeric * getAnswerSheetPreviewRenderScale();
  const min = Number.isFinite(Number(options.min)) ? Number(options.min) : Number.NEGATIVE_INFINITY;
  const max = Number.isFinite(Number(options.max)) ? Number(options.max) : Number.POSITIVE_INFINITY;
  return clamp(scaled, min, max);
}

function getAnswerSheetGroupBoxRenderScale() {
  if (!answerSheetEditor.previewOnly) {
    return 1;
  }
  const previewScale = getAnswerSheetPreviewRenderScale();
  return clamp(previewScale * 1.08, 0.2, 4);
}

function scaleAnswerSheetGroupBoxCanvasValue(baseValue, options = {}) {
  const numeric = Number(baseValue);
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  const scaled = numeric * getAnswerSheetGroupBoxRenderScale();
  const min = Number.isFinite(Number(options.min)) ? Number(options.min) : Number.NEGATIVE_INFINITY;
  const max = Number.isFinite(Number(options.max)) ? Number(options.max) : Number.POSITIVE_INFINITY;
  return clamp(scaled, min, max);
}

function getAnswerSheetCanvasTextGlowRadius(rawRadius) {
  const normalizedGlow = normalizeAnswerSheetTextGlowRadius(rawRadius);
  const viewport = answerSheetEditor.viewport;
  const zoomScale =
    viewport &&
    Number.isFinite(viewport.scale) &&
      Number.isFinite(viewport.fitScale) &&
      viewport.fitScale > 0
      ? viewport.scale / viewport.fitScale
      : 1;
  const renderScale = answerSheetEditor.previewOnly ? getAnswerSheetPreviewRenderScale() : zoomScale;
  return clamp(
    normalizedGlow * renderScale,
    ANSWER_SHEET_TEXT_GLOW_RADIUS_MIN,
    ANSWER_SHEET_TEXT_GLOW_RADIUS_MAX * 4
  );
}

function getAnswerSheetTextGlowCssColor(baseHexColor, rawOpacity) {
  const normalizedColor = normalizeAnswerSheetTextColor(baseHexColor);
  const opacity = normalizeAnswerSheetTextGlowOpacity(rawOpacity) / 100;
  if (opacity <= 0) {
    return "rgba(0, 0, 0, 0)";
  }
  const hex = normalizedColor.slice(1);
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(3)})`;
}

function getAnswerSheetCssColorWithAlpha(baseHexColor, alpha) {
  const normalizedColor = normalizeAnswerSheetTextColor(baseHexColor);
  const normalizedAlpha = clamp(Number(alpha), 0, 1);
  const hex = normalizedColor.slice(1);
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${normalizedAlpha.toFixed(3)})`;
}

function getAnswerSheetColorWithBoostedHsvValue(baseHexColor, rawValueBoost = ANSWER_SHEET_TEST_TOKEN_HOVER_VALUE_BOOST) {
  const normalizedColor = normalizeAnswerSheetTextColor(baseHexColor);
  const valueBoost = clamp(Number(rawValueBoost), 0, 1);
  if (valueBoost <= 0) {
    return normalizedColor;
  }
  const hex = normalizedColor.slice(1);
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const maxChannel = Math.max(r, g, b);
  const minChannel = Math.min(r, g, b);
  const delta = maxChannel - minChannel;
  const value = maxChannel;
  const saturation = maxChannel <= 0 ? 0 : delta / maxChannel;
  let hue = 0;
  if (delta > 0) {
    if (maxChannel === r) {
      hue = ((g - b) / delta) % 6;
    } else if (maxChannel === g) {
      hue = (b - r) / delta + 2;
    } else {
      hue = (r - g) / delta + 4;
    }
    hue /= 6;
    if (hue < 0) {
      hue += 1;
    }
  }
  const boostedValue = clamp(value + (1 - value) * valueBoost, 0, 1);
  const chroma = boostedValue * saturation;
  const huePrime = hue * 6;
  const x = chroma * (1 - Math.abs((huePrime % 2) - 1));
  let rr = 0;
  let gg = 0;
  let bb = 0;
  if (huePrime >= 0 && huePrime < 1) {
    rr = chroma;
    gg = x;
  } else if (huePrime >= 1 && huePrime < 2) {
    rr = x;
    gg = chroma;
  } else if (huePrime >= 2 && huePrime < 3) {
    gg = chroma;
    bb = x;
  } else if (huePrime >= 3 && huePrime < 4) {
    gg = x;
    bb = chroma;
  } else if (huePrime >= 4 && huePrime < 5) {
    rr = x;
    bb = chroma;
  } else {
    rr = chroma;
    bb = x;
  }
  const match = boostedValue - chroma;
  const outR = clamp(Math.round((rr + match) * 255), 0, 255);
  const outG = clamp(Math.round((gg + match) * 255), 0, 255);
  const outB = clamp(Math.round((bb + match) * 255), 0, 255);
  return `#${outR.toString(16).padStart(2, "0")}${outG.toString(16).padStart(2, "0")}${outB
    .toString(16)
    .padStart(2, "0")}`;
}

function findFirstAnswerSheetItemTextColor(rawItems) {
  if (!Array.isArray(rawItems)) {
    return "";
  }
  for (const rawItem of rawItems) {
    if (!rawItem || typeof rawItem !== "object") {
      continue;
    }
    const textStyle = rawItem.textStyle && typeof rawItem.textStyle === "object" ? rawItem.textStyle : {};
    const candidate = String(rawItem.textColor || textStyle.textColor || "").trim().toLowerCase();
    if (/^#[0-9a-f]{6}$/i.test(candidate)) {
      return candidate;
    }
  }
  return "";
}

function normalizeAnswerSheetTextStyle(rawItem) {
  const textStyle = rawItem && typeof rawItem === "object" && rawItem.textStyle && typeof rawItem.textStyle === "object"
    ? rawItem.textStyle
    : {};
  const rawGlowRadius = rawItem && typeof rawItem === "object"
    ? rawItem.textGlowRadius ?? textStyle.textGlowRadius ?? rawItem.textGlow ?? textStyle.textGlow
    : ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT;
  const explicitGlowOpacity = rawItem && typeof rawItem === "object"
    ? rawItem.textGlowOpacity ?? textStyle.textGlowOpacity
    : undefined;
  const normalizedGlowRadius = normalizeAnswerSheetTextGlowRadius(rawGlowRadius);
  return {
    text: normalizeAnswerSheetItemText(
      rawItem && typeof rawItem === "object"
        ? rawItem.text || rawItem.label || rawItem.caption || textStyle.text
        : "",
      ""
    ),
    fontFamily: normalizeAnswerSheetFontFamily(
      rawItem && typeof rawItem === "object" ? rawItem.fontFamily || textStyle.fontFamily : ""
    ),
    fontSize: normalizeAnswerSheetFontSize(
      rawItem && typeof rawItem === "object" ? rawItem.fontSize || textStyle.fontSize : ANSWER_SHEET_TEXT_DEFAULT_SIZE
    ),
    fontWeight: normalizeAnswerSheetFontWeight(
      rawItem && typeof rawItem === "object" ? rawItem.fontWeight || textStyle.fontWeight : ANSWER_SHEET_TEXT_DEFAULT_WEIGHT
    ),
    textAlign: normalizeAnswerSheetTextAlign(
      rawItem && typeof rawItem === "object" ? rawItem.textAlign || textStyle.textAlign : ANSWER_SHEET_TEXT_DEFAULT_ALIGN
    ),
    textColor: normalizeAnswerSheetTextColor(
      rawItem && typeof rawItem === "object" ? rawItem.textColor || textStyle.textColor : ANSWER_SHEET_TEXT_DEFAULT_COLOR
    ),
    textGlowRadius: normalizedGlowRadius,
    textGlowOpacity: normalizeAnswerSheetTextGlowOpacity(
      explicitGlowOpacity !== undefined
        ? explicitGlowOpacity
        : normalizedGlowRadius > 0
        ? ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT
        : ANSWER_SHEET_TEXT_GLOW_OPACITY_MIN
    ),
  };
}

function normalizeAnswerSheetSlot(rawSlot) {
  if (!rawSlot || typeof rawSlot !== "object") {
    return null;
  }
  const rect = normalizeAnswerSheetItemRect(rawSlot.rect || rawSlot.bounds || rawSlot.slotRect || rawSlot.hitRect);
  if (!rect) {
    return null;
  }
  const textStyle = normalizeAnswerSheetTextStyle(rawSlot);
  return {
    id: String(rawSlot.id || createId("answer_slot")),
    rect,
    correctTokenId: String(rawSlot.correctTokenId || rawSlot.correctAnswerTokenId || ""),
    ...textStyle,
  };
}

function normalizeAnswerSheetToken(rawToken) {
  if (!rawToken || typeof rawToken !== "object") {
    return null;
  }
  const rect = normalizeAnswerSheetItemRect(rawToken.rect || rawToken.bounds || rawToken.tokenRect || rawToken.hitRect);
  if (!rect) {
    return null;
  }
  const textStyle = normalizeAnswerSheetTextStyle(rawToken);
  return {
    id: String(rawToken.id || createId("answer_token")),
    rect,
    ...textStyle,
  };
}

function normalizeAnswerSheetCheckbox(rawCheckbox) {
  if (!rawCheckbox || typeof rawCheckbox !== "object") {
    return null;
  }
  const rect = normalizeAnswerSheetItemRect(
    rawCheckbox.rect || rawCheckbox.bounds || rawCheckbox.checkboxRect || rawCheckbox.hitRect
  );
  if (!rect) {
    return null;
  }
  const textStyle = normalizeAnswerSheetTextStyle(rawCheckbox);
  const textStyleConfig =
    rawCheckbox.textStyle && typeof rawCheckbox.textStyle === "object" ? rawCheckbox.textStyle : {};
  return {
    id: String(rawCheckbox.id || createId("answer_checkbox")),
    rect: normalizeAnswerSheetItemRect({
      x: rect.x,
      y: rect.y,
      width: ANSWER_SHEET_GRID_SNAP,
      height: ANSWER_SHEET_GRID_SNAP,
    }),
    textColor: normalizeAnswerSheetCheckboxOutlineColor(rawCheckbox.textColor ?? textStyleConfig.textColor),
    textGlowRadius: textStyle.textGlowRadius,
    textGlowOpacity: textStyle.textGlowOpacity,
  };
}

function normalizeAnswerSheetLabel(rawLabel) {
  if (!rawLabel || typeof rawLabel !== "object") {
    return null;
  }
  const rect = normalizeAnswerSheetItemRect(rawLabel.rect || rawLabel.bounds || rawLabel.labelRect || rawLabel.hitRect);
  if (!rect) {
    return null;
  }
  const textStyle = normalizeAnswerSheetTextStyle(rawLabel);
  return {
    id: String(rawLabel.id || createId("answer_label")),
    rect,
    ...textStyle,
  };
}

function normalizeAnswerSheetGroupBox(rawGroupBox) {
  if (!rawGroupBox || typeof rawGroupBox !== "object") {
    return null;
  }
  const rect = normalizeAnswerSheetRect(
    rawGroupBox.rect || rawGroupBox.bounds || rawGroupBox.groupBoxRect || rawGroupBox.hitRect
  );
  if (!rect) {
    return null;
  }
  const textStyle =
    rawGroupBox.textStyle && typeof rawGroupBox.textStyle === "object" ? rawGroupBox.textStyle : {};
  const rawFontSize = rawGroupBox.fontSize ?? textStyle.fontSize;
  const numericFontSize = Number(rawFontSize);
  const hasExplicitFontSize = Number.isFinite(numericFontSize) && numericFontSize > 0;
  const rawTextColor = String(rawGroupBox.textColor || textStyle.textColor || "").trim().toLowerCase();
  const hasExplicitTextColor = /^#[0-9a-f]{6}$/i.test(rawTextColor);
  const rawTextGlowRadius = rawGroupBox.textGlowRadius ?? textStyle.textGlowRadius;
  const rawLegacyTextGlow = rawGroupBox.textGlow ?? textStyle.textGlow;
  const hasExplicitTextGlowRadius = rawTextGlowRadius !== undefined || rawLegacyTextGlow !== undefined;
  const rawTextGlowOpacity = rawGroupBox.textGlowOpacity ?? textStyle.textGlowOpacity;
  const hasExplicitTextGlowOpacity = rawTextGlowOpacity !== undefined;
  const rawTextAlign = rawGroupBox.textAlign || textStyle.textAlign || "";
  const normalizedTextAlign = normalizeAnswerSheetTextAlign(rawTextAlign);
  const hasExplicitTextAlign = typeof rawTextAlign === "string" && rawTextAlign.trim() !== "";
  const normalized = {
    id: String(rawGroupBox.id || createId("answer_groupbox")),
    rect,
    text: normalizeAnswerSheetItemText(
      rawGroupBox.text || rawGroupBox.label || rawGroupBox.caption || textStyle.text || "Group Box",
      "Group Box"
    ),
  };
  if (hasExplicitFontSize) {
    normalized.fontSize = normalizeAnswerSheetFontSize(numericFontSize);
  }
  if (hasExplicitTextColor) {
    normalized.textColor = normalizeAnswerSheetTextColor(rawTextColor);
  }
  if (hasExplicitTextGlowRadius) {
    normalized.textGlowRadius = normalizeAnswerSheetTextGlowRadius(
      rawTextGlowRadius !== undefined ? rawTextGlowRadius : rawLegacyTextGlow
    );
    normalized.textGlowOpacity = normalizeAnswerSheetTextGlowOpacity(
      hasExplicitTextGlowOpacity
        ? rawTextGlowOpacity
        : normalized.textGlowRadius > 0
        ? ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT
        : ANSWER_SHEET_TEXT_GLOW_OPACITY_MIN
    );
  } else if (hasExplicitTextGlowOpacity) {
    normalized.textGlowOpacity = normalizeAnswerSheetTextGlowOpacity(rawTextGlowOpacity);
  }
  if (hasExplicitTextAlign) {
    normalized.textAlign = normalizedTextAlign;
  }
  return normalized;
}

function normalizeAnswerSheetPlacedImage(rawPlacedImage) {
  if (!rawPlacedImage || typeof rawPlacedImage !== "object") {
    return null;
  }
  const image = rawPlacedImage.image || rawPlacedImage.sourceImage || rawPlacedImage.src || "";
  if (!image) {
    return null;
  }
  const rect = normalizeAnswerSheetRect(
    rawPlacedImage.rect || rawPlacedImage.bounds || rawPlacedImage.imageRect || rawPlacedImage.hitRect
  );
  if (!rect) {
    return null;
  }
  const sourceWidth = Number(rawPlacedImage.sourceWidth || rawPlacedImage.naturalWidth || rawPlacedImage.imageWidth);
  const sourceHeight = Number(rawPlacedImage.sourceHeight || rawPlacedImage.naturalHeight || rawPlacedImage.imageHeight);
  return {
    id: String(rawPlacedImage.id || createId("answer_sheet_image")),
    rect,
    image: String(image),
    fileName: String(rawPlacedImage.fileName || rawPlacedImage.name || ""),
    sourceWidth: Number.isFinite(sourceWidth) && sourceWidth > 0 ? Math.round(sourceWidth) : 0,
    sourceHeight: Number.isFinite(sourceHeight) && sourceHeight > 0 ? Math.round(sourceHeight) : 0,
  };
}

function normalizeAnswerSheetGroup(rawGroup) {
  if (!rawGroup || typeof rawGroup !== "object") {
    return null;
  }
  const tokenIds = normalizeInterfaceImageIdArray(rawGroup.tokenIds || rawGroup.answerTokenIds);
  const slotIds = normalizeInterfaceImageIdArray(rawGroup.slotIds || rawGroup.answerSlotIds);
  const allowTokenReuse =
    rawGroup.allowTokenReuse === true ||
    rawGroup.allowMultiSlotTokens === true ||
    rawGroup.multiSlotTokens === true;
  return {
    id: String(rawGroup.id || createId("answer_group")),
    name: cleanName(rawGroup.name, "Group"),
    tokenIds,
    slotIds,
    allowTokenReuse,
  };
}

function normalizeAnswerSheetCheckboxGroup(rawGroup) {
  if (!rawGroup || typeof rawGroup !== "object") {
    return null;
  }
  const checkboxIds = normalizeInterfaceImageIdArray(
    rawGroup.checkboxIds || rawGroup.answerCheckboxIds
  );
  const correctCheckboxId = String(rawGroup.correctCheckboxId || rawGroup.correctAnswerCheckboxId || "");
  return {
    id: String(rawGroup.id || createId("answer_checkbox_group")),
    name: cleanName(rawGroup.name, "Checkbox Group"),
    checkboxIds,
    correctCheckboxId,
  };
}

function ensureUniqueIds(items, prefix) {
  const seen = new Set();
  const normalized = [];
  for (const item of items) {
    if (!item || typeof item !== "object") {
      continue;
    }
    let id = String(item.id || createId(prefix));
    if (!id || seen.has(id)) {
      id = createId(prefix);
    }
    seen.add(id);
    normalized.push({ ...item, id });
  }
  return normalized;
}

function normalizeLevelHintImageEntry(rawHintImage) {
  if (!rawHintImage) {
    return null;
  }
  if (typeof rawHintImage === "string") {
    const source = String(rawHintImage).trim();
    if (!source) {
      return null;
    }
    return {
      id: createId("level_hint"),
      image: source,
      fileName: "",
    };
  }
  if (typeof rawHintImage !== "object") {
    return null;
  }
  const image = String(
    rawHintImage.image ||
      rawHintImage.sourceImage ||
      rawHintImage.hintImage ||
      rawHintImage.src ||
      ""
  ).trim();
  if (!image) {
    return null;
  }
  return {
    id: String(rawHintImage.id || createId("level_hint")),
    image,
    fileName: String(rawHintImage.fileName || rawHintImage.name || ""),
  };
}

function normalizeLevelHintImages(rawHintImages) {
  const sourceArray = Array.isArray(rawHintImages) ? rawHintImages : [];
  return ensureUniqueIds(sourceArray.map(normalizeLevelHintImageEntry).filter(Boolean), "level_hint");
}

function normalizeLevelSelectionImageEntry(rawImage, rawFileName = "") {
  let image = "";
  let fileName = String(rawFileName || "");
  if (typeof rawImage === "string") {
    image = String(rawImage).trim();
  } else if (rawImage && typeof rawImage === "object") {
    image = String(rawImage.image || rawImage.sourceImage || rawImage.levelSelectionImage || rawImage.src || "").trim();
    if (!fileName) {
      fileName = String(rawImage.fileName || rawImage.name || "");
    }
  }
  if (!image) {
    return { image: "", fileName: "" };
  }
  return {
    image,
    fileName: String(fileName || ""),
  };
}

function normalizeLevelSelectionImage(levelLike) {
  if (!levelLike || typeof levelLike !== "object") {
    return { image: "", fileName: "" };
  }
  const rawFileName =
    levelLike.levelSelectionImageFileName ||
    levelLike.levelSelectImageFileName ||
    levelLike.selectionImageFileName ||
    levelLike.levelSelectionScreenImageFileName ||
    levelLike.levelCardImageFileName ||
    "";
  const candidateImages = [
    levelLike.levelSelectionImage,
    levelLike.levelSelectImage,
    levelLike.selectionImage,
    levelLike.levelSelectionScreenImage,
    levelLike.levelSelectScreenImage,
    levelLike.levelCardImage,
    levelLike.levelSelectCardImage,
  ];
  for (const candidateImage of candidateImages) {
    const normalized = normalizeLevelSelectionImageEntry(candidateImage, rawFileName);
    if (normalized.image) {
      return normalized;
    }
  }
  return { image: "", fileName: "" };
}

function normalizeLevelDemoInclusion(levelLike) {
  if (!levelLike || typeof levelLike !== "object") {
    return false;
  }
  if (Object.prototype.hasOwnProperty.call(levelLike, "includeInDemo")) {
    return Boolean(levelLike.includeInDemo);
  }
  return Boolean(
    levelLike.inDemo ||
      levelLike.isDemoLevel ||
      levelLike.demoLevel ||
      levelLike.includeInDemoBuild ||
      levelLike.demo
  );
}

function isLevelIncludedInDemo(level) {
  return normalizeLevelDemoInclusion(level);
}

function normalizeAnswerSheet(rawSheet) {
  if (!rawSheet || typeof rawSheet !== "object") {
    return createEmptyAnswerSheet();
  }
  const width = Number(rawSheet.width || rawSheet.imageWidth);
  const height = Number(rawSheet.height || rawSheet.imageHeight);
  const rawSlots = Array.isArray(rawSheet.slots) ? rawSheet.slots : Array.isArray(rawSheet.answerSlots) ? rawSheet.answerSlots : [];
  const rawTokens = Array.isArray(rawSheet.tokens)
    ? rawSheet.tokens
    : Array.isArray(rawSheet.answerTokens)
    ? rawSheet.answerTokens
    : [];
  const rawCheckboxes = Array.isArray(rawSheet.checkboxes)
    ? rawSheet.checkboxes
    : Array.isArray(rawSheet.answerCheckboxes)
    ? rawSheet.answerCheckboxes
    : [];
  const rawLabels = Array.isArray(rawSheet.labels)
    ? rawSheet.labels
    : Array.isArray(rawSheet.answerLabels)
    ? rawSheet.answerLabels
    : [];
  const rawGroupBoxes = Array.isArray(rawSheet.groupBoxes)
    ? rawSheet.groupBoxes
    : Array.isArray(rawSheet.groupboxes)
    ? rawSheet.groupboxes
    : Array.isArray(rawSheet.answerGroupBoxes)
    ? rawSheet.answerGroupBoxes
    : [];
  const rawPlacedImages = Array.isArray(rawSheet.placedImages)
    ? rawSheet.placedImages
    : Array.isArray(rawSheet.overlayImages)
    ? rawSheet.overlayImages
    : [];
  const rawGroups = Array.isArray(rawSheet.groups)
    ? rawSheet.groups
    : Array.isArray(rawSheet.answerGroups)
    ? rawSheet.answerGroups
    : [];
  const rawCheckboxGroups = Array.isArray(rawSheet.checkboxGroups)
    ? rawSheet.checkboxGroups
    : Array.isArray(rawSheet.answerCheckboxGroups)
    ? rawSheet.answerCheckboxGroups
    : [];
  const rawTextStyle = rawSheet.textStyle && typeof rawSheet.textStyle === "object" ? rawSheet.textStyle : {};
  const legacyTextColor = findFirstAnswerSheetItemTextColor(rawTokens) || findFirstAnswerSheetItemTextColor(rawLabels);

  const tokens = ensureUniqueIds(rawTokens.map(normalizeAnswerSheetToken).filter(Boolean), "answer_token");
  const checkboxes = ensureUniqueIds(rawCheckboxes.map(normalizeAnswerSheetCheckbox).filter(Boolean), "answer_checkbox");
  const labels = ensureUniqueIds(rawLabels.map(normalizeAnswerSheetLabel).filter(Boolean), "answer_label");
  const groupBoxes = ensureUniqueIds(rawGroupBoxes.map(normalizeAnswerSheetGroupBox).filter(Boolean), "answer_groupbox");
  const placedImages = ensureUniqueIds(
    rawPlacedImages.map(normalizeAnswerSheetPlacedImage).filter(Boolean),
    "answer_sheet_image"
  );
  const tokenIdSet = new Set(tokens.map((token) => token.id));
  const slots = ensureUniqueIds(rawSlots.map(normalizeAnswerSheetSlot).filter(Boolean), "answer_slot").map((slot) => ({
    ...slot,
    correctTokenId: tokenIdSet.has(slot.correctTokenId) ? slot.correctTokenId : "",
  }));
  const slotIdSet = new Set(slots.map((slot) => slot.id));
  const groups = ensureUniqueIds(rawGroups.map(normalizeAnswerSheetGroup).filter(Boolean), "answer_group")
    .map((group) => ({
      ...group,
      tokenIds: normalizeInterfaceImageIdArray(group.tokenIds).filter((id) => tokenIdSet.has(id)),
      slotIds: normalizeInterfaceImageIdArray(group.slotIds).filter((id) => slotIdSet.has(id)),
    }))
    .filter((group) => group.tokenIds.length && group.slotIds.length);
  const checkboxIdSet = new Set(checkboxes.map((checkbox) => checkbox.id));
  const checkboxGroups = ensureUniqueIds(
    rawCheckboxGroups.map(normalizeAnswerSheetCheckboxGroup).filter(Boolean),
    "answer_checkbox_group"
  )
    .map((group) => ({
      ...group,
      checkboxIds: normalizeInterfaceImageIdArray(group.checkboxIds).filter((id) => checkboxIdSet.has(id)),
    }))
    .filter((group) => group.checkboxIds.length);

  return {
    groupMaskImage: rawSheet.groupMaskImage ? String(rawSheet.groupMaskImage) : "",
    groupMaskFileName: String(rawSheet.groupMaskFileName || rawSheet.maskFileName || ""),
    groupMaskWidth: Number.isFinite(Number(rawSheet.groupMaskWidth)) && Number(rawSheet.groupMaskWidth) > 0
      ? Number(rawSheet.groupMaskWidth)
      : ANSWER_SHEET_DEFAULT_WIDTH,
    groupMaskHeight: Number.isFinite(Number(rawSheet.groupMaskHeight)) && Number(rawSheet.groupMaskHeight) > 0
      ? Number(rawSheet.groupMaskHeight)
      : ANSWER_SHEET_DEFAULT_HEIGHT,
    width: Number.isFinite(width) && width > 0 ? width : ANSWER_SHEET_DEFAULT_WIDTH,
    height: Number.isFinite(height) && height > 0 ? height : ANSWER_SHEET_DEFAULT_HEIGHT,
    fontFamily: normalizeAnswerSheetFontFamily(
      rawSheet.fontFamily ||
        rawTextStyle.fontFamily
    ),
    fontWeight: normalizeAnswerSheetFontWeight(
      rawSheet.fontWeight ||
        rawTextStyle.fontWeight
    ),
    textColor: normalizeAnswerSheetTextColor(rawSheet.textColor || rawTextStyle.textColor || legacyTextColor),
    slots,
    tokens,
    checkboxes,
    labels,
    groupBoxes,
    placedImages,
    groups,
    checkboxGroups,
  };
}

function normalizeLevel(inputLevel) {
  if (!inputLevel || typeof inputLevel !== "object") {
    return null;
  }
  const levelSelectionImage = normalizeLevelSelectionImage(inputLevel);
  return {
    id: String(inputLevel.id || createId("level")),
    name: String(inputLevel.name || "Untitled Level"),
    includeInDemo: normalizeLevelDemoInclusion(inputLevel),
    evidence: Array.isArray(inputLevel.evidence) ? inputLevel.evidence.map(normalizeEvidence).filter(Boolean) : [],
    answerSheet: normalizeAnswerSheet(inputLevel.answerSheet),
    hintImages: normalizeLevelHintImages(
      inputLevel.hintImages || inputLevel.hints || inputLevel.hintImageSequence || inputLevel.hintSequence
    ),
    levelSelectionImage: levelSelectionImage.image,
    levelSelectionImageFileName: levelSelectionImage.fileName,
  };
}

function normalizeEvidence(inputEvidence) {
  if (!inputEvidence || typeof inputEvidence !== "object" || !inputEvidence.sourceImage) {
    return null;
  }
  const width = Number(inputEvidence.width);
  const height = Number(inputEvidence.height);
  return {
    id: String(inputEvidence.id || createId("evidence")),
    name: String(inputEvidence.name || "Evidence"),
    sourceImage: String(inputEvidence.sourceImage),
    sourceFileName: String(inputEvidence.sourceFileName || ""),
    width: Number.isFinite(width) && width > 0 ? width : 1,
    height: Number.isFinite(height) && height > 0 ? height : 1,
    hotspots: Array.isArray(inputEvidence.hotspots)
      ? inputEvidence.hotspots.map(normalizeHotspot).filter(Boolean)
      : [],
  };
}

function normalizeHotspot(inputHotspot) {
  if (!inputHotspot || typeof inputHotspot !== "object") {
    return null;
  }
  const x = Number(inputHotspot.x);
  const y = Number(inputHotspot.y);
  const radius = Number(inputHotspot.radius);
  const type = normalizeHotspotType(inputHotspot.type);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(radius)) {
    return null;
  }
  const normalized = {
    id: String(inputHotspot.id || createId("hotspot")),
    x,
    y,
    radius: clamp(Math.round(radius), MIN_RADIUS, MAX_RADIUS),
    type,
    dialogImage: inputHotspot.dialogImage ? String(inputHotspot.dialogImage) : "",
    dialogFileName: String(inputHotspot.dialogFileName || ""),
    closeupImage: inputHotspot.closeupImage ? String(inputHotspot.closeupImage) : "",
    closeupFileName: String(inputHotspot.closeupFileName || ""),
    inventoryBackgroundImage: inputHotspot.inventoryBackgroundImage ? String(inputHotspot.inventoryBackgroundImage) : "",
    inventoryBackgroundFileName: String(inputHotspot.inventoryBackgroundFileName || ""),
    computerBackgroundImage: inputHotspot.computerBackgroundImage ? String(inputHotspot.computerBackgroundImage) : "",
    computerBackgroundFileName: String(inputHotspot.computerBackgroundFileName || ""),
    inventoryItems: Array.isArray(inputHotspot.inventoryItems)
      ? inputHotspot.inventoryItems.map(normalizeInventoryItem).filter(Boolean)
      : [],
    computerInterfaceImageIds: normalizeInterfaceImageIdArray(
      inputHotspot.computerInterfaceImageIds || inputHotspot.interfaceImageIds
    ),
    computerInterfaceImages: Array.isArray(inputHotspot.computerInterfaceImages)
      ? inputHotspot.computerInterfaceImages.map(normalizeInventoryInterfaceImage).filter(Boolean)
      : [],
  };
  normalized.inventoryBackgroundImage = "";
  normalized.inventoryBackgroundFileName = "";
  normalized.computerBackgroundImage = "";
  normalized.computerBackgroundFileName = "";
  if (type === HOTSPOT_TYPE_CLOSEUP) {
    const closeupFields = HOTSPOT_BACKGROUND_FIELDS[HOTSPOT_TYPE_CLOSEUP];
    if (!normalized[closeupFields.imageKey] && normalized.dialogImage) {
      normalized[closeupFields.imageKey] = normalized.dialogImage;
    }
    if (!normalized[closeupFields.fileNameKey] && normalized.dialogFileName) {
      normalized[closeupFields.fileNameKey] = normalized.dialogFileName;
    }
  }
  syncLegacyDialogFieldsFromType(normalized);
  return normalized;
}

function normalizeHotspotType(rawType) {
  if (rawType === HOTSPOT_TYPE_INVENTORY || rawType === HOTSPOT_TYPE_COMPUTER) {
    return rawType;
  }
  return HOTSPOT_TYPE_CLOSEUP;
}

function getBackgroundFieldsForHotspot(hotspot) {
  const type = normalizeHotspotType(hotspot ? hotspot.type : HOTSPOT_TYPE_CLOSEUP);
  return HOTSPOT_BACKGROUND_FIELDS[type];
}

function getActiveBackgroundForHotspot(hotspot) {
  if (!hotspot) {
    return { image: "", fileName: "", type: HOTSPOT_TYPE_CLOSEUP };
  }
  const type = normalizeHotspotType(hotspot.type);
  if (type !== HOTSPOT_TYPE_CLOSEUP) {
    return { image: "", fileName: "", type };
  }
  const fields = HOTSPOT_BACKGROUND_FIELDS[type];
  const image = String(hotspot[fields.imageKey] || hotspot.dialogImage || "");
  const fileName = String(hotspot[fields.fileNameKey] || hotspot.dialogFileName || "");
  return { image, fileName, type };
}

function setActiveBackgroundForHotspot(hotspot, image, fileName) {
  const fields = getBackgroundFieldsForHotspot(hotspot);
  hotspot[fields.imageKey] = String(image || "");
  hotspot[fields.fileNameKey] = String(fileName || "");
  syncLegacyDialogFieldsFromType(hotspot);
}

function clearActiveBackgroundForHotspot(hotspot) {
  setActiveBackgroundForHotspot(hotspot, "", "");
}

function syncLegacyDialogFieldsFromType(hotspot) {
  const active = getActiveBackgroundForHotspot(hotspot);
  hotspot.dialogImage = active.image;
  hotspot.dialogFileName = active.fileName;
}

function normalizeInventoryItem(rawItem) {
  if (!rawItem || typeof rawItem !== "object" || !rawItem.image) {
    return null;
  }
  const interfaceImages = Array.isArray(rawItem.computerInterfaceImages)
    ? rawItem.computerInterfaceImages.map(normalizeInventoryInterfaceImage).filter(Boolean)
    : [];
  const interfaceImageIds = normalizeInterfaceImageIdArray(rawItem.computerInterfaceImageIds || rawItem.interfaceImageIds);
  const hasExplicitComputerInterfaceFlag =
    Object.prototype.hasOwnProperty.call(rawItem, "isComputerInterface") ||
    Object.prototype.hasOwnProperty.call(rawItem, "computerInterface");
  const isComputerInterface = hasExplicitComputerInterfaceFlag
    ? Boolean(rawItem.isComputerInterface || rawItem.computerInterface)
    : interfaceImages.length > 0 || interfaceImageIds.length > 0;
  const hasExplicitLargeViewFlag =
    Object.prototype.hasOwnProperty.call(rawItem, "allowLargeView") ||
    Object.prototype.hasOwnProperty.call(rawItem, "canViewLargeImage") ||
    Object.prototype.hasOwnProperty.call(rawItem, "canViewLargerImage");
  const allowLargeView = hasExplicitLargeViewFlag
    ? Boolean(rawItem.allowLargeView || rawItem.canViewLargeImage || rawItem.canViewLargerImage)
    : false;
  return {
    id: String(rawItem.id || createId("item")),
    image: String(rawItem.image),
    fileName: String(rawItem.fileName || "Inventory item"),
    sourceInventoryImageId: String(rawItem.sourceInventoryImageId || rawItem.inventoryImageId || ""),
    allowLargeView,
    isComputerInterface,
    computerInterfaceImageIds: interfaceImageIds,
    computerInterfaceImages: interfaceImages,
  };
}

function normalizeInventoryInterfaceImage(rawInterfaceImage) {
  if (!rawInterfaceImage || typeof rawInterfaceImage !== "object" || !rawInterfaceImage.image) {
    return null;
  }
  const triggerRect = normalizeInterfaceTriggerRect(
    rawInterfaceImage.triggerRect || rawInterfaceImage.clickRect || rawInterfaceImage.hitRect
  );
  return {
    id: String(rawInterfaceImage.id || createId("interface")),
    image: String(rawInterfaceImage.image),
    fileName: String(rawInterfaceImage.fileName || "Interface image"),
    triggerRect,
  };
}

function normalizeInterfaceImageLibraryEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object" || !rawEntry.image) {
    return null;
  }
  const triggerRect = normalizeInterfaceTriggerRect(rawEntry.triggerRect || rawEntry.clickRect || rawEntry.hitRect);
  return {
    id: String(rawEntry.id || createId("interface")),
    image: String(rawEntry.image),
    fileName: String(rawEntry.fileName || "Interface image"),
    triggerRect,
  };
}

function normalizeInventoryImageLibraryEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object" || !rawEntry.image) {
    return null;
  }
  return {
    id: String(rawEntry.id || createId("inventory_library")),
    image: String(rawEntry.image),
    fileName: String(rawEntry.fileName || "Inventory image"),
  };
}

function normalizeSoundEffectVolume(rawVolume, fallback = SOUND_EFFECT_DEFAULT_VOLUME) {
  const numericFallback = Number(fallback);
  const fallbackValue = clamp(
    Number.isFinite(numericFallback) ? numericFallback : SOUND_EFFECT_DEFAULT_VOLUME,
    SOUND_EFFECT_VOLUME_MIN,
    SOUND_EFFECT_VOLUME_MAX
  );
  if (rawVolume === null || rawVolume === undefined || rawVolume === "") {
    return fallbackValue;
  }
  const numericValue = Number(rawVolume);
  if (!Number.isFinite(numericValue)) {
    return fallbackValue;
  }
  if (numericValue > SOUND_EFFECT_VOLUME_MAX && numericValue <= 100) {
    return clamp(numericValue / 100, SOUND_EFFECT_VOLUME_MIN, SOUND_EFFECT_VOLUME_MAX);
  }
  return clamp(numericValue, SOUND_EFFECT_VOLUME_MIN, SOUND_EFFECT_VOLUME_MAX);
}

function formatSoundEffectVolumeInputValue(volume) {
  return normalizeSoundEffectVolume(volume).toFixed(2);
}

function formatSoundEffectVolumePercentLabel(volume) {
  const percent = Math.round(normalizeSoundEffectVolume(volume) * 100);
  return `${percent}%`;
}

function createEmptySoundEffectSlot() {
  return {
    audio: "",
    fileName: "",
    mimeType: "",
    volume: SOUND_EFFECT_DEFAULT_VOLUME,
  };
}

function createDefaultSoundEffectSlots() {
  return {
    tokenPickup: createEmptySoundEffectSlot(),
    tokenSlotPlace: createEmptySoundEffectSlot(),
    checkboxClick: createEmptySoundEffectSlot(),
    checkboxUncheck: createEmptySoundEffectSlot(),
    newHintReveal: createEmptySoundEffectSlot(),
    answerSheetAllCorrect: createEmptySoundEffectSlot(),
    medalsCaseOpen: createEmptySoundEffectSlot(),
    medalsCaseClose: createEmptySoundEffectSlot(),
  };
}

function getRawSoundEffectSlotByKey(rawSlots, slotKey) {
  if (!rawSlots || typeof rawSlots !== "object") {
    return null;
  }
  const direct = rawSlots[slotKey];
  if (direct && typeof direct === "object") {
    return direct;
  }
  const aliasMap = {
    tokenPickup: ["token_pickup", "pickup", "pickUp", "tokenPickupSound", "tokenPickupSfx"],
    tokenSlotPlace: ["token_slot_place", "slotPlace", "slot", "tokenSlotSound", "tokenInsertSfx"],
    checkboxClick: ["checkbox", "check", "checkboxClickSound", "checkboxSfx", "checkboxToggleSfx"],
    checkboxUncheck: ["checkboxUncheckSound", "checkboxUncheckSfx", "checkboxOffSfx", "checkboxUntickSfx", "uncheck"],
    newHintReveal: ["new_hint_reveal", "newHint", "hintReveal", "hintRevealedSound", "newHintRevealSfx", "hintSfx"],
    answerSheetAllCorrect: [
      "answer_sheet_all_correct",
      "answerSheetComplete",
      "answerSheetSolved",
      "allCorrectSound",
      "allCorrectSfx",
      "answerSheetAllCorrectSfx",
    ],
    medalsCaseOpen: ["medalsCaseOpenSound", "medalsCaseOpenSfx", "medalCabinetOpenSound", "medalCabinetOpenSfx"],
    medalsCaseClose: [
      "medalsCaseCloseSound",
      "medalsCaseCloseSfx",
      "medalCabinetCloseSound",
      "medalCabinetCloseSfx",
    ],
  };
  const aliases = aliasMap[slotKey] || [];
  for (const alias of aliases) {
    const candidate = rawSlots[alias];
    if (candidate && typeof candidate === "object") {
      return candidate;
    }
  }
  return null;
}

function normalizeSoundEffectSlotEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object") {
    return createEmptySoundEffectSlot();
  }
  const audio = String(rawEntry.audio || rawEntry.source || rawEntry.dataUrl || "");
  if (!audio) {
    return createEmptySoundEffectSlot();
  }
  return {
    audio,
    fileName: String(rawEntry.fileName || rawEntry.name || "Sound effect").trim(),
    mimeType: String(rawEntry.mimeType || rawEntry.type || "").trim(),
    volume: normalizeSoundEffectVolume(
      rawEntry.volume ?? rawEntry.volumeScalar ?? rawEntry.gain ?? rawEntry.volumePercent,
      SOUND_EFFECT_DEFAULT_VOLUME
    ),
  };
}

function normalizeSoundEffectLibraryEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object") {
    return null;
  }
  const slotLikeEntry = normalizeSoundEffectSlotEntry(rawEntry);
  if (!slotLikeEntry.audio) {
    return null;
  }
  return {
    id: String(rawEntry.id || createId("sound_effect")),
    ...slotLikeEntry,
  };
}

function assignNormalizedSoundEffectSlotFromLegacyEntries(sourceEntries, keywordFragments = []) {
  if (!Array.isArray(sourceEntries) || !sourceEntries.length) {
    return createEmptySoundEffectSlot();
  }
  const normalizedKeywords = keywordFragments.map((value) => String(value || "").toLowerCase()).filter(Boolean);
  if (normalizedKeywords.length) {
    const keywordMatchIndex = sourceEntries.findIndex((entry) => {
      const fileName = String(entry.fileName || "").toLowerCase();
      return normalizedKeywords.some((fragment) => fileName.includes(fragment));
    });
    if (keywordMatchIndex >= 0) {
      const [entry] = sourceEntries.splice(keywordMatchIndex, 1);
      return normalizeSoundEffectSlotEntry(entry);
    }
  }
  const [entry] = sourceEntries.splice(0, 1);
  return normalizeSoundEffectSlotEntry(entry);
}

function normalizeSoundEffectSlots(rawSlots, rawLibrary = []) {
  const normalized = createDefaultSoundEffectSlots();
  SOUND_EFFECT_SLOT_DEFINITIONS.forEach((definition) => {
    const rawSlotEntry = getRawSoundEffectSlotByKey(rawSlots, definition.key);
    normalized[definition.key] = normalizeSoundEffectSlotEntry(rawSlotEntry);
  });

  const hasAssignedSlot = SOUND_EFFECT_SLOT_DEFINITIONS.some((definition) => Boolean(normalized[definition.key].audio));
  if (hasAssignedSlot) {
    return normalized;
  }

  const legacyEntries = Array.isArray(rawLibrary)
    ? rawLibrary.map(normalizeSoundEffectLibraryEntry).filter(Boolean)
    : [];
  if (!legacyEntries.length) {
    return normalized;
  }

  normalized.tokenPickup = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "pickup",
    "pick up",
    "grab",
  ]);
  normalized.tokenSlotPlace = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "slot",
    "insert",
    "place",
    "drop",
  ]);
  normalized.checkboxClick = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "checkbox",
    "check",
    "tick",
    "toggle",
    "click",
  ]);
  normalized.checkboxUncheck = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "uncheck",
    "untick",
    "checkbox off",
    "checkbox uncheck",
    "toggle off",
  ]);
  normalized.newHintReveal = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "new hint",
    "hint reveal",
    "hint",
    "reveal",
    "clue",
  ]);
  normalized.answerSheetAllCorrect = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "all correct",
    "solved",
    "complete",
    "victory",
    "success",
  ]);
  normalized.medalsCaseOpen = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "medals open",
    "medal open",
    "case open",
    "cabinet open",
  ]);
  normalized.medalsCaseClose = assignNormalizedSoundEffectSlotFromLegacyEntries(legacyEntries, [
    "medals close",
    "medal close",
    "case close",
    "cabinet close",
  ]);
  return normalized;
}

function normalizeGuiImageFrameSources(rawSources) {
  if (!Array.isArray(rawSources)) {
    return [];
  }
  const seenSources = new Set();
  const normalized = [];
  rawSources.forEach((source) => {
    const normalizedSource = String(source || "").trim();
    if (!normalizedSource || seenSources.has(normalizedSource)) {
      return;
    }
    seenSources.add(normalizedSource);
    normalized.push(normalizedSource);
  });
  return normalized;
}

function getGuiImageFrameSources(entry) {
  if (!entry || typeof entry !== "object") {
    return [];
  }
  const normalizedFrames = normalizeGuiImageFrameSources(entry.frameImages);
  if (normalizedFrames.length) {
    return normalizedFrames;
  }
  const primaryImage = String(entry.image || "").trim();
  return primaryImage ? [primaryImage] : [];
}

function getGuiImageFrameCount(entry) {
  return getGuiImageFrameSources(entry).length;
}

function getGuiImageFrameSourceAtProgress(entry, progress = 0) {
  const frameSources = getGuiImageFrameSources(entry);
  if (!frameSources.length) {
    return "";
  }
  const clampedProgress = clamp(Number(progress) || 0, 0, 1);
  const frameIndex = clamp(Math.round(clampedProgress * Math.max(0, frameSources.length - 1)), 0, frameSources.length - 1);
  return String(frameSources[frameIndex] || "").trim();
}

function getGuiImageFrameSourcesByProgressPreference(entry, progress = 0) {
  const frameSources = getGuiImageFrameSources(entry);
  if (!frameSources.length) {
    return [];
  }
  const clampedProgress = clamp(Number(progress) || 0, 0, 1);
  const frameIndex = clamp(Math.round(clampedProgress * Math.max(0, frameSources.length - 1)), 0, frameSources.length - 1);
  const orderedSources = [];
  for (let index = frameIndex; index >= 0; index -= 1) {
    orderedSources.push(String(frameSources[index] || "").trim());
  }
  for (let index = frameIndex + 1; index < frameSources.length; index += 1) {
    orderedSources.push(String(frameSources[index] || "").trim());
  }
  return orderedSources.filter(Boolean);
}

function normalizeGuiImageLibraryEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object") {
    return null;
  }
  const normalizedFrameSources = normalizeGuiImageFrameSources(
    rawEntry.frameImages || rawEntry.frames || rawEntry.images || rawEntry.sequence
  );
  const primaryImage = String(rawEntry.image || normalizedFrameSources[0] || "").trim();
  if (!primaryImage) {
    return null;
  }
  const frameImages = normalizedFrameSources.length
    ? normalizeGuiImageFrameSources([primaryImage, ...normalizedFrameSources])
    : [primaryImage];
  const triggerRect = normalizeInterfaceTriggerRect(
    rawEntry.triggerRect || rawEntry.clickRect || rawEntry.hitRect || rawEntry.backgroundTriggerRect
  );
  const isBackground = Boolean(rawEntry.isBackground || rawEntry.background);
  return {
    id: String(rawEntry.id || createId("gui_library")),
    image: primaryImage,
    frameImages: frameImages.length > 1 ? frameImages : null,
    fileName: String(rawEntry.fileName || "GUI image"),
    isBackground,
    triggerRect: isBackground ? triggerRect : null,
  };
}

function createDefaultSettingsGuiAssets() {
  return {
    sliderFill: "",
    sliderHandle: "",
    checkmark: "",
    closeButton: "",
    [GUI_QUIT_WINDOW_SLOT_KEY]: "",
    [GUI_MEDAL_CABINET_SLOT_KEY]: "",
    [GUI_DEMO_MEDAL_CABINET_SLOT_KEY]: "",
    [GUI_VIEW_MEDALS_BUTTON_SLOT_KEY]: "",
    hintsButtonIdle: "",
    hintsButtonPressed: "",
    checkAnswersFillIdleFrames: "",
    checkAnswersFillPressedFrames: "",
    cursorDefault: "",
    cursorPointer: "",
    cursorGrabbing: "",
  };
}

function normalizeSettingsGuiAssets(rawAssets) {
  const fallback = createDefaultSettingsGuiAssets();
  if (!rawAssets || typeof rawAssets !== "object") {
    return fallback;
  }
  return {
    sliderFill: String(rawAssets.sliderFill || rawAssets.sliderFillImageId || "").trim(),
    sliderHandle: String(rawAssets.sliderHandle || rawAssets.sliderHandleImageId || "").trim(),
    checkmark: String(rawAssets.checkmark || rawAssets.checkmarkImageId || "").trim(),
    closeButton: String(rawAssets.closeButton || rawAssets.closeButtonImageId || rawAssets.closeIcon || "").trim(),
    [GUI_QUIT_WINDOW_SLOT_KEY]: String(
      rawAssets[GUI_QUIT_WINDOW_SLOT_KEY] ||
        rawAssets.quitWindowImageId ||
        rawAssets.quitDialog ||
        rawAssets.quitDialogImageId ||
        ""
    ).trim(),
    [GUI_MEDAL_CABINET_SLOT_KEY]: String(
      rawAssets[GUI_MEDAL_CABINET_SLOT_KEY] ||
        rawAssets.levelSelectMedals ||
        rawAssets.medalCabinet ||
        rawAssets.medalCabinetFrames ||
        ""
    ).trim(),
    [GUI_DEMO_MEDAL_CABINET_SLOT_KEY]: String(
      rawAssets[GUI_DEMO_MEDAL_CABINET_SLOT_KEY] ||
        rawAssets.demoLevelSelectMedals ||
        rawAssets.demoMedalCabinet ||
        rawAssets.demoMedalCabinetFrames ||
        ""
    ).trim(),
    [GUI_VIEW_MEDALS_BUTTON_SLOT_KEY]: String(
      rawAssets[GUI_VIEW_MEDALS_BUTTON_SLOT_KEY] ||
        rawAssets.viewMedalsButton ||
        rawAssets.viewMedals ||
        ""
    ).trim(),
    hintsButtonIdle: String(rawAssets.hintsButtonIdle || rawAssets.hintsIdle || "").trim(),
    hintsButtonPressed: String(rawAssets.hintsButtonPressed || rawAssets.hintsPressed || "").trim(),
    checkAnswersFillIdleFrames: String(
      rawAssets.checkAnswersFillIdleFrames ||
        rawAssets.checkAnswersFillIdle ||
        rawAssets.checkAnswersButtonHoldIdleFrames ||
        rawAssets.resultsButtonHoldIdleFrames ||
        ""
    ).trim(),
    checkAnswersFillPressedFrames: String(
      rawAssets.checkAnswersFillPressedFrames ||
        rawAssets.checkAnswersFillPressed ||
        rawAssets.checkAnswersButtonHoldPressedFrames ||
        rawAssets.resultsButtonHoldPressedFrames ||
        ""
    ).trim(),
    cursorDefault: String(
      rawAssets.cursorDefault || rawAssets.defaultCursor || rawAssets.mouseCursorDefault || rawAssets.cursorImageId || ""
    ).trim(),
    cursorPointer: String(
      rawAssets.cursorPointer ||
        rawAssets.pointerCursor ||
        rawAssets.clickableCursor ||
        rawAssets.indexFingerCursor ||
        rawAssets.mouseCursorPointer ||
        ""
    ).trim(),
    cursorGrabbing: String(
      rawAssets.cursorGrabbing || rawAssets.grabbingCursor || rawAssets.dragCursor || rawAssets.mouseCursorGrabbing || ""
    ).trim(),
  };
}

function createDefaultGuiBackgroundSlots() {
  return {
    title: "",
    settings: "",
    evidence: "",
    answers: "",
    inventory: "",
  };
}

function normalizeGuiBackgroundSlots(rawSlots) {
  const fallback = createDefaultGuiBackgroundSlots();
  if (!rawSlots || typeof rawSlots !== "object") {
    return fallback;
  }
  return {
    title: String(
      rawSlots.title ||
        rawSlots.titleBackground ||
        rawSlots.titleScreen ||
        rawSlots.titleScreenBackground ||
        rawSlots.titleBackgroundImageId ||
        rawSlots.titleScreenBackgroundImageId ||
        ""
    ).trim(),
    settings: String(rawSlots.settings || rawSlots.settingsBackground || rawSlots.settingsBackgroundImageId || "").trim(),
    evidence: String(rawSlots.evidence || rawSlots.evidenceBackground || rawSlots.evidenceBackgroundImageId || "").trim(),
    answers: String(rawSlots.answers || rawSlots.answersBackground || rawSlots.answersBackgroundImageId || "").trim(),
    inventory: String(rawSlots.inventory || rawSlots.inventoryBackground || rawSlots.inventoryBackgroundImageId || "").trim(),
  };
}

function migrateLegacyInventoryImagesInState(targetState) {
  const inventoryLibrary = Array.isArray(targetState.inventoryImageLibrary)
    ? targetState.inventoryImageLibrary.map(normalizeInventoryImageLibraryEntry).filter(Boolean)
    : [];
  const normalizedLibrary = [];
  const byId = new Map();
  const byImage = new Map();
  const idCollisionCount = new Map();

  const registerInventoryImage = (rawImageSource, rawFileName, rawRequestedId = "") => {
    const imageSource = String(rawImageSource || "");
    if (!imageSource) {
      return null;
    }
    const existingByImage = byImage.get(imageSource);
    if (existingByImage) {
      const existing = byId.get(existingByImage);
      if (existing && (!existing.fileName || existing.fileName === "Inventory image") && rawFileName) {
        existing.fileName = String(rawFileName);
      }
      return existingByImage;
    }

    const requestedId = String(rawRequestedId || createId("inventory_library"));
    const seenCount = idCollisionCount.get(requestedId) || 0;
    idCollisionCount.set(requestedId, seenCount + 1);
    const nextId = seenCount ? `${requestedId}_${seenCount + 1}` : requestedId;

    const created = {
      id: nextId,
      image: imageSource,
      fileName: String(rawFileName || "Inventory image"),
    };
    normalizedLibrary.push(created);
    byId.set(created.id, created);
    byImage.set(created.image, created.id);
    return created.id;
  };

  for (const entry of inventoryLibrary) {
    registerInventoryImage(entry.image, entry.fileName, entry.id);
  }

  for (const level of targetState.levels) {
    if (!level || !Array.isArray(level.evidence)) {
      continue;
    }
    for (const evidence of level.evidence) {
      if (!evidence || !Array.isArray(evidence.hotspots)) {
        continue;
      }
      for (const hotspot of evidence.hotspots) {
        if (!hotspot || !Array.isArray(hotspot.inventoryItems)) {
          continue;
        }
        for (const item of hotspot.inventoryItems) {
          if (!item || typeof item !== "object" || !item.image) {
            continue;
          }
          const registeredId = registerInventoryImage(item.image, item.fileName, item.sourceInventoryImageId);
          item.sourceInventoryImageId = String(registeredId || "");
        }
      }
    }
  }

  targetState.inventoryImageLibrary = normalizedLibrary;
}

function normalizeInterfaceImageIdArray(rawIds) {
  if (!Array.isArray(rawIds)) {
    return [];
  }
  const seen = new Set();
  const ids = [];
  for (const rawId of rawIds) {
    const id = String(rawId || "").trim();
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    ids.push(id);
  }
  return ids;
}

function migrateLegacyInterfaceImagesInState(targetState) {
  const library = Array.isArray(targetState.interfaceImageLibrary)
    ? targetState.interfaceImageLibrary.map(normalizeInterfaceImageLibraryEntry).filter(Boolean)
    : [];
  const normalizedLibrary = [];
  const byId = new Map();
  const idAliasMap = new Map();
  const idCollisionCount = new Map();
  const byImage = new Map();

  for (const entry of library) {
    const existingId = byImage.get(entry.image);
    if (existingId) {
      const existing = byId.get(existingId);
      if (existing && !existing.triggerRect && entry.triggerRect) {
        existing.triggerRect = { ...entry.triggerRect };
      }
      continue;
    }

    const requestedId = String(entry.id || createId("interface"));
    const seenCount = idCollisionCount.get(requestedId) || 0;
    idCollisionCount.set(requestedId, seenCount + 1);
    const nextId = seenCount ? `${requestedId}_${seenCount + 1}` : requestedId;

    const normalizedEntry = {
      id: nextId,
      image: entry.image,
      fileName: entry.fileName,
      triggerRect: entry.triggerRect ? { ...entry.triggerRect } : null,
    };
    normalizedLibrary.push(normalizedEntry);
    byId.set(nextId, normalizedEntry);
    byImage.set(normalizedEntry.image, normalizedEntry.id);
    if (!idAliasMap.has(requestedId)) {
      idAliasMap.set(requestedId, nextId);
    }
  }

  const registerLegacyImage = (rawImage) => {
    const normalized = normalizeInventoryInterfaceImage(rawImage);
    if (!normalized) {
      return null;
    }
    const existingId = byImage.get(normalized.image);
    if (existingId) {
      const existing = byId.get(existingId);
      if (existing && !existing.triggerRect && normalized.triggerRect) {
        existing.triggerRect = { ...normalized.triggerRect };
      }
      return existingId;
    }

    const requestedId = String(normalized.id || createId("interface"));
    const seenCount = idCollisionCount.get(requestedId) || 0;
    idCollisionCount.set(requestedId, seenCount + 1);
    const nextId = seenCount ? `${requestedId}_${seenCount + 1}` : requestedId;

    const created = {
      id: nextId,
      image: normalized.image,
      fileName: normalized.fileName,
      triggerRect: normalized.triggerRect ? { ...normalized.triggerRect } : null,
    };
    normalizedLibrary.push(created);
    byId.set(nextId, created);
    byImage.set(created.image, created.id);
    if (!idAliasMap.has(requestedId)) {
      idAliasMap.set(requestedId, nextId);
    }
    return created.id;
  };

  const normalizeReferenceIds = (rawIds) =>
    normalizeInterfaceImageIdArray(rawIds)
      .map((id) => idAliasMap.get(id) || id)
      .filter((id) => byId.has(id));

  for (const level of targetState.levels) {
    if (!level || !Array.isArray(level.evidence)) {
      continue;
    }
    for (const evidence of level.evidence) {
      if (!evidence || !Array.isArray(evidence.hotspots)) {
        continue;
      }
      for (const hotspot of evidence.hotspots) {
        if (!hotspot || typeof hotspot !== "object") {
          continue;
        }
        const hotspotAssignedIds = [];
        const hotspotSeenIds = new Set();
        for (const id of normalizeReferenceIds(hotspot.computerInterfaceImageIds)) {
          if (hotspotSeenIds.has(id)) {
            continue;
          }
          hotspotSeenIds.add(id);
          hotspotAssignedIds.push(id);
        }
        const legacyHotspotImages = Array.isArray(hotspot.computerInterfaceImages) ? hotspot.computerInterfaceImages : [];
        for (const legacyImage of legacyHotspotImages) {
          const id = registerLegacyImage(legacyImage);
          if (!id || hotspotSeenIds.has(id)) {
            continue;
          }
          hotspotSeenIds.add(id);
          hotspotAssignedIds.push(id);
        }
        hotspot.computerInterfaceImageIds = hotspotAssignedIds;
        delete hotspot.computerInterfaceImages;

        if (!Array.isArray(hotspot.inventoryItems)) {
          hotspot.inventoryItems = [];
          continue;
        }
        for (const item of hotspot.inventoryItems) {
          if (!item || typeof item !== "object") {
            continue;
          }
          const itemAssignedIds = [];
          const itemSeenIds = new Set();
          for (const id of normalizeReferenceIds(item.computerInterfaceImageIds)) {
            if (itemSeenIds.has(id)) {
              continue;
            }
            itemSeenIds.add(id);
            itemAssignedIds.push(id);
          }
          const legacyItemImages = Array.isArray(item.computerInterfaceImages) ? item.computerInterfaceImages : [];
          for (const legacyImage of legacyItemImages) {
            const id = registerLegacyImage(legacyImage);
            if (!id || itemSeenIds.has(id)) {
              continue;
            }
            itemSeenIds.add(id);
            itemAssignedIds.push(id);
          }
          item.computerInterfaceImageIds = itemAssignedIds;
          delete item.computerInterfaceImages;
          if (!item.isComputerInterface && itemAssignedIds.length > 0) {
            item.isComputerInterface = true;
          }
        }
      }
    }
  }

  targetState.interfaceImageLibrary = normalizedLibrary;
}

function normalizeInterfaceTriggerRect(rawRect) {
  if (!rawRect || typeof rawRect !== "object") {
    return null;
  }
  const x = Number(rawRect.x);
  const y = Number(rawRect.y);
  const width = Number(rawRect.width);
  const height = Number(rawRect.height);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(width) || !Number.isFinite(height)) {
    return null;
  }
  if (width <= 0 || height <= 0) {
    return null;
  }
  return {
    x: Math.max(0, x),
    y: Math.max(0, y),
    width: Math.max(1, width),
    height: Math.max(1, height),
  };
}

function ensureSelections(targetState = state) {
  if (!Array.isArray(targetState.levels) || !targetState.levels.length) {
    const fallbackLevel = createLevel(1);
    targetState.levels = [fallbackLevel];
    targetState.selectedLevelId = fallbackLevel.id;
  }
  pruneMissingSettingsGuiAssetIds(targetState);
  pruneMissingGuiBackgroundSlotIds(targetState);
  for (const level of targetState.levels) {
    if (!level || typeof level !== "object") {
      continue;
    }
    level.includeInDemo = normalizeLevelDemoInclusion(level);
    level.answerSheet = normalizeAnswerSheet(level.answerSheet);
    level.hintImages = normalizeLevelHintImages(level.hintImages || level.hints);
    const levelSelectionImage = normalizeLevelSelectionImage(level);
    level.levelSelectionImage = levelSelectionImage.image;
    level.levelSelectionImageFileName = levelSelectionImage.fileName;
  }

  const selectedLevel = targetState.levels.find((level) => level.id === targetState.selectedLevelId) || targetState.levels[0];
  targetState.selectedLevelId = selectedLevel.id;

  if (!selectedLevel.evidence.length) {
    targetState.selectedEvidenceId = null;
    targetState.selectedHotspotId = null;
    return;
  }

  const selectedEvidence = selectedLevel.evidence.find((evidence) => evidence.id === targetState.selectedEvidenceId) || selectedLevel.evidence[0];
  targetState.selectedEvidenceId = selectedEvidence.id;

  if (!selectedEvidence.hotspots.length) {
    targetState.selectedHotspotId = null;
    return;
  }

  const selectedHotspot =
    selectedEvidence.hotspots.find((hotspot) => hotspot.id === targetState.selectedHotspotId) || selectedEvidence.hotspots[0];
  targetState.selectedHotspotId = selectedHotspot.id;
}

function getSelectedLevel() {
  return state.levels.find((level) => level.id === state.selectedLevelId) || null;
}

function getAnswerSheetForLevel(level) {
  if (!level || typeof level !== "object") {
    return createEmptyAnswerSheet();
  }
  if (!level.answerSheet || typeof level.answerSheet !== "object") {
    level.answerSheet = createEmptyAnswerSheet();
  } else {
    level.answerSheet = normalizeAnswerSheet(level.answerSheet);
  }
  return level.answerSheet;
}

function getLevelHintImages(level) {
  if (!level || typeof level !== "object") {
    return [];
  }
  level.hintImages = normalizeLevelHintImages(level.hintImages || level.hints);
  return level.hintImages;
}

function getLevelSelectionImage(level) {
  if (!level || typeof level !== "object") {
    return { image: "", fileName: "" };
  }
  const normalized = normalizeLevelSelectionImage(level);
  level.levelSelectionImage = normalized.image;
  level.levelSelectionImageFileName = normalized.fileName;
  return normalized;
}

function getSelectedEvidence() {
  const level = getSelectedLevel();
  if (!level) {
    return null;
  }
  return level.evidence.find((evidence) => evidence.id === state.selectedEvidenceId) || null;
}

function getSelectedHotspot() {
  const evidence = getSelectedEvidence();
  if (!evidence) {
    return null;
  }
  return evidence.hotspots.find((hotspot) => hotspot.id === state.selectedHotspotId) || null;
}

function getInventoryImageLibrary(targetState = state) {
  if (!targetState || !Array.isArray(targetState.inventoryImageLibrary)) {
    if (targetState) {
      targetState.inventoryImageLibrary = [];
    }
    return [];
  }
  return targetState.inventoryImageLibrary;
}

function getInventoryImageById(imageId, targetState = state) {
  if (!imageId) {
    return null;
  }
  const library = getInventoryImageLibrary(targetState);
  return library.find((entry) => entry.id === imageId) || null;
}

function createOrReuseInventoryImageLibraryEntry(imageSource, fileName, targetState = state, options = {}) {
  if (!imageSource) {
    return null;
  }
  const allowDuplicateImage = Boolean(options.allowDuplicateImage);
  const library = getInventoryImageLibrary(targetState);
  const existing = library.find((entry) => entry.image === imageSource);
  if (existing && !allowDuplicateImage) {
    if ((!existing.fileName || existing.fileName === "Inventory image") && fileName) {
      existing.fileName = String(fileName);
    }
    return existing;
  }
  const created = {
    id: createId("inventory_library"),
    image: String(imageSource),
    fileName: String(fileName || "Inventory image"),
  };
  library.push(created);
  return created;
}

function getGuiImageLibrary(targetState = state) {
  if (!targetState || !Array.isArray(targetState.guiImageLibrary)) {
    if (targetState) {
      targetState.guiImageLibrary = [];
    }
    return [];
  }
  return targetState.guiImageLibrary;
}

function getSettingsGuiAssets(targetState = state) {
  if (!targetState || typeof targetState !== "object") {
    return createDefaultSettingsGuiAssets();
  }
  targetState.settingsGuiAssets = normalizeSettingsGuiAssets(targetState.settingsGuiAssets);
  return targetState.settingsGuiAssets;
}

function getSettingsGuiAssetSlotLabel(slotKey) {
  return SETTINGS_GUI_ASSET_SLOT_LABELS[slotKey] || slotKey;
}

function normalizeLevelPreviewCursorMode(mode) {
  const normalizedMode = String(mode || "").trim().toLowerCase();
  if (normalizedMode === "pointer" || normalizedMode === "grabbing") {
    return normalizedMode;
  }
  return "default";
}

function getLevelPreviewCursorStyle(mode, targetState = state) {
  const normalizedMode = normalizeLevelPreviewCursorMode(mode);
  const fallbackCursor = LEVEL_PREVIEW_CURSOR_FALLBACK_BY_MODE[normalizedMode] || "default";
  const slotKey = LEVEL_PREVIEW_CURSOR_SLOT_KEY_BY_MODE[normalizedMode];
  if (!slotKey) {
    return fallbackCursor;
  }
  const cursorEntry = getSettingsGuiAssetImageBySlot(slotKey, targetState);
  const cursorSource = cursorEntry && cursorEntry.image ? String(cursorEntry.image).trim() : "";
  if (!cursorSource) {
    return fallbackCursor;
  }
  const escapedCursorSource = cursorSource.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `url("${escapedCursorSource}") 0 0, ${fallbackCursor}`;
}

function getLevelPreviewCursorImageByMode(mode, targetState = state) {
  const normalizedMode = normalizeLevelPreviewCursorMode(mode);
  const slotKey = LEVEL_PREVIEW_CURSOR_SLOT_KEY_BY_MODE[normalizedMode];
  if (!slotKey) {
    return null;
  }
  const cursorEntry = getSettingsGuiAssetImageBySlot(slotKey, targetState);
  if (!cursorEntry || !cursorEntry.image) {
    return null;
  }
  return getLevelPreviewStageImage(cursorEntry.image);
}

function shouldDrawLevelPreviewStageCursorOverlay(targetState = state) {
  if (!levelPreviewStageCursorOverlayState.visible) {
    return false;
  }
  const cursorImage = getLevelPreviewCursorImageByMode(levelPreviewStageCursorOverlayState.mode, targetState);
  return Boolean(cursorImage && cursorImage.naturalWidth > 0 && cursorImage.naturalHeight > 0);
}

function getLevelPreviewStageCursorCss(mode, targetState = state) {
  const normalizedMode = normalizeLevelPreviewCursorMode(mode);
  const fallbackCursor = LEVEL_PREVIEW_CURSOR_FALLBACK_BY_MODE[normalizedMode] || "default";
  if (!levelPreviewStageCursorOverlayState.visible) {
    return fallbackCursor;
  }
  const cursorImage = getLevelPreviewCursorImageByMode(normalizedMode, targetState);
  return cursorImage ? "none" : fallbackCursor;
}

function setLevelPreviewStageCursorOverlayPosition(point, visible = true, targetState = state) {
  const nextVisible =
    Boolean(visible) &&
    Boolean(point) &&
    Number.isFinite(Number(point.x)) &&
    Number.isFinite(Number(point.y));
  const cursorState = levelPreviewStageCursorOverlayState;
  let changed = false;
  if (cursorState.visible !== nextVisible) {
    cursorState.visible = nextVisible;
    changed = true;
  }
  if (nextVisible) {
    const nextX = Number(point.x);
    const nextY = Number(point.y);
    if (Math.abs(nextX - cursorState.x) > 0.01 || Math.abs(nextY - cursorState.y) > 0.01) {
      cursorState.x = nextX;
      cursorState.y = nextY;
      changed = true;
    }
  }
  if (elements.levelPreviewStageCanvas) {
    const nextCursor = getLevelPreviewStageCursorCss(cursorState.mode, targetState);
    if (elements.levelPreviewStageCanvas.style.cursor !== nextCursor) {
      elements.levelPreviewStageCanvas.style.cursor = nextCursor;
    }
  }
  return changed;
}

function resetLevelPreviewStageCursorOverlayState(targetState = state) {
  levelPreviewStageCursorOverlayState.mode = "default";
  levelPreviewStageCursorOverlayState.x = 0;
  levelPreviewStageCursorOverlayState.y = 0;
  levelPreviewStageCursorOverlayState.visible = false;
  if (elements.levelPreviewStageCanvas) {
    elements.levelPreviewStageCanvas.style.cursor = getLevelPreviewStageCursorCss("default", targetState);
  }
}

function drawLevelPreviewStageCursorOverlay(stageCtx, gameRect, targetState = state) {
  if (!stageCtx || !gameRect || !shouldDrawLevelPreviewStageCursorOverlay(targetState)) {
    return;
  }
  const cursorImage = getLevelPreviewCursorImageByMode(levelPreviewStageCursorOverlayState.mode, targetState);
  if (!cursorImage || cursorImage.naturalWidth <= 0 || cursorImage.naturalHeight <= 0) {
    return;
  }
  const scaleX = Number(gameRect.width || 0) / LEVEL_PREVIEW_GAME_NATIVE_WIDTH;
  const scaleY = Number(gameRect.height || 0) / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT;
  const drawWidth = Math.max(1, cursorImage.naturalWidth * scaleX);
  const drawHeight = Math.max(1, cursorImage.naturalHeight * scaleY);
  drawLevelPreviewImageAtRect(
    stageCtx,
    cursorImage,
    {
      x: levelPreviewStageCursorOverlayState.x,
      y: levelPreviewStageCursorOverlayState.y,
      width: drawWidth,
      height: drawHeight,
    },
    {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
      pixelAlign: true,
    }
  );
}

function setLevelPreviewStageCursor(mode, targetState = state) {
  const normalizedMode = normalizeLevelPreviewCursorMode(mode);
  const modeChanged = levelPreviewStageCursorOverlayState.mode !== normalizedMode;
  levelPreviewStageCursorOverlayState.mode = normalizedMode;
  if (!elements.levelPreviewStageCanvas) {
    return;
  }
  const nextCursor = getLevelPreviewStageCursorCss(normalizedMode, targetState);
  if (elements.levelPreviewStageCanvas.style.cursor === nextCursor) {
    if (modeChanged && shouldDrawLevelPreviewStageCursorOverlay(targetState)) {
      queueLevelPreviewStageCanvasRedraw();
    }
    return;
  }
  elements.levelPreviewStageCanvas.style.cursor = nextCursor;
  if (shouldDrawLevelPreviewStageCursorOverlay(targetState)) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function setAnswerSheetCanvasCursor(mode, targetState = state) {
  if (!elements.answerSheetCanvas) {
    return;
  }
  if (
    elements.levelPreviewStageCanvas &&
    elements.answerSheetCanvas === elements.levelPreviewStageCanvas &&
    elements.levelPreviewModal &&
    !elements.levelPreviewModal.classList.contains("hidden")
  ) {
    setLevelPreviewStageCursor(mode, targetState);
    return;
  }
  const nextCursor = getLevelPreviewCursorStyle(mode, targetState);
  if (elements.answerSheetCanvas.style.cursor === nextCursor) {
    return;
  }
  elements.answerSheetCanvas.style.cursor = nextCursor;
}

function setSettingsGuiAssetSelection(slotKey, imageId, targetState = state) {
  if (!SETTINGS_GUI_ASSET_SLOT_ORDER.includes(slotKey)) {
    return false;
  }
  const settingsAssets = getSettingsGuiAssets(targetState);
  const nextId = String(imageId || "").trim();
  if (nextId && !getGuiImageById(nextId, targetState)) {
    return false;
  }
  if (settingsAssets[slotKey] === nextId) {
    return false;
  }
  settingsAssets[slotKey] = nextId;
  return true;
}

function getSettingsGuiAssetSlotsForImage(imageId, targetState = state) {
  const normalizedId = String(imageId || "").trim();
  if (!normalizedId) {
    return [];
  }
  const settingsAssets = getSettingsGuiAssets(targetState);
  return SETTINGS_GUI_ASSET_SLOT_ORDER.filter((slotKey) => settingsAssets[slotKey] === normalizedId);
}

function getSettingsGuiAssetImageBySlot(slotKey, targetState = state) {
  if (!SETTINGS_GUI_ASSET_SLOT_ORDER.includes(slotKey)) {
    return null;
  }
  const settingsAssets = getSettingsGuiAssets(targetState);
  const imageId = String(settingsAssets[slotKey] || "");
  if (!imageId) {
    return null;
  }
  return getGuiImageById(imageId, targetState);
}

function pruneMissingSettingsGuiAssetIds(targetState = state) {
  const settingsAssets = getSettingsGuiAssets(targetState);
  const libraryIds = new Set(getGuiImageLibrary(targetState).map((entry) => String(entry && entry.id ? entry.id : "")));
  let changed = false;
  SETTINGS_GUI_ASSET_SLOT_ORDER.forEach((slotKey) => {
    const currentId = String(settingsAssets[slotKey] || "");
    if (!currentId) {
      return;
    }
    if (!libraryIds.has(currentId)) {
      settingsAssets[slotKey] = "";
      changed = true;
    }
  });
  return changed;
}

function getGuiBackgroundSlots(targetState = state) {
  if (!targetState || typeof targetState !== "object") {
    return createDefaultGuiBackgroundSlots();
  }
  targetState.guiBackgroundSlots = normalizeGuiBackgroundSlots(targetState.guiBackgroundSlots);
  return targetState.guiBackgroundSlots;
}

function setGuiBackgroundSlotSelection(sectionId, imageId, targetState = state) {
  if (!GUI_BACKGROUND_SECTION_IDS.includes(sectionId)) {
    return false;
  }
  const slots = getGuiBackgroundSlots(targetState);
  const nextId = String(imageId || "").trim();
  if (nextId && !getGuiImageById(nextId, targetState)) {
    return false;
  }
  if (slots[sectionId] === nextId) {
    return false;
  }
  slots[sectionId] = nextId;
  return true;
}

function getGuiBackgroundImageBySection(sectionId, targetState = state) {
  if (!GUI_BACKGROUND_SECTION_IDS.includes(sectionId)) {
    return null;
  }
  const slots = getGuiBackgroundSlots(targetState);
  const imageId = String(slots[sectionId] || "");
  if (!imageId) {
    return null;
  }
  return getGuiImageById(imageId, targetState);
}

function pruneMissingGuiBackgroundSlotIds(targetState = state) {
  const slots = getGuiBackgroundSlots(targetState);
  const libraryIds = new Set(getGuiImageLibrary(targetState).map((entry) => String(entry && entry.id ? entry.id : "")));
  let changed = false;
  GUI_BACKGROUND_SECTION_IDS.forEach((sectionId) => {
    const currentId = String(slots[sectionId] || "");
    if (!currentId) {
      return;
    }
    if (!libraryIds.has(currentId)) {
      slots[sectionId] = "";
      changed = true;
    }
  });
  return changed;
}

function getGuiImageSlotDefinition(slotKey) {
  return GUI_IMAGE_SLOT_DEFINITION_MAP.get(String(slotKey || "")) || null;
}

function getGuiSlotAssignedImageId(slotKey, targetState = state) {
  const definition = getGuiImageSlotDefinition(slotKey);
  if (!definition) {
    return "";
  }
  if (definition.kind === "background") {
    const sectionId = String(definition.sectionId || "");
    const slots = getGuiBackgroundSlots(targetState);
    return String(slots[sectionId] || "");
  }
  const settingsAssets = getSettingsGuiAssets(targetState);
  return String(settingsAssets[definition.key] || "");
}

function getGuiSlotAssignedImage(slotKey, targetState = state) {
  const imageId = getGuiSlotAssignedImageId(slotKey, targetState);
  if (!imageId) {
    return null;
  }
  return getGuiImageById(imageId, targetState);
}

function setGuiSlotAssignedImageId(slotKey, imageId, targetState = state) {
  const definition = getGuiImageSlotDefinition(slotKey);
  if (!definition) {
    return false;
  }
  if (definition.kind === "background") {
    return setGuiBackgroundSlotSelection(definition.sectionId, imageId, targetState);
  }
  return setSettingsGuiAssetSelection(definition.key, imageId, targetState);
}

function getGuiImageById(imageId, targetState = state) {
  if (!imageId) {
    return null;
  }
  const library = getGuiImageLibrary(targetState);
  return library.find((entry) => entry.id === imageId) || null;
}

function isGuiMultiFrameSlotKey(slotKey) {
  return GUI_MULTI_FRAME_SLOT_KEYS.has(String(slotKey || "").trim());
}

function sortGuiFrameSelectionFiles(files) {
  return [...files].sort((left, right) => {
    const leftName = String(left && left.name ? left.name : "");
    const rightName = String(right && right.name ? right.name : "");
    return GUI_FRAME_FILE_NAME_COLLATOR.compare(leftName, rightName);
  });
}

function createOrReuseGuiImageLibraryEntry(imageSource, fileName, targetState = state, options = {}) {
  const normalizedFrameImages = normalizeGuiImageFrameSources(options.frameImages);
  const primaryImage = String(imageSource || normalizedFrameImages[0] || "").trim();
  if (!primaryImage) {
    return null;
  }
  const frameImages = normalizedFrameImages.length ? normalizedFrameImages : [primaryImage];
  const skipReuse = Boolean(options.skipReuse);
  const library = getGuiImageLibrary(targetState);
  const existing = skipReuse ? null : library.find((entry) => entry.image === primaryImage);
  if (existing) {
    if ((!existing.fileName || existing.fileName === "GUI image") && fileName) {
      existing.fileName = String(fileName);
    }
    existing.image = primaryImage;
    if (frameImages.length > 1) {
      existing.frameImages = frameImages;
    } else if (!Array.isArray(existing.frameImages) || existing.frameImages.length <= 1) {
      existing.frameImages = null;
    }
    existing.isBackground = Boolean(existing.isBackground);
    existing.triggerRect = existing.isBackground ? normalizeInterfaceTriggerRect(existing.triggerRect) : null;
    return existing;
  }
  const created = {
    id: createId("gui_library"),
    image: primaryImage,
    frameImages: frameImages.length > 1 ? frameImages : null,
    fileName: String(fileName || "GUI image"),
    isBackground: false,
    triggerRect: null,
  };
  library.push(created);
  return created;
}

function getInterfaceImageLibrary(targetState = state) {
  if (!targetState || !Array.isArray(targetState.interfaceImageLibrary)) {
    if (targetState) {
      targetState.interfaceImageLibrary = [];
    }
    return [];
  }
  return targetState.interfaceImageLibrary;
}

function getInterfaceImageById(imageId, targetState = state) {
  if (!imageId) {
    return null;
  }
  const library = getInterfaceImageLibrary(targetState);
  return library.find((entry) => entry.id === imageId) || null;
}

function getAssignedInterfaceImagesByIds(imageIds, targetState = state) {
  const library = getInterfaceImageLibrary(targetState);
  if (!Array.isArray(imageIds) || !imageIds.length || !library.length) {
    return [];
  }
  const byId = new Map(library.map((entry) => [entry.id, entry]));
  return normalizeInterfaceImageIdArray(imageIds)
    .map((id) => byId.get(id))
    .filter(Boolean);
}

function createOrReuseInterfaceImageLibraryEntry(imageSource, fileName, targetState = state) {
  if (!imageSource) {
    return null;
  }
  const library = getInterfaceImageLibrary(targetState);
  const existing = library.find((entry) => entry.image === imageSource);
  if (existing) {
    if ((!existing.fileName || existing.fileName === "Interface image") && fileName) {
      existing.fileName = String(fileName);
    }
    return existing;
  }
  const created = {
    id: createId("interface"),
    image: String(imageSource),
    fileName: String(fileName || "Interface image"),
    triggerRect: null,
  };
  library.push(created);
  return created;
}

function getSoundEffectSlots(targetState = state) {
  if (!targetState || typeof targetState !== "object") {
    return createDefaultSoundEffectSlots();
  }
  targetState.soundEffectSlots = normalizeSoundEffectSlots(targetState.soundEffectSlots, targetState.soundEffectLibrary);
  return targetState.soundEffectSlots;
}

function getSoundEffectSlotDefinition(slotKey) {
  return SOUND_EFFECT_SLOT_DEFINITION_MAP.get(String(slotKey || "")) || null;
}

function getSoundEffectSlotEntry(slotKey, targetState = state) {
  const definition = getSoundEffectSlotDefinition(slotKey);
  if (!definition) {
    return null;
  }
  const slots = getSoundEffectSlots(targetState);
  const normalizedEntry = normalizeSoundEffectSlotEntry(slots[definition.key]);
  slots[definition.key] = normalizedEntry;
  return normalizedEntry;
}

function assignSoundEffectToSlot(slotKey, audioSource, fileName, mimeType = "", targetState = state) {
  const definition = getSoundEffectSlotDefinition(slotKey);
  if (!definition || !audioSource) {
    return false;
  }
  const slots = getSoundEffectSlots(targetState);
  const previous = normalizeSoundEffectSlotEntry(slots[definition.key]);
  const nextEntry = {
    audio: String(audioSource),
    fileName: String(fileName || previous.fileName || `${definition.label} sound`),
    mimeType: String(mimeType || ""),
    volume: normalizeSoundEffectVolume(previous.volume, SOUND_EFFECT_DEFAULT_VOLUME),
  };
  const changed =
    previous.audio !== nextEntry.audio ||
    previous.fileName !== nextEntry.fileName ||
    previous.mimeType !== nextEntry.mimeType ||
    Math.abs(normalizeSoundEffectVolume(previous.volume) - normalizeSoundEffectVolume(nextEntry.volume)) >= 0.0005;
  slots[definition.key] = nextEntry;
  return changed;
}

function setSoundEffectSlotVolume(slotKey, rawVolume, targetState = state) {
  const entry = getSoundEffectSlotEntry(slotKey, targetState);
  if (!entry) {
    return false;
  }
  const previousVolume = normalizeSoundEffectVolume(entry.volume, SOUND_EFFECT_DEFAULT_VOLUME);
  const nextVolume = normalizeSoundEffectVolume(rawVolume, previousVolume);
  if (Math.abs(previousVolume - nextVolume) < 0.0005) {
    return false;
  }
  entry.volume = nextVolume;
  return true;
}

function hasPositiveImageDimensions(width, height) {
  return Number.isFinite(Number(width)) && Number(width) > 0 && Number.isFinite(Number(height)) && Number(height) > 0;
}

function clampInterfaceTriggerRectToImageBounds(rawRect, imageWidth, imageHeight) {
  const rect = normalizeInterfaceTriggerRect(rawRect);
  if (!rect) {
    return null;
  }
  if (!hasPositiveImageDimensions(imageWidth, imageHeight)) {
    return rect;
  }
  const widthLimit = Number(imageWidth);
  const heightLimit = Number(imageHeight);
  const x = clamp(rect.x, 0, Math.max(0, widthLimit - 1));
  const y = clamp(rect.y, 0, Math.max(0, heightLimit - 1));
  const width = clamp(rect.width, 1, Math.max(1, widthLimit - x));
  const height = clamp(rect.height, 1, Math.max(1, heightLimit - y));
  return { x, y, width, height };
}

function remapInterfaceTriggerRectForImageResize(rawRect, previousWidth, previousHeight, nextWidth, nextHeight) {
  const rect = normalizeInterfaceTriggerRect(rawRect);
  if (!rect) {
    return null;
  }
  if (
    !hasPositiveImageDimensions(previousWidth, previousHeight) ||
    !hasPositiveImageDimensions(nextWidth, nextHeight)
  ) {
    return clampInterfaceTriggerRectToImageBounds(rect, nextWidth, nextHeight);
  }
  const scaleX = Number(nextWidth) / Number(previousWidth);
  const scaleY = Number(nextHeight) / Number(previousHeight);
  const scaledRect = {
    x: rect.x * scaleX,
    y: rect.y * scaleY,
    width: rect.width * scaleX,
    height: rect.height * scaleY,
  };
  return clampInterfaceTriggerRectToImageBounds(scaledRect, nextWidth, nextHeight);
}

function remapEvidenceHotspotsForImageResize(hotspots, previousWidth, previousHeight, nextWidth, nextHeight) {
  if (!Array.isArray(hotspots) || !hotspots.length) {
    return;
  }
  if (
    !hasPositiveImageDimensions(previousWidth, previousHeight) ||
    !hasPositiveImageDimensions(nextWidth, nextHeight)
  ) {
    return;
  }
  const scaleX = Number(nextWidth) / Number(previousWidth);
  const scaleY = Number(nextHeight) / Number(previousHeight);
  const radiusScale = Math.min(scaleX, scaleY);
  for (const hotspot of hotspots) {
    if (!hotspot || typeof hotspot !== "object") {
      continue;
    }
    const x = Number(hotspot.x);
    const y = Number(hotspot.y);
    const radius = Number(hotspot.radius);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(radius)) {
      continue;
    }
    hotspot.x = clamp(x * scaleX, 0, Number(nextWidth));
    hotspot.y = clamp(y * scaleY, 0, Number(nextHeight));
    hotspot.radius = clamp(Math.round(radius * radiusScale), MIN_RADIUS, MAX_RADIUS);
  }
}

function replaceInventoryImageInLibrary(imageId, imageSource, fileName, targetState = state) {
  const entry = getInventoryImageById(imageId, targetState);
  if (!entry || !imageSource) {
    return false;
  }
  const previousImage = entry.image;
  entry.image = String(imageSource);
  entry.fileName = String(fileName || entry.fileName || "Inventory image");
  if (!Array.isArray(targetState.levels)) {
    return true;
  }
  for (const level of targetState.levels) {
    if (!level || !Array.isArray(level.evidence)) {
      continue;
    }
    for (const evidence of level.evidence) {
      if (!evidence || !Array.isArray(evidence.hotspots)) {
        continue;
      }
      for (const hotspot of evidence.hotspots) {
        if (!hotspot || !Array.isArray(hotspot.inventoryItems)) {
          continue;
        }
        for (const item of hotspot.inventoryItems) {
          if (!item || typeof item !== "object") {
            continue;
          }
          const matchesLibraryId = item.sourceInventoryImageId === imageId;
          const matchesLegacyImage = !item.sourceInventoryImageId && previousImage && item.image === previousImage;
          if (!matchesLibraryId && !matchesLegacyImage) {
            continue;
          }
          item.sourceInventoryImageId = imageId;
          item.image = entry.image;
          item.fileName = entry.fileName;
        }
      }
    }
  }
  return true;
}

function replaceGuiImageInLibrary(
  imageId,
  imageSource,
  fileName,
  previousDimensions,
  nextDimensions,
  frameImages = null,
  targetState = state
) {
  const entry = getGuiImageById(imageId, targetState);
  const normalizedFrameImages = normalizeGuiImageFrameSources(frameImages);
  const primaryImage = String(imageSource || normalizedFrameImages[0] || "").trim();
  if (!entry || !primaryImage) {
    return false;
  }
  const previousRect = Boolean(entry.isBackground) && entry.triggerRect ? { ...entry.triggerRect } : null;
  const normalizedFrames = normalizedFrameImages.length ? normalizedFrameImages : [primaryImage];
  entry.image = primaryImage;
  entry.frameImages = normalizedFrames.length > 1 ? normalizedFrames : null;
  entry.fileName = String(fileName || entry.fileName || "GUI image");
  entry.isBackground = Boolean(entry.isBackground);
  if (!entry.isBackground) {
    entry.triggerRect = null;
    return true;
  }
  if (!previousRect) {
    entry.triggerRect = normalizeInterfaceTriggerRect(entry.triggerRect);
    return true;
  }
  entry.triggerRect = remapInterfaceTriggerRectForImageResize(
    previousRect,
    previousDimensions ? previousDimensions.width : null,
    previousDimensions ? previousDimensions.height : null,
    nextDimensions ? nextDimensions.width : null,
    nextDimensions ? nextDimensions.height : null
  );
  return true;
}

function replaceInterfaceImageInLibrary(
  imageId,
  imageSource,
  fileName,
  previousDimensions,
  nextDimensions,
  targetState = state
) {
  const entry = getInterfaceImageById(imageId, targetState);
  if (!entry || !imageSource) {
    return false;
  }
  const previousRect = entry.triggerRect ? { ...entry.triggerRect } : null;
  entry.image = String(imageSource);
  entry.fileName = String(fileName || entry.fileName || "Interface image");
  if (!previousRect) {
    return true;
  }
  entry.triggerRect = remapInterfaceTriggerRectForImageResize(
    previousRect,
    previousDimensions ? previousDimensions.width : null,
    previousDimensions ? previousDimensions.height : null,
    nextDimensions ? nextDimensions.width : null,
    nextDimensions ? nextDimensions.height : null
  );
  return true;
}

function findEvidenceById(evidenceId, targetState = state) {
  if (!evidenceId || !targetState || !Array.isArray(targetState.levels)) {
    return null;
  }
  for (const level of targetState.levels) {
    if (!level || !Array.isArray(level.evidence)) {
      continue;
    }
    const evidence = level.evidence.find((entry) => entry && entry.id === evidenceId);
    if (evidence) {
      return evidence;
    }
  }
  return null;
}

function replaceEvidenceImageById(evidenceId, imageSource, fileName, nextDimensions, targetState = state) {
  const evidence = findEvidenceById(evidenceId, targetState);
  if (!evidence || !imageSource || !nextDimensions || !hasPositiveImageDimensions(nextDimensions.width, nextDimensions.height)) {
    return false;
  }
  const previousWidth = Number(evidence.width);
  const previousHeight = Number(evidence.height);
  remapEvidenceHotspotsForImageResize(
    evidence.hotspots,
    previousWidth,
    previousHeight,
    nextDimensions.width,
    nextDimensions.height
  );
  evidence.sourceImage = String(imageSource);
  evidence.sourceFileName = String(fileName || evidence.sourceFileName || "");
  evidence.width = Number(nextDimensions.width);
  evidence.height = Number(nextDimensions.height);
  imageCache.delete(evidence.id);
  return true;
}

function ensureHotspotInterfaceImageIds(hotspot) {
  if (!Array.isArray(hotspot.computerInterfaceImageIds)) {
    hotspot.computerInterfaceImageIds = [];
  }
  return hotspot.computerInterfaceImageIds;
}

function ensureItemInterfaceImageIds(item) {
  if (!Array.isArray(item.computerInterfaceImageIds)) {
    item.computerInterfaceImageIds = [];
  }
  return item.computerInterfaceImageIds;
}

function assignInterfaceImageToHotspot(hotspot, imageId) {
  if (!hotspot || !imageId || !getInterfaceImageById(imageId)) {
    return false;
  }
  const ids = ensureHotspotInterfaceImageIds(hotspot);
  if (ids.includes(imageId)) {
    return false;
  }
  ids.push(imageId);
  return true;
}

function assignInterfaceImageToInventoryItem(item, imageId) {
  if (!item || !imageId || !getInterfaceImageById(imageId)) {
    return false;
  }
  const ids = ensureItemInterfaceImageIds(item);
  if (ids.includes(imageId)) {
    item.isComputerInterface = true;
    return false;
  }
  ids.push(imageId);
  item.isComputerInterface = true;
  return true;
}

function unassignInterfaceImageFromHotspot(hotspot, imageId) {
  if (!hotspot || !imageId) {
    return false;
  }
  const ids = ensureHotspotInterfaceImageIds(hotspot);
  const nextIds = ids.filter((id) => id !== imageId);
  if (nextIds.length === ids.length) {
    return false;
  }
  hotspot.computerInterfaceImageIds = nextIds;
  return true;
}

function unassignInterfaceImageFromInventoryItem(item, imageId) {
  if (!item || !imageId) {
    return false;
  }
  const ids = ensureItemInterfaceImageIds(item);
  const nextIds = ids.filter((id) => id !== imageId);
  if (nextIds.length === ids.length) {
    return false;
  }
  item.computerInterfaceImageIds = nextIds;
  return true;
}

function addLevel() {
  const nextIndex = state.levels.length + 1;
  const level = createLevel(nextIndex);
  state.levels.push(level);
  state.selectedLevelId = level.id;
  state.selectedEvidenceId = null;
  state.selectedHotspotId = null;
  state.previewMode = false;
  closeAnswerSheetEditorModal();
  saveState();
  renderAll();
}

function removeSelectedLevel() {
  const selectedLevel = getSelectedLevel();
  if (!selectedLevel) {
    return;
  }
  const accepted = window.confirm(`Remove "${selectedLevel.name}" and all its evidence photos and answer-sheet mappings?`);
  if (!accepted) {
    return;
  }

  state.levels = state.levels.filter((level) => level.id !== selectedLevel.id);
  if (!state.levels.length) {
    state.levels.push(createLevel(1));
  }
  state.selectedLevelId = state.levels[0].id;
  state.selectedEvidenceId = null;
  state.selectedHotspotId = null;
  state.previewMode = false;
  if (answerSheetEditor.levelId === selectedLevel.id) {
    closeAnswerSheetEditorModal();
  }
  ensureSelections();
  saveState();
  renderAll();
}

function handleLevelDragStart(event) {
  const button = event.target.closest("button[data-level-id]");
  if (!button) {
    return;
  }

  const draggingId = button.dataset.levelId;
  if (!draggingId) {
    return;
  }

  levelDragState.draggingId = draggingId;
  levelDragState.overId = null;
  levelDragState.placement = null;
  button.classList.add("dragging-item");
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggingId);
  }
}

function handleLevelDragOver(event) {
  if (!levelDragState.draggingId) {
    return;
  }

  event.preventDefault();
  const button = event.target.closest("button[data-level-id]");
  if (!button) {
    clearLevelDropIndicators();
    levelDragState.overId = null;
    levelDragState.placement = null;
    return;
  }

  const targetId = button.dataset.levelId;
  if (!targetId || targetId === levelDragState.draggingId) {
    clearLevelDropIndicators();
    levelDragState.overId = null;
    levelDragState.placement = null;
    return;
  }

  const rect = button.getBoundingClientRect();
  const placement = event.clientY > rect.top + rect.height / 2 ? "after" : "before";
  levelDragState.overId = targetId;
  levelDragState.placement = placement;
  clearLevelDropIndicators();
  button.classList.add(placement === "after" ? "drop-after" : "drop-before");
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "move";
  }
}

function handleLevelDrop(event) {
  if (!levelDragState.draggingId) {
    return;
  }
  event.preventDefault();
  suppressLevelClickUntil = Date.now() + 250;

  let overId = levelDragState.overId;
  let placement = levelDragState.placement || "after";
  const button = event.target.closest("button[data-level-id]");
  if (button && button.dataset.levelId && button.dataset.levelId !== levelDragState.draggingId) {
    overId = button.dataset.levelId;
    const rect = button.getBoundingClientRect();
    placement = event.clientY > rect.top + rect.height / 2 ? "after" : "before";
  }

  reorderLevelsByDrag(levelDragState.draggingId, overId, placement);
  clearLevelDragState();
}

function handleLevelDragEnd() {
  clearLevelDragState();
}

function reorderLevelsByDrag(draggingId, overId, placement) {
  const fromIndex = state.levels.findIndex((level) => level.id === draggingId);
  if (fromIndex < 0) {
    return;
  }

  let toIndex = state.levels.length - 1;
  if (overId) {
    const overIndex = state.levels.findIndex((level) => level.id === overId);
    if (overIndex < 0) {
      return;
    }
    toIndex = placement === "before" ? overIndex : overIndex + 1;
    if (toIndex > fromIndex) {
      toIndex -= 1;
    }
  }

  toIndex = clamp(toIndex, 0, state.levels.length - 1);
  if (toIndex === fromIndex) {
    return;
  }

  const [movedLevel] = state.levels.splice(fromIndex, 1);
  state.levels.splice(toIndex, 0, movedLevel);
  saveState();
  renderAll();
}

function clearLevelDropIndicators() {
  const markers = elements.levelList.querySelectorAll(".drop-before, .drop-after");
  markers.forEach((item) => {
    item.classList.remove("drop-before", "drop-after");
  });
}

function clearLevelDragState() {
  clearLevelDropIndicators();
  const dragging = elements.levelList.querySelector(".dragging-item");
  if (dragging) {
    dragging.classList.remove("dragging-item");
  }
  levelDragState.draggingId = null;
  levelDragState.overId = null;
  levelDragState.placement = null;
}

function renameSelectedLevel(event) {
  const level = getSelectedLevel();
  if (!level) {
    return;
  }
  level.name = cleanName(event.target.value, "Untitled Level");
  saveState();
  renderLevelList();
}

function toggleSelectedLevelDemoInclusion(event) {
  const level = getSelectedLevel();
  if (!level) {
    return;
  }
  level.includeInDemo = Boolean(event && event.target && event.target.checked);
  saveState();
  renderLevelList();
  renderMetaInputs();
}

function handleGameTitleInput(event) {
  if (!event || !event.target) {
    return;
  }
  const nextGameTitle = cleanName(event.target.value, DEFAULT_GAME_TITLE);
  if (state.gameTitle === nextGameTitle) {
    return;
  }
  state.gameTitle = nextGameTitle;
  saveState();
}

function triggerGameIconPicker() {
  if (!elements.gameIconInput) {
    return;
  }
  elements.gameIconInput.click();
}

async function handleGameIconInputChange(event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) {
    return;
  }

  if (!/\.ico$/i.test(String(file.name || ""))) {
    window.alert("Please choose a .ico file for the published EXE icon.");
    event.target.value = "";
    return;
  }

  try {
    const dataUrl = await readFileAsDataUrl(file);
    const normalizedDataUrl = normalizeGameIconDataUrl(dataUrl);
    if (!normalizedDataUrl) {
      throw new Error("Could not read the .ico file.");
    }
    const normalizedFileName = normalizeGameIconFileName(file.name);
    const hasChanged =
      state.gameIconDataUrl !== normalizedDataUrl || state.gameIconFileName !== normalizedFileName;
    if (hasChanged) {
      state.gameIconFileName = normalizedFileName;
      state.gameIconDataUrl = normalizedDataUrl;
      saveState();
      renderToolbar();
    }
  } catch (error) {
    console.error("Could not load game icon:", error);
    window.alert(`Could not load "${file.name}" as a .ico file.`);
  }
  event.target.value = "";
}

function clearGameIconSelection() {
  if (!state.gameIconDataUrl && !state.gameIconFileName) {
    return;
  }
  state.gameIconFileName = "";
  state.gameIconDataUrl = "";
  saveState();
  renderToolbar();
}

function selectLevelFromList(event) {
  if (Date.now() < suppressLevelClickUntil) {
    return;
  }
  const button = event.target.closest("button[data-level-id]");
  if (!button) {
    return;
  }
  const levelId = button.dataset.levelId;
  if (!levelId) {
    return;
  }
  state.selectedLevelId = levelId;
  state.selectedEvidenceId = null;
  state.selectedHotspotId = null;
  state.previewMode = false;
  closeAnswerSheetEditorModal();
  ensureSelections();
  saveState();
  renderAll();
}

async function uploadEvidencePhotos(event) {
  const fileList = event.target.files;
  const level = getSelectedLevel();
  if (!fileList || !fileList.length || !level) {
    return;
  }

  const files = Array.from(fileList);
  let newestEvidenceId = null;

  for (const file of files) {
    try {
      const sourceImage = await readFileAsDataUrl(file);
      const dimensions = await getImageDimensions(sourceImage);
      const evidence = {
        id: createId("evidence"),
        name: cleanName(removeFileExtension(file.name), "Evidence"),
        sourceImage,
        sourceFileName: file.name,
        width: dimensions.width,
        height: dimensions.height,
        hotspots: [],
      };
      level.evidence.push(evidence);
      newestEvidenceId = evidence.id;
    } catch (error) {
      console.error("Evidence upload failed:", error);
      window.alert(`Could not load "${file.name}" as an image.`);
    }
  }

  if (newestEvidenceId) {
    state.selectedEvidenceId = newestEvidenceId;
    state.selectedHotspotId = null;
    state.previewMode = false;
    ensureSelections();
    saveState();
    renderAll();
    focusEvidenceNameInputForRename({ selectAll: true });
  }
  event.target.value = "";
}

function triggerSelectedEvidencePhotoReplacement() {
  const evidence = getSelectedEvidence();
  if (!evidence) {
    return;
  }
  pendingEvidenceReplacementId = evidence.id;
  elements.evidenceReplaceInput.value = "";
  elements.evidenceReplaceInput.click();
}

async function replaceSelectedEvidencePhotoFromPicker(event) {
  const evidenceId = String(pendingEvidenceReplacementId || "");
  pendingEvidenceReplacementId = "";
  const file = event.target.files && event.target.files.length ? event.target.files[0] : null;
  if (!file || !evidenceId) {
    event.target.value = "";
    return;
  }
  try {
    const sourceImage = await readFileAsDataUrl(file);
    const dimensions = await getImageDimensions(sourceImage);
    const replaced = replaceEvidenceImageById(evidenceId, sourceImage, file.name, dimensions);
    if (!replaced) {
      throw new Error("Evidence not found.");
    }
    ensureSelections();
    saveState();
    renderAll();
  } catch (error) {
    console.error("Evidence replace failed:", error);
    window.alert(`Could not replace evidence image with "${file.name}".`);
  }
  event.target.value = "";
}

function removeSelectedEvidence() {
  const level = getSelectedLevel();
  const evidence = getSelectedEvidence();
  if (!level || !evidence) {
    return;
  }
  const accepted = window.confirm(`Remove evidence "${evidence.name}" and its hotspots?`);
  if (!accepted) {
    return;
  }
  level.evidence = level.evidence.filter((item) => item.id !== evidence.id);
  imageCache.delete(evidence.id);
  state.selectedHotspotId = null;
  ensureSelections();
  saveState();
  renderAll();
}

function renameSelectedEvidence(event) {
  const evidence = getSelectedEvidence();
  if (!evidence) {
    return;
  }
  evidence.name = cleanName(event.target.value, "Evidence");
  saveState();
  renderEvidenceList();
}

function focusEvidenceNameInputForRename(options = {}) {
  const shouldSelectAll = Boolean(options && options.selectAll);
  if (!elements.evidenceNameInput || elements.evidenceNameInput.disabled) {
    return;
  }
  window.requestAnimationFrame(() => {
    if (!elements.evidenceNameInput || elements.evidenceNameInput.disabled) {
      return;
    }
    try {
      elements.evidenceNameInput.focus({ preventScroll: true });
    } catch (_error) {
      elements.evidenceNameInput.focus();
    }
    if (shouldSelectAll) {
      elements.evidenceNameInput.select();
    }
  });
}

function selectEvidenceFromList(event) {
  if (Date.now() < suppressEvidenceClickUntil) {
    return;
  }
  const button = event.target.closest("button[data-evidence-id]");
  if (!button) {
    return;
  }
  const evidenceId = button.dataset.evidenceId;
  if (!evidenceId) {
    return;
  }
  state.selectedEvidenceId = evidenceId;
  state.selectedHotspotId = null;
  state.previewMode = false;
  ensureSelections();
  saveState();
  renderAll();
  focusEvidenceNameInputForRename({ selectAll: true });
}

function handleEvidenceDragStart(event) {
  const button = event.target.closest("button[data-evidence-id]");
  const level = getSelectedLevel();
  if (!button || !level) {
    return;
  }

  const draggingId = button.dataset.evidenceId;
  if (!draggingId) {
    return;
  }

  evidenceDragState.draggingId = draggingId;
  evidenceDragState.overId = null;
  evidenceDragState.placement = null;
  button.classList.add("dragging-item");
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggingId);
  }
}

function handleEvidenceDragOver(event) {
  if (!evidenceDragState.draggingId) {
    return;
  }

  event.preventDefault();
  const button = event.target.closest("button[data-evidence-id]");
  if (!button) {
    clearEvidenceDropIndicators();
    evidenceDragState.overId = null;
    evidenceDragState.placement = null;
    return;
  }

  const targetId = button.dataset.evidenceId;
  if (!targetId || targetId === evidenceDragState.draggingId) {
    clearEvidenceDropIndicators();
    evidenceDragState.overId = null;
    evidenceDragState.placement = null;
    return;
  }

  const rect = button.getBoundingClientRect();
  const placement = event.clientY > rect.top + rect.height / 2 ? "after" : "before";
  evidenceDragState.overId = targetId;
  evidenceDragState.placement = placement;
  clearEvidenceDropIndicators();
  button.classList.add(placement === "after" ? "drop-after" : "drop-before");
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "move";
  }
}

function handleEvidenceDrop(event) {
  if (!evidenceDragState.draggingId) {
    return;
  }
  event.preventDefault();
  suppressEvidenceClickUntil = Date.now() + 250;

  let overId = evidenceDragState.overId;
  let placement = evidenceDragState.placement || "after";
  const button = event.target.closest("button[data-evidence-id]");
  if (button && button.dataset.evidenceId && button.dataset.evidenceId !== evidenceDragState.draggingId) {
    overId = button.dataset.evidenceId;
    const rect = button.getBoundingClientRect();
    placement = event.clientY > rect.top + rect.height / 2 ? "after" : "before";
  }

  reorderEvidenceByDrag(evidenceDragState.draggingId, overId, placement);
  clearEvidenceDragState();
}

function handleEvidenceDragEnd() {
  clearEvidenceDragState();
}

function reorderEvidenceByDrag(draggingId, overId, placement) {
  const level = getSelectedLevel();
  if (!level) {
    return;
  }

  const fromIndex = level.evidence.findIndex((evidence) => evidence.id === draggingId);
  if (fromIndex < 0) {
    return;
  }

  let toIndex = level.evidence.length - 1;
  if (overId) {
    const overIndex = level.evidence.findIndex((evidence) => evidence.id === overId);
    if (overIndex < 0) {
      return;
    }
    toIndex = placement === "before" ? overIndex : overIndex + 1;
    if (toIndex > fromIndex) {
      toIndex -= 1;
    }
  }

  toIndex = clamp(toIndex, 0, level.evidence.length - 1);
  if (toIndex === fromIndex) {
    return;
  }

  const [movedEvidence] = level.evidence.splice(fromIndex, 1);
  level.evidence.splice(toIndex, 0, movedEvidence);
  saveState();
  renderAll();
}

function clearEvidenceDropIndicators() {
  const markers = elements.evidenceList.querySelectorAll(".drop-before, .drop-after");
  markers.forEach((item) => {
    item.classList.remove("drop-before", "drop-after");
  });
}

function clearEvidenceDragState() {
  clearEvidenceDropIndicators();
  const dragging = elements.evidenceList.querySelector(".dragging-item");
  if (dragging) {
    dragging.classList.remove("dragging-item");
  }
  evidenceDragState.draggingId = null;
  evidenceDragState.overId = null;
  evidenceDragState.placement = null;
}

function togglePreviewMode() {
  state.previewMode = !state.previewMode;
  if (state.previewMode) {
    closeHotspotEditorModal();
  }
  saveState();
  renderToolbar();
  drawCanvas();
}

function handleCanvasClick(event) {
  if (!state.previewMode) {
    return;
  }
  const evidence = getSelectedEvidence();
  if (!evidence || !canvasViewport) {
    return;
  }

  const imagePoint = toImageSpace(event);
  if (!imagePoint) {
    return;
  }

  const hotspot = findHotspotAt(imagePoint.x, imagePoint.y, evidence.hotspots);
  if (hotspot) {
    openDialogModal(hotspot);
  }
}

function handleCanvasPointerDown(event) {
  if (state.previewMode) {
    return;
  }

  const evidence = getSelectedEvidence();
  if (!evidence || !canvasViewport) {
    return;
  }

  const canvasPoint = getCanvasPoint(event);
  const selectedHotspot = getSelectedHotspot();
  if (selectedHotspot && isPointOnDeleteHandle(canvasPoint, selectedHotspot)) {
    removeSelectedHotspot({ confirmDelete: true });
    event.preventDefault();
    return;
  }
  const editTargetHotspot = findHotspotByHandle(canvasPoint, evidence.hotspots, isPointOnEditHandle);
  if (editTargetHotspot) {
    state.selectedHotspotId = editTargetHotspot.id;
    saveState();
    renderHotspotPanel();
    openHotspotEditorModal();
    drawCanvas();
    event.preventDefault();
    return;
  }
  if (selectedHotspot && isPointOnResizeHandle(canvasPoint, selectedHotspot)) {
    canvasInteraction = {
      mode: "resize",
      hotspotId: selectedHotspot.id,
      offsetX: 0,
      offsetY: 0,
      dirty: false,
    };
    elements.canvas.classList.add("resizing");
    elements.canvas.classList.remove("dragging");
    event.preventDefault();
    return;
  }

  const imagePoint = toImageSpace(event);
  if (!imagePoint) {
    return;
  }

  const targetHotspot = findHotspotAt(imagePoint.x, imagePoint.y, evidence.hotspots);
  if (targetHotspot) {
    const selectionChanged = state.selectedHotspotId !== targetHotspot.id;
    state.selectedHotspotId = targetHotspot.id;
    canvasInteraction = {
      mode: "drag",
      hotspotId: targetHotspot.id,
      offsetX: imagePoint.x - targetHotspot.x,
      offsetY: imagePoint.y - targetHotspot.y,
      dirty: selectionChanged,
    };
    elements.canvas.classList.add("dragging");
    elements.canvas.classList.remove("resizing");
    renderHotspotPanel();
    drawCanvas();
    event.preventDefault();
    return;
  }

  const newHotspot = createHotspotAt(imagePoint, evidence);
  evidence.hotspots.push(newHotspot);
  state.selectedHotspotId = newHotspot.id;
  canvasInteraction = {
    mode: "drag",
    hotspotId: newHotspot.id,
    offsetX: 0,
    offsetY: 0,
    dirty: true,
  };
  elements.canvas.classList.add("dragging");
  elements.canvas.classList.remove("resizing");
  renderEvidenceList();
  renderHotspotPanel();
  drawCanvas();
  event.preventDefault();
}

function handleCanvasPointerMove(event) {
  const evidence = getSelectedEvidence();
  if (!evidence || !canvasViewport || state.previewMode) {
    resetCanvasCursorState();
    return;
  }

  if (!canvasInteraction.mode) {
    updateCanvasHoverCursor(event, evidence);
    return;
  }

  const hotspot = evidence.hotspots.find((item) => item.id === canvasInteraction.hotspotId);
  if (!hotspot) {
    resetCanvasCursorState();
    canvasInteraction = { mode: null, hotspotId: null, offsetX: 0, offsetY: 0, dirty: false };
    return;
  }

  const imagePoint = toImageSpace(event, { allowOutside: true });
  if (!imagePoint) {
    return;
  }

  if (canvasInteraction.mode === "drag") {
    hotspot.x = clamp(imagePoint.x - canvasInteraction.offsetX, 0, evidence.width);
    hotspot.y = clamp(imagePoint.y - canvasInteraction.offsetY, 0, evidence.height);
  } else if (canvasInteraction.mode === "resize") {
    const nextRadius = Math.hypot(imagePoint.x - hotspot.x, imagePoint.y - hotspot.y);
    hotspot.radius = clamp(Math.round(nextRadius), MIN_RADIUS, MAX_RADIUS);
  }

  canvasInteraction.dirty = true;
  renderHotspotPanel();
  drawCanvas();
  event.preventDefault();
}

function handleCanvasPointerUp() {
  if (!canvasInteraction.mode) {
    resetCanvasCursorState();
    return;
  }

  const dirty = canvasInteraction.dirty;
  canvasInteraction = {
    mode: null,
    hotspotId: null,
    offsetX: 0,
    offsetY: 0,
    dirty: false,
  };
  resetCanvasCursorState();
  if (dirty) {
    saveState();
    renderEvidenceList();
  }
  renderHotspotPanel();
  drawCanvas();
}

function resetCanvasCursorState() {
  elements.canvas.classList.remove("dragging", "resizing");
  elements.canvas.style.cursor = "";
}

function updateCanvasHoverCursor(event, evidence) {
  const canvasPoint = getCanvasPoint(event);
  const selectedHotspot = getSelectedHotspot();
  if (selectedHotspot && isPointOnDeleteHandle(canvasPoint, selectedHotspot)) {
    elements.canvas.style.cursor = "pointer";
    return;
  }
  const editTargetHotspot = findHotspotByHandle(canvasPoint, evidence.hotspots, isPointOnEditHandle);
  if (editTargetHotspot) {
    elements.canvas.style.cursor = "pointer";
    return;
  }
  if (selectedHotspot && isPointOnResizeHandle(canvasPoint, selectedHotspot)) {
    elements.canvas.style.cursor = "nwse-resize";
    return;
  }

  const imagePoint = toImageSpace(event);
  if (!imagePoint) {
    elements.canvas.style.cursor = "";
    return;
  }

  const hoveredHotspot = findHotspotAt(imagePoint.x, imagePoint.y, evidence.hotspots);
  elements.canvas.style.cursor = hoveredHotspot ? "move" : "";
}

function createHotspotAt(imagePoint, evidence) {
  return {
    id: createId("hotspot"),
    x: imagePoint.x,
    y: imagePoint.y,
    radius: defaultRadiusForEvidence(evidence),
    type: HOTSPOT_TYPE_CLOSEUP,
    dialogImage: "",
    dialogFileName: "",
    closeupImage: "",
    closeupFileName: "",
    inventoryBackgroundImage: "",
    inventoryBackgroundFileName: "",
    computerBackgroundImage: "",
    computerBackgroundFileName: "",
    inventoryItems: [],
    computerInterfaceImageIds: [],
  };
}

function removeSelectedHotspot(options = {}) {
  const evidence = getSelectedEvidence();
  const hotspot = getSelectedHotspot();
  if (!evidence || !hotspot) {
    return;
  }
  if (options.confirmDelete) {
    const accepted = window.confirm("Delete this hotspot?");
    if (!accepted) {
      return;
    }
  }
  evidence.hotspots = evidence.hotspots.filter((item) => item.id !== hotspot.id);
  state.selectedHotspotId = null;
  ensureSelections();
  if (!state.selectedHotspotId) {
    closeHotspotEditorModal();
  }
  saveState();
  renderAll();
}

function handleHotspotTypeChange(event) {
  const hotspot = getSelectedHotspot();
  if (!hotspot) {
    return;
  }
  hotspot.type = normalizeHotspotType(event.target.value);
  if (hotspot.type !== HOTSPOT_TYPE_CLOSEUP) {
    clearActiveBackgroundForHotspot(hotspot);
  }
  syncLegacyDialogFieldsFromType(hotspot);
  saveState();
  renderHotspotPanel();
  drawCanvas();
}

async function uploadInventoryLibraryImages(event) {
  const files = event.target.files ? Array.from(event.target.files) : [];
  if (!files.length) {
    event.target.value = "";
    return;
  }

  for (const file of files) {
    try {
      const image = await readFileAsDataUrl(file);
      createOrReuseInventoryImageLibraryEntry(image, file.name, state, { allowDuplicateImage: true });
    } catch (error) {
      console.error("Inventory library image upload failed:", error);
      window.alert(`Could not load "${file.name}" as an inventory library image.`);
    }
  }

  saveState();
  renderAll();
  event.target.value = "";
}

function triggerInventoryLibraryImageReplacement(imageId) {
  const entry = getInventoryImageById(imageId);
  if (!entry) {
    return;
  }
  pendingInventoryLibraryReplacementId = entry.id;
  elements.inventoryLibraryReplaceInput.value = "";
  elements.inventoryLibraryReplaceInput.click();
}

async function replaceInventoryLibraryImageFromPicker(event) {
  const imageId = String(pendingInventoryLibraryReplacementId || "");
  pendingInventoryLibraryReplacementId = "";
  const file = event.target.files && event.target.files.length ? event.target.files[0] : null;
  if (!file || !imageId) {
    event.target.value = "";
    return;
  }
  try {
    const imageSource = await readFileAsDataUrl(file);
    const replaced = replaceInventoryImageInLibrary(imageId, imageSource, file.name);
    if (!replaced) {
      throw new Error("Inventory library image not found.");
    }
    saveState();
    renderAll();
  } catch (error) {
    console.error("Inventory library image replace failed:", error);
    window.alert(`Could not replace inventory image with "${file.name}".`);
  }
  event.target.value = "";
}

function handleInventoryLibraryListClick(event) {
  const replaceButton = event.target.closest("button[data-replace-inventory-library-id]");
  if (replaceButton) {
    const imageId = replaceButton.dataset.replaceInventoryLibraryId;
    if (imageId) {
      triggerInventoryLibraryImageReplacement(imageId);
    }
    return;
  }

  const removeButton = event.target.closest("button[data-remove-inventory-library-id]");
  if (!removeButton) {
    return;
  }
  const imageId = removeButton.dataset.removeInventoryLibraryId;
  if (!imageId) {
    return;
  }
  const removed = removeInventoryImageFromLibrary(imageId);
  if (!removed) {
    return;
  }
  saveState();
  renderAll();
}

function removeInventoryImageFromLibrary(imageId) {
  if (!imageId) {
    return false;
  }
  const library = getInventoryImageLibrary();
  const nextLibrary = library.filter((entry) => entry.id !== imageId);
  if (nextLibrary.length === library.length) {
    return false;
  }
  state.inventoryImageLibrary = nextLibrary;

  for (const level of state.levels) {
    if (!level || !Array.isArray(level.evidence)) {
      continue;
    }
    for (const evidence of level.evidence) {
      if (!evidence || !Array.isArray(evidence.hotspots)) {
        continue;
      }
      for (const hotspot of evidence.hotspots) {
        if (!hotspot || !Array.isArray(hotspot.inventoryItems)) {
          continue;
        }
        hotspot.inventoryItems = hotspot.inventoryItems.filter((item) => item.sourceInventoryImageId !== imageId);
      }
    }
  }
  return true;
}

function triggerSoundEffectSetFromDisk(slotKey) {
  if (!getSoundEffectSlotDefinition(slotKey)) {
    return;
  }
  pendingSoundEffectSetKey = slotKey;
  if (elements.soundEffectSetInput) {
    elements.soundEffectSetInput.value = "";
    elements.soundEffectSetInput.click();
  }
}

function triggerSoundEffectReplaceFromDisk(slotKey) {
  if (!getSoundEffectSlotDefinition(slotKey)) {
    return;
  }
  pendingSoundEffectReplaceKey = slotKey;
  if (elements.soundEffectReplaceInput) {
    elements.soundEffectReplaceInput.value = "";
    elements.soundEffectReplaceInput.click();
  }
}

async function handleSoundEffectSetInputChange(event) {
  const slotKey = String(pendingSoundEffectSetKey || "");
  pendingSoundEffectSetKey = "";
  const file = event.target.files && event.target.files.length ? event.target.files[0] : null;
  if (!slotKey || !file) {
    event.target.value = "";
    return;
  }
  try {
    const sound = await readFileAsDataUrl(file);
    assignSoundEffectToSlot(slotKey, sound, file.name, file.type || "");
    saveState();
    renderAll();
  } catch (error) {
    console.error("Set sound effect failed:", error);
    window.alert(`Could not set "${file.name}" for this sound effect slot.`);
  }
  event.target.value = "";
}

async function handleSoundEffectReplaceInputChange(event) {
  const slotKey = String(pendingSoundEffectReplaceKey || "");
  pendingSoundEffectReplaceKey = "";
  const file = event.target.files && event.target.files.length ? event.target.files[0] : null;
  if (!slotKey || !file) {
    event.target.value = "";
    return;
  }
  const existing = getSoundEffectSlotEntry(slotKey);
  if (!existing || !existing.audio) {
    event.target.value = "";
    return;
  }
  try {
    const sound = await readFileAsDataUrl(file);
    assignSoundEffectToSlot(slotKey, sound, file.name, file.type || "");
    saveState();
    renderAll();
  } catch (error) {
    console.error("Replace sound effect failed:", error);
    window.alert(`Could not replace this sound effect with "${file.name}".`);
  }
  event.target.value = "";
}

function handleSoundEffectLibraryListInput(event) {
  const volumeInput = event.target.closest("input[data-sound-effect-volume-slot-key]");
  if (!volumeInput) {
    return;
  }
  const slotKey = String(volumeInput.dataset.soundEffectVolumeSlotKey || "");
  if (!slotKey) {
    return;
  }
  const normalizedVolume = normalizeSoundEffectVolume(volumeInput.value, SOUND_EFFECT_DEFAULT_VOLUME);
  volumeInput.value = formatSoundEffectVolumeInputValue(normalizedVolume);
  const changed = setSoundEffectSlotVolume(slotKey, normalizedVolume);
  updateSoundEffectRowVolumePreview(volumeInput, normalizedVolume);
  if (changed) {
    saveState();
  }
}

function handleSoundEffectLibraryListChange(event) {
  const volumeInput = event.target.closest("input[data-sound-effect-volume-slot-key]");
  if (!volumeInput) {
    return;
  }
  const slotKey = String(volumeInput.dataset.soundEffectVolumeSlotKey || "");
  if (!slotKey) {
    return;
  }
  const normalizedVolume = normalizeSoundEffectVolume(volumeInput.value, SOUND_EFFECT_DEFAULT_VOLUME);
  volumeInput.value = formatSoundEffectVolumeInputValue(normalizedVolume);
  const changed = setSoundEffectSlotVolume(slotKey, normalizedVolume);
  updateSoundEffectRowVolumePreview(volumeInput, normalizedVolume);
  if (changed) {
    saveState();
  }
}

function handleSoundEffectLibraryListClick(event) {
  const playButton = event.target.closest("button[data-play-sound-effect-slot-key]");
  if (playButton) {
    const slotKey = String(playButton.dataset.playSoundEffectSlotKey || "");
    if (!slotKey) {
      return;
    }
    toggleSoundEffectSlotPlayback(slotKey);
    return;
  }
  const setButton = event.target.closest("button[data-set-sound-effect-slot-key]");
  if (setButton) {
    const slotKey = String(setButton.dataset.setSoundEffectSlotKey || "");
    if (!slotKey) {
      return;
    }
    triggerSoundEffectSetFromDisk(slotKey);
    return;
  }
  const replaceButton = event.target.closest("button[data-replace-sound-effect-slot-key]");
  if (!replaceButton) {
    return;
  }
  const slotKey = String(replaceButton.dataset.replaceSoundEffectSlotKey || "");
  if (!slotKey) {
    return;
  }
  const existing = getSoundEffectSlotEntry(slotKey);
  if (!existing || !existing.audio) {
    return;
  }
  triggerSoundEffectReplaceFromDisk(slotKey);
}

function setSoundEffectPlayButtonState(slotKey, isPlaying) {
  if (!elements.soundEffectLibraryList || !slotKey) {
    return;
  }
  const button = elements.soundEffectLibraryList.querySelector(
    `button[data-play-sound-effect-slot-key="${slotKey}"]`
  );
  if (!button) {
    return;
  }
  button.textContent = isPlaying ? "Pause" : "Play";
  button.classList.toggle("active", Boolean(isPlaying));
}

function pauseOtherSoundEffectPreviewAudios(excludedSlotKey = "") {
  if (!elements.soundEffectLibraryList) {
    return;
  }
  const audioElements = elements.soundEffectLibraryList.querySelectorAll("audio[data-sound-effect-audio-slot-key]");
  audioElements.forEach((audioElement) => {
    const slotKey = String(audioElement.dataset.soundEffectAudioSlotKey || "");
    if (!slotKey || slotKey === excludedSlotKey) {
      return;
    }
    if (!audioElement.paused) {
      audioElement.pause();
    }
    audioElement.currentTime = 0;
    setSoundEffectPlayButtonState(slotKey, false);
  });
}

function toggleSoundEffectSlotPlayback(slotKey) {
  if (!elements.soundEffectLibraryList || !slotKey) {
    return;
  }
  const audioElement = elements.soundEffectLibraryList.querySelector(
    `audio[data-sound-effect-audio-slot-key="${slotKey}"]`
  );
  if (!audioElement) {
    return;
  }
  if (audioElement.paused || audioElement.ended) {
    pauseOtherSoundEffectPreviewAudios(slotKey);
    const playPromise = audioElement.play();
    setSoundEffectPlayButtonState(slotKey, true);
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((error) => {
        console.error("Sound effect playback failed:", error);
        setSoundEffectPlayButtonState(slotKey, false);
      });
    }
    return;
  }
  audioElement.pause();
  setSoundEffectPlayButtonState(slotKey, false);
}

function updateSoundEffectRowVolumePreview(volumeInput, volume) {
  const row = volumeInput && volumeInput.closest ? volumeInput.closest(".sound-effect-item") : null;
  if (!row) {
    return;
  }
  const label = row.querySelector("[data-sound-effect-volume-label]");
  if (label) {
    label.textContent = formatSoundEffectVolumePercentLabel(volume);
  }
  const audioElement = row.querySelector("audio");
  if (audioElement) {
    audioElement.volume = normalizeSoundEffectVolume(volume, SOUND_EFFECT_DEFAULT_VOLUME);
  }
}

function getOrCreateLevelPreviewSoundEffectAudio(slotKey, audioSource) {
  const normalizedSlotKey = String(slotKey || "");
  const normalizedSource = String(audioSource || "");
  if (!normalizedSlotKey || !normalizedSource) {
    return null;
  }
  const existingEntry = levelPreviewSoundEffectAudioBySlot.get(normalizedSlotKey);
  if (existingEntry && existingEntry.audio && existingEntry.source === normalizedSource) {
    return existingEntry.audio;
  }
  if (existingEntry && existingEntry.audio) {
    existingEntry.audio.pause();
    existingEntry.audio.currentTime = 0;
  }
  const audioElement = new Audio(normalizedSource);
  audioElement.preload = "auto";
  levelPreviewSoundEffectAudioBySlot.set(normalizedSlotKey, {
    source: normalizedSource,
    audio: audioElement,
  });
  return audioElement;
}

function getLevelPreviewSoundEffectsMasterVolume() {
  return clamp(Number(getLevelPreviewSettingsSliderValue()) || 0, SOUND_EFFECT_VOLUME_MIN, SOUND_EFFECT_VOLUME_MAX);
}

function getLevelPreviewSoundEffectPlaybackVolume(slotVolume) {
  const perEffectVolume = normalizeSoundEffectVolume(slotVolume, SOUND_EFFECT_DEFAULT_VOLUME);
  const masterVolume = getLevelPreviewSoundEffectsMasterVolume();
  return clamp(perEffectVolume * masterVolume, SOUND_EFFECT_VOLUME_MIN, SOUND_EFFECT_VOLUME_MAX);
}

function syncLevelPreviewActiveSoundEffectVolumes() {
  levelPreviewSoundEffectAudioBySlot.forEach((cachedEntry, slotKey) => {
    if (!cachedEntry || !cachedEntry.audio) {
      return;
    }
    const slotEntry = getSoundEffectSlotEntry(slotKey);
    const playbackVolume = getLevelPreviewSoundEffectPlaybackVolume(
      slotEntry ? slotEntry.volume : SOUND_EFFECT_DEFAULT_VOLUME
    );
    cachedEntry.audio.volume = playbackVolume;
  });
}

function playLevelPreviewSettingsVolumeFeedbackSound(options = {}) {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  if (levelPreviewState.activeSection !== "settings") {
    return;
  }
  const force = Boolean(options.force);
  const now = Date.now();
  if (!force && now - Number(levelPreviewSettingsSliderState.lastSoundPreviewAt || 0) < LEVEL_PREVIEW_SETTINGS_VOLUME_FEEDBACK_COOLDOWN_MS) {
    return;
  }
  levelPreviewSettingsSliderState.lastSoundPreviewAt = now;
  playLevelPreviewSoundEffect("tokenSlotPlace");
}

function playLevelPreviewSoundEffect(slotKey) {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  const entry = getSoundEffectSlotEntry(slotKey);
  if (!entry || !entry.audio) {
    return;
  }
  const audioElement = getOrCreateLevelPreviewSoundEffectAudio(slotKey, entry.audio);
  if (!audioElement) {
    return;
  }
  audioElement.volume = getLevelPreviewSoundEffectPlaybackVolume(entry.volume);
  audioElement.currentTime = 0;
  const playPromise = audioElement.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch((error) => {
      console.error("Level preview sound effect playback failed:", error);
    });
  }
}

function stopLevelPreviewSoundEffects() {
  levelPreviewSoundEffectAudioBySlot.forEach((entry) => {
    if (!entry || !entry.audio) {
      return;
    }
    entry.audio.pause();
    entry.audio.currentTime = 0;
  });
  levelPreviewSoundEffectAudioBySlot.clear();
}

function getDefaultGuiBackgroundTriggerRectForSection(sectionId, imageWidth, imageHeight) {
  const safeWidth = Math.max(1, Math.round(Number(imageWidth) || 1));
  const safeHeight = Math.max(1, Math.round(Number(imageHeight) || 1));
  const rowHeight = safeHeight / LEVEL_PREVIEW_STAGE_SECTION_ORDER.length;
  const sectionIndex = Math.max(0, LEVEL_PREVIEW_STAGE_SECTION_ORDER.indexOf(sectionId));
  const defaultWidth = clamp(Math.round(safeWidth * 0.18), 60, Math.max(60, Math.round(safeWidth * 0.45)));
  const y = Math.max(0, Math.round(sectionIndex * rowHeight));
  const height = Math.max(1, Math.round(rowHeight));
  return clampInterfaceTriggerRectToImageBounds(
    {
      x: 0,
      y,
      width: defaultWidth,
      height,
    },
    safeWidth,
    safeHeight
  );
}

async function assignGuiImageFileToSlot(slotKey, files, mode = "set") {
  const definition = getGuiImageSlotDefinition(slotKey);
  const fileList = Array.isArray(files) ? files.filter(Boolean) : files ? [files] : [];
  if (!definition || !fileList.length) {
    return false;
  }
  const supportsMultiFrame = isGuiMultiFrameSlotKey(definition.key);
  if (!supportsMultiFrame && fileList.length > 1) {
    throw new Error("This GUI slot only accepts one image.");
  }
  const orderedFiles = supportsMultiFrame ? sortGuiFrameSelectionFiles(fileList) : [fileList[0]];
  const frameImages = [];
  for (const selectedFile of orderedFiles) {
    frameImages.push(await readFileAsDataUrl(selectedFile));
  }
  const imageSource = String(frameImages[0] || "").trim();
  if (!imageSource) {
    return false;
  }
  const fileName =
    orderedFiles.length > 1
      ? `${definition.label} sequence`
      : String(orderedFiles[0].name || definition.label || "GUI image");
  const normalizedMode = mode === "replace" ? "replace" : "set";
  const currentEntry = getGuiSlotAssignedImage(slotKey);
  const currentImageId = currentEntry ? currentEntry.id : "";
  const currentImageSource = currentEntry ? currentEntry.image : "";
  const nextDimensions = definition.kind === "background" ? await getImageDimensions(imageSource) : null;

  if (normalizedMode === "replace" && currentEntry) {
    const previousDimensions =
      definition.kind === "background" && currentImageSource
        ? await getImageDimensions(currentImageSource).catch(() => null)
        : null;
    const replaced = replaceGuiImageInLibrary(
      currentImageId,
      imageSource,
      fileName,
      previousDimensions,
      nextDimensions,
      frameImages
    );
    if (!replaced) {
      throw new Error("GUI image not found for replace.");
    }
    if (definition.kind === "background") {
      setGuiLibraryImageBackgroundFlag(currentImageId, true);
    }
    if (
      elements.guiBackgroundRectModal &&
      !elements.guiBackgroundRectModal.classList.contains("hidden") &&
      guiBackgroundRectEditor.imageId === currentImageId
    ) {
      openGuiBackgroundRectModal(currentImageId, {
        slotKey: guiBackgroundRectEditor.slotKey || definition.key,
      });
    }
    return true;
  }

  const createdEntry = createOrReuseGuiImageLibraryEntry(imageSource, fileName, state, {
    frameImages,
    skipReuse: supportsMultiFrame && frameImages.length > 1,
  });
  if (!createdEntry) {
    throw new Error("Could not create GUI image.");
  }

  const changed = setGuiSlotAssignedImageId(slotKey, createdEntry.id);
  if (!changed) {
    return false;
  }

  if (definition.kind === "background") {
    setGuiLibraryImageBackgroundFlag(createdEntry.id, true);
    if (isGuiBackgroundTriggerRectEditableDefinition(definition)) {
      const sectionId = definition.sectionId;
      const previousRect = currentEntry && currentEntry.triggerRect ? { ...currentEntry.triggerRect } : null;
      const previousDimensions = currentImageSource ? await getImageDimensions(currentImageSource).catch(() => null) : null;
      if (previousRect) {
        createdEntry.triggerRect = remapInterfaceTriggerRectForImageResize(
          previousRect,
          previousDimensions ? previousDimensions.width : null,
          previousDimensions ? previousDimensions.height : null,
          nextDimensions.width,
          nextDimensions.height
        );
      } else if (!normalizeInterfaceTriggerRect(createdEntry.triggerRect)) {
        createdEntry.triggerRect = getDefaultGuiBackgroundTriggerRectForSection(
          sectionId,
          nextDimensions.width,
          nextDimensions.height
        );
      } else {
        createdEntry.triggerRect = clampInterfaceTriggerRectToImageBounds(
          createdEntry.triggerRect,
          nextDimensions.width,
          nextDimensions.height
        );
      }
    }
  }
  return true;
}

function configureGuiSlotFilePickerInput(inputElement, slotKey) {
  if (!inputElement) {
    return;
  }
  inputElement.multiple = isGuiMultiFrameSlotKey(slotKey);
}

function triggerGuiSlotSetFromDisk(slotKey) {
  if (!getGuiImageSlotDefinition(slotKey)) {
    return;
  }
  pendingGuiSlotSetKey = slotKey;
  if (elements.guiLibraryUploadInput) {
    configureGuiSlotFilePickerInput(elements.guiLibraryUploadInput, slotKey);
    elements.guiLibraryUploadInput.value = "";
    elements.guiLibraryUploadInput.click();
  }
}

function triggerGuiSlotReplaceFromDisk(slotKey) {
  if (!getGuiImageSlotDefinition(slotKey)) {
    return;
  }
  pendingGuiSlotReplaceKey = slotKey;
  if (elements.guiLibraryReplaceInput) {
    configureGuiSlotFilePickerInput(elements.guiLibraryReplaceInput, slotKey);
    elements.guiLibraryReplaceInput.value = "";
    elements.guiLibraryReplaceInput.click();
  }
}

async function handleGuiSlotSetInputChange(event) {
  const slotKey = String(pendingGuiSlotSetKey || "");
  pendingGuiSlotSetKey = "";
  const files = event.target.files ? Array.from(event.target.files).filter(Boolean) : [];
  if (!slotKey || !files.length) {
    event.target.value = "";
    return;
  }
  try {
    await assignGuiImageFileToSlot(slotKey, files, "set");
    saveState();
    renderAll();
  } catch (error) {
    console.error("Set GUI slot image failed:", error);
    window.alert(
      files.length === 1
        ? `Could not set "${files[0].name}" for this GUI element.`
        : `Could not set ${files.length} images for this GUI element.`
    );
  }
  event.target.value = "";
}

async function handleGuiSlotReplaceInputChange(event) {
  const slotKey = String(pendingGuiSlotReplaceKey || "");
  pendingGuiSlotReplaceKey = "";
  const files = event.target.files ? Array.from(event.target.files).filter(Boolean) : [];
  if (!slotKey || !files.length) {
    event.target.value = "";
    return;
  }
  try {
    await assignGuiImageFileToSlot(slotKey, files, "replace");
    saveState();
    renderAll();
  } catch (error) {
    console.error("Replace GUI slot image failed:", error);
    window.alert(
      files.length === 1
        ? `Could not replace image with "${files[0].name}" for this GUI element.`
        : `Could not replace image with ${files.length} selected images for this GUI element.`
    );
  }
  event.target.value = "";
}

function handleGuiLibraryListClick(event) {
  const setButton = event.target.closest("button[data-set-gui-slot-key]");
  if (setButton) {
    const slotKey = String(setButton.dataset.setGuiSlotKey || "");
    if (!slotKey) {
      return;
    }
    triggerGuiSlotSetFromDisk(slotKey);
    return;
  }
  const replaceButton = event.target.closest("button[data-replace-gui-slot-key]");
  if (replaceButton) {
    const slotKey = String(replaceButton.dataset.replaceGuiSlotKey || "");
    if (!slotKey) {
      return;
    }
    triggerGuiSlotReplaceFromDisk(slotKey);
    return;
  }

  const editRectButton = event.target.closest("button[data-edit-gui-slot-rect-key]");
  if (editRectButton) {
    const slotKey = String(editRectButton.dataset.editGuiSlotRectKey || "");
    if (!slotKey) {
      return;
    }
    const assignedImage = getGuiSlotAssignedImage(slotKey);
    if (!assignedImage) {
      return;
    }
    if (!assignedImage.isBackground) {
      setGuiLibraryImageBackgroundFlag(assignedImage.id, true);
    }
    openGuiBackgroundRectModal(assignedImage.id, { slotKey });
  }
}

function setGuiLibraryImageBackgroundFlag(imageId, isBackground) {
  const entry = getGuiImageById(imageId);
  if (!entry) {
    return false;
  }
  const nextIsBackground = Boolean(isBackground);
  const previousIsBackground = Boolean(entry.isBackground);
  entry.isBackground = nextIsBackground;
  if (!nextIsBackground) {
    entry.triggerRect = null;
  } else {
    entry.triggerRect = normalizeInterfaceTriggerRect(entry.triggerRect);
  }
  if (
    !nextIsBackground &&
    elements.guiBackgroundRectModal &&
    !elements.guiBackgroundRectModal.classList.contains("hidden") &&
    guiBackgroundRectEditor.imageId === imageId
  ) {
    closeGuiBackgroundRectModal();
  }
  return previousIsBackground !== nextIsBackground;
}

function toggleGuiLibraryImageBackgroundFlag(imageId) {
  const entry = getGuiImageById(imageId);
  if (!entry) {
    return false;
  }
  return setGuiLibraryImageBackgroundFlag(entry.id, !entry.isBackground);
}

function removeGuiImageFromLibrary(imageId) {
  if (!imageId) {
    return false;
  }
  const library = getGuiImageLibrary();
  const nextLibrary = library.filter((entry) => entry.id !== imageId);
  if (nextLibrary.length === library.length) {
    return false;
  }
  state.guiImageLibrary = nextLibrary;
  pruneMissingSettingsGuiAssetIds();
  pruneMissingGuiBackgroundSlotIds();
  return true;
}

function assignSelectedInventoryImageToHotspot() {
  const hotspot = getSelectedHotspot();
  if (!hotspot || hotspot.type !== HOTSPOT_TYPE_INVENTORY) {
    return;
  }
  const imageId = String(elements.inventoryLibrarySelect.value || "");
  if (!imageId) {
    return;
  }
  const inventoryImage = getInventoryImageById(imageId);
  if (!inventoryImage) {
    return;
  }
  if (!Array.isArray(hotspot.inventoryItems)) {
    hotspot.inventoryItems = [];
  }
  const alreadyAssigned = hotspot.inventoryItems.some((item) => item && item.sourceInventoryImageId === imageId);
  if (alreadyAssigned) {
    return;
  }
  hotspot.inventoryItems.push({
    id: createId("item"),
    image: inventoryImage.image,
    fileName: inventoryImage.fileName,
    sourceInventoryImageId: imageId,
    allowLargeView: false,
    isComputerInterface: false,
    computerInterfaceImageIds: [],
  });
  saveState();
  renderHotspotPanel();
}

function removeInventoryItemFromList(event) {
  const itemButton = event.target.closest("button[data-remove-item-id]");
  if (itemButton) {
    const itemId = itemButton.dataset.removeItemId;
    const hotspot = getSelectedHotspot();
    if (!itemId || !hotspot || !Array.isArray(hotspot.inventoryItems)) {
      return;
    }
    hotspot.inventoryItems = hotspot.inventoryItems.filter((item) => item.id !== itemId);
    saveState();
    renderHotspotPanel();
    return;
  }

  const assignInterfaceButton = event.target.closest("button[data-assign-interface-item-id]");
  if (assignInterfaceButton) {
    const itemId = assignInterfaceButton.dataset.assignInterfaceItemId;
    const hotspot = getSelectedHotspot();
    if (!itemId || !hotspot || hotspot.type !== HOTSPOT_TYPE_INVENTORY || !Array.isArray(hotspot.inventoryItems)) {
      return;
    }
    const item = hotspot.inventoryItems.find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }
    const assignRow = assignInterfaceButton.closest(".inventory-interface-assign-row");
    const select = assignRow ? assignRow.querySelector('select[data-interface-library-select-item-id]') : null;
    const imageId = select ? String(select.value || "") : "";
    if (!imageId) {
      return;
    }
    const assigned = assignInterfaceImageToInventoryItem(item, imageId);
    if (!assigned) {
      return;
    }
    saveState();
    renderHotspotPanel();
    return;
  }

  const interfaceImageButton = event.target.closest("button[data-remove-interface-image-id]");
  if (!interfaceImageButton) {
    return;
  }

  const itemId = interfaceImageButton.dataset.interfaceItemId;
  const interfaceImageId = interfaceImageButton.dataset.removeInterfaceImageId;
  const hotspot = getSelectedHotspot();
  if (!itemId || !hotspot || !Array.isArray(hotspot.inventoryItems)) {
    return;
  }

  const item = hotspot.inventoryItems.find((entry) => entry.id === itemId);
  if (!item || !interfaceImageId) {
    return;
  }

  const removed = unassignInterfaceImageFromInventoryItem(item, interfaceImageId);
  if (!removed) {
    return;
  }
  saveState();
  renderHotspotPanel();
}

function handleInventoryItemListChange(event) {
  const hotspot = getSelectedHotspot();
  if (!hotspot || hotspot.type !== HOTSPOT_TYPE_INVENTORY || !Array.isArray(hotspot.inventoryItems)) {
    return;
  }

  const interfaceToggleInput = event.target.closest("input[data-toggle-interface-item-id]");
  if (interfaceToggleInput) {
    const itemId = interfaceToggleInput.dataset.toggleInterfaceItemId;
    if (!itemId) {
      return;
    }
    const item = hotspot.inventoryItems.find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }
    ensureItemInterfaceImageIds(item);
    item.isComputerInterface = Boolean(interfaceToggleInput.checked);
    saveState();
    renderHotspotPanel();
    return;
  }

  const largeViewToggleInput = event.target.closest("input[data-toggle-large-view-item-id]");
  if (!largeViewToggleInput) {
    return;
  }
  const itemId = largeViewToggleInput.dataset.toggleLargeViewItemId;
  if (!itemId) {
    return;
  }
  const item = hotspot.inventoryItems.find((entry) => entry.id === itemId);
  if (!item) {
    return;
  }
  item.allowLargeView = Boolean(largeViewToggleInput.checked);
  saveState();
  renderHotspotPanel();
}

async function uploadInterfaceLibraryImages(event) {
  const files = event.target.files ? Array.from(event.target.files) : [];
  if (!files.length) {
    event.target.value = "";
    return;
  }

  for (const file of files) {
    try {
      const image = await readFileAsDataUrl(file);
      createOrReuseInterfaceImageLibraryEntry(image, file.name);
    } catch (error) {
      console.error("Computer use image upload failed:", error);
      window.alert(`Could not load "${file.name}" as a computer interface image.`);
    }
  }

  saveState();
  renderAll();
  event.target.value = "";
}

function triggerInterfaceLibraryImageReplacement(imageId) {
  const entry = getInterfaceImageById(imageId);
  if (!entry) {
    return;
  }
  pendingInterfaceLibraryReplacementId = entry.id;
  elements.interfaceLibraryReplaceInput.value = "";
  elements.interfaceLibraryReplaceInput.click();
}

async function replaceInterfaceLibraryImageFromPicker(event) {
  const imageId = String(pendingInterfaceLibraryReplacementId || "");
  pendingInterfaceLibraryReplacementId = "";
  const file = event.target.files && event.target.files.length ? event.target.files[0] : null;
  if (!file || !imageId) {
    event.target.value = "";
    return;
  }
  const entry = getInterfaceImageById(imageId);
  if (!entry) {
    event.target.value = "";
    return;
  }
  try {
    const previousImage = entry.image;
    const imageSource = await readFileAsDataUrl(file);
    const [nextDimensions, previousDimensions] = await Promise.all([
      getImageDimensions(imageSource),
      previousImage ? getImageDimensions(previousImage).catch(() => null) : Promise.resolve(null),
    ]);
    const replaced = replaceInterfaceImageInLibrary(
      imageId,
      imageSource,
      file.name,
      previousDimensions,
      nextDimensions
    );
    if (!replaced) {
      throw new Error("Interface image not found.");
    }
    if (
      !elements.computerInterfaceRectModal.classList.contains("hidden") &&
      computerInterfaceRectEditor.imageId === imageId
    ) {
      openComputerInterfaceRectModal(imageId);
    }
    saveState();
    renderAll();
  } catch (error) {
    console.error("Interface library image replace failed:", error);
    window.alert(`Could not replace computer use image with "${file.name}".`);
  }
  event.target.value = "";
}

function handleInterfaceLibraryListClick(event) {
  const editButton = event.target.closest("button[data-edit-library-interface-id]");
  if (editButton) {
    const imageId = editButton.dataset.editLibraryInterfaceId;
    if (imageId) {
      openComputerInterfaceRectModal(imageId);
    }
    return;
  }

  const replaceButton = event.target.closest("button[data-replace-library-interface-id]");
  if (replaceButton) {
    const imageId = replaceButton.dataset.replaceLibraryInterfaceId;
    if (imageId) {
      triggerInterfaceLibraryImageReplacement(imageId);
    }
    return;
  }

  const removeButton = event.target.closest("button[data-remove-library-interface-id]");
  if (!removeButton) {
    return;
  }
  const imageId = removeButton.dataset.removeLibraryInterfaceId;
  if (!imageId) {
    return;
  }
  const removed = removeInterfaceImageFromLibrary(imageId);
  if (!removed) {
    return;
  }
  if (!elements.computerInterfaceRectModal.classList.contains("hidden") && computerInterfaceRectEditor.imageId === imageId) {
    closeComputerInterfaceRectModal();
  }
  saveState();
  renderAll();
}

function removeInterfaceImageFromLibrary(imageId) {
  if (!imageId) {
    return false;
  }
  const library = getInterfaceImageLibrary();
  const nextLibrary = library.filter((entry) => entry.id !== imageId);
  if (nextLibrary.length === library.length) {
    return false;
  }
  state.interfaceImageLibrary = nextLibrary;

  for (const level of state.levels) {
    if (!level || !Array.isArray(level.evidence)) {
      continue;
    }
    for (const evidence of level.evidence) {
      if (!evidence || !Array.isArray(evidence.hotspots)) {
        continue;
      }
      for (const hotspot of evidence.hotspots) {
        if (!hotspot || typeof hotspot !== "object") {
          continue;
        }
        hotspot.computerInterfaceImageIds = normalizeInterfaceImageIdArray(hotspot.computerInterfaceImageIds).filter(
          (id) => id !== imageId
        );
        if (!Array.isArray(hotspot.inventoryItems)) {
          continue;
        }
        for (const item of hotspot.inventoryItems) {
          if (!item || typeof item !== "object") {
            continue;
          }
          item.computerInterfaceImageIds = normalizeInterfaceImageIdArray(item.computerInterfaceImageIds).filter(
            (id) => id !== imageId
          );
        }
      }
    }
  }
  return true;
}

function assignSelectedInterfaceImageToComputerHotspot() {
  const hotspot = getSelectedHotspot();
  if (!hotspot || hotspot.type !== HOTSPOT_TYPE_COMPUTER) {
    return;
  }
  const imageId = String(elements.computerInterfaceLibrarySelect.value || "");
  if (!imageId) {
    return;
  }
  const assigned = assignInterfaceImageToHotspot(hotspot, imageId);
  if (!assigned) {
    return;
  }
  saveState();
  renderHotspotPanel();
  drawCanvas();
}

function handleComputerInterfaceImageListClick(event) {
  const removeButton = event.target.closest("button[data-remove-computer-interface-image-id]");
  if (!removeButton) {
    return;
  }

  const hotspot = getSelectedHotspot();
  if (!hotspot || hotspot.type !== HOTSPOT_TYPE_COMPUTER) {
    return;
  }
  const imageId = removeButton.dataset.removeComputerInterfaceImageId;
  if (!imageId) {
    return;
  }

  const unassigned = unassignInterfaceImageFromHotspot(hotspot, imageId);
  if (!unassigned) {
    return;
  }
  saveState();
  renderHotspotPanel();
  drawCanvas();
}

function openComputerInterfaceRectModal(imageId) {
  if (!imageId) {
    return;
  }
  const imageEntry = getInterfaceImageById(imageId);
  if (!imageEntry) {
    return;
  }

  computerInterfaceRectEditor.imageId = imageEntry.id;
  computerInterfaceRectEditor.image = null;
  computerInterfaceRectEditor.viewport = null;
  computerInterfaceRectEditor.drawing = false;
  computerInterfaceRectEditor.startX = 0;
  computerInterfaceRectEditor.startY = 0;
  computerInterfaceRectEditor.draftRect = imageEntry.triggerRect ? { ...imageEntry.triggerRect } : null;
  elements.computerInterfaceRectModal.classList.remove("hidden");
  setComputerInterfaceRectHint("Loading image...");
  drawComputerInterfaceRectCanvas();

  const image = new Image();
  image.onload = () => {
    if (computerInterfaceRectEditor.imageId !== imageId || elements.computerInterfaceRectModal.classList.contains("hidden")) {
      return;
    }
    computerInterfaceRectEditor.image = image;
    drawComputerInterfaceRectCanvas();
    setComputerInterfaceRectHint();
  };
  image.onerror = () => {
    window.alert("Could not render this computer interface image for rectangle editing.");
    closeComputerInterfaceRectModal();
  };
  image.src = imageEntry.image;
}

function closeComputerInterfaceRectModal() {
  elements.computerInterfaceRectModal.classList.add("hidden");
  computerInterfaceRectEditor = {
    imageId: null,
    image: null,
    viewport: null,
    draftRect: null,
    drawing: false,
    startX: 0,
    startY: 0,
  };
}

function clearComputerInterfaceRectForCurrentImage() {
  const imageEntry = getInterfaceImageById(computerInterfaceRectEditor.imageId);
  if (!imageEntry) {
    return;
  }
  imageEntry.triggerRect = null;
  computerInterfaceRectEditor.draftRect = null;
  saveState();
  renderInterfaceImageLibraryPanel();
  renderHotspotPanel();
  drawComputerInterfaceRectCanvas();
  setComputerInterfaceRectHint();
}

function handleComputerInterfaceRectPointerDown(event) {
  if (elements.computerInterfaceRectModal.classList.contains("hidden")) {
    return;
  }
  const imagePoint = toComputerInterfaceRectImageSpace(event);
  if (!imagePoint) {
    return;
  }

  computerInterfaceRectEditor.drawing = true;
  computerInterfaceRectEditor.startX = imagePoint.x;
  computerInterfaceRectEditor.startY = imagePoint.y;
  computerInterfaceRectEditor.draftRect = {
    x: imagePoint.x,
    y: imagePoint.y,
    width: 1,
    height: 1,
  };
  drawComputerInterfaceRectCanvas();
  setComputerInterfaceRectHint();
  event.preventDefault();
}

function handleComputerInterfaceRectPointerMove(event) {
  if (!computerInterfaceRectEditor.drawing) {
    return;
  }
  const imagePoint = toComputerInterfaceRectImageSpace(event, { allowOutside: true });
  if (!imagePoint) {
    return;
  }

  computerInterfaceRectEditor.draftRect = buildRectFromPoints(
    computerInterfaceRectEditor.startX,
    computerInterfaceRectEditor.startY,
    imagePoint.x,
    imagePoint.y
  );
  drawComputerInterfaceRectCanvas();
  setComputerInterfaceRectHint();
  event.preventDefault();
}

function handleComputerInterfaceRectPointerUp(event) {
  if (!computerInterfaceRectEditor.drawing) {
    return;
  }
  computerInterfaceRectEditor.drawing = false;
  const normalized = normalizeInterfaceTriggerRect(computerInterfaceRectEditor.draftRect);
  computerInterfaceRectEditor.draftRect = normalized ? normalized : null;

  const imageEntry = getInterfaceImageById(computerInterfaceRectEditor.imageId);
  if (imageEntry) {
    imageEntry.triggerRect = computerInterfaceRectEditor.draftRect ? { ...computerInterfaceRectEditor.draftRect } : null;
    saveState();
    renderInterfaceImageLibraryPanel();
    renderHotspotPanel();
  }

  drawComputerInterfaceRectCanvas();
  setComputerInterfaceRectHint();
  if (event) {
    event.preventDefault();
  }
}

function setComputerInterfaceRectHint(overrideText = "") {
  if (overrideText) {
    elements.computerInterfaceRectHint.textContent = overrideText;
    return;
  }
  const rect = normalizeInterfaceTriggerRect(computerInterfaceRectEditor.draftRect);
  if (!rect) {
    elements.computerInterfaceRectHint.textContent = "";
    return;
  }
  elements.computerInterfaceRectHint.textContent = "";
}

function syncComputerInterfaceRectCanvasResolution() {
  const rect = elements.computerInterfaceRectCanvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.round(rect.width || elements.computerInterfaceRectCanvas.clientWidth || 960));
  const cssHeight = Math.max(1, Math.round(rect.height || elements.computerInterfaceRectCanvas.clientHeight || 580));
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const pixelWidth = Math.max(1, Math.round(cssWidth * dpr));
  const pixelHeight = Math.max(1, Math.round(cssHeight * dpr));
  if (elements.computerInterfaceRectCanvas.width !== pixelWidth || elements.computerInterfaceRectCanvas.height !== pixelHeight) {
    elements.computerInterfaceRectCanvas.width = pixelWidth;
    elements.computerInterfaceRectCanvas.height = pixelHeight;
  }
  computerInterfaceRectCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  computerInterfaceRectCtx.imageSmoothingEnabled = true;
  computerInterfaceRectCtx.imageSmoothingQuality = "high";
  return { width: cssWidth, height: cssHeight };
}

function drawComputerInterfaceRectCanvas() {
  if (!elements.computerInterfaceRectModal || elements.computerInterfaceRectModal.classList.contains("hidden")) {
    return;
  }
  const { width, height } = syncComputerInterfaceRectCanvasResolution();
  computerInterfaceRectCtx.clearRect(0, 0, width, height);
  computerInterfaceRectCtx.fillStyle = "#fff";
  computerInterfaceRectCtx.fillRect(0, 0, width, height);
  computerInterfaceRectEditor.viewport = null;

  const image = computerInterfaceRectEditor.image;
  if (!image || !image.naturalWidth) {
    drawEmptyComputerInterfaceRectCanvasState("Loading interface image...", width, height);
    return;
  }

  const padding = 20;
  const availableWidth = width - padding * 2;
  const availableHeight = height - padding * 2;
  const scale = Math.min(availableWidth / image.naturalWidth, availableHeight / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const drawX = (width - drawWidth) / 2;
  const drawY = (height - drawHeight) / 2;
  computerInterfaceRectEditor.viewport = {
    drawX,
    drawY,
    drawWidth,
    drawHeight,
    scale,
    imageWidth: image.naturalWidth,
    imageHeight: image.naturalHeight,
  };

  drawLevelPreviewImageAtRect(
    computerInterfaceRectCtx,
    image,
    { x: drawX, y: drawY, width: drawWidth, height: drawHeight },
    {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
    }
  );
  computerInterfaceRectCtx.strokeStyle = "rgba(20, 70, 79, 0.9)";
  computerInterfaceRectCtx.lineWidth = 1.5;
  computerInterfaceRectCtx.strokeRect(drawX, drawY, drawWidth, drawHeight);

  const triggerRect = normalizeInterfaceTriggerRect(computerInterfaceRectEditor.draftRect);
  if (!triggerRect) {
    return;
  }

  const canvasRect = {
    x: drawX + triggerRect.x * scale,
    y: drawY + triggerRect.y * scale,
    width: triggerRect.width * scale,
    height: triggerRect.height * scale,
  };
  computerInterfaceRectCtx.fillStyle = "rgba(179, 79, 50, 0.22)";
  computerInterfaceRectCtx.strokeStyle = "rgba(117, 39, 20, 0.96)";
  computerInterfaceRectCtx.lineWidth = 2;
  computerInterfaceRectCtx.fillRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  computerInterfaceRectCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
}

function drawEmptyComputerInterfaceRectCanvasState(message, width, height) {
  computerInterfaceRectCtx.fillStyle = "#f4efe4";
  computerInterfaceRectCtx.fillRect(0, 0, width, height);
  computerInterfaceRectCtx.fillStyle = "#5f6970";
  computerInterfaceRectCtx.font = '600 20px "Space Grotesk", sans-serif';
  computerInterfaceRectCtx.textAlign = "center";
  computerInterfaceRectCtx.fillText(message, width / 2, height / 2);
}

function toComputerInterfaceRectImageSpace(event, options = {}) {
  const viewport = computerInterfaceRectEditor.viewport;
  if (!viewport) {
    return null;
  }
  const allowOutside = Boolean(options.allowOutside);
  const point = getCanvasPoint(event, elements.computerInterfaceRectCanvas);
  const isOutsideImage =
    point.x < viewport.drawX ||
    point.x > viewport.drawX + viewport.drawWidth ||
    point.y < viewport.drawY ||
    point.y > viewport.drawY + viewport.drawHeight;
  if (!allowOutside && isOutsideImage) {
    return null;
  }
  return {
    x: clamp((point.x - viewport.drawX) / viewport.scale, 0, viewport.imageWidth),
    y: clamp((point.y - viewport.drawY) / viewport.scale, 0, viewport.imageHeight),
  };
}

function openGuiBackgroundRectModal(imageId, options = {}) {
  if (!elements.guiBackgroundRectModal || !elements.guiBackgroundRectCanvas) {
    return;
  }
  if (!imageId) {
    return;
  }
  const imageEntry = getGuiImageById(imageId);
  if (!imageEntry) {
    return;
  }
  if (!imageEntry.isBackground) {
    window.alert("Mark this GUI image as a background first.");
    return;
  }
  const preferredSlotKey = String(options.slotKey || "").trim();
  const preferredDefinition = getGuiImageSlotDefinition(preferredSlotKey);
  let resolvedSlotKey = "";
  if (preferredDefinition && preferredDefinition.kind === "background") {
    const preferredImageId = getGuiSlotAssignedImageId(preferredSlotKey);
    if (preferredImageId && preferredImageId === imageEntry.id) {
      resolvedSlotKey = preferredSlotKey;
    }
  }
  if (!resolvedSlotKey) {
    const matchedDefinition = GUI_IMAGE_SLOT_DEFINITIONS.find((definition) => {
      if (!definition || definition.kind !== "background") {
        return false;
      }
      return getGuiSlotAssignedImageId(definition.key) === imageEntry.id;
    });
    resolvedSlotKey = matchedDefinition ? String(matchedDefinition.key || "") : "";
  }
  const resolvedDefinition = getGuiImageSlotDefinition(resolvedSlotKey);
  if (!isGuiBackgroundTriggerRectEditableDefinition(resolvedDefinition)) {
    window.alert("This GUI background does not use a click rectangle.");
    return;
  }

  guiBackgroundRectEditor.imageId = imageEntry.id;
  guiBackgroundRectEditor.slotKey = resolvedSlotKey;
  guiBackgroundRectEditor.image = null;
  guiBackgroundRectEditor.viewport = null;
  guiBackgroundRectEditor.drawing = false;
  guiBackgroundRectEditor.startX = 0;
  guiBackgroundRectEditor.startY = 0;
  guiBackgroundRectEditor.draftRect = imageEntry.triggerRect ? { ...imageEntry.triggerRect } : null;
  if (elements.guiBackgroundRectTitle) {
    elements.guiBackgroundRectTitle.textContent = GUI_BACKGROUND_RECT_MODAL_DEFAULT_TITLE;
  }
  elements.guiBackgroundRectModal.classList.remove("hidden");
  setGuiBackgroundRectHint("Loading image...");
  drawGuiBackgroundRectCanvas();

  const image = new Image();
  image.onload = () => {
    if (
      guiBackgroundRectEditor.imageId !== imageId ||
      elements.guiBackgroundRectModal.classList.contains("hidden")
    ) {
      return;
    }
    guiBackgroundRectEditor.image = image;
    drawGuiBackgroundRectCanvas();
    setGuiBackgroundRectHint();
  };
  image.onerror = () => {
    window.alert("Could not render this GUI image for rectangle editing.");
    closeGuiBackgroundRectModal();
  };
  image.src = imageEntry.image;
}

function closeGuiBackgroundRectModal() {
  if (elements.guiBackgroundRectModal) {
    elements.guiBackgroundRectModal.classList.add("hidden");
  }
  if (elements.guiBackgroundRectTitle) {
    elements.guiBackgroundRectTitle.textContent = GUI_BACKGROUND_RECT_MODAL_DEFAULT_TITLE;
  }
  guiBackgroundRectEditor = {
    imageId: null,
    slotKey: "",
    image: null,
    viewport: null,
    draftRect: null,
    drawing: false,
    startX: 0,
    startY: 0,
  };
}

function clearGuiBackgroundRectForCurrentImage() {
  const imageEntry = getGuiImageById(guiBackgroundRectEditor.imageId);
  if (!imageEntry || !imageEntry.isBackground) {
    return;
  }
  imageEntry.triggerRect = null;
  guiBackgroundRectEditor.draftRect = null;
  saveState();
  renderGuiImageLibraryPanel();
  drawGuiBackgroundRectCanvas();
  setGuiBackgroundRectHint();
}

function handleGuiBackgroundRectPointerDown(event) {
  if (!elements.guiBackgroundRectModal || elements.guiBackgroundRectModal.classList.contains("hidden")) {
    return;
  }
  const imagePoint = toGuiBackgroundRectImageSpace(event);
  if (!imagePoint) {
    return;
  }

  guiBackgroundRectEditor.drawing = true;
  guiBackgroundRectEditor.startX = imagePoint.x;
  guiBackgroundRectEditor.startY = imagePoint.y;
  guiBackgroundRectEditor.draftRect = {
    x: imagePoint.x,
    y: imagePoint.y,
    width: 1,
    height: 1,
  };
  drawGuiBackgroundRectCanvas();
  setGuiBackgroundRectHint();
  event.preventDefault();
}

function handleGuiBackgroundRectPointerMove(event) {
  if (!guiBackgroundRectEditor.drawing) {
    return;
  }
  const imagePoint = toGuiBackgroundRectImageSpace(event, { allowOutside: true });
  if (!imagePoint) {
    return;
  }

  guiBackgroundRectEditor.draftRect = buildRectFromPoints(
    guiBackgroundRectEditor.startX,
    guiBackgroundRectEditor.startY,
    imagePoint.x,
    imagePoint.y
  );
  drawGuiBackgroundRectCanvas();
  setGuiBackgroundRectHint();
  event.preventDefault();
}

function handleGuiBackgroundRectPointerUp(event) {
  if (!guiBackgroundRectEditor.drawing) {
    return;
  }
  guiBackgroundRectEditor.drawing = false;
  const normalized = normalizeInterfaceTriggerRect(guiBackgroundRectEditor.draftRect);
  guiBackgroundRectEditor.draftRect = normalized ? normalized : null;

  const imageEntry = getGuiImageById(guiBackgroundRectEditor.imageId);
  if (imageEntry && imageEntry.isBackground) {
    imageEntry.triggerRect = guiBackgroundRectEditor.draftRect ? { ...guiBackgroundRectEditor.draftRect } : null;
    saveState();
    renderGuiImageLibraryPanel();
  }

  drawGuiBackgroundRectCanvas();
  setGuiBackgroundRectHint();
  if (event) {
    event.preventDefault();
  }
}

function setGuiBackgroundRectHint(overrideText = "") {
  if (!elements.guiBackgroundRectHint) {
    return;
  }
  if (overrideText) {
    elements.guiBackgroundRectHint.textContent = overrideText;
    return;
  }
  const slotDefinition = getGuiImageSlotDefinition(guiBackgroundRectEditor.slotKey);
  const rect = normalizeInterfaceTriggerRect(guiBackgroundRectEditor.draftRect);
  if (!rect) {
    elements.guiBackgroundRectHint.textContent =
      "Drag on the image to define where players must click to open this background.";
    return;
  }
  elements.guiBackgroundRectHint.textContent = `Click rect x:${Math.round(rect.x)} y:${Math.round(
    rect.y
  )} w:${Math.round(rect.width)} h:${Math.round(rect.height)}`;
}

function syncGuiBackgroundRectCanvasResolution() {
  if (!elements.guiBackgroundRectCanvas || !guiBackgroundRectCtx) {
    return null;
  }
  const rect = elements.guiBackgroundRectCanvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.round(rect.width || elements.guiBackgroundRectCanvas.clientWidth || 960));
  const cssHeight = Math.max(1, Math.round(rect.height || elements.guiBackgroundRectCanvas.clientHeight || 580));
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const pixelWidth = Math.max(1, Math.round(cssWidth * dpr));
  const pixelHeight = Math.max(1, Math.round(cssHeight * dpr));
  if (elements.guiBackgroundRectCanvas.width !== pixelWidth || elements.guiBackgroundRectCanvas.height !== pixelHeight) {
    elements.guiBackgroundRectCanvas.width = pixelWidth;
    elements.guiBackgroundRectCanvas.height = pixelHeight;
  }
  guiBackgroundRectCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  guiBackgroundRectCtx.imageSmoothingEnabled = true;
  guiBackgroundRectCtx.imageSmoothingQuality = "high";
  return { width: cssWidth, height: cssHeight };
}

function drawGuiBackgroundRectCanvas() {
  if (
    !elements.guiBackgroundRectModal ||
    elements.guiBackgroundRectModal.classList.contains("hidden") ||
    !guiBackgroundRectCtx
  ) {
    return;
  }
  const resolution = syncGuiBackgroundRectCanvasResolution();
  if (!resolution) {
    return;
  }
  const { width, height } = resolution;
  guiBackgroundRectCtx.clearRect(0, 0, width, height);
  guiBackgroundRectCtx.fillStyle = "#fff";
  guiBackgroundRectCtx.fillRect(0, 0, width, height);
  guiBackgroundRectEditor.viewport = null;

  const image = guiBackgroundRectEditor.image;
  if (!image || !image.naturalWidth) {
    drawEmptyGuiBackgroundRectCanvasState("Loading GUI image...", width, height);
    return;
  }

  const padding = 20;
  const availableWidth = width - padding * 2;
  const availableHeight = height - padding * 2;
  const scale = Math.min(availableWidth / image.naturalWidth, availableHeight / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const drawX = (width - drawWidth) / 2;
  const drawY = (height - drawHeight) / 2;
  guiBackgroundRectEditor.viewport = {
    drawX,
    drawY,
    drawWidth,
    drawHeight,
    scale,
    imageWidth: image.naturalWidth,
    imageHeight: image.naturalHeight,
  };

  drawLevelPreviewImageAtRect(
    guiBackgroundRectCtx,
    image,
    { x: drawX, y: drawY, width: drawWidth, height: drawHeight },
    {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
    }
  );
  guiBackgroundRectCtx.strokeStyle = "rgba(20, 70, 79, 0.9)";
  guiBackgroundRectCtx.lineWidth = 1.5;
  guiBackgroundRectCtx.strokeRect(drawX, drawY, drawWidth, drawHeight);

  const triggerRect = normalizeInterfaceTriggerRect(guiBackgroundRectEditor.draftRect);
  if (!triggerRect) {
    return;
  }

  const canvasRect = {
    x: drawX + triggerRect.x * scale,
    y: drawY + triggerRect.y * scale,
    width: triggerRect.width * scale,
    height: triggerRect.height * scale,
  };
  guiBackgroundRectCtx.fillStyle = "rgba(30, 107, 117, 0.25)";
  guiBackgroundRectCtx.strokeStyle = "rgba(8, 64, 71, 0.96)";
  guiBackgroundRectCtx.lineWidth = 2;
  guiBackgroundRectCtx.fillRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  guiBackgroundRectCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
}

function drawEmptyGuiBackgroundRectCanvasState(message, width, height) {
  if (!guiBackgroundRectCtx) {
    return;
  }
  guiBackgroundRectCtx.fillStyle = "#f4efe4";
  guiBackgroundRectCtx.fillRect(0, 0, width, height);
  guiBackgroundRectCtx.fillStyle = "#5f6970";
  guiBackgroundRectCtx.font = '600 20px "Space Grotesk", sans-serif';
  guiBackgroundRectCtx.textAlign = "center";
  guiBackgroundRectCtx.fillText(message, width / 2, height / 2);
}

function toGuiBackgroundRectImageSpace(event, options = {}) {
  const viewport = guiBackgroundRectEditor.viewport;
  if (!viewport || !elements.guiBackgroundRectCanvas) {
    return null;
  }
  const allowOutside = Boolean(options.allowOutside);
  const point = getCanvasPoint(event, elements.guiBackgroundRectCanvas);
  const isOutsideImage =
    point.x < viewport.drawX ||
    point.x > viewport.drawX + viewport.drawWidth ||
    point.y < viewport.drawY ||
    point.y > viewport.drawY + viewport.drawHeight;
  if (!allowOutside && isOutsideImage) {
    return null;
  }
  return {
    x: clamp((point.x - viewport.drawX) / viewport.scale, 0, viewport.imageWidth),
    y: clamp((point.y - viewport.drawY) / viewport.scale, 0, viewport.imageHeight),
  };
}

function buildRectFromPoints(startX, startY, endX, endY) {
  const left = Math.min(startX, endX);
  const top = Math.min(startY, endY);
  const width = Math.max(1, Math.abs(endX - startX));
  const height = Math.max(1, Math.abs(endY - startY));
  return { x: left, y: top, width, height };
}

function remapAnswerSheetRectsForImageResize(answerSheet, previousWidth, previousHeight, nextWidth, nextHeight) {
  if (!answerSheet || typeof answerSheet !== "object") {
    return;
  }
  if (!Number.isFinite(nextWidth) || nextWidth <= 0 || !Number.isFinite(nextHeight) || nextHeight <= 0) {
    return;
  }
  const canScaleX = Number.isFinite(previousWidth) && previousWidth > 1;
  const canScaleY = Number.isFinite(previousHeight) && previousHeight > 1;
  const scaleX = canScaleX ? nextWidth / previousWidth : 1;
  const scaleY = canScaleY ? nextHeight / previousHeight : 1;
  const mapRect = (rect) => {
    const normalized = normalizeAnswerSheetRect(rect);
    if (!normalized) {
      return null;
    }
    const scaledLeft = normalized.x * scaleX;
    const scaledTop = normalized.y * scaleY;
    const scaledRight = (normalized.x + normalized.width) * scaleX;
    const scaledBottom = (normalized.y + normalized.height) * scaleY;
    const left = Math.floor(scaledLeft);
    const top = Math.floor(scaledTop);
    const right = Math.ceil(scaledRight);
    const bottom = Math.ceil(scaledBottom);
    return clampAnswerSheetRectToImageBounds(
      {
        x: left,
        y: top,
        width: Math.max(1, right - left),
        height: Math.max(1, bottom - top),
      },
      nextWidth,
      nextHeight
    );
  };

  answerSheet.slots = (Array.isArray(answerSheet.slots) ? answerSheet.slots : [])
    .map((slot) => {
      const mappedRect = mapRect(slot && slot.rect);
      return mappedRect ? { ...slot, rect: mappedRect } : slot;
    })
    .filter(Boolean);
  answerSheet.tokens = (Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [])
    .map((token) => {
      const mappedRect = mapRect(token && token.rect);
      return mappedRect ? { ...token, rect: mappedRect } : token;
    })
    .filter(Boolean);
  answerSheet.labels = (Array.isArray(answerSheet.labels) ? answerSheet.labels : [])
    .map((label) => {
      const mappedRect = mapRect(label && label.rect);
      return mappedRect ? { ...label, rect: mappedRect } : label;
    })
    .filter(Boolean);
  answerSheet.groupBoxes = (Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [])
    .map((groupBox) => {
      const mappedRect = mapRect(groupBox && groupBox.rect);
      return mappedRect ? { ...groupBox, rect: mappedRect } : groupBox;
    })
    .filter(Boolean);
  answerSheet.checkboxes = (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [])
    .map((checkbox) => {
      const mappedRect = mapRect(checkbox && checkbox.rect);
      return mappedRect ? { ...checkbox, rect: mappedRect } : checkbox;
    })
    .filter(Boolean);
  answerSheet.placedImages = (Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [])
    .map((placedImage) => {
      const mappedRect = mapRect(placedImage && placedImage.rect);
      return mappedRect ? { ...placedImage, rect: mappedRect } : placedImage;
    })
    .filter(Boolean);
}

async function uploadLevelAnswerSheetGroupMaskImage(event) {
  const level = getSelectedLevel();
  const file = event.target.files && event.target.files[0];
  if (!level || !file) {
    event.target.value = "";
    return;
  }

  const answerSheet = getAnswerSheetForLevel(level);
  const hasMappings = Boolean(answerSheet.slots.length || answerSheet.tokens.length || answerSheet.groups.length);
  if (hasMappings) {
    const accepted = window.confirm(
      "Replace this level's group mask PNG and rebuild answer slots/tokens/groups from it? Existing slot/token/group mappings will be replaced (text labels are kept)."
    );
    if (!accepted) {
      event.target.value = "";
      return;
    }
  }

  try {
    const groupMaskImage = await readFileAsDataUrl(file);
    answerSheet.groupMaskImage = groupMaskImage;
    answerSheet.groupMaskFileName = file.name;
    const mappingSummary = await regenerateAnswerSheetMappingsFromSource(answerSheet, groupMaskImage, {
      preserveCorrectAnswers: hasMappings,
    });
    answerSheet.groupMaskWidth = mappingSummary.sourceWidth || answerSheet.groupMaskWidth;
    answerSheet.groupMaskHeight = mappingSummary.sourceHeight || answerSheet.groupMaskHeight;
    saveState();
    renderAll();
    if (!mappingSummary.slotCount || !mappingSummary.tokenCount) {
      window.alert(
        "The group mask PNG was saved, but no complete slot/token mapping was detected. Use black interiors for slots, white interiors for tokens, and colored outlines for groups."
      );
    }
  } catch (error) {
    console.error("Answer sheet group mask upload failed:", error);
    window.alert(`Could not load "${file.name}" as a group mask PNG.`);
  }

  event.target.value = "";
}

async function rebuildAnswerSheetMappingsForEditorLevel() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  if (!answerSheet.groupMaskImage) {
    window.alert("Upload a separate group mask PNG before rebuilding mappings.");
    return;
  }
  const accepted = window.confirm(
    "Rebuild answer slots, tokens, and groups from this group mask PNG now? Existing slot/token/group mappings will be replaced (text labels are kept)."
  );
  if (!accepted) {
    return;
  }
  try {
    const mappingSummary = await regenerateAnswerSheetMappingsFromGroupMask(answerSheet, {
      preserveCorrectAnswers: true,
    });
    answerSheet.groupMaskWidth = mappingSummary.sourceWidth || answerSheet.groupMaskWidth;
    answerSheet.groupMaskHeight = mappingSummary.sourceHeight || answerSheet.groupMaskHeight;
    saveState();
    renderLevelAnswerSheetPanel();
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    if (!mappingSummary.slotCount || !mappingSummary.tokenCount) {
      window.alert(
        "No complete slot/token mapping was detected. Check that slot interiors are black, token interiors are white, and each shape has a colored outline."
      );
    }
  } catch (error) {
    console.error("Answer sheet mapping rebuild failed:", error);
    window.alert("Could not rebuild answer sheet mappings from the group mask PNG.");
  }
}

function removeSelectedLevelAnswerSheetImage() {
  const level = getSelectedLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const hasData = Boolean(
    answerSheet.groupMaskImage ||
      answerSheet.slots.length ||
      answerSheet.tokens.length ||
      answerSheet.labels.length ||
      (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes.length : 0) ||
      (Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes.length : 0) ||
      (Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages.length : 0) ||
      answerSheet.groups.length ||
      (Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups.length : 0)
  );
  if (!hasData) {
    return;
  }
  const accepted = window.confirm(
    "Remove this level's group mask PNG and all answer slot/token/checkbox/label/group-box/image mappings?"
  );
  if (!accepted) {
    return;
  }
  level.answerSheet = createEmptyAnswerSheet();
  if (answerSheetEditor.levelId === level.id && !elements.answerSheetEditorModal.classList.contains("hidden")) {
    closeAnswerSheetEditorModal();
  }
  saveState();
  renderAll();
}

async function uploadLevelHintImages(event) {
  const level = getSelectedLevel();
  const fileList = event && event.target && event.target.files ? Array.from(event.target.files) : [];
  if (!level || !fileList.length) {
    if (event && event.target) {
      event.target.value = "";
    }
    return;
  }
  const hintImages = getLevelHintImages(level);
  let addedCount = 0;
  for (const file of fileList) {
    try {
      const image = await readFileAsDataUrl(file);
      hintImages.push({
        id: createId("level_hint"),
        image,
        fileName: file.name || "",
      });
      addedCount += 1;
    } catch (error) {
      console.error("Level hint image upload failed:", error);
      window.alert(`Could not load "${file.name}" as a hint image.`);
    }
  }
  if (addedCount > 0) {
    saveState();
    renderLevelHintsPanel();
  }
  if (event && event.target) {
    event.target.value = "";
  }
}

async function uploadSelectedLevelSelectionImage(event) {
  const level = getSelectedLevel();
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!level || !file) {
    if (event && event.target) {
      event.target.value = "";
    }
    return;
  }
  try {
    const image = await readFileAsDataUrl(file);
    level.levelSelectionImage = image;
    level.levelSelectionImageFileName = String(file.name || "");
    saveState();
    renderLevelSelectionImagePanel();
  } catch (error) {
    console.error("Level selection image upload failed:", error);
    window.alert(`Could not load "${file.name}" as a level selection image.`);
  }
  if (event && event.target) {
    event.target.value = "";
  }
}

function removeSelectedLevelSelectionImage() {
  const level = getSelectedLevel();
  if (!level) {
    return;
  }
  const selectionImage = getLevelSelectionImage(level);
  if (!selectionImage.image) {
    return;
  }
  level.levelSelectionImage = "";
  level.levelSelectionImageFileName = "";
  saveState();
  renderLevelSelectionImagePanel();
}

function moveSelectedLevelHintImage(hintImageId, direction) {
  const level = getSelectedLevel();
  if (!level || !hintImageId) {
    return false;
  }
  const hintImages = getLevelHintImages(level);
  const currentIndex = hintImages.findIndex((entry) => entry && entry.id === hintImageId);
  if (currentIndex < 0) {
    return false;
  }
  const delta = direction === "up" ? -1 : direction === "down" ? 1 : 0;
  if (!delta) {
    return false;
  }
  const nextIndex = clamp(currentIndex + delta, 0, hintImages.length - 1);
  if (nextIndex === currentIndex) {
    return false;
  }
  const [moved] = hintImages.splice(currentIndex, 1);
  hintImages.splice(nextIndex, 0, moved);
  return true;
}

function removeSelectedLevelHintImageById(hintImageId) {
  const level = getSelectedLevel();
  if (!level || !hintImageId) {
    return false;
  }
  const hintImages = getLevelHintImages(level);
  const nextHintImages = hintImages.filter((entry) => entry && entry.id !== hintImageId);
  if (nextHintImages.length === hintImages.length) {
    return false;
  }
  level.hintImages = nextHintImages;
  return true;
}

function handleLevelHintsListClick(event) {
  const removeButton = event.target.closest("button[data-remove-level-hint-id]");
  if (removeButton) {
    const hintImageId = String(removeButton.dataset.removeLevelHintId || "");
    if (!hintImageId) {
      return;
    }
    if (!removeSelectedLevelHintImageById(hintImageId)) {
      return;
    }
    saveState();
    renderLevelHintsPanel();
    return;
  }

  const moveUpButton = event.target.closest("button[data-move-up-level-hint-id]");
  if (moveUpButton) {
    const hintImageId = String(moveUpButton.dataset.moveUpLevelHintId || "");
    if (!hintImageId) {
      return;
    }
    if (!moveSelectedLevelHintImage(hintImageId, "up")) {
      return;
    }
    saveState();
    renderLevelHintsPanel();
    return;
  }

  const moveDownButton = event.target.closest("button[data-move-down-level-hint-id]");
  if (moveDownButton) {
    const hintImageId = String(moveDownButton.dataset.moveDownLevelHintId || "");
    if (!hintImageId) {
      return;
    }
    if (!moveSelectedLevelHintImage(hintImageId, "down")) {
      return;
    }
    saveState();
    renderLevelHintsPanel();
  }
}

function openAnswerSheetEditorModalForLevel(level, options = {}) {
  finishAnswerSheetTokenInlineEdit({ commit: true });
  restoreAnswerSheetCanvasShellHome();
  if (!level) {
    return;
  }
  const previewOnly = options.previewOnly === true;
  const answerSheet = getAnswerSheetForLevel(level);
  const sheetDimensions = getAnswerSheetSheetDimensions(answerSheet);
  answerSheet.width = sheetDimensions.width;
  answerSheet.height = sheetDimensions.height;

  answerSheetEditor.levelId = level.id;
  answerSheetEditor.viewport = null;
  answerSheetEditor.previewOnly = previewOnly;
  answerSheetEditor.drawMode = ANSWER_SHEET_DRAW_MODE_NONE;
  answerSheetEditor.draftRect = null;
  answerSheetEditor.drawing = false;
  answerSheetEditor.panning = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.moving = false;
  answerSheetEditor.startX = 0;
  answerSheetEditor.startY = 0;
  answerSheetEditor.panStartX = 0;
  answerSheetEditor.panStartY = 0;
  answerSheetEditor.panOriginX = 0;
  answerSheetEditor.panOriginY = 0;
  answerSheetEditor.panX = 0;
  answerSheetEditor.panY = 0;
  answerSheetEditor.zoom = 1;
  answerSheetEditor.resizeTargetType = null;
  answerSheetEditor.resizeTargetId = null;
  answerSheetEditor.resizeCorner = null;
  answerSheetEditor.resizeStartRect = null;
  answerSheetEditor.resizeDirty = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectStartX = 0;
  answerSheetEditor.groupSelectStartY = 0;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  answerSheetEditor.selectedSlotIds = [];
  answerSheetEditor.selectedTokenIds = [];
  answerSheetEditor.selectedCheckboxIds = [];
  answerSheetEditor.selectedLabelIds = [];
  answerSheetEditor.selectedGroupBoxIds = [];
  answerSheetEditor.selectedPlacedImageIds = [];
  answerSheetEditor.selectGroupMode = false;
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.selectedGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  answerSheetEditor.selectedCheckboxGroupId = "";
  answerSheetEditor.showAnswerPairsMode = false;
  answerSheetEditor.hoveredAnswerPairSlotId = "";
  answerSheetEditor.testMode = previewOnly;
  answerSheetEditor.testState = createAnswerSheetEditorTestState();
  if (previewOnly) {
    resetAnswerSheetTestState(answerSheet);
  }
  answerSheetEditor.editingTokenType = ANSWER_SHEET_DRAW_MODE_TOKEN;
  answerSheetEditor.editingTokenId = "";
  answerSheetEditor.editingTokenOriginalText = "";
  answerSheetEditor.suppressInlineTokenBlur = false;
  answerSheetEditor.inlineTokenFocusRequestId = 0;
  answerSheetEditor.placedImageCache = new Map();
  elements.answerSheetEditorModal.classList.toggle("answer-sheet-preview-only", previewOnly);
  elements.answerSheetEditorModal.classList.remove("hidden");
  if (!previewOnly) {
    renderAnswerSheetEditorPanels();
    setAnswerSheetDrawMode(answerSheetEditor.drawMode);
  }
  setAnswerSheetEditorHint();
  resetAnswerSheetView();
  setAnswerSheetEditorHint();
  window.requestAnimationFrame(() => {
    try {
      window.focus();
    } catch (_error) {
      // Ignore environments that disallow explicit focus calls.
    }
  });
}

function openAnswerSheetEditorModalForSelectedLevel(options = {}) {
  const level = getSelectedLevel();
  openAnswerSheetEditorModalForLevel(level, options);
}

function closeAnswerSheetEditorModal() {
  finishAnswerSheetTokenInlineEdit({ commit: true });
  const darkGridTheme = Boolean(answerSheetEditor.darkGridTheme);
  if (answerSheetEditor.inlineTokenInput && answerSheetEditor.inlineTokenInput.parentElement) {
    answerSheetEditor.inlineTokenInput.remove();
  }
  elements.answerSheetEditorModal.classList.remove("answer-sheet-preview-only");
  elements.answerSheetEditorModal.classList.add("hidden");
  elements.answerSheetCanvas.style.cursor = "crosshair";
  answerSheetEditor = {
    levelId: null,
    viewport: null,
    previewOnly: false,
    drawMode: ANSWER_SHEET_DRAW_MODE_NONE,
    draftRect: null,
    drawing: false,
    panning: false,
    resizing: false,
    moving: false,
    startX: 0,
    startY: 0,
    panStartX: 0,
    panStartY: 0,
    panOriginX: 0,
    panOriginY: 0,
    panX: 0,
    panY: 0,
    zoom: 1,
    resizeTargetType: null,
    resizeTargetId: null,
    resizeCorner: null,
    resizeStartRect: null,
    resizeDirty: false,
    moveStartX: 0,
    moveStartY: 0,
    moveStartRects: null,
    moveDirty: false,
    moveStartItemType: null,
    moveStartItemId: "",
    groupSelecting: false,
    groupSelectStartX: 0,
    groupSelectStartY: 0,
    groupSelectAppend: false,
    groupSelectRect: null,
    selectedSlotIds: [],
    selectedTokenIds: [],
    selectedCheckboxIds: [],
    selectedLabelIds: [],
    selectedGroupBoxIds: [],
    selectedPlacedImageIds: [],
    selectGroupMode: false,
    hoveredGroupId: "",
    selectedGroupId: "",
    hoveredCheckboxGroupId: "",
    selectedCheckboxGroupId: "",
    showAnswerPairsMode: false,
    hoveredAnswerPairSlotId: "",
    darkGridTheme,
    testMode: false,
    testState: createAnswerSheetEditorTestState(),
    editingTokenType: ANSWER_SHEET_DRAW_MODE_TOKEN,
    editingTokenId: "",
    editingTokenOriginalText: "",
    inlineTokenInput: null,
    suppressInlineTokenBlur: false,
    inlineTokenFocusRequestId: 0,
    placedImageCache: new Map(),
  };
}

function getAnswerSheetEditorLevel() {
  if (!answerSheetEditor.levelId) {
    return null;
  }
  return state.levels.find((level) => level.id === answerSheetEditor.levelId) || null;
}

function toggleAnswerSheetSlotDrawMode() {
  const nextMode =
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_SLOT
      ? ANSWER_SHEET_DRAW_MODE_NONE
      : ANSWER_SHEET_DRAW_MODE_SLOT;
  setAnswerSheetDrawMode(nextMode);
}

function toggleAnswerSheetTokenDrawMode() {
  const nextMode =
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN
      ? ANSWER_SHEET_DRAW_MODE_NONE
      : ANSWER_SHEET_DRAW_MODE_TOKEN;
  setAnswerSheetDrawMode(nextMode);
}

function toggleAnswerSheetCheckboxDrawMode() {
  const nextMode =
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX
      ? ANSWER_SHEET_DRAW_MODE_NONE
      : ANSWER_SHEET_DRAW_MODE_CHECKBOX;
  setAnswerSheetDrawMode(nextMode);
}

function toggleAnswerSheetGridTheme() {
  answerSheetEditor.darkGridTheme = !answerSheetEditor.darkGridTheme;
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function toggleAnswerSheetLabelDrawMode() {
  const nextMode =
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_LABEL
      ? ANSWER_SHEET_DRAW_MODE_NONE
      : ANSWER_SHEET_DRAW_MODE_LABEL;
  setAnswerSheetDrawMode(nextMode);
}

function toggleAnswerSheetGroupBoxDrawMode() {
  const nextMode =
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? ANSWER_SHEET_DRAW_MODE_NONE
      : ANSWER_SHEET_DRAW_MODE_GROUPBOX;
  setAnswerSheetDrawMode(nextMode);
}

function setAnswerSheetDrawMode(drawMode) {
  if (
    drawMode !== ANSWER_SHEET_DRAW_MODE_SLOT &&
    drawMode !== ANSWER_SHEET_DRAW_MODE_TOKEN &&
    drawMode !== ANSWER_SHEET_DRAW_MODE_CHECKBOX &&
    drawMode !== ANSWER_SHEET_DRAW_MODE_LABEL &&
    drawMode !== ANSWER_SHEET_DRAW_MODE_GROUPBOX &&
    drawMode !== ANSWER_SHEET_DRAW_MODE_NONE
  ) {
    return;
  }
  if (answerSheetEditor.testMode) {
    answerSheetEditor.testMode = false;
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
  }
  finishAnswerSheetTokenInlineEdit({ commit: true });
  answerSheetEditor.drawMode = drawMode;
  answerSheetEditor.drawing = false;
  answerSheetEditor.panning = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.moving = false;
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.draftRect = null;
  answerSheetEditor.resizeTargetType = null;
  answerSheetEditor.resizeTargetId = null;
  answerSheetEditor.resizeCorner = null;
  answerSheetEditor.resizeStartRect = null;
  answerSheetEditor.resizeDirty = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";
  answerSheetEditor.selectGroupMode = false;
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  answerSheetEditor.showAnswerPairsMode = false;
  answerSheetEditor.hoveredAnswerPairSlotId = "";
  const slotMode = drawMode === ANSWER_SHEET_DRAW_MODE_SLOT;
  const tokenMode = drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN;
  const checkboxMode = drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX;
  const labelMode = drawMode === ANSWER_SHEET_DRAW_MODE_LABEL;
  const groupBoxMode = drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX;
  elements.answerSheetModeSlotBtn.classList.toggle("btn-solid", slotMode);
  elements.answerSheetModeTokenBtn.classList.toggle("btn-solid", tokenMode);
  elements.answerSheetModeCheckboxBtn.classList.toggle("btn-solid", checkboxMode);
  elements.answerSheetModeLabelBtn.classList.toggle("btn-solid", labelMode);
  elements.answerSheetModeGroupBoxBtn.classList.toggle("btn-solid", groupBoxMode);
  elements.answerSheetModeSlotBtn.classList.toggle("active", slotMode);
  elements.answerSheetModeTokenBtn.classList.toggle("active", tokenMode);
  elements.answerSheetModeCheckboxBtn.classList.toggle("active", checkboxMode);
  elements.answerSheetModeLabelBtn.classList.toggle("active", labelMode);
  elements.answerSheetModeGroupBoxBtn.classList.toggle("active", groupBoxMode);
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
}

function setAnswerSheetEditorHint(_overrideText = "") {
  if (!elements.answerSheetEditorHint) {
    return;
  }
  elements.answerSheetEditorHint.textContent = "";
  elements.answerSheetEditorHint.hidden = true;
}

function updateAnswerSheetZoomLabel() {
  if (!elements.answerSheetZoomLabel) {
    return;
  }
  const zoomPercent = Math.round(answerSheetEditor.zoom * 100);
  elements.answerSheetZoomLabel.textContent = `${zoomPercent}%`;
}

function resetAnswerSheetView() {
  answerSheetEditor.zoom = 1;
  answerSheetEditor.panX = 0;
  answerSheetEditor.panY = 0;
  answerSheetEditor.panning = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.moving = false;
  answerSheetEditor.resizeTargetType = null;
  answerSheetEditor.resizeTargetId = null;
  answerSheetEditor.resizeCorner = null;
  answerSheetEditor.resizeStartRect = null;
  answerSheetEditor.resizeDirty = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectStartX = 0;
  answerSheetEditor.groupSelectStartY = 0;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  answerSheetEditor.hoveredAnswerPairSlotId = "";
  updateAnswerSheetZoomLabel();
  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
}

function getAnswerSheetSheetDimensions(answerSheet) {
  const width = Number(answerSheet && answerSheet.width);
  const height = Number(answerSheet && answerSheet.height);
  return {
    width: clamp(
      Number.isFinite(width) && width > 0 ? Math.round(width) : ANSWER_SHEET_DEFAULT_WIDTH,
      ANSWER_SHEET_MIN_DIMENSION,
      ANSWER_SHEET_MAX_DIMENSION
    ),
    height: clamp(
      Number.isFinite(height) && height > 0 ? Math.round(height) : ANSWER_SHEET_DEFAULT_HEIGHT,
      ANSWER_SHEET_MIN_DIMENSION,
      ANSWER_SHEET_MAX_DIMENSION
    ),
  };
}

function handleAnswerSheetFontFamilyChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  answerSheet.fontFamily = normalizeAnswerSheetFontFamily(event.target.value);
  elements.answerSheetFontFamilySelect.value = answerSheet.fontFamily;
  saveState();
  renderLevelAnswerSheetPanel();
  drawAnswerSheetCanvas();
}

function handleAnswerSheetFontWeightChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  answerSheet.fontWeight = normalizeAnswerSheetFontWeight(event.target.value);
  elements.answerSheetFontWeightSelect.value = answerSheet.fontWeight;
  saveState();
  renderLevelAnswerSheetPanel();
  drawAnswerSheetCanvas();
}

function getSelectedAnswerSheetTokens(answerSheet) {
  const tokens = Array.isArray(answerSheet && answerSheet.tokens) ? answerSheet.tokens : [];
  return tokens.filter((token) => answerSheetEditor.selectedTokenIds.includes(token.id));
}

function getSelectedAnswerSheetSlots(answerSheet) {
  const slots = Array.isArray(answerSheet && answerSheet.slots) ? answerSheet.slots : [];
  return slots.filter((slot) => answerSheetEditor.selectedSlotIds.includes(slot.id));
}

function getSelectedAnswerSheetCheckboxes(answerSheet) {
  const checkboxes = Array.isArray(answerSheet && answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  return checkboxes.filter((checkbox) => answerSheetEditor.selectedCheckboxIds.includes(checkbox.id));
}

function getSelectedAnswerSheetLabels(answerSheet) {
  const labels = Array.isArray(answerSheet && answerSheet.labels) ? answerSheet.labels : [];
  return labels.filter((label) => answerSheetEditor.selectedLabelIds.includes(label.id));
}

function getSelectedAnswerSheetGroupBoxes(answerSheet) {
  const groupBoxes = Array.isArray(answerSheet && answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
  return groupBoxes.filter((groupBox) => answerSheetEditor.selectedGroupBoxIds.includes(groupBox.id));
}

function getSelectedAnswerSheetTextItems(answerSheet) {
  return [
    ...getSelectedAnswerSheetSlots(answerSheet),
    ...getSelectedAnswerSheetCheckboxes(answerSheet),
    ...getSelectedAnswerSheetTokens(answerSheet),
    ...getSelectedAnswerSheetLabels(answerSheet),
    ...getSelectedAnswerSheetGroupBoxes(answerSheet),
  ];
}

function handleAnswerSheetTextColorChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedTextItems = getSelectedAnswerSheetTextItems(answerSheet);
  if (!selectedTextItems.length) {
    elements.answerSheetTextColorInput.value = normalizeAnswerSheetTextColor(answerSheet.textColor);
    return;
  }
  const nextColor = normalizeAnswerSheetTextColor(event.target.value);
  selectedTextItems.forEach((item) => {
    item.textColor = nextColor;
  });
  elements.answerSheetTextColorInput.value = nextColor;
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerSheetTextGlowRadiusChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedTextItems = getSelectedAnswerSheetTextItems(answerSheet);
  if (!selectedTextItems.length) {
    elements.answerSheetTextGlowRadiusInput.value = String(ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT);
    return;
  }
  const nextGlowRadius = normalizeAnswerSheetTextGlowRadius(event.target.value);
  selectedTextItems.forEach((item) => {
    item.textGlowRadius = nextGlowRadius;
  });
  elements.answerSheetTextGlowRadiusInput.value = String(nextGlowRadius);
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerSheetTextGlowOpacityChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedTextItems = getSelectedAnswerSheetTextItems(answerSheet);
  if (!selectedTextItems.length) {
    elements.answerSheetTextGlowOpacityInput.value = String(ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT);
    return;
  }
  const nextGlowOpacity = normalizeAnswerSheetTextGlowOpacity(event.target.value);
  selectedTextItems.forEach((item) => {
    item.textGlowOpacity = nextGlowOpacity;
  });
  elements.answerSheetTextGlowOpacityInput.value = String(nextGlowOpacity);
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerSheetGroupBoxFontSizeChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedGroupBoxes = getSelectedAnswerSheetGroupBoxes(answerSheet);
  if (!selectedGroupBoxes.length) {
    return;
  }
  const nextFontSize = normalizeAnswerSheetFontSize(event.target.value);
  selectedGroupBoxes.forEach((groupBox) => {
    groupBox.fontSize = nextFontSize;
  });
  elements.answerSheetGroupBoxFontSizeInput.value = String(nextFontSize);
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerSheetLabelAlignChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedLabels = getSelectedAnswerSheetLabels(answerSheet);
  if (!selectedLabels.length) {
    return;
  }
  const nextAlign = event.target.value === "left" ? "left" : "center";
  selectedLabels.forEach((label) => {
    label.textAlign = nextAlign;
  });
  elements.answerSheetLabelAlignSelect.value = nextAlign;
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function duplicateSelectedAnswerSheetTokens() {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedTokens = getSelectedAnswerSheetTokens(answerSheet);
  if (!selectedTokens.length) {
    window.alert("Select at least one token to duplicate.");
    return;
  }

  const viewport = answerSheetEditor.viewport;
  const imageWidth = viewport ? viewport.imageWidth : answerSheet.width;
  const imageHeight = viewport ? viewport.imageHeight : answerSheet.height;
  const tokenRects = selectedTokens
    .map((token) => ({ token, rect: normalizeAnswerSheetItemRect(token.rect) }))
    .filter((entry) => Boolean(entry.rect));
  if (!tokenRects.length) {
    return;
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = 0;
  let maxY = 0;
  tokenRects.forEach((entry) => {
    const rect = entry.rect;
    minX = Math.min(minX, rect.x);
    minY = Math.min(minY, rect.y);
    maxX = Math.max(maxX, rect.x + rect.width);
    maxY = Math.max(maxY, rect.y + rect.height);
  });
  let dx = ANSWER_SHEET_GRID_SNAP;
  let dy = ANSWER_SHEET_GRID_SNAP;
  dx = clamp(dx, -minX, imageWidth - maxX);
  dy = clamp(dy, -minY, imageHeight - maxY);
  dx = snapAnswerSheetValueToGrid(dx);
  dy = snapAnswerSheetValueToGrid(dy);
  const duplicatedIds = [];
  const nextTokens = [];
  tokenRects.forEach((entry) => {
    const token = entry.token;
    const baseRect = entry.rect;
    const duplicatedRect =
      clampAnswerSheetRectToImageBounds(
        {
          x: baseRect.x + dx,
          y: baseRect.y + dy,
          width: baseRect.width,
          height: baseRect.height,
        },
        imageWidth,
        imageHeight
      ) || baseRect;
    const duplicatedToken = {
      ...token,
      id: createId("answer_token"),
      rect: duplicatedRect,
    };
    duplicatedIds.push(duplicatedToken.id);
    nextTokens.push(duplicatedToken);
  });
  if (!nextTokens.length) {
    return;
  }
  answerSheet.tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  answerSheet.tokens.push(...nextTokens);
  pruneAnswerSheetLinks(answerSheet);
  answerSheetEditor.selectedSlotIds = [];
  answerSheetEditor.selectedCheckboxIds = [];
  answerSheetEditor.selectedLabelIds = [];
  answerSheetEditor.selectedGroupBoxIds = [];
  answerSheetEditor.selectedPlacedImageIds = [];
  answerSheetEditor.selectedTokenIds = duplicatedIds;
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function triggerAnswerSheetOverlayUpload() {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level || !elements.answerSheetOverlayUploadInput) {
    return;
  }
  elements.answerSheetOverlayUploadInput.click();
}

function createDefaultAnswerSheetPlacedImageRect(answerSheet, sourceWidth, sourceHeight) {
  const dimensions = getAnswerSheetSheetDimensions(answerSheet);
  const maxWidth = Math.max(6, Math.round(dimensions.width * 0.5));
  const maxHeight = Math.max(6, Math.round(dimensions.height * 0.5));
  const fallbackWidth = clamp(Math.round(dimensions.width * 0.25), 4, maxWidth);
  const safeSourceWidth = Number.isFinite(sourceWidth) && sourceWidth > 0 ? sourceWidth : 1;
  const safeSourceHeight = Number.isFinite(sourceHeight) && sourceHeight > 0 ? sourceHeight : 1;
  const ratio = safeSourceHeight / safeSourceWidth;
  let width = fallbackWidth;
  let height = Math.max(1, Math.round(width * ratio));
  if (height > maxHeight) {
    height = maxHeight;
    width = Math.max(1, Math.round(height / Math.max(0.001, ratio)));
  }
  width = clamp(width, 1, dimensions.width);
  height = clamp(height, 1, dimensions.height);
  const centeredRect = {
    x: Math.round((dimensions.width - width) / 2),
    y: Math.round((dimensions.height - height) / 2),
    width,
    height,
  };
  return clampAnswerSheetRectToImageBounds(centeredRect, dimensions.width, dimensions.height);
}

async function uploadAnswerSheetOverlayImage(event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) {
    if (event && event.target) {
      event.target.value = "";
    }
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    if (event && event.target) {
      event.target.value = "";
    }
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  try {
    const image = await readFileAsDataUrl(file);
    const dimensions = await getImageDimensions(image);
    const rect = createDefaultAnswerSheetPlacedImageRect(answerSheet, dimensions.width, dimensions.height);
    if (!rect) {
      throw new Error("Invalid overlay placement rectangle.");
    }
    const placedImageId = createId("answer_sheet_image");
    const placedImages = Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [];
    placedImages.push({
      id: placedImageId,
      rect,
      image,
      fileName: file.name,
      sourceWidth: dimensions.width,
      sourceHeight: dimensions.height,
    });
    answerSheet.placedImages = placedImages;
    setAnswerSheetSingleSelection(ANSWER_SHEET_ITEM_TYPE_IMAGE, placedImageId, { clearOther: true });
    pruneAnswerSheetLinks(answerSheet);
    saveState();
    renderLevelAnswerSheetPanel();
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
  } catch (error) {
    console.error("Answer sheet overlay upload failed:", error);
    window.alert(`Could not load "${file.name}" as an answer-sheet overlay image.`);
  }
  if (event && event.target) {
    event.target.value = "";
  }
}

function handleAnswerSheetDimensionInputChange(event) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const targetIsWidth = event.target === elements.answerSheetWidthInput;
  const targetIsHeight = event.target === elements.answerSheetHeightInput;
  if (!targetIsWidth && !targetIsHeight) {
    return;
  }
  const numeric = Number(event.target.value);
  if (!Number.isFinite(numeric)) {
    return;
  }
  const nextValue = clamp(Math.round(numeric), ANSWER_SHEET_MIN_DIMENSION, ANSWER_SHEET_MAX_DIMENSION);
  if (targetIsWidth) {
    answerSheet.width = nextValue;
  } else if (targetIsHeight) {
    answerSheet.height = nextValue;
  }
  const nextDimensions = getAnswerSheetSheetDimensions(answerSheet);
  answerSheet.width = nextDimensions.width;
  answerSheet.height = nextDimensions.height;
  elements.answerSheetWidthInput.value = String(nextDimensions.width);
  elements.answerSheetHeightInput.value = String(nextDimensions.height);
  saveState();
  renderLevelAnswerSheetPanel();
  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
}

function clampAnswerSheetPanOffsets(panX, panY, drawWidth, drawHeight, canvasWidth, canvasHeight) {
  const visibleWidth = Math.max(1, canvasWidth - ANSWER_SHEET_VIEW_PADDING * 2);
  const visibleHeight = Math.max(1, canvasHeight - ANSWER_SHEET_VIEW_PADDING * 2);
  const maxPanX = Math.max(ANSWER_SHEET_VIEW_PADDING, (drawWidth - visibleWidth) / 2 + ANSWER_SHEET_VIEW_PADDING);
  const maxPanY = Math.max(ANSWER_SHEET_VIEW_PADDING, (drawHeight - visibleHeight) / 2 + ANSWER_SHEET_VIEW_PADDING);
  return {
    x: clamp(panX, -maxPanX, maxPanX),
    y: clamp(panY, -maxPanY, maxPanY),
  };
}

function zoomAnswerSheetByFactor(factor, anchorCanvasPoint = null) {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  if (!Number.isFinite(factor) || factor <= 0) {
    return;
  }
  const nextZoom = clamp(answerSheetEditor.zoom * factor, ANSWER_SHEET_MIN_ZOOM, ANSWER_SHEET_MAX_ZOOM);
  applyAnswerSheetZoom(nextZoom, anchorCanvasPoint);
}

function applyAnswerSheetZoom(nextZoom, anchorCanvasPoint = null) {
  const currentViewport = answerSheetEditor.viewport;
  const targetZoom = clamp(nextZoom, ANSWER_SHEET_MIN_ZOOM, ANSWER_SHEET_MAX_ZOOM);
  if (!currentViewport) {
    answerSheetEditor.zoom = targetZoom;
    updateAnswerSheetZoomLabel();
    return;
  }
  if (Math.abs(targetZoom - answerSheetEditor.zoom) < 0.0001) {
    updateAnswerSheetZoomLabel();
    return;
  }

  const viewportOffsetX = Number(currentViewport.canvasOffsetX) || 0;
  const viewportOffsetY = Number(currentViewport.canvasOffsetY) || 0;
  const anchor = anchorCanvasPoint || {
    x: viewportOffsetX + currentViewport.canvasWidth / 2,
    y: viewportOffsetY + currentViewport.canvasHeight / 2,
  };
  const imageX = clamp((anchor.x - currentViewport.drawX) / currentViewport.scale, 0, currentViewport.imageWidth);
  const imageY = clamp((anchor.y - currentViewport.drawY) / currentViewport.scale, 0, currentViewport.imageHeight);

  const fitScale = currentViewport.fitScale;
  const scale = fitScale * targetZoom;
  const drawWidth = currentViewport.imageWidth * scale;
  const drawHeight = currentViewport.imageHeight * scale;
  const centeredX = viewportOffsetX + (currentViewport.canvasWidth - drawWidth) / 2;
  const centeredY = viewportOffsetY + (currentViewport.canvasHeight - drawHeight) / 2;
  const nextPanX = anchor.x - imageX * scale - centeredX;
  const nextPanY = anchor.y - imageY * scale - centeredY;
  const clampedPan = clampAnswerSheetPanOffsets(
    nextPanX,
    nextPanY,
    drawWidth,
    drawHeight,
    currentViewport.canvasWidth,
    currentViewport.canvasHeight
  );

  answerSheetEditor.zoom = targetZoom;
  answerSheetEditor.panX = clampedPan.x;
  answerSheetEditor.panY = clampedPan.y;
  updateAnswerSheetZoomLabel();
  drawAnswerSheetCanvas();
}

function handleAnswerSheetCanvasWheel(event) {
  if (!isAnswerSheetCanvasActive()) {
    return;
  }
  if (isLevelPreviewQuitWindowBlockingAnswerSheetInput()) {
    event.preventDefault();
    return;
  }
  if (!answerSheetEditor.viewport) {
    return;
  }
  event.preventDefault();
  const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
  const anchor = getCanvasPoint(event, elements.answerSheetCanvas);
  zoomAnswerSheetByFactor(factor, anchor);
}

function syncAnswerSheetCanvasResolution() {
  const rect = elements.answerSheetCanvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.round(rect.width || elements.answerSheetCanvas.clientWidth || 960));
  const cssHeight = Math.max(1, Math.round(rect.height || elements.answerSheetCanvas.clientHeight || 580));
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const pixelWidth = Math.max(1, Math.round(cssWidth * dpr));
  const pixelHeight = Math.max(1, Math.round(cssHeight * dpr));

  if (elements.answerSheetCanvas.width !== pixelWidth || elements.answerSheetCanvas.height !== pixelHeight) {
    elements.answerSheetCanvas.width = pixelWidth;
    elements.answerSheetCanvas.height = pixelHeight;
  }

  answerSheetCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  answerSheetCtx.imageSmoothingEnabled = true;
  answerSheetCtx.imageSmoothingQuality = "high";
  return { width: cssWidth, height: cssHeight };
}

function drawAnswerSheetCanvas() {
  if (!isAnswerSheetCanvasActive()) {
    return;
  }
  const previewStageActive =
    answerSheetEditor.previewOnly &&
    elements.answerSheetCanvas === elements.levelPreviewStageCanvas &&
    levelPreviewState.activeSection === "answers";
  const resolution = previewStageActive
    ? syncLevelPreviewStageCanvasResolution()
    : syncAnswerSheetCanvasResolution();
  if (!resolution) {
    return;
  }
  const { width, height } = resolution;
  const useDarkGridTheme = Boolean(answerSheetEditor.darkGridTheme);
  const useBlackTestBackground = Boolean(answerSheetEditor.testMode);
  const completionHoldUiLockActive = isRuntimeAnswerSheetCompletionHoldUiLockActive();
  const completionHoldCinematicProgress = completionHoldUiLockActive
    ? getRuntimeAnswerSheetCompletionHoldCinematicProgress(answerSheetEditor.testState)
    : 0;
  const completionHoldHasFullyFaded = completionHoldUiLockActive && completionHoldCinematicProgress >= 1;
  answerSheetCtx.clearRect(0, 0, width, height);
  const previewGameRect = previewStageActive ? getLevelPreviewFittedGameRect(width, height) : null;
  let previewBackgroundRender = null;
  if (previewStageActive && previewGameRect) {
    if (completionHoldHasFullyFaded) {
      answerSheetCtx.fillStyle = "#000";
      answerSheetCtx.fillRect(0, 0, width, height);
      previewBackgroundRender = {
        status: "hold",
        entries: [],
        selectedEntry: null,
        targetRects: [],
        drawnImageRect: null,
      };
    } else {
      answerSheetCtx.fillStyle = LEVEL_PREVIEW_BOXING_COLOR;
      answerSheetCtx.fillRect(0, 0, width, height);
      previewBackgroundRender = drawLevelPreviewBackgroundForSection(answerSheetCtx, previewGameRect, "answers");
      if (!previewBackgroundRender || previewBackgroundRender.status !== "ready") {
        answerSheetCtx.fillStyle = "#000";
        answerSheetCtx.fillRect(previewGameRect.x, previewGameRect.y, previewGameRect.width, previewGameRect.height);
      }
    }
  } else {
    answerSheetCtx.fillStyle = useBlackTestBackground ? "#000" : useDarkGridTheme ? "#0b0c10" : "#fff";
    answerSheetCtx.fillRect(0, 0, width, height);
  }
  answerSheetEditor.viewport = null;
  updateAnswerSheetZoomLabel();
  const previewStageLayout =
    previewStageActive && previewGameRect
      ? getLevelPreviewStageLayout(
          previewGameRect.width,
          previewGameRect.height,
          previewGameRect.x,
          previewGameRect.y,
          { backgroundTargetRects: previewBackgroundRender ? previewBackgroundRender.targetRects : [] }
        )
      : null;
  const drawAreaRect = previewStageLayout
    ? previewStageLayout.contentRect
    : { x: 0, y: 0, width, height };
  const previewAnswerSheetFrameRect = previewStageActive
    ? getLevelPreviewAnswerSheetFrameRect(previewGameRect, drawAreaRect, drawAreaRect) || drawAreaRect
    : drawAreaRect;
  if (previewStageActive && (!previewBackgroundRender || previewBackgroundRender.status !== "ready")) {
    answerSheetCtx.fillStyle = "#000";
    answerSheetCtx.fillRect(drawAreaRect.x, drawAreaRect.y, drawAreaRect.width, drawAreaRect.height);
  }
  const finalizePreviewStageFrame = () => {
    if (!previewStageLayout) {
      return;
    }
    clearLevelPreviewStageHitRegions();
    const completionHoldUiLockActive = isRuntimeAnswerSheetCompletionHoldUiLockActive();
    if (completionHoldUiLockActive) {
      return;
    }
    drawLevelPreviewStageSections(answerSheetCtx, previewStageLayout, {
      activeSection: "answers",
      interactive: true,
      backgroundTargetRects: previewBackgroundRender ? previewBackgroundRender.targetRects : [],
    });
    addLevelPreviewBackgroundTargetHitRegions(previewBackgroundRender ? previewBackgroundRender.targetRects : []);
    drawLevelPreviewHintsButton(answerSheetCtx, previewStageLayout, { activeSection: "answers" });
    drawLevelPreviewHintOverlay(answerSheetCtx, previewStageLayout, getLevelPreviewLevel());
    if (previewGameRect) {
      drawLevelPreviewQuitWindowOverlay(answerSheetCtx, previewGameRect);
    }
    drawLevelPreviewStageCursorOverlay(answerSheetCtx, previewGameRect);
  };

  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : createEmptyAnswerSheet();
  const answerSheetFontFamily = normalizeAnswerSheetFontFamily(answerSheet.fontFamily);
  const answerSheetFontWeight = normalizeAnswerSheetFontWeight(answerSheet.fontWeight);
  const answerSheetTextColor = normalizeAnswerSheetTextColor(answerSheet.textColor);
  const sheetDimensions = getAnswerSheetSheetDimensions(answerSheet);

  const viewPadding = answerSheetEditor.previewOnly ? 0 : ANSWER_SHEET_VIEW_PADDING;
  const availableWidth = Math.max(1, previewAnswerSheetFrameRect.width - viewPadding * 2);
  const availableHeight = Math.max(1, previewAnswerSheetFrameRect.height - viewPadding * 2);
  const fitScale = Math.min(availableWidth / sheetDimensions.width, availableHeight / sheetDimensions.height);
  const baseScale = fitScale * answerSheetEditor.zoom;
  const baseDrawWidth = sheetDimensions.width * baseScale;
  const baseDrawHeight = sheetDimensions.height * baseScale;
  const centeredX = previewAnswerSheetFrameRect.x + (previewAnswerSheetFrameRect.width - baseDrawWidth) / 2;
  const centeredY = previewAnswerSheetFrameRect.y + (previewAnswerSheetFrameRect.height - baseDrawHeight) / 2;
  const clampedPan = clampAnswerSheetPanOffsets(
    answerSheetEditor.panX,
    answerSheetEditor.panY,
    baseDrawWidth,
    baseDrawHeight,
    previewAnswerSheetFrameRect.width,
    previewAnswerSheetFrameRect.height
  );
  answerSheetEditor.panX = clampedPan.x;
  answerSheetEditor.panY = clampedPan.y;
  const baseDrawX = centeredX + answerSheetEditor.panX;
  const baseDrawY = centeredY + answerSheetEditor.panY;
  let drawX = baseDrawX;
  let drawY = baseDrawY;
  let drawWidth = baseDrawWidth;
  let drawHeight = baseDrawHeight;
  let renderedScale = baseScale;
  if (completionHoldUiLockActive) {
    const targetScale = Math.min(width / sheetDimensions.width, height / sheetDimensions.height);
    const targetDrawWidth = sheetDimensions.width * targetScale;
    const targetDrawHeight = sheetDimensions.height * targetScale;
    const targetDrawX = (width - targetDrawWidth) / 2;
    const targetDrawY = (height - targetDrawHeight) / 2;
    drawX = baseDrawX + (targetDrawX - baseDrawX) * completionHoldCinematicProgress;
    drawY = baseDrawY + (targetDrawY - baseDrawY) * completionHoldCinematicProgress;
    drawWidth = baseDrawWidth + (targetDrawWidth - baseDrawWidth) * completionHoldCinematicProgress;
    drawHeight = baseDrawHeight + (targetDrawHeight - baseDrawHeight) * completionHoldCinematicProgress;
    renderedScale = drawWidth / Math.max(1, sheetDimensions.width);
  }

  answerSheetEditor.viewport = {
    drawX,
    drawY,
    drawWidth,
    drawHeight,
    scale: renderedScale,
    fitScale,
    imageWidth: sheetDimensions.width,
    imageHeight: sheetDimensions.height,
    canvasWidth: previewAnswerSheetFrameRect.width,
    canvasHeight: previewAnswerSheetFrameRect.height,
    canvasOffsetX: previewAnswerSheetFrameRect.x,
    canvasOffsetY: previewAnswerSheetFrameRect.y,
  };
  updateAnswerSheetZoomLabel();

  answerSheetCtx.fillStyle = useBlackTestBackground ? "#000" : useDarkGridTheme ? "#000" : "#fffdf7";
  answerSheetCtx.fillRect(drawX, drawY, drawWidth, drawHeight);
  if (!answerSheetEditor.testMode) {
    drawAnswerSheetDesignGrid(
      drawX,
      drawY,
      drawWidth,
      drawHeight,
      renderedScale,
      sheetDimensions.width,
      sheetDimensions.height,
      useDarkGridTheme
    );
    answerSheetCtx.strokeStyle = useDarkGridTheme ? "rgba(232, 242, 247, 0.9)" : "rgba(20, 70, 79, 0.9)";
    answerSheetCtx.lineWidth = 1.5;
    answerSheetCtx.strokeRect(drawX, drawY, drawWidth, drawHeight);
  }
  if (answerSheetEditor.testMode) {
    if (answerSheetEditor.testState.draggingTokenId) {
      setAnswerSheetCanvasCursor("grabbing");
    } else if (answerSheetEditor.panning) {
      setAnswerSheetCanvasCursor("grabbing");
    } else if (completionHoldUiLockActive) {
      setAnswerSheetCanvasCursor("default");
    } else if (!answerSheetEditor.previewOnly) {
      const testState = answerSheetEditor.testState && typeof answerSheetEditor.testState === "object"
        ? answerSheetEditor.testState
        : null;
      const hasHoveredInteractiveTarget = Boolean(testState && (testState.hoveredTokenId || testState.hoveredCheckboxId));
      setAnswerSheetCanvasCursor(hasHoveredInteractiveTarget ? "pointer" : "default");
    }
  } else if (answerSheetEditor.moving) {
    setAnswerSheetCanvasCursor("grabbing");
  } else if (answerSheetEditor.resizing) {
    const isGroupBoxVerticalResize =
      answerSheetEditor.resizeTargetType === ANSWER_SHEET_DRAW_MODE_GROUPBOX &&
      answerSheetEditor.resizeCorner === "b";
    elements.answerSheetCanvas.style.cursor = isGroupBoxVerticalResize ? "ns-resize" : "ew-resize";
  } else if (answerSheetEditor.panning) {
    setAnswerSheetCanvasCursor("grabbing");
  } else if (answerSheetEditor.selectGroupMode || answerSheetEditor.showAnswerPairsMode) {
    setAnswerSheetCanvasCursor("pointer");
  } else {
    setAnswerSheetCanvasCursor("default");
  }

  if (answerSheetEditor.testMode) {
    drawAnswerSheetPlacedImages(answerSheet, {
      interactive: false,
      showBounds: false,
      showTag: false,
    });
    drawAnswerSheetTestModeOverlays(answerSheet, answerSheetFontFamily, answerSheetFontWeight, answerSheetTextColor);
    drawAnswerSheetTestResultsButton();
    finalizePreviewStageFrame();
    if (completionHoldUiLockActive && !completionHoldHasFullyFaded) {
      drawAnswerSheetRuntimeCompletionHoldOuterFade(
        width,
        height,
        {
          x: drawX,
          y: drawY,
          width: drawWidth,
          height: drawHeight,
        },
        completionHoldCinematicProgress
      );
      queueAnswerSheetCanvasRedraw();
    }
    syncAnswerSheetInlineTokenEditorLayout();
    return;
  }
  if (answerSheetEditor.testState && typeof answerSheetEditor.testState === "object") {
    answerSheetEditor.testState.resultsButtonRect = null;
    stopAnswerSheetTestResultsButtonHold(answerSheetEditor.testState);
    stopAnswerSheetTestResultsButtonReleaseReverse(answerSheetEditor.testState);
  }
  const highlightedGroupId = answerSheetEditor.selectGroupMode
    ? answerSheetEditor.hoveredGroupId || answerSheetEditor.selectedGroupId
    : "";
  const highlightedCheckboxGroupId = answerSheetEditor.selectGroupMode
    ? answerSheetEditor.hoveredCheckboxGroupId || answerSheetEditor.selectedCheckboxGroupId
    : "";
  const highlightedGroup = getAnswerSheetGroupById(answerSheet, highlightedGroupId);
  const highlightedCheckboxGroup = getAnswerSheetCheckboxGroupById(answerSheet, highlightedCheckboxGroupId);
  const highlightedPair = answerSheetEditor.showAnswerPairsMode
    ? getAnswerSheetCorrectPairBySlotId(answerSheet, answerSheetEditor.hoveredAnswerPairSlotId)
    : null;
  const highlightedSlotIdSet = new Set(highlightedGroup ? highlightedGroup.slotIds : []);
  const highlightedTokenIdSet = new Set(highlightedGroup ? highlightedGroup.tokenIds : []);
  const highlightedCheckboxIdSet = new Set(
    highlightedCheckboxGroup ? normalizeInterfaceImageIdArray(highlightedCheckboxGroup.checkboxIds) : []
  );
  if (highlightedPair) {
    highlightedSlotIdSet.add(highlightedPair.slot.id);
    highlightedTokenIdSet.add(highlightedPair.token.id);
  }
  const singleSelection = getSingleAnswerSheetSelectionDescriptor(answerSheet);
  const selectedCheckboxIdSet = new Set(answerSheetEditor.selectedCheckboxIds);
  const selectedGroupBoxIdSet = new Set(answerSheetEditor.selectedGroupBoxIds);
  const selectedPlacedImageIdSet = new Set(answerSheetEditor.selectedPlacedImageIds);
  drawAnswerSheetPlacedImages(answerSheet, {
    selectedIds: selectedPlacedImageIdSet,
    singleSelection,
    interactive: true,
  });
  (Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : []).forEach((groupBox, index) => {
    const selected = selectedGroupBoxIdSet.has(groupBox.id);
    drawAnswerSheetGroupBoxRect(
      groupBox,
      index,
      selected,
      false,
      false,
      answerSheetFontFamily,
      answerSheetFontWeight,
      answerSheetTextColor
    );
  });
  (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : []).forEach((checkbox, index) => {
    const selected = selectedCheckboxIdSet.has(checkbox.id) || highlightedCheckboxIdSet.has(checkbox.id);
    const showDelete = Boolean(
      singleSelection &&
        singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX &&
        singleSelection.item.id === checkbox.id
    );
    drawAnswerSheetCheckboxRect(checkbox, index, selected, showDelete);
  });
  answerSheet.slots.forEach((slot, index) => {
    const selected = answerSheetEditor.selectedSlotIds.includes(slot.id);
    const highlighted = highlightedSlotIdSet.has(slot.id);
    const showHandles = Boolean(
      singleSelection &&
        singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_SLOT &&
        singleSelection.item.id === slot.id
    );
    drawAnswerSheetOverlayRect(
      slot.rect,
      `S${index + 1}`,
      ANSWER_SHEET_SLOT_FILL,
      ANSWER_SHEET_SLOT_COLOR,
      selected || highlighted,
      showHandles,
      showHandles,
      null,
      answerSheetFontFamily,
      answerSheetFontWeight,
      answerSheetTextColor
    );
  });
  answerSheet.tokens.forEach((token, index) => {
    const selected = answerSheetEditor.selectedTokenIds.includes(token.id);
    const highlighted = highlightedTokenIdSet.has(token.id);
    const showHandles = Boolean(
      singleSelection &&
        singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_TOKEN &&
        singleSelection.item.id === token.id
    );
    drawAnswerSheetOverlayRect(
      token.rect,
      `T${index + 1}`,
      ANSWER_SHEET_TOKEN_FILL,
      ANSWER_SHEET_TOKEN_COLOR,
      selected || highlighted,
      showHandles,
      showHandles,
      token,
      answerSheetFontFamily,
      answerSheetFontWeight,
      answerSheetTextColor
    );
  });
  (Array.isArray(answerSheet.labels) ? answerSheet.labels : []).forEach((label, index) => {
    const selected = answerSheetEditor.selectedLabelIds.includes(label.id);
    const showHandles = Boolean(
      singleSelection &&
        singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_LABEL &&
        singleSelection.item.id === label.id
    );
    drawAnswerSheetOverlayRect(
      label.rect,
      `L${index + 1}`,
      ANSWER_SHEET_LABEL_FILL,
      ANSWER_SHEET_LABEL_COLOR,
      selected,
      showHandles,
      showHandles,
      label,
      answerSheetFontFamily,
      answerSheetFontWeight,
      answerSheetTextColor
    );
  });

  const draftRect = normalizeAnswerSheetRect(answerSheetEditor.draftRect);
  if (draftRect) {
    if (answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
      drawAnswerSheetGroupBoxRect(
        { id: "", rect: draftRect, text: "Group Box" },
        0,
        false,
        false,
        false,
        answerSheetFontFamily,
        answerSheetFontWeight,
        answerSheetTextColor
      );
    } else if (answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
      drawAnswerSheetCheckboxRect({ id: "", rect: draftRect }, 0, false, false);
    } else {
    const color =
      answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_SLOT
        ? ANSWER_SHEET_SLOT_COLOR
      : answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN
        ? ANSWER_SHEET_TOKEN_COLOR
      : answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX
        ? ANSWER_SHEET_CHECKBOX_COLOR
      : answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX
        ? ANSWER_SHEET_GROUPBOX_COLOR
        : ANSWER_SHEET_LABEL_COLOR;
    const fill =
      answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_SLOT
        ? ANSWER_SHEET_SLOT_FILL
      : answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN
        ? ANSWER_SHEET_TOKEN_FILL
      : answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX
        ? ANSWER_SHEET_CHECKBOX_FILL
      : answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX
        ? ANSWER_SHEET_GROUPBOX_FILL
        : ANSWER_SHEET_LABEL_FILL;
    drawAnswerSheetOverlayRect(
      draftRect,
      "New",
      fill,
      color,
      false,
      false,
      false,
      null,
      answerSheetFontFamily,
      answerSheetFontWeight,
      answerSheetTextColor
    );
    }
  }

  const groupSelectRect = normalizeAnswerSheetRect(answerSheetEditor.groupSelectRect);
  if (!groupSelectRect) {
    drawAnswerSheetSelectedPlacedImageControls(singleSelection);
    syncAnswerSheetInlineTokenEditorLayout();
    finalizePreviewStageFrame();
    return;
  }
  const groupCanvasRect = answerSheetImageRectToCanvasRect(groupSelectRect);
  if (!groupCanvasRect) {
    drawAnswerSheetSelectedPlacedImageControls(singleSelection);
    syncAnswerSheetInlineTokenEditorLayout();
    finalizePreviewStageFrame();
    return;
  }
  answerSheetCtx.save();
  answerSheetCtx.fillStyle = "rgba(26, 72, 81, 0.12)";
  answerSheetCtx.strokeStyle = "rgba(26, 72, 81, 0.95)";
  answerSheetCtx.lineWidth = 1.8;
  answerSheetCtx.setLineDash([7, 4]);
  answerSheetCtx.fillRect(groupCanvasRect.x, groupCanvasRect.y, groupCanvasRect.width, groupCanvasRect.height);
  answerSheetCtx.strokeRect(groupCanvasRect.x, groupCanvasRect.y, groupCanvasRect.width, groupCanvasRect.height);
  answerSheetCtx.restore();
  drawAnswerSheetSelectedPlacedImageControls(singleSelection);
  syncAnswerSheetInlineTokenEditorLayout();
  finalizePreviewStageFrame();
}

function drawAnswerSheetDesignGrid(drawX, drawY, drawWidth, drawHeight, scale, unitWidth, unitHeight, lightOnDark = false) {
  if (answerSheetEditor.testMode) {
    return;
  }
  if (!Number.isFinite(scale) || scale <= 0) {
    return;
  }
  const effectiveUnitStep = Math.max(1, Math.ceil(10 / Math.max(0.001, scale)));
  const majorEvery = 5 * effectiveUnitStep;
  answerSheetCtx.save();
  answerSheetCtx.beginPath();
  answerSheetCtx.rect(drawX, drawY, drawWidth, drawHeight);
  answerSheetCtx.clip();
  for (let x = 0; x <= unitWidth; x += effectiveUnitStep) {
    const canvasX = drawX + x * scale;
    const isMajor = x % majorEvery === 0;
    answerSheetCtx.strokeStyle = lightOnDark
      ? isMajor
        ? "rgba(224, 233, 238, 0.36)"
        : "rgba(224, 233, 238, 0.2)"
      : isMajor
      ? "rgba(33, 69, 75, 0.28)"
      : "rgba(33, 69, 75, 0.14)";
    answerSheetCtx.lineWidth = isMajor ? 1.15 : 1;
    answerSheetCtx.beginPath();
    answerSheetCtx.moveTo(canvasX, drawY);
    answerSheetCtx.lineTo(canvasX, drawY + drawHeight);
    answerSheetCtx.stroke();
  }
  for (let y = 0; y <= unitHeight; y += effectiveUnitStep) {
    const canvasY = drawY + y * scale;
    const isMajor = y % majorEvery === 0;
    answerSheetCtx.strokeStyle = lightOnDark
      ? isMajor
        ? "rgba(224, 233, 238, 0.36)"
        : "rgba(224, 233, 238, 0.2)"
      : isMajor
      ? "rgba(33, 69, 75, 0.28)"
      : "rgba(33, 69, 75, 0.14)";
    answerSheetCtx.lineWidth = isMajor ? 1.15 : 1;
    answerSheetCtx.beginPath();
    answerSheetCtx.moveTo(drawX, canvasY);
    answerSheetCtx.lineTo(drawX + drawWidth, canvasY);
    answerSheetCtx.stroke();
  }
  answerSheetCtx.restore();
}

function drawEmptyAnswerSheetCanvas(message, width, height, useDarkGridTheme = false) {
  answerSheetCtx.fillStyle = useDarkGridTheme ? "#050608" : "#f4efe4";
  answerSheetCtx.fillRect(0, 0, width, height);
  answerSheetCtx.fillStyle = useDarkGridTheme ? "#dbe6ec" : "#5f6970";
  answerSheetCtx.font = '600 20px "Space Grotesk", sans-serif';
  answerSheetCtx.textAlign = "center";
  answerSheetCtx.fillText(message, width / 2, height / 2);
}

function getAnswerSheetPlacedImageElement(placedImage) {
  if (!placedImage || typeof placedImage !== "object" || !placedImage.id || !placedImage.image) {
    return null;
  }
  if (!(answerSheetEditor.placedImageCache instanceof Map)) {
    answerSheetEditor.placedImageCache = new Map();
  }
  const cache = answerSheetEditor.placedImageCache;
  const normalizedSource = String(placedImage.image || "");
  if (!normalizedSource) {
    return null;
  }
  const existing = cache.get(placedImage.id);
  if (existing && existing.src === normalizedSource) {
    return existing.ready ? existing.image : null;
  }
  const record = {
    src: normalizedSource,
    image: null,
    ready: false,
  };
  cache.set(placedImage.id, record);
  const image = getOrLoadAnswerSheetImageSource(normalizedSource, (loaded, loadedImage) => {
    const latestRecord = cache.get(placedImage.id);
    if (!latestRecord || latestRecord.src !== normalizedSource) {
      return;
    }
    latestRecord.ready = loaded;
    latestRecord.image = loaded ? loadedImage : null;
    queueAnswerSheetCanvasRedraw();
  });
  record.ready = Boolean(image);
  record.image = image;
  return image;
}

function drawAnswerSheetPlacedImages(answerSheet, options = {}) {
  const placedImages = Array.isArray(answerSheet && answerSheet.placedImages) ? answerSheet.placedImages : [];
  if (!placedImages.length) {
    return;
  }
  const selectedIds = options.selectedIds instanceof Set ? options.selectedIds : new Set();
  const singleSelection = options.singleSelection || null;
  const interactive = options.interactive !== false;
  const showBounds = options.showBounds !== false;
  const showTag = options.showTag !== false;
  for (let index = 0; index < placedImages.length; index += 1) {
    const placedImage = placedImages[index];
    const canvasRect = answerSheetImageRectToCanvasRect(placedImage.rect);
    if (!canvasRect) {
      continue;
    }
    const imageElement = getAnswerSheetPlacedImageElement(placedImage);
    answerSheetCtx.save();
    answerSheetCtx.beginPath();
    answerSheetCtx.rect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
    answerSheetCtx.clip();
    if (imageElement) {
      drawLevelPreviewImageAtRect(
        answerSheetCtx,
        imageElement,
        canvasRect,
        {
          highQualityResample: false,
          colorTune: false,
          sharpen: false,
        }
      );
    } else {
      answerSheetCtx.fillStyle = ANSWER_SHEET_IMAGE_PLACEHOLDER_FILL;
      answerSheetCtx.fillRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
      answerSheetCtx.fillStyle = "rgba(31, 42, 46, 0.62)";
      answerSheetCtx.font = '600 10px "IBM Plex Mono", monospace';
      answerSheetCtx.textAlign = "center";
      answerSheetCtx.textBaseline = "middle";
      answerSheetCtx.fillText("Loading...", canvasRect.x + canvasRect.width / 2, canvasRect.y + canvasRect.height / 2);
    }
    answerSheetCtx.restore();

    const selected = selectedIds.has(placedImage.id);
    const showHandles = Boolean(
      interactive &&
        singleSelection &&
        singleSelection.itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE &&
        singleSelection.item.id === placedImage.id
    );
    if (showBounds || showTag) {
      answerSheetCtx.save();
      if (showBounds) {
        answerSheetCtx.strokeStyle = ANSWER_SHEET_IMAGE_COLOR;
        answerSheetCtx.lineWidth = selected ? 3 : 2;
        answerSheetCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
        if (selected) {
          answerSheetCtx.strokeStyle = ANSWER_SHEET_SELECTION_OUTLINE;
          answerSheetCtx.lineWidth = 1.6;
          answerSheetCtx.strokeRect(canvasRect.x - 2, canvasRect.y - 2, canvasRect.width + 4, canvasRect.height + 4);
        }
      }
      if (showTag) {
        const itemLabel = `I${index + 1}`;
        answerSheetCtx.font = '600 10px "IBM Plex Mono", monospace';
        answerSheetCtx.textBaseline = "top";
        const tagPaddingX = 4;
        const tagPaddingY = 2;
        const tagWidth = answerSheetCtx.measureText(itemLabel).width + tagPaddingX * 2;
        const tagHeight = 14;
        answerSheetCtx.fillStyle = ANSWER_SHEET_IMAGE_COLOR;
        answerSheetCtx.fillRect(canvasRect.x, canvasRect.y, tagWidth, tagHeight);
        answerSheetCtx.fillStyle = "#fff";
        answerSheetCtx.fillText(itemLabel, canvasRect.x + tagPaddingX, canvasRect.y + tagPaddingY);
      }
      answerSheetCtx.restore();
    }
    if (showHandles) {
      drawAnswerSheetResizeHandles(canvasRect, ANSWER_SHEET_IMAGE_COLOR, ANSWER_SHEET_ITEM_TYPE_IMAGE);
      drawAnswerSheetDeleteHandle(canvasRect);
    }
  }
}

function drawAnswerSheetSelectedPlacedImageControls(singleSelection) {
  if (
    !singleSelection ||
    (singleSelection.itemType !== ANSWER_SHEET_ITEM_TYPE_IMAGE &&
      singleSelection.itemType !== ANSWER_SHEET_DRAW_MODE_GROUPBOX) ||
    !singleSelection.item ||
    !singleSelection.item.rect
  ) {
    return;
  }
  const canvasRect = answerSheetImageRectToCanvasRect(singleSelection.item.rect);
  if (!canvasRect) {
    return;
  }
  const strokeColor =
    singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? ANSWER_SHEET_GROUPBOX_COLOR
      : ANSWER_SHEET_IMAGE_COLOR;
  // Draw selected item affordances last so they remain visible above overlapping overlays.
  drawAnswerSheetResizeHandles(canvasRect, strokeColor, singleSelection.itemType);
  drawAnswerSheetDeleteHandle(canvasRect);
}

function answerSheetImageRectToCanvasRect(imageRect) {
  const viewport = answerSheetEditor.viewport;
  const rect = normalizeAnswerSheetRect(imageRect);
  if (!viewport || !rect) {
    return null;
  }
  return {
    x: viewport.drawX + rect.x * viewport.scale,
    y: viewport.drawY + rect.y * viewport.scale,
    width: rect.width * viewport.scale,
    height: rect.height * viewport.scale,
  };
}

function getAnswerSheetHandlePoints(canvasRect, itemType = null) {
  if (!canvasRect) {
    return [];
  }
  const points = [
    { corner: "l", x: canvasRect.x, y: canvasRect.y + canvasRect.height / 2 },
    { corner: "r", x: canvasRect.x + canvasRect.width, y: canvasRect.y + canvasRect.height / 2 },
  ];
  if (itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
    points.push({
      corner: "b",
      x: canvasRect.x + canvasRect.width / 2,
      y: canvasRect.y + canvasRect.height,
    });
  }
  return points;
}

function getAnswerSheetDeleteHandlePoint(canvasRect) {
  if (!canvasRect) {
    return null;
  }
  return {
    x: canvasRect.x + canvasRect.width / 2,
    y: canvasRect.y,
  };
}

function drawAnswerSheetResizeHandles(canvasRect, strokeColor, itemType = null) {
  const points = getAnswerSheetHandlePoints(canvasRect, itemType);
  answerSheetCtx.save();
  for (const point of points) {
    answerSheetCtx.fillStyle = "#fff";
    answerSheetCtx.strokeStyle = strokeColor;
    answerSheetCtx.lineWidth = 1.8;
    answerSheetCtx.beginPath();
    answerSheetCtx.rect(
      point.x - ANSWER_SHEET_RESIZE_HANDLE_HALF,
      point.y - ANSWER_SHEET_RESIZE_HANDLE_HALF,
      ANSWER_SHEET_RESIZE_HANDLE_HALF * 2,
      ANSWER_SHEET_RESIZE_HANDLE_HALF * 2
    );
    answerSheetCtx.fill();
    answerSheetCtx.stroke();
  }
  answerSheetCtx.restore();
}

function drawAnswerSheetDeleteHandle(canvasRect) {
  const point = getAnswerSheetDeleteHandlePoint(canvasRect);
  if (!point) {
    return;
  }
  answerSheetCtx.save();
  answerSheetCtx.fillStyle = "#9f2713";
  answerSheetCtx.strokeStyle = "#fff6f1";
  answerSheetCtx.lineWidth = 2;
  answerSheetCtx.beginPath();
  answerSheetCtx.arc(point.x, point.y, ANSWER_SHEET_DELETE_HANDLE_RADIUS, 0, Math.PI * 2);
  answerSheetCtx.fill();
  answerSheetCtx.stroke();
  answerSheetCtx.fillStyle = "#fff";
  answerSheetCtx.font = 'bold 12px "IBM Plex Mono", monospace';
  answerSheetCtx.textAlign = "center";
  answerSheetCtx.textBaseline = "middle";
  answerSheetCtx.fillText("x", point.x, point.y + 0.5);
  answerSheetCtx.restore();
}

function findAnswerSheetResizeHandleAtCanvasPoint(canvasPoint, imageRect, itemType = null) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return null;
  }
  const points = getAnswerSheetHandlePoints(canvasRect, itemType);
  const threshold = ANSWER_SHEET_RESIZE_HANDLE_HALF + 4;
  for (const point of points) {
    if (Math.hypot(canvasPoint.x - point.x, canvasPoint.y - point.y) <= threshold) {
      return point.corner;
    }
  }
  return null;
}

function isPointOnAnswerSheetDeleteHandle(canvasPoint, imageRect) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  const point = getAnswerSheetDeleteHandlePoint(canvasRect);
  if (!point) {
    return false;
  }
  return Math.hypot(canvasPoint.x - point.x, canvasPoint.y - point.y) <= ANSWER_SHEET_DELETE_HANDLE_RADIUS + 4;
}

function isPointInsideAnswerSheetRect(imagePoint, imageRect) {
  const rect = normalizeAnswerSheetRect(imageRect);
  if (!rect || !imagePoint) {
    return false;
  }
  return (
    imagePoint.x >= rect.x &&
    imagePoint.x <= rect.x + rect.width &&
    imagePoint.y >= rect.y &&
    imagePoint.y <= rect.y + rect.height
  );
}

function getAnswerSheetItemsForType(answerSheet, itemType) {
  if (!answerSheet || typeof answerSheet !== "object") {
    return [];
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    return Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
    return Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
    return Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_LABEL) {
    return Array.isArray(answerSheet.labels) ? answerSheet.labels : [];
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
    return Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
  }
  if (itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE) {
    return Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [];
  }
  return [];
}

function getAnswerSheetItemsForMode(answerSheet, drawMode) {
  return getAnswerSheetItemsForType(answerSheet, drawMode);
}

function setAnswerSheetSingleSelection(itemType, id, options = {}) {
  const clearOther = options.clearOther !== false;
  const preserveGroup = options.preserveGroup === true;
  if (!preserveGroup) {
    answerSheetEditor.selectedGroupId = "";
    answerSheetEditor.selectedCheckboxGroupId = "";
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    answerSheetEditor.selectedSlotIds = id ? [id] : [];
    if (clearOther) {
      answerSheetEditor.selectedTokenIds = [];
      answerSheetEditor.selectedCheckboxIds = [];
      answerSheetEditor.selectedLabelIds = [];
      answerSheetEditor.selectedGroupBoxIds = [];
      answerSheetEditor.selectedPlacedImageIds = [];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
    answerSheetEditor.selectedTokenIds = id ? [id] : [];
    if (clearOther) {
      answerSheetEditor.selectedSlotIds = [];
      answerSheetEditor.selectedCheckboxIds = [];
      answerSheetEditor.selectedLabelIds = [];
      answerSheetEditor.selectedGroupBoxIds = [];
      answerSheetEditor.selectedPlacedImageIds = [];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
    answerSheetEditor.selectedCheckboxIds = id ? [id] : [];
    if (clearOther) {
      answerSheetEditor.selectedSlotIds = [];
      answerSheetEditor.selectedTokenIds = [];
      answerSheetEditor.selectedLabelIds = [];
      answerSheetEditor.selectedGroupBoxIds = [];
      answerSheetEditor.selectedPlacedImageIds = [];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_LABEL) {
    answerSheetEditor.selectedLabelIds = id ? [id] : [];
    if (clearOther) {
      answerSheetEditor.selectedSlotIds = [];
      answerSheetEditor.selectedTokenIds = [];
      answerSheetEditor.selectedCheckboxIds = [];
      answerSheetEditor.selectedGroupBoxIds = [];
      answerSheetEditor.selectedPlacedImageIds = [];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
    answerSheetEditor.selectedGroupBoxIds = id ? [id] : [];
    if (clearOther) {
      answerSheetEditor.selectedSlotIds = [];
      answerSheetEditor.selectedTokenIds = [];
      answerSheetEditor.selectedCheckboxIds = [];
      answerSheetEditor.selectedLabelIds = [];
      answerSheetEditor.selectedPlacedImageIds = [];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE) {
    answerSheetEditor.selectedPlacedImageIds = id ? [id] : [];
    if (clearOther) {
      answerSheetEditor.selectedSlotIds = [];
      answerSheetEditor.selectedTokenIds = [];
      answerSheetEditor.selectedCheckboxIds = [];
      answerSheetEditor.selectedLabelIds = [];
      answerSheetEditor.selectedGroupBoxIds = [];
    }
  }
}

function toggleAnswerSheetSelection(itemType, id) {
  if (!id) {
    return;
  }
  answerSheetEditor.selectedGroupId = "";
  answerSheetEditor.selectedCheckboxGroupId = "";
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    if (answerSheetEditor.selectedSlotIds.includes(id)) {
      answerSheetEditor.selectedSlotIds = answerSheetEditor.selectedSlotIds.filter((slotId) => slotId !== id);
    } else {
      answerSheetEditor.selectedSlotIds = [...answerSheetEditor.selectedSlotIds, id];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
    if (answerSheetEditor.selectedTokenIds.includes(id)) {
      answerSheetEditor.selectedTokenIds = answerSheetEditor.selectedTokenIds.filter((tokenId) => tokenId !== id);
    } else {
      answerSheetEditor.selectedTokenIds = [...answerSheetEditor.selectedTokenIds, id];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
    if (answerSheetEditor.selectedCheckboxIds.includes(id)) {
      answerSheetEditor.selectedCheckboxIds = answerSheetEditor.selectedCheckboxIds.filter((checkboxId) => checkboxId !== id);
    } else {
      answerSheetEditor.selectedCheckboxIds = [...answerSheetEditor.selectedCheckboxIds, id];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_LABEL) {
    if (answerSheetEditor.selectedLabelIds.includes(id)) {
      answerSheetEditor.selectedLabelIds = answerSheetEditor.selectedLabelIds.filter((labelId) => labelId !== id);
    } else {
      answerSheetEditor.selectedLabelIds = [...answerSheetEditor.selectedLabelIds, id];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
    if (answerSheetEditor.selectedGroupBoxIds.includes(id)) {
      answerSheetEditor.selectedGroupBoxIds = answerSheetEditor.selectedGroupBoxIds.filter((groupBoxId) => groupBoxId !== id);
    } else {
      answerSheetEditor.selectedGroupBoxIds = [...answerSheetEditor.selectedGroupBoxIds, id];
    }
    return;
  }
  if (itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE) {
    if (answerSheetEditor.selectedPlacedImageIds.includes(id)) {
      answerSheetEditor.selectedPlacedImageIds = answerSheetEditor.selectedPlacedImageIds.filter((imageId) => imageId !== id);
    } else {
      answerSheetEditor.selectedPlacedImageIds = [...answerSheetEditor.selectedPlacedImageIds, id];
    }
  }
}

function getAnswerSheetSelectedItem(answerSheet, itemType) {
  const items = getAnswerSheetItemsForType(answerSheet, itemType);
  if (!items.length) {
    return null;
  }
  const selectedId =
    itemType === ANSWER_SHEET_DRAW_MODE_SLOT
      ? answerSheetEditor.selectedSlotIds[0]
      : itemType === ANSWER_SHEET_DRAW_MODE_TOKEN
      ? answerSheetEditor.selectedTokenIds[0]
      : itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX
      ? answerSheetEditor.selectedCheckboxIds[0]
      : itemType === ANSWER_SHEET_DRAW_MODE_LABEL
      ? answerSheetEditor.selectedLabelIds[0]
      : itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? answerSheetEditor.selectedGroupBoxIds[0]
      : itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE
      ? answerSheetEditor.selectedPlacedImageIds[0]
      : "";
  if (!selectedId) {
    return null;
  }
  return items.find((item) => item.id === selectedId) || null;
}

function getSingleAnswerSheetSelectionDescriptor(answerSheet) {
  const slots = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_DRAW_MODE_SLOT);
  const tokens = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_DRAW_MODE_TOKEN);
  const checkboxes = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_DRAW_MODE_CHECKBOX);
  const labels = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_DRAW_MODE_LABEL);
  const groupBoxes = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_DRAW_MODE_GROUPBOX);
  const placedImages = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_ITEM_TYPE_IMAGE);
  const selectedSlotIds = answerSheetEditor.selectedSlotIds.filter((id) => slots.some((slot) => slot.id === id));
  const selectedTokenIds = answerSheetEditor.selectedTokenIds.filter((id) => tokens.some((token) => token.id === id));
  const selectedCheckboxIds = answerSheetEditor.selectedCheckboxIds.filter((id) =>
    checkboxes.some((checkbox) => checkbox.id === id)
  );
  const selectedLabelIds = answerSheetEditor.selectedLabelIds.filter((id) => labels.some((label) => label.id === id));
  const selectedGroupBoxIds = answerSheetEditor.selectedGroupBoxIds.filter((id) =>
    groupBoxes.some((groupBox) => groupBox.id === id)
  );
  const selectedPlacedImageIds = answerSheetEditor.selectedPlacedImageIds.filter((id) =>
    placedImages.some((placedImage) => placedImage.id === id)
  );
  const slotCount = selectedSlotIds.length;
  const tokenCount = selectedTokenIds.length;
  const checkboxCount = selectedCheckboxIds.length;
  const labelCount = selectedLabelIds.length;
  const groupBoxCount = selectedGroupBoxIds.length;
  const placedImageCount = selectedPlacedImageIds.length;
  if (slotCount + tokenCount + checkboxCount + labelCount + groupBoxCount + placedImageCount !== 1) {
    return null;
  }
  if (slotCount === 1) {
    const slotItem = slots.find((slot) => slot.id === selectedSlotIds[0]) || null;
    if (!slotItem) {
      return null;
    }
    return { itemType: ANSWER_SHEET_DRAW_MODE_SLOT, item: slotItem };
  }
  if (tokenCount === 1) {
    const tokenItem = tokens.find((token) => token.id === selectedTokenIds[0]) || null;
    if (!tokenItem) {
      return null;
    }
    return { itemType: ANSWER_SHEET_DRAW_MODE_TOKEN, item: tokenItem };
  }
  if (checkboxCount === 1) {
    const checkboxItem = checkboxes.find((checkbox) => checkbox.id === selectedCheckboxIds[0]) || null;
    if (!checkboxItem) {
      return null;
    }
    return { itemType: ANSWER_SHEET_DRAW_MODE_CHECKBOX, item: checkboxItem };
  }
  const labelItem = labels.find((label) => label.id === selectedLabelIds[0]) || null;
  if (labelItem) {
    return { itemType: ANSWER_SHEET_DRAW_MODE_LABEL, item: labelItem };
  }
  const groupBoxItem = groupBoxes.find((groupBox) => groupBox.id === selectedGroupBoxIds[0]) || null;
  if (groupBoxItem) {
    return { itemType: ANSWER_SHEET_DRAW_MODE_GROUPBOX, item: groupBoxItem };
  }
  const placedImage = placedImages.find((item) => item.id === selectedPlacedImageIds[0]) || null;
  if (!placedImage) {
    return null;
  }
  return { itemType: ANSWER_SHEET_ITEM_TYPE_IMAGE, item: placedImage };
}

function getAnswerSheetTokenById(answerSheet, tokenId) {
  if (!answerSheet || !tokenId) {
    return null;
  }
  return answerSheet.tokens.find((token) => token.id === tokenId) || null;
}

function getAnswerSheetLabelById(answerSheet, labelId) {
  if (!answerSheet || !labelId) {
    return null;
  }
  const labels = Array.isArray(answerSheet.labels) ? answerSheet.labels : [];
  return labels.find((label) => label.id === labelId) || null;
}

function getAnswerSheetGroupBoxById(answerSheet, groupBoxId) {
  if (!answerSheet || !groupBoxId) {
    return null;
  }
  const groupBoxes = Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
  return groupBoxes.find((groupBox) => groupBox.id === groupBoxId) || null;
}

function getAnswerSheetTokenTextMetrics(canvasRect, lineCount = 1) {
  const safeLineCount = Math.max(1, Math.round(Number(lineCount) || 1));
  const lineHeightRatio = 0.96;
  const usableHeight = Math.max(8, canvasRect && Number.isFinite(canvasRect.height) ? canvasRect.height - 1 : 8);
  const previewTextCompensation = getAnswerSheetPreviewTextCompensationFactor();
  const computedSize = (usableHeight / Math.max(1, safeLineCount * lineHeightRatio)) * previewTextCompensation;
  const minimumFontSize = answerSheetEditor.previewOnly ? 1 : 11;
  const maximumFontSize = Math.max(
    answerSheetEditor.previewOnly ? 1 : 13,
    (canvasRect && Number.isFinite(canvasRect.height) ? canvasRect.height : 13) *
      (answerSheetEditor.previewOnly ? Math.max(1.02, previewTextCompensation) : 0.98)
  );
  const canvasFontSize = clamp(
    computedSize,
    minimumFontSize,
    maximumFontSize
  );
  const lineHeight = canvasFontSize * lineHeightRatio;
  const verticalOffset = Math.max(answerSheetEditor.previewOnly ? 0 : 1, canvasFontSize * 0.08);
  return {
    lineHeightRatio,
    canvasFontSize,
    lineHeight,
    verticalOffset,
  };
}

function fitAnswerSheetCanvasFontSizeToWidth(
  lines,
  fontFamily,
  fontWeight,
  baseFontSize,
  maxTextWidth,
  minimumFontSize = 1
) {
  const safeMinimumFontSize = Math.max(1, Number(minimumFontSize) || 1);
  const safeBaseFontSize = Math.max(safeMinimumFontSize, Number(baseFontSize) || safeMinimumFontSize);
  const safeMaxTextWidth = Number(maxTextWidth);
  const allowedMaxTextWidth =
    Number.isFinite(safeMaxTextWidth) && safeMaxTextWidth > 0
      ? safeMaxTextWidth * getAnswerSheetPreviewTextWidthAllowanceFactor()
      : safeMaxTextWidth;
  if (
    !answerSheetCtx ||
    !Array.isArray(lines) ||
    !lines.length ||
    !Number.isFinite(allowedMaxTextWidth) ||
    allowedMaxTextWidth <= 0
  ) {
    return safeBaseFontSize;
  }
  answerSheetCtx.save();
  answerSheetCtx.font = `${fontWeight} ${safeBaseFontSize}px ${fontFamily}`;
  const widestLine = lines.reduce((maxWidth, line) => {
    const measuredWidth = answerSheetCtx.measureText(String(line || "")).width;
    return Number.isFinite(measuredWidth) ? Math.max(maxWidth, measuredWidth) : maxWidth;
  }, 0);
  answerSheetCtx.restore();
  if (!Number.isFinite(widestLine) || widestLine <= 0 || widestLine <= allowedMaxTextWidth) {
    return safeBaseFontSize;
  }
  return Math.max(safeMinimumFontSize, safeBaseFontSize * (allowedMaxTextWidth / widestLine));
}

function measureAnswerSheetCanvasTextBlock(lines, fontFamily, fontWeight, fontSize) {
  const safeFontSize = Math.max(1, Number(fontSize) || 1);
  if (!answerSheetCtx || !Array.isArray(lines) || !lines.length) {
    return {
      maxAscent: safeFontSize * 0.72,
      maxDescent: safeFontSize * 0.22,
    };
  }
  answerSheetCtx.save();
  answerSheetCtx.font = `${fontWeight} ${safeFontSize}px ${fontFamily}`;
  let maxAscent = 0;
  let maxDescent = 0;
  lines.forEach((line) => {
    const metrics = answerSheetCtx.measureText(String(line || ""));
    const ascent = Number(metrics.actualBoundingBoxAscent);
    const descent = Number(metrics.actualBoundingBoxDescent);
    if (Number.isFinite(ascent) && ascent > 0) {
      maxAscent = Math.max(maxAscent, ascent);
    }
    if (Number.isFinite(descent) && descent > 0) {
      maxDescent = Math.max(maxDescent, descent);
    }
  });
  answerSheetCtx.restore();
  if (maxAscent <= 0) {
    maxAscent = safeFontSize * 0.72;
  }
  if (maxDescent < 0) {
    maxDescent = 0;
  }
  if (maxDescent === 0) {
    maxDescent = safeFontSize * 0.22;
  }
  return { maxAscent, maxDescent };
}

function ensureAnswerSheetInlineTokenInput() {
  if (answerSheetEditor.inlineTokenInput && answerSheetEditor.inlineTokenInput.isConnected) {
    return answerSheetEditor.inlineTokenInput;
  }
  const shell = elements.answerSheetCanvas.closest(".answer-sheet-canvas-shell");
  if (!shell) {
    return null;
  }
  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = ANSWER_SHEET_TOKEN_TEXT_MAX_LENGTH;
  input.className = "answer-sheet-inline-token-editor";
  input.hidden = true;
  input.spellcheck = false;
  input.autocomplete = "off";
  input.setAttribute("aria-label", "Answer sheet text");
  input.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  input.addEventListener("mousedown", (event) => {
    event.stopPropagation();
  });
  input.addEventListener("click", (event) => {
    event.stopPropagation();
  });
  input.addEventListener("keydown", handleAnswerSheetInlineTokenInputKeyDown);
  input.addEventListener("input", handleAnswerSheetInlineTokenInputInput);
  input.addEventListener("blur", handleAnswerSheetInlineTokenInputBlur);
  shell.appendChild(input);
  answerSheetEditor.inlineTokenInput = input;
  return input;
}

function hideAnswerSheetInlineTokenInput() {
  const input = answerSheetEditor.inlineTokenInput;
  if (!input) {
    return;
  }
  input.hidden = true;
  input.style.display = "none";
}

function handleAnswerSheetInlineTokenInputInput(event) {
  if (!event || !event.target || answerSheetEditor.suppressInlineTokenBlur) {
    return;
  }
  const editingItemId = answerSheetEditor.editingTokenId;
  if (!editingItemId) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const editingItemType = answerSheetEditor.editingTokenType;
  const item =
    editingItemType === ANSWER_SHEET_DRAW_MODE_LABEL
      ? getAnswerSheetLabelById(answerSheet, editingItemId)
      : editingItemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? getAnswerSheetGroupBoxById(answerSheet, editingItemId)
      : getAnswerSheetTokenById(answerSheet, editingItemId);
  if (!item) {
    return;
  }
  item.text = normalizeAnswerSheetItemText(event.target.value || "", "");
  drawAnswerSheetCanvas();
}

function handleAnswerSheetInlineTokenInputKeyDown(event) {
  if (!event) {
    return;
  }
  if (event.key === "Enter") {
    event.preventDefault();
    event.stopPropagation();
    finishAnswerSheetTokenInlineEdit({ commit: true });
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    finishAnswerSheetTokenInlineEdit({ commit: false });
    return;
  }
  event.stopPropagation();
}

function handleAnswerSheetInlineTokenInputBlur() {
  if (answerSheetEditor.suppressInlineTokenBlur) {
    return;
  }
  finishAnswerSheetTokenInlineEdit({ commit: true });
}

function syncAnswerSheetInlineTokenEditorLayout() {
  const input = answerSheetEditor.inlineTokenInput;
  if (!input || !input.isConnected) {
    return;
  }
  if (
    !answerSheetEditor.editingTokenId ||
    !answerSheetEditor.viewport ||
    elements.answerSheetEditorModal.classList.contains("hidden")
  ) {
    hideAnswerSheetInlineTokenInput();
    return;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    hideAnswerSheetInlineTokenInput();
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const editingItemType = answerSheetEditor.editingTokenType;
  const editingGroupBox = editingItemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX;
  const item =
    editingItemType === ANSWER_SHEET_DRAW_MODE_LABEL
      ? getAnswerSheetLabelById(answerSheet, answerSheetEditor.editingTokenId)
      : editingGroupBox
      ? getAnswerSheetGroupBoxById(answerSheet, answerSheetEditor.editingTokenId)
      : getAnswerSheetTokenById(answerSheet, answerSheetEditor.editingTokenId);
  if (!item) {
    finishAnswerSheetTokenInlineEdit({ commit: false, redraw: false, renderPanels: false, renderLevelPanel: false });
    hideAnswerSheetInlineTokenInput();
    return;
  }
  const canvasRect = answerSheetImageRectToCanvasRect(item.rect);
  if (!canvasRect) {
    hideAnswerSheetInlineTokenInput();
    return;
  }
  const shell = elements.answerSheetCanvas.closest(".answer-sheet-canvas-shell");
  if (!shell) {
    hideAnswerSheetInlineTokenInput();
    return;
  }
  const shellRect = shell.getBoundingClientRect();
  const canvasBounds = elements.answerSheetCanvas.getBoundingClientRect();
  const fontFamily = normalizeAnswerSheetFontFamily(answerSheet.fontFamily);
  const fontWeight = normalizeAnswerSheetFontWeight(answerSheet.fontWeight);
  const textColor = normalizeAnswerSheetTextColor(item.textColor || answerSheet.textColor);
  const textAlign = normalizeAnswerSheetTextAlign(item.textAlign || ANSWER_SHEET_TEXT_DEFAULT_ALIGN);
  const metrics = getAnswerSheetTokenTextMetrics(canvasRect, 1);
  const groupBoxFontSize = getAnswerSheetGroupBoxLabelFontSize(item, canvasRect);
  const groupBoxInlineInset = Math.max(2, ANSWER_SHEET_GROUPBOX_LABEL_LEFT_PADDING - 1);
  const inlineX = editingGroupBox
    ? canvasBounds.left - shellRect.left + canvasRect.x + groupBoxInlineInset
    : canvasBounds.left - shellRect.left + canvasRect.x + 1;
  const inlineWidth = editingGroupBox
    ? Math.max(20, canvasRect.width - groupBoxInlineInset * 2)
    : Math.max(8, canvasRect.width - 2);
  const inlineHeight = editingGroupBox
    ? clamp(Math.round(groupBoxFontSize * 1.28), 16, Math.max(16, Math.round(canvasRect.height - 2)))
    : Math.max(8, canvasRect.height - 2);
  const rawInlineY = editingGroupBox
    ? canvasBounds.top - shellRect.top + canvasRect.y - inlineHeight / 2
    : canvasBounds.top - shellRect.top + canvasRect.y + 1;
  const inlineY = clamp(rawInlineY, 0, Math.max(0, shellRect.height - inlineHeight));
  input.hidden = false;
  input.style.display = "block";
  input.style.left = `${inlineX}px`;
  input.style.top = `${inlineY}px`;
  input.style.width = `${inlineWidth}px`;
  input.style.height = `${inlineHeight}px`;
  input.style.fontFamily = fontFamily;
  input.style.fontWeight = fontWeight;
  input.style.fontSize = `${editingGroupBox ? groupBoxFontSize : metrics.canvasFontSize}px`;
  input.style.lineHeight = `${inlineHeight}px`;
  input.style.color = textColor;
  input.style.textAlign = editingGroupBox ? "left" : textAlign === "left" ? "left" : textAlign === "right" ? "right" : "center";
}

function focusAnswerSheetInlineTokenEditorInput(input, options = {}) {
  if (!input || !input.isConnected) {
    return;
  }
  const shouldSelectAll = options.selectAll !== false;
  const focusRequestId = (Number(answerSheetEditor.inlineTokenFocusRequestId) || 0) + 1;
  answerSheetEditor.inlineTokenFocusRequestId = focusRequestId;
  const applyFocus = () => {
    if (answerSheetEditor.inlineTokenFocusRequestId !== focusRequestId) {
      return;
    }
    if (!input || !input.isConnected || input.hidden) {
      return;
    }
    const documentHasFocus = typeof document.hasFocus === "function" ? document.hasFocus() : true;
    if (!documentHasFocus) {
      try {
        window.focus();
      } catch (_error) {
        // Ignore environments that disallow explicit focus calls.
      }
    }
    try {
      input.focus({ preventScroll: true });
    } catch (_error) {
      input.focus();
    }
    if (shouldSelectAll && document.activeElement === input) {
      try {
        input.setSelectionRange(0, input.value.length);
      } catch (_error) {
        try {
          input.select();
        } catch (_error2) {
          // Some environments can reject selection APIs immediately after focus.
        }
      }
    }
  };
  const queueFocusAttempt = (delayMs) => {
    window.setTimeout(() => {
      if (answerSheetEditor.inlineTokenFocusRequestId !== focusRequestId) {
        return;
      }
      if (document.activeElement !== input) {
        applyFocus();
      }
    }, delayMs);
  };
  applyFocus();
  window.requestAnimationFrame(() => {
    if (answerSheetEditor.inlineTokenFocusRequestId !== focusRequestId) {
      return;
    }
    if (document.activeElement !== input) {
      applyFocus();
    }
  });
  [0, 24, 64, 120, 220, 360].forEach(queueFocusAttempt);
}

function beginAnswerSheetTokenInlineEdit(itemId, itemType = ANSWER_SHEET_DRAW_MODE_TOKEN) {
  if (
    !itemId ||
    elements.answerSheetEditorModal.classList.contains("hidden") ||
    answerSheetEditor.testMode ||
    answerSheetEditor.selectGroupMode ||
    answerSheetEditor.showAnswerPairsMode ||
    answerSheetEditor.drawMode !== ANSWER_SHEET_DRAW_MODE_NONE
  ) {
    return false;
  }
  if (
    itemType !== ANSWER_SHEET_DRAW_MODE_TOKEN &&
    itemType !== ANSWER_SHEET_DRAW_MODE_LABEL &&
    itemType !== ANSWER_SHEET_DRAW_MODE_GROUPBOX
  ) {
    return false;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return false;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const item =
    itemType === ANSWER_SHEET_DRAW_MODE_LABEL
      ? getAnswerSheetLabelById(answerSheet, itemId)
      : itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? getAnswerSheetGroupBoxById(answerSheet, itemId)
      : getAnswerSheetTokenById(answerSheet, itemId);
  if (!item) {
    return false;
  }
  if (
    answerSheetEditor.editingTokenId &&
    (answerSheetEditor.editingTokenId !== itemId || answerSheetEditor.editingTokenType !== itemType)
  ) {
    finishAnswerSheetTokenInlineEdit({ commit: true });
  }
  const input = ensureAnswerSheetInlineTokenInput();
  if (!input) {
    return false;
  }
  const itemText = normalizeAnswerSheetItemText(item.text || "", "");
  answerSheetEditor.editingTokenType = itemType;
  answerSheetEditor.editingTokenId = itemId;
  answerSheetEditor.editingTokenOriginalText = itemText;
  answerSheetEditor.suppressInlineTokenBlur = false;
  input.maxLength = ANSWER_SHEET_TOKEN_TEXT_MAX_LENGTH;
  input.value = itemText;
  drawAnswerSheetCanvas();
  syncAnswerSheetInlineTokenEditorLayout();
  focusAnswerSheetInlineTokenEditorInput(input, { selectAll: true });
  return true;
}

function finishAnswerSheetTokenInlineEdit(options = {}) {
  const commit = options.commit !== false;
  const redraw = options.redraw !== false;
  const renderPanels = options.renderPanels !== false;
  const renderLevelPanel = options.renderLevelPanel !== false;
  const input = answerSheetEditor.inlineTokenInput;
  const editingItemType = answerSheetEditor.editingTokenType;
  const editingTokenId = answerSheetEditor.editingTokenId;
  if (!input || !editingTokenId) {
    hideAnswerSheetInlineTokenInput();
    answerSheetEditor.editingTokenType = ANSWER_SHEET_DRAW_MODE_TOKEN;
    answerSheetEditor.editingTokenId = "";
    answerSheetEditor.editingTokenOriginalText = "";
    answerSheetEditor.inlineTokenFocusRequestId += 1;
    return false;
  }
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  const item = answerSheet
    ? editingItemType === ANSWER_SHEET_DRAW_MODE_LABEL
      ? getAnswerSheetLabelById(answerSheet, editingTokenId)
      : editingItemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? getAnswerSheetGroupBoxById(answerSheet, editingTokenId)
      : getAnswerSheetTokenById(answerSheet, editingTokenId)
    : null;
  const originalText = normalizeAnswerSheetItemText(answerSheetEditor.editingTokenOriginalText || "", "");
  const nextText = normalizeAnswerSheetItemText(input.value || "", "");
  let changed = false;
  if (item) {
    const desiredText = commit ? nextText : originalText;
    if (item.text !== desiredText) {
      item.text = desiredText;
      changed = true;
    }
  }
  answerSheetEditor.suppressInlineTokenBlur = true;
  input.blur();
  answerSheetEditor.suppressInlineTokenBlur = false;
  hideAnswerSheetInlineTokenInput();
  answerSheetEditor.editingTokenType = ANSWER_SHEET_DRAW_MODE_TOKEN;
  answerSheetEditor.editingTokenId = "";
  answerSheetEditor.editingTokenOriginalText = "";
  answerSheetEditor.inlineTokenFocusRequestId += 1;
  if (changed && answerSheet) {
    pruneAnswerSheetLinks(answerSheet);
    saveState();
    if (renderLevelPanel) {
      renderLevelAnswerSheetPanel();
    }
    if (renderPanels) {
      renderAnswerSheetEditorPanels();
    }
  }
  if (redraw) {
    drawAnswerSheetCanvas();
  }
  return true;
}

function getAnswerSheetSelectedEntries(answerSheet) {
  if (!answerSheet || typeof answerSheet !== "object") {
    return [];
  }
  const selectedSlots = answerSheet.slots
    .filter((slot) => answerSheetEditor.selectedSlotIds.includes(slot.id))
    .map((slot) => ({ itemType: ANSWER_SHEET_DRAW_MODE_SLOT, item: slot }));
  const selectedTokens = answerSheet.tokens
    .filter((token) => answerSheetEditor.selectedTokenIds.includes(token.id))
    .map((token) => ({ itemType: ANSWER_SHEET_DRAW_MODE_TOKEN, item: token }));
  const selectedCheckboxes = (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [])
    .filter((checkbox) => answerSheetEditor.selectedCheckboxIds.includes(checkbox.id))
    .map((checkbox) => ({ itemType: ANSWER_SHEET_DRAW_MODE_CHECKBOX, item: checkbox }));
  const selectedLabels = (Array.isArray(answerSheet.labels) ? answerSheet.labels : [])
    .filter((label) => answerSheetEditor.selectedLabelIds.includes(label.id))
    .map((label) => ({ itemType: ANSWER_SHEET_DRAW_MODE_LABEL, item: label }));
  const selectedGroupBoxes = (Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [])
    .filter((groupBox) => answerSheetEditor.selectedGroupBoxIds.includes(groupBox.id))
    .map((groupBox) => ({ itemType: ANSWER_SHEET_DRAW_MODE_GROUPBOX, item: groupBox }));
  const selectedPlacedImages = (Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [])
    .filter((placedImage) => answerSheetEditor.selectedPlacedImageIds.includes(placedImage.id))
    .map((placedImage) => ({ itemType: ANSWER_SHEET_ITEM_TYPE_IMAGE, item: placedImage }));
  return [...selectedSlots, ...selectedTokens, ...selectedCheckboxes, ...selectedLabels, ...selectedGroupBoxes, ...selectedPlacedImages];
}

function beginAnswerSheetSelectionMove(answerSheet, imagePoint) {
  if (!answerSheet || !imagePoint) {
    return false;
  }
  const selectedEntries = getAnswerSheetSelectedEntries(answerSheet);
  if (!selectedEntries.length) {
    return false;
  }
  const startRects = {};
  let minX = Infinity;
  let minY = Infinity;
  let maxX = 0;
  let maxY = 0;
  for (const entry of selectedEntries) {
    const rect =
      entry.itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE || entry.itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
        ? normalizeAnswerSheetRect(entry.item.rect)
        : normalizeAnswerSheetItemRect(entry.item.rect);
    if (!rect) {
      continue;
    }
    startRects[entry.item.id] = rect;
    minX = Math.min(minX, rect.x);
    minY = Math.min(minY, rect.y);
    maxX = Math.max(maxX, rect.x + rect.width);
    maxY = Math.max(maxY, rect.y + rect.height);
  }
  if (!Object.keys(startRects).length || !Number.isFinite(minX) || !Number.isFinite(minY)) {
    return false;
  }
  const snappedPoint = snapAnswerSheetPointToGrid(imagePoint);
  if (!snappedPoint) {
    return false;
  }
  answerSheetEditor.moving = true;
  answerSheetEditor.moveStartX = snappedPoint.x;
  answerSheetEditor.moveStartY = snappedPoint.y;
  answerSheetEditor.moveStartRects = {
    byId: startRects,
    minX,
    minY,
    maxX,
    maxY,
  };
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.drawing = false;
  answerSheetEditor.draftRect = null;
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectRect = null;
  return true;
}

function moveAnswerSheetSelection(answerSheet, imagePoint) {
  if (!answerSheet || !imagePoint || !answerSheetEditor.moving || !answerSheetEditor.moveStartRects) {
    return false;
  }
  const snapPoint = snapAnswerSheetPointToGrid(imagePoint);
  if (!snapPoint) {
    return false;
  }
  const moveState = answerSheetEditor.moveStartRects;
  const viewport = answerSheetEditor.viewport;
  const imageWidth = viewport ? viewport.imageWidth : answerSheet.width;
  const imageHeight = viewport ? viewport.imageHeight : answerSheet.height;
  let dx = snapPoint.x - answerSheetEditor.moveStartX;
  let dy = snapPoint.y - answerSheetEditor.moveStartY;
  const minDx = -moveState.minX;
  const maxDx = imageWidth - moveState.maxX;
  const minDy = -moveState.minY;
  const maxDy = imageHeight - moveState.maxY;
  dx = clamp(dx, minDx, maxDx);
  dy = clamp(dy, minDy, maxDy);
  dx = snapAnswerSheetValueToGrid(dx);
  dy = snapAnswerSheetValueToGrid(dy);

  const selectedEntries = getAnswerSheetSelectedEntries(answerSheet);
  for (const entry of selectedEntries) {
    const startRect = moveState.byId[entry.item.id];
    if (!startRect) {
      continue;
    }
    const movedRect = clampAnswerSheetRectToImageBounds(
      {
        x: startRect.x + dx,
        y: startRect.y + dy,
        width: startRect.width,
        height: startRect.height,
      },
      imageWidth,
      imageHeight
    );
    if (movedRect) {
      entry.item.rect = movedRect;
    }
  }
  answerSheetEditor.moveDirty = answerSheetEditor.moveDirty || Math.abs(dx) > 0 || Math.abs(dy) > 0;
  return true;
}

function findAnswerSheetItemAtImagePoint(answerSheet, imagePoint, options = {}) {
  const allowSelectedGroupBoxBody = options.allowSelectedGroupBoxBody === true;
  const selectedGroupBoxIdSet = new Set(answerSheetEditor.selectedGroupBoxIds);
  const groupBoxes = getAnswerSheetItemsForType(answerSheet, ANSWER_SHEET_DRAW_MODE_GROUPBOX);
  // Group box icon is an explicit affordance: icon hits always resolve to the group box.
  for (let index = groupBoxes.length - 1; index >= 0; index -= 1) {
    const groupBox = groupBoxes[index];
    if (isPointOnAnswerSheetGroupBoxSelectIcon(imagePoint, groupBox && groupBox.rect)) {
      return { itemType: ANSWER_SHEET_DRAW_MODE_GROUPBOX, item: groupBox };
    }
  }

  const typesInZOrder = [
    ANSWER_SHEET_DRAW_MODE_LABEL,
    ANSWER_SHEET_DRAW_MODE_TOKEN,
    ANSWER_SHEET_DRAW_MODE_CHECKBOX,
    ANSWER_SHEET_ITEM_TYPE_IMAGE,
    ANSWER_SHEET_DRAW_MODE_SLOT,
  ];
  if (allowSelectedGroupBoxBody) {
    typesInZOrder.push(ANSWER_SHEET_DRAW_MODE_GROUPBOX);
  }
  for (const itemType of typesInZOrder) {
    const items = getAnswerSheetItemsForType(answerSheet, itemType);
    for (let index = items.length - 1; index >= 0; index -= 1) {
      const item = items[index];
      if (
        itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX &&
        !selectedGroupBoxIdSet.has(item.id)
      ) {
        continue;
      }
      if (isPointInsideAnswerSheetRect(imagePoint, item.rect)) {
        return { itemType, item };
      }
    }
  }
  return null;
}

function getAnswerSheetGroupById(answerSheet, groupId) {
  if (!answerSheet || !groupId) {
    return null;
  }
  return answerSheet.groups.find((group) => group.id === groupId) || null;
}

function getAnswerSheetCheckboxGroupById(answerSheet, checkboxGroupId) {
  if (!answerSheet || !checkboxGroupId) {
    return null;
  }
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  return checkboxGroups.find((group) => group.id === checkboxGroupId) || null;
}

function getAnswerSheetGroupForItem(answerSheet, itemType, itemId) {
  if (!answerSheet || !itemId) {
    return null;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    return answerSheet.groups.find((group) => group.slotIds.includes(itemId)) || null;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
    return answerSheet.groups.find((group) => group.tokenIds.includes(itemId)) || null;
  }
  return null;
}

function getAnswerSheetCheckboxGroupForItem(answerSheet, itemType, itemId) {
  if (!answerSheet || !itemId || itemType !== ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
    return null;
  }
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  return checkboxGroups.find((group) => normalizeInterfaceImageIdArray(group.checkboxIds).includes(itemId)) || null;
}

function applyAnswerSheetGroupSelection(answerSheet, groupId) {
  const group = getAnswerSheetGroupById(answerSheet, groupId);
  if (!group) {
    answerSheetEditor.selectedGroupId = "";
    answerSheetEditor.selectedCheckboxGroupId = "";
    return false;
  }
  answerSheetEditor.selectedSlotIds = normalizeInterfaceImageIdArray(group.slotIds).filter((slotId) =>
    answerSheet.slots.some((slot) => slot.id === slotId)
  );
  answerSheetEditor.selectedTokenIds = normalizeInterfaceImageIdArray(group.tokenIds).filter((tokenId) =>
    answerSheet.tokens.some((token) => token.id === tokenId)
  );
  answerSheetEditor.selectedCheckboxIds = [];
  answerSheetEditor.selectedLabelIds = [];
  answerSheetEditor.selectedGroupBoxIds = [];
  answerSheetEditor.selectedPlacedImageIds = [];
  answerSheetEditor.selectedGroupId = group.id;
  answerSheetEditor.selectedCheckboxGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  return true;
}

function applyAnswerSheetCheckboxGroupSelection(answerSheet, checkboxGroupId) {
  const checkboxGroup = getAnswerSheetCheckboxGroupById(answerSheet, checkboxGroupId);
  if (!checkboxGroup) {
    answerSheetEditor.selectedGroupId = "";
    answerSheetEditor.selectedCheckboxGroupId = "";
    return false;
  }
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  answerSheetEditor.selectedCheckboxIds = normalizeInterfaceImageIdArray(checkboxGroup.checkboxIds).filter((checkboxId) =>
    checkboxes.some((checkbox) => checkbox.id === checkboxId)
  );
  answerSheetEditor.selectedSlotIds = [];
  answerSheetEditor.selectedTokenIds = [];
  answerSheetEditor.selectedLabelIds = [];
  answerSheetEditor.selectedGroupBoxIds = [];
  answerSheetEditor.selectedPlacedImageIds = [];
  answerSheetEditor.selectedGroupId = "";
  answerSheetEditor.selectedCheckboxGroupId = checkboxGroup.id;
  answerSheetEditor.hoveredGroupId = "";
  return true;
}

function getAnswerSheetCorrectAnswerPairs(answerSheet) {
  if (!answerSheet || typeof answerSheet !== "object") {
    return [];
  }
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  const slots = Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  return slots
    .map((slot, slotIndex) => {
      if (!slot.correctTokenId) {
        return null;
      }
      const token = tokens.find((entry) => entry.id === slot.correctTokenId) || null;
      if (!token) {
        return null;
      }
      return {
        slot,
        token,
        slotIndex,
      };
    })
    .filter(Boolean);
}

function getAnswerSheetCorrectPairForItem(answerSheet, itemType, itemId) {
  if (!itemId) {
    return null;
  }
  const pairs = getAnswerSheetCorrectAnswerPairs(answerSheet);
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    return pairs.find((pair) => pair.slot.id === itemId) || null;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
    return pairs.find((pair) => pair.token.id === itemId) || null;
  }
  return null;
}

function getAnswerSheetCorrectPairBySlotId(answerSheet, slotId) {
  if (!slotId) {
    return null;
  }
  const pairs = getAnswerSheetCorrectAnswerPairs(answerSheet);
  return pairs.find((pair) => pair.slot.id === slotId) || null;
}

function cloneAnswerSheetRect(rect) {
  const normalized = normalizeAnswerSheetRect(rect);
  if (!normalized) {
    return null;
  }
  return {
    x: normalized.x,
    y: normalized.y,
    width: normalized.width,
    height: normalized.height,
  };
}

function getAnswerSheetSlotById(answerSheet, slotId) {
  if (!answerSheet || !slotId) {
    return null;
  }
  return answerSheet.slots.find((slot) => slot.id === slotId) || null;
}

function getAnswerSheetTokenBaseRect(answerSheet, tokenId) {
  if (!answerSheet || !tokenId) {
    return null;
  }
  const token = answerSheet.tokens.find((entry) => entry.id === tokenId) || null;
  return token ? cloneAnswerSheetRect(token.rect) : null;
}

function resetAnswerSheetTestState(answerSheet) {
  const nextTestState = createAnswerSheetEditorTestState();
  const tokens = answerSheet && Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  for (const token of tokens) {
    const tokenRect = cloneAnswerSheetRect(token.rect);
    if (tokenRect) {
      nextTestState.tokenRects[token.id] = tokenRect;
    }
  }
  answerSheetEditor.testState = nextTestState;
}

function syncAnswerSheetTestState(answerSheet) {
  if (!answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
  }
  const testState = answerSheetEditor.testState;
  if (typeof testState.showResults !== "boolean") {
    testState.showResults = false;
  }
  if (typeof testState.runtimeCompletionHoldActive !== "boolean") {
    testState.runtimeCompletionHoldActive = false;
  }
  if (
    !Number.isFinite(Number(testState.runtimeCompletionHoldStartedAtMs)) ||
    Number(testState.runtimeCompletionHoldStartedAtMs) < 0
  ) {
    testState.runtimeCompletionHoldStartedAtMs = 0;
  }
  if (
    !testState.resultsButtonRect ||
    typeof testState.resultsButtonRect !== "object" ||
    !Number.isFinite(Number(testState.resultsButtonRect.x)) ||
    !Number.isFinite(Number(testState.resultsButtonRect.y)) ||
    !Number.isFinite(Number(testState.resultsButtonRect.width)) ||
    !Number.isFinite(Number(testState.resultsButtonRect.height))
  ) {
    testState.resultsButtonRect = null;
  }
  if (typeof testState.resultsButtonHoldActive !== "boolean") {
    testState.resultsButtonHoldActive = false;
  }
  if (!Number.isFinite(Number(testState.resultsButtonHoldStartedAtMs)) || Number(testState.resultsButtonHoldStartedAtMs) < 0) {
    testState.resultsButtonHoldStartedAtMs = 0;
  }
  if (typeof testState.resultsButtonReleaseReverseActive !== "boolean") {
    testState.resultsButtonReleaseReverseActive = false;
  }
  if (
    !Number.isFinite(Number(testState.resultsButtonReleaseReverseStartedAtMs)) ||
    Number(testState.resultsButtonReleaseReverseStartedAtMs) < 0
  ) {
    testState.resultsButtonReleaseReverseStartedAtMs = 0;
  }
  if (!Number.isFinite(Number(testState.resultsButtonReleaseReverseStartProgress))) {
    testState.resultsButtonReleaseReverseStartProgress = 0;
  } else {
    testState.resultsButtonReleaseReverseStartProgress = clamp(
      Number(testState.resultsButtonReleaseReverseStartProgress),
      0,
      1
    );
  }
  if (typeof testState.resultsButtonPreloadKey !== "string") {
    testState.resultsButtonPreloadKey = "";
  }
  if (typeof testState.resultsButtonLastFrameSource !== "string") {
    testState.resultsButtonLastFrameSource = "";
  }
  if (
    !testState.staticLayerBitmapCanvas ||
    typeof testState.staticLayerBitmapCanvas !== "object" ||
    !Number.isFinite(Number(testState.staticLayerBitmapCanvas.width)) ||
    !Number.isFinite(Number(testState.staticLayerBitmapCanvas.height))
  ) {
    testState.staticLayerBitmapCanvas = null;
    testState.staticLayerBitmapKey = "";
  }
  if (
    !testState.interactionLayerBitmapCanvas ||
    typeof testState.interactionLayerBitmapCanvas !== "object" ||
    !Number.isFinite(Number(testState.interactionLayerBitmapCanvas.width)) ||
    !Number.isFinite(Number(testState.interactionLayerBitmapCanvas.height))
  ) {
    testState.interactionLayerBitmapCanvas = null;
  }
  if (!(testState.tokenBitmapCache instanceof Map)) {
    testState.tokenBitmapCache = new Map();
  }
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  const slots = Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  const tokenIdSet = new Set(tokens.map((token) => token.id));
  const slotIdSet = new Set(slots.map((slot) => slot.id));
  const checkboxIdSet = new Set(checkboxes.map((checkbox) => checkbox.id));
  const reusableTokenIdSet = getAnswerSheetReusableTokenIdSet(answerSheet);

  const nextSlotToToken = {};
  const claimedSingleUseTokenIds = new Set();
  const tryAssignSlotToken = (slotId, tokenId) => {
    if (!tokenIdSet.has(tokenId) || !slotIdSet.has(slotId)) {
      return;
    }
    if (nextSlotToToken[slotId]) {
      return;
    }
    const tokenReusable = isAnswerSheetTokenReusable(answerSheet, tokenId, reusableTokenIdSet);
    if (!tokenReusable && claimedSingleUseTokenIds.has(tokenId)) {
      return;
    }
    nextSlotToToken[slotId] = tokenId;
    if (!tokenReusable) {
      claimedSingleUseTokenIds.add(tokenId);
    }
  };

  for (const [slotId, tokenId] of Object.entries(testState.slotToToken || {})) {
    tryAssignSlotToken(slotId, tokenId);
  }
  for (const [tokenId, slotId] of Object.entries(testState.tokenToSlot || {})) {
    tryAssignSlotToken(slotId, tokenId);
  }

  const nextTokenToSlot = {};
  for (const [slotId, tokenId] of Object.entries(nextSlotToToken)) {
    if (isAnswerSheetTokenReusable(answerSheet, tokenId, reusableTokenIdSet)) {
      continue;
    }
    if (!nextTokenToSlot[tokenId]) {
      nextTokenToSlot[tokenId] = slotId;
    }
  }

  const nextTokenRects = {};
  for (const token of tokens) {
    const baseRect = cloneAnswerSheetRect(token.rect);
    const savedRect = cloneAnswerSheetRect(testState.tokenRects[token.id]);
    if (isAnswerSheetTokenReusable(answerSheet, token.id, reusableTokenIdSet)) {
      nextTokenRects[token.id] = baseRect || savedRect;
    } else {
      nextTokenRects[token.id] = savedRect || baseRect;
    }
  }
  for (const [tokenId, slotId] of Object.entries(nextTokenToSlot)) {
    const slot = getAnswerSheetSlotById(answerSheet, slotId);
    const slotRect = slot ? cloneAnswerSheetRect(slot.rect) : null;
    if (slotRect) {
      nextTokenRects[tokenId] = slotRect;
    }
  }

  testState.tokenRects = nextTokenRects;
  testState.tokenToSlot = nextTokenToSlot;
  testState.slotToToken = nextSlotToToken;

  if (!tokenIdSet.has(testState.draggingTokenId)) {
    testState.draggingTokenId = "";
    testState.draggingTokenReusable = false;
    testState.dragRect = null;
    testState.dragOffsetX = 0;
    testState.dragOffsetY = 0;
    testState.dragOriginSlotId = "";
  } else {
    testState.draggingTokenReusable = isAnswerSheetTokenReusable(
      answerSheet,
      testState.draggingTokenId,
      reusableTokenIdSet
    );
    if (testState.draggingTokenReusable) {
      testState.dragOriginSlotId = "";
    }
    const normalizedDragRect = cloneAnswerSheetRect(testState.dragRect) || null;
    const fallbackDragRect =
      cloneAnswerSheetRect(testState.tokenRects[testState.draggingTokenId]) ||
      getAnswerSheetTokenBaseRect(answerSheet, testState.draggingTokenId);
    testState.dragRect = normalizedDragRect || fallbackDragRect || null;
  }
  if (testState.dragOriginSlotId && !slotIdSet.has(testState.dragOriginSlotId)) {
    testState.dragOriginSlotId = "";
  }
  if (testState.hoveredSlotId && !slotIdSet.has(testState.hoveredSlotId)) {
    testState.hoveredSlotId = "";
  }
  if (!tokenIdSet.has(testState.hoveredTokenId)) {
    testState.hoveredTokenId = "";
  }
  if (!checkboxIdSet.has(testState.hoveredCheckboxId)) {
    testState.hoveredCheckboxId = "";
  }
  testState.checkedCheckboxIds = normalizeInterfaceImageIdArray(testState.checkedCheckboxIds).filter((id) =>
    checkboxIdSet.has(id)
  );
}

function getAnswerSheetAllowedSlotIdsForToken(answerSheet, tokenId) {
  if (!answerSheet || !tokenId) {
    return [];
  }
  const slots = Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  if (!slots.length) {
    return [];
  }
  const slotIdSet = new Set(slots.map((slot) => slot.id));
  const groups = Array.isArray(answerSheet.groups) ? answerSheet.groups : [];
  if (!groups.length) {
    return slots.map((slot) => slot.id);
  }
  const allowedSlotIds = new Set();
  for (const group of groups) {
    if (!Array.isArray(group.tokenIds) || !group.tokenIds.includes(tokenId)) {
      continue;
    }
    for (const slotId of normalizeInterfaceImageIdArray(group.slotIds)) {
      if (slotIdSet.has(slotId)) {
        allowedSlotIds.add(slotId);
      }
    }
  }
  return [...allowedSlotIds];
}

function isAnswerSheetSlotTokenPairReusable(answerSheet, slotId, tokenId) {
  if (!answerSheet || !slotId || !tokenId) {
    return false;
  }
  const groups = Array.isArray(answerSheet.groups) ? answerSheet.groups : [];
  for (const group of groups) {
    if (!group || group.allowTokenReuse !== true) {
      continue;
    }
    if (!Array.isArray(group.slotIds) || !group.slotIds.includes(slotId)) {
      continue;
    }
    if (!Array.isArray(group.tokenIds) || !group.tokenIds.includes(tokenId)) {
      continue;
    }
    return true;
  }
  return false;
}

function getAnswerSheetAllowedSlotIdSetForToken(answerSheet, tokenId) {
  return new Set(getAnswerSheetAllowedSlotIdsForToken(answerSheet, tokenId));
}

function getAnswerSheetReusableTokenIdSet(answerSheet) {
  const reusableTokenIdSet = new Set();
  const groups = Array.isArray(answerSheet && answerSheet.groups) ? answerSheet.groups : [];
  for (const group of groups) {
    if (!group || group.allowTokenReuse !== true) {
      continue;
    }
    for (const tokenId of normalizeInterfaceImageIdArray(group.tokenIds)) {
      reusableTokenIdSet.add(tokenId);
    }
  }
  return reusableTokenIdSet;
}

function isAnswerSheetTokenReusable(answerSheet, tokenId, reusableTokenIdSet = null) {
  if (!answerSheet || !tokenId) {
    return false;
  }
  if (reusableTokenIdSet instanceof Set) {
    return reusableTokenIdSet.has(tokenId);
  }
  return getAnswerSheetReusableTokenIdSet(answerSheet).has(tokenId);
}

function findAnswerSheetTestTokenAtImagePoint(answerSheet, imagePoint) {
  if (!answerSheet || !imagePoint) {
    return null;
  }
  const testState = answerSheetEditor.testState;
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  for (let index = tokens.length - 1; index >= 0; index -= 1) {
    const token = tokens[index];
    const tokenRect = cloneAnswerSheetRect(testState.tokenRects[token.id]) || cloneAnswerSheetRect(token.rect);
    if (isPointInsideAnswerSheetRect(imagePoint, tokenRect)) {
      return token;
    }
  }
  return null;
}

function findAnswerSheetTestCheckboxAtImagePoint(answerSheet, imagePoint) {
  if (!answerSheet || !imagePoint) {
    return null;
  }
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  for (let index = checkboxes.length - 1; index >= 0; index -= 1) {
    const checkbox = checkboxes[index];
    if (isPointInsideAnswerSheetRect(imagePoint, checkbox.rect)) {
      return checkbox;
    }
  }
  return null;
}

function getAnswerSheetCheckboxGroupIdsForCheckbox(answerSheet, checkboxId) {
  if (!answerSheet || !checkboxId) {
    return [];
  }
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  return checkboxGroups
    .filter((group) => Array.isArray(group.checkboxIds) && group.checkboxIds.includes(checkboxId))
    .map((group) => group.id);
}

function isRuntimeAnswerSheetCompletionHoldActive(testState = answerSheetEditor.testState) {
  if (!IS_RUNTIME_MODE || !testState || typeof testState !== "object") {
    return false;
  }
  return Boolean(testState.runtimeCompletionHoldActive) && Number(testState.runtimeCompletionHoldStartedAtMs) > 0;
}

function getRuntimeAnswerSheetCompletionHoldElapsedMs(
  testState = answerSheetEditor.testState,
  nowMs = performance.now()
) {
  if (!isRuntimeAnswerSheetCompletionHoldActive(testState)) {
    return 0;
  }
  const startedAtMs = Number(testState.runtimeCompletionHoldStartedAtMs);
  if (!Number.isFinite(startedAtMs) || startedAtMs <= 0) {
    return 0;
  }
  return Math.max(0, Number(nowMs) - startedAtMs);
}

function isRuntimeAnswerSheetCompletionHoldUiLockActive() {
  return Boolean(
    isRuntimeAnswerSheetCompletionHoldActive(answerSheetEditor.testState) &&
      levelPreviewState.activeSection === "answers" &&
      answerSheetEditor.previewOnly &&
      answerSheetEditor.testMode
  );
}

function getRuntimeAnswerSheetCompletionHoldCinematicProgress(
  testState = answerSheetEditor.testState,
  nowMs = performance.now()
) {
  if (!isRuntimeAnswerSheetCompletionHoldActive(testState)) {
    return 0;
  }
  const elapsedMs = getRuntimeAnswerSheetCompletionHoldElapsedMs(testState, nowMs);
  const durationMs = Math.max(1, Number(ANSWER_SHEET_RUNTIME_COMPLETION_HOLD_CINEMATIC_DURATION_MS) || 1);
  const normalized = clamp(elapsedMs / durationMs, 0, 1);
  return normalized * normalized * (3 - 2 * normalized);
}

function drawAnswerSheetRuntimeCompletionHoldOuterFade(canvasWidth, canvasHeight, focusRect, progress = 0) {
  if (!answerSheetCtx || !focusRect) {
    return;
  }
  const width = Math.max(1, Math.round(Number(canvasWidth) || 1));
  const height = Math.max(1, Math.round(Number(canvasHeight) || 1));
  const focusX = Number(focusRect.x);
  const focusY = Number(focusRect.y);
  const focusWidth = Number(focusRect.width);
  const focusHeight = Number(focusRect.height);
  if (
    !Number.isFinite(focusX) ||
    !Number.isFinite(focusY) ||
    !Number.isFinite(focusWidth) ||
    !Number.isFinite(focusHeight) ||
    focusWidth <= 0 ||
    focusHeight <= 0
  ) {
    return;
  }
  const normalizedProgress = clamp(Number(progress), 0, 1);
  const alpha = clamp(
    normalizedProgress * (Number(ANSWER_SHEET_RUNTIME_COMPLETION_HOLD_OUTER_FADE_MAX_ALPHA) || 1),
    0,
    1
  );
  if (alpha <= 0) {
    return;
  }
  const left = clamp(Math.floor(focusX), 0, width);
  const top = clamp(Math.floor(focusY), 0, height);
  const right = clamp(Math.ceil(focusX + focusWidth), 0, width);
  const bottom = clamp(Math.ceil(focusY + focusHeight), 0, height);
  const centerHeight = Math.max(0, bottom - top);
  const leftWidth = Math.max(0, left);
  const rightWidth = Math.max(0, width - right);
  const topHeight = Math.max(0, top);
  const bottomHeight = Math.max(0, height - bottom);
  answerSheetCtx.save();
  answerSheetCtx.fillStyle = `rgba(0, 0, 0, ${alpha.toFixed(3)})`;
  if (topHeight > 0) {
    answerSheetCtx.fillRect(0, 0, width, topHeight);
  }
  if (bottomHeight > 0) {
    answerSheetCtx.fillRect(0, bottom, width, bottomHeight);
  }
  if (leftWidth > 0 && centerHeight > 0) {
    answerSheetCtx.fillRect(0, top, leftWidth, centerHeight);
  }
  if (rightWidth > 0 && centerHeight > 0) {
    answerSheetCtx.fillRect(right, top, rightWidth, centerHeight);
  }
  answerSheetCtx.restore();
}

function startRuntimeAnswerSheetCompletionHold(runtimeLevelId = "") {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  if (!answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
  }
  const testState = answerSheetEditor.testState;
  const nowMs = performance.now();
  const wasActive = isRuntimeAnswerSheetCompletionHoldActive(testState);
  testState.runtimeCompletionHoldActive = true;
  if (!wasActive || !(Number(testState.runtimeCompletionHoldStartedAtMs) > 0)) {
    testState.runtimeCompletionHoldStartedAtMs = nowMs;
  }
  stopAnswerSheetTestResultsButtonHold(testState);
  stopAnswerSheetTestResultsButtonReleaseReverse(testState);
  testState.hoveredSlotId = "";
  testState.hoveredTokenId = "";
  testState.hoveredCheckboxId = "";
  testState.draggingTokenId = "";
  testState.draggingTokenReusable = false;
  testState.dragRect = null;
  testState.dragOffsetX = 0;
  testState.dragOffsetY = 0;
  testState.dragOriginSlotId = "";
  levelPreviewStageHoveredHotspotId = "";
  levelPreviewStageHoveredThumbEvidenceId = "";
  levelPreviewStageHoveredInventoryItemId = "";
  levelPreviewStageHoveredInventoryInterfaceTabId = "";
  levelPreviewState.hintsButtonPressed = false;
  levelPreviewState.hintOverlayOpen = false;
  levelPreviewState.hintImageIndex = -1;
  levelPreviewState.suppressHintOverlayClick = false;
  if (levelPreviewState.hintNextButtonPressed) {
    levelPreviewState.hintNextButtonPressed = false;
  }
  stopLevelPreviewHintNextButtonHold();
  stopLevelPreviewHintNextButtonReleaseReverse();
  setLevelPreviewStageCursor("default");
  setLevelPreviewStageCursorOverlayPosition(null, false);
  const normalizedLevelId = String(runtimeLevelId || answerSheetEditor.levelId || levelPreviewState.levelId || "");
  if (normalizedLevelId) {
    levelPreviewState.answerSheetTestStateLevelId = normalizedLevelId;
    levelPreviewState.answerSheetTestState = testState;
  }
  queueAnswerSheetCanvasRedraw();
  return !wasActive;
}

function continueRuntimeAnswerSheetAfterCompletionHold() {
  if (!IS_RUNTIME_MODE || !isRuntimeAnswerSheetCompletionHoldActive()) {
    return false;
  }
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  const runtimeLevelId = String(level && level.id ? level.id : answerSheetEditor.levelId || levelPreviewState.levelId || "");
  if (answerSheet) {
    resetAnswerSheetTestState(answerSheet);
  } else {
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
  }
  if (runtimeLevelId) {
    clearRuntimeAnswerSheetProgressForLevel(runtimeLevelId);
    levelPreviewState.answerSheetTestStateLevelId = runtimeLevelId;
    levelPreviewState.answerSheetTestState = answerSheetEditor.testState;
  }
  returnToRuntimeLevelSelectScreen({
    suppressClickDurationMs: 220,
    openMedalsOverlay: true,
  });
  return true;
}

function tryHandleRuntimeAnswerSheetCompletionHoldInput(event) {
  if (!isRuntimeAnswerSheetCompletionHoldActive()) {
    return false;
  }
  const holdElapsedMs = getRuntimeAnswerSheetCompletionHoldElapsedMs();
  if (
    holdElapsedMs < ANSWER_SHEET_RUNTIME_COMPLETION_HOLD_INPUT_DEBOUNCE_MS &&
    event &&
    typeof event.type === "string" &&
    (event.type === "mousedown" ||
      event.type === "pointerdown" ||
      event.type === "mouseup" ||
      event.type === "pointerup" ||
      event.type === "click" ||
      event.type === "keydown")
  ) {
    return false;
  }
  const advanced = continueRuntimeAnswerSheetAfterCompletionHold();
  if (!advanced) {
    return false;
  }
  if (event) {
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
    if (typeof event.stopPropagation === "function") {
      event.stopPropagation();
    }
  }
  return true;
}

function finalizeAnswerSheetTestInteractionProgress(answerSheet, wasAllCorrect) {
  const nowAllCorrect = isAnswerSheetTestFullyCorrect(answerSheet, answerSheetEditor.testState);
  if (!IS_RUNTIME_MODE) {
    return nowAllCorrect;
  }
  const runtimeLevelId = String(answerSheetEditor.levelId || levelPreviewState.levelId || "");
  if (runtimeLevelId) {
    if (!wasAllCorrect && nowAllCorrect) {
      markRuntimeLevelCompleted(runtimeLevelId);
      clearRuntimeAnswerSheetProgressForLevel(runtimeLevelId);
      startRuntimeAnswerSheetCompletionHold(runtimeLevelId);
    } else if (!isRuntimeAnswerSheetCompletionHoldActive()) {
      persistRuntimeAnswerSheetProgressForLevel(runtimeLevelId, answerSheet, answerSheetEditor.testState);
    }
  }
  return nowAllCorrect;
}

function toggleAnswerSheetTestCheckbox(answerSheet, checkboxId) {
  if (!answerSheet || !checkboxId) {
    return false;
  }
  syncAnswerSheetTestState(answerSheet);
  const testState = answerSheetEditor.testState;
  const wasAllCorrect = isAnswerSheetTestFullyCorrect(answerSheet, testState);
  const checkboxIdSet = new Set(
    (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : []).map((checkbox) => checkbox.id)
  );
  if (!checkboxIdSet.has(checkboxId)) {
    return false;
  }
  const checkedIdSet = new Set(normalizeInterfaceImageIdArray(testState.checkedCheckboxIds));
  if (checkedIdSet.has(checkboxId)) {
    checkedIdSet.delete(checkboxId);
    testState.checkedCheckboxIds = [...checkedIdSet];
    playLevelPreviewSoundEffect("checkboxUncheck");
    const nowAllCorrect = finalizeAnswerSheetTestInteractionProgress(answerSheet, wasAllCorrect);
    if (!wasAllCorrect && nowAllCorrect) {
      playLevelPreviewSoundEffect("answerSheetAllCorrect");
    }
    return true;
  }

  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  const linkedGroupIds = new Set(getAnswerSheetCheckboxGroupIdsForCheckbox(answerSheet, checkboxId));
  if (linkedGroupIds.size) {
    for (const group of checkboxGroups) {
      if (!linkedGroupIds.has(group.id)) {
        continue;
      }
      for (const linkedCheckboxId of normalizeInterfaceImageIdArray(group.checkboxIds)) {
        checkedIdSet.delete(linkedCheckboxId);
      }
    }
  }
  checkedIdSet.add(checkboxId);
  testState.checkedCheckboxIds = [...checkedIdSet];
  playLevelPreviewSoundEffect("checkboxClick");
  const nowAllCorrect = finalizeAnswerSheetTestInteractionProgress(answerSheet, wasAllCorrect);
  if (!wasAllCorrect && nowAllCorrect) {
    playLevelPreviewSoundEffect("answerSheetAllCorrect");
  }
  return true;
}

function findAnswerSheetAllowedSlotAtImagePoint(answerSheet, imagePoint, tokenId) {
  if (!answerSheet || !imagePoint || !tokenId) {
    return null;
  }
  const allowedSlotIds = getAnswerSheetAllowedSlotIdSetForToken(answerSheet, tokenId);
  if (!allowedSlotIds.size) {
    return null;
  }
  for (let index = answerSheet.slots.length - 1; index >= 0; index -= 1) {
    const slot = answerSheet.slots[index];
    if (!allowedSlotIds.has(slot.id)) {
      continue;
    }
    if (isPointInsideAnswerSheetRect(imagePoint, slot.rect)) {
      return slot;
    }
  }
  return null;
}

function clampAnswerSheetRectToImageBounds(rect, imageWidth, imageHeight) {
  const normalizedRect = normalizeAnswerSheetRect(rect);
  if (!normalizedRect) {
    return null;
  }
  const boundedWidth = clamp(normalizedRect.width, 1, Math.max(1, imageWidth));
  const boundedHeight = clamp(normalizedRect.height, 1, Math.max(1, imageHeight));
  const maxX = Math.max(0, imageWidth - boundedWidth);
  const maxY = Math.max(0, imageHeight - boundedHeight);
  const clampedRect = {
    x: clamp(normalizedRect.x, 0, maxX),
    y: clamp(normalizedRect.y, 0, maxY),
    width: boundedWidth,
    height: boundedHeight,
  };
  return normalizeAnswerSheetRect(clampedRect);
}

function beginAnswerSheetTestTokenDrag(answerSheet, imagePoint) {
  if (!answerSheet || !imagePoint) {
    return false;
  }
  syncAnswerSheetTestState(answerSheet);
  const token = findAnswerSheetTestTokenAtImagePoint(answerSheet, imagePoint);
  if (!token) {
    return false;
  }
  const testState = answerSheetEditor.testState;
  const tokenRect = cloneAnswerSheetRect(testState.tokenRects[token.id]) || cloneAnswerSheetRect(token.rect);
  if (!tokenRect) {
    return false;
  }
  const tokenReusable = isAnswerSheetTokenReusable(answerSheet, token.id);
  testState.draggingTokenId = token.id;
  testState.draggingTokenReusable = tokenReusable;
  testState.dragRect = cloneAnswerSheetRect(tokenRect);
  testState.dragOffsetX = imagePoint.x - tokenRect.x;
  testState.dragOffsetY = imagePoint.y - tokenRect.y;
  if (tokenReusable) {
    testState.dragOriginSlotId = "";
  } else {
    testState.dragOriginSlotId = testState.tokenToSlot[token.id] || "";
    if (testState.dragOriginSlotId && testState.slotToToken[testState.dragOriginSlotId] === token.id) {
      delete testState.slotToToken[testState.dragOriginSlotId];
    }
    delete testState.tokenToSlot[token.id];
  }
  testState.hoveredSlotId = "";
  testState.hoveredTokenId = "";
  testState.hoveredCheckboxId = "";
  playLevelPreviewSoundEffect("tokenPickup");
  return true;
}

function moveAnswerSheetTestTokenDrag(answerSheet, imagePoint) {
  if (!answerSheet || !imagePoint) {
    return false;
  }
  const testState = answerSheetEditor.testState;
  const tokenId = testState.draggingTokenId;
  if (!tokenId) {
    return false;
  }
  const tokenReusable = Boolean(testState.draggingTokenReusable);
  const currentRect =
    cloneAnswerSheetRect(testState.dragRect) ||
    cloneAnswerSheetRect(testState.tokenRects[tokenId]) ||
    getAnswerSheetTokenBaseRect(answerSheet, tokenId);
  if (!currentRect) {
    return false;
  }
  const viewport = answerSheetEditor.viewport;
  const imageWidth = viewport ? viewport.imageWidth : answerSheet.width;
  const imageHeight = viewport ? viewport.imageHeight : answerSheet.height;
  const targetRect = clampAnswerSheetRectToImageBounds(
    {
      x: imagePoint.x - testState.dragOffsetX,
      y: imagePoint.y - testState.dragOffsetY,
      width: currentRect.width,
      height: currentRect.height,
    },
    imageWidth,
    imageHeight
  );
  if (!targetRect) {
    return false;
  }
  testState.dragRect = targetRect;
  if (!testState.draggingTokenReusable) {
    testState.tokenRects[tokenId] = targetRect;
  }
  const probePoint = {
    x: targetRect.x + targetRect.width / 2,
    y: targetRect.y + targetRect.height / 2,
  };
  const hoveredSlot = findAnswerSheetAllowedSlotAtImagePoint(answerSheet, probePoint, tokenId);
  testState.hoveredSlotId = hoveredSlot ? hoveredSlot.id : "";
  return true;
}

function returnAnswerSheetTestTokenToOrigin(answerSheet, tokenId) {
  const testState = answerSheetEditor.testState;
  if (isAnswerSheetTokenReusable(answerSheet, tokenId)) {
    const tokenBaseRect = getAnswerSheetTokenBaseRect(answerSheet, tokenId);
    if (tokenBaseRect) {
      testState.tokenRects[tokenId] = tokenBaseRect;
      testState.dragRect = cloneAnswerSheetRect(tokenBaseRect);
    }
    delete testState.tokenToSlot[tokenId];
    return;
  }
  const originSlotId = testState.dragOriginSlotId;
  if (originSlotId) {
    const originSlot = getAnswerSheetSlotById(answerSheet, originSlotId);
    const originRect = originSlot ? cloneAnswerSheetRect(originSlot.rect) : null;
    if (originSlot && originRect) {
      const displacedTokenId = testState.slotToToken[originSlot.id];
      if (displacedTokenId && displacedTokenId !== tokenId) {
        delete testState.tokenToSlot[displacedTokenId];
        const displacedBaseRect = getAnswerSheetTokenBaseRect(answerSheet, displacedTokenId);
        if (displacedBaseRect) {
          testState.tokenRects[displacedTokenId] = displacedBaseRect;
        }
      }
      testState.slotToToken[originSlot.id] = tokenId;
      testState.tokenToSlot[tokenId] = originSlot.id;
      testState.tokenRects[tokenId] = originRect;
      return;
    }
  }
  const tokenBaseRect = getAnswerSheetTokenBaseRect(answerSheet, tokenId);
  if (tokenBaseRect) {
    testState.tokenRects[tokenId] = tokenBaseRect;
    testState.dragRect = cloneAnswerSheetRect(tokenBaseRect);
  }
  delete testState.tokenToSlot[tokenId];
}

function endAnswerSheetTestTokenDrag(answerSheet, imagePoint) {
  if (!answerSheet) {
    return false;
  }
  syncAnswerSheetTestState(answerSheet);
  const testState = answerSheetEditor.testState;
  const wasAllCorrect = isAnswerSheetTestFullyCorrect(answerSheet, testState);
  const tokenId = testState.draggingTokenId;
  if (!tokenId) {
    return false;
  }
  const tokenReusable = Boolean(testState.draggingTokenReusable);

  let probePoint = imagePoint;
  if (!probePoint) {
    const tokenRect = cloneAnswerSheetRect(testState.dragRect) || cloneAnswerSheetRect(testState.tokenRects[tokenId]);
    if (tokenRect) {
      probePoint = {
        x: tokenRect.x + tokenRect.width / 2,
        y: tokenRect.y + tokenRect.height / 2,
      };
    }
  }
  let targetSlot = null;
  if (testState.hoveredSlotId) {
    const allowedSlotIds = getAnswerSheetAllowedSlotIdSetForToken(answerSheet, tokenId);
    const highlightedSlot = getAnswerSheetSlotById(answerSheet, testState.hoveredSlotId);
    if (highlightedSlot && (!allowedSlotIds.size || allowedSlotIds.has(highlightedSlot.id))) {
      targetSlot = highlightedSlot;
    }
  }
  if (!targetSlot) {
    targetSlot = probePoint ? findAnswerSheetAllowedSlotAtImagePoint(answerSheet, probePoint, tokenId) : null;
  }

  if (targetSlot) {
    const slotRect = cloneAnswerSheetRect(targetSlot.rect);
    const displacedTokenId = testState.slotToToken[targetSlot.id];
    if (displacedTokenId && displacedTokenId !== tokenId) {
      if (!isAnswerSheetTokenReusable(answerSheet, displacedTokenId)) {
        delete testState.tokenToSlot[displacedTokenId];
      }
      const displacedBaseRect = getAnswerSheetTokenBaseRect(answerSheet, displacedTokenId);
      if (displacedBaseRect) {
        testState.tokenRects[displacedTokenId] = displacedBaseRect;
      }
    }
    if (slotRect && !tokenReusable) {
      testState.tokenRects[tokenId] = slotRect;
    }
    testState.slotToToken[targetSlot.id] = tokenId;
    if (tokenReusable) {
      const tokenBaseRect = getAnswerSheetTokenBaseRect(answerSheet, tokenId);
      if (tokenBaseRect) {
        testState.tokenRects[tokenId] = tokenBaseRect;
      }
    } else {
      testState.tokenToSlot[tokenId] = targetSlot.id;
    }
    playLevelPreviewSoundEffect("tokenSlotPlace");
  } else {
    if (tokenReusable) {
      const tokenBaseRect = getAnswerSheetTokenBaseRect(answerSheet, tokenId);
      if (tokenBaseRect) {
        testState.tokenRects[tokenId] = tokenBaseRect;
      }
    } else {
      returnAnswerSheetTestTokenToOrigin(answerSheet, tokenId);
    }
  }

  testState.draggingTokenId = "";
  testState.draggingTokenReusable = false;
  testState.dragRect = null;
  testState.dragOffsetX = 0;
  testState.dragOffsetY = 0;
  testState.dragOriginSlotId = "";
  testState.hoveredSlotId = "";
  const nowAllCorrect = finalizeAnswerSheetTestInteractionProgress(answerSheet, wasAllCorrect);
  if (!wasAllCorrect && nowAllCorrect) {
    playLevelPreviewSoundEffect("answerSheetAllCorrect");
  }
  return true;
}

function getAnswerSheetTestResultsButtonHoldProgress(testState = answerSheetEditor.testState, nowMs = performance.now()) {
  if (!testState || typeof testState !== "object" || !testState.resultsButtonHoldActive) {
    return 0;
  }
  const startedAtMs = Number(testState.resultsButtonHoldStartedAtMs);
  if (!Number.isFinite(startedAtMs) || startedAtMs <= 0) {
    return 0;
  }
  const elapsedMs = Math.max(0, Number(nowMs) - startedAtMs);
  return clamp(elapsedMs / ANSWER_SHEET_RESULTS_BUTTON_HOLD_DURATION_MS, 0, 1);
}

function getAnswerSheetTestResultsButtonReleaseReverseProgress(
  testState = answerSheetEditor.testState,
  nowMs = performance.now()
) {
  if (!testState || typeof testState !== "object" || !testState.resultsButtonReleaseReverseActive) {
    return 0;
  }
  const startedAtMs = Number(testState.resultsButtonReleaseReverseStartedAtMs);
  const startProgress = clamp(Number(testState.resultsButtonReleaseReverseStartProgress), 0, 1);
  if (!Number.isFinite(startedAtMs) || startedAtMs <= 0 || startProgress <= 0) {
    return 0;
  }
  const elapsedMs = Math.max(0, Number(nowMs) - startedAtMs);
  return clamp(startProgress - elapsedMs / ANSWER_SHEET_RESULTS_BUTTON_HOLD_DURATION_MS, 0, 1);
}

function stopAnswerSheetTestResultsButtonReleaseReverse(testState = answerSheetEditor.testState) {
  if (!testState || typeof testState !== "object") {
    return false;
  }
  const changed =
    Boolean(testState.resultsButtonReleaseReverseActive) ||
    Number(testState.resultsButtonReleaseReverseStartedAtMs) > 0 ||
    Number(testState.resultsButtonReleaseReverseStartProgress) > 0;
  testState.resultsButtonReleaseReverseActive = false;
  testState.resultsButtonReleaseReverseStartedAtMs = 0;
  testState.resultsButtonReleaseReverseStartProgress = 0;
  return changed;
}

function getAnswerSheetTestResultsButtonVisualProgress(testState = answerSheetEditor.testState, nowMs = performance.now()) {
  if (!testState || typeof testState !== "object") {
    return 0;
  }
  if (testState.resultsButtonHoldActive) {
    return getAnswerSheetTestResultsButtonHoldProgress(testState, nowMs);
  }
  const reverseProgress = getAnswerSheetTestResultsButtonReleaseReverseProgress(testState, nowMs);
  if (testState.resultsButtonReleaseReverseActive && reverseProgress <= 0) {
    stopAnswerSheetTestResultsButtonReleaseReverse(testState);
  }
  return reverseProgress;
}

function startAnswerSheetTestResultsButtonHold(testState = answerSheetEditor.testState) {
  if (!testState || typeof testState !== "object") {
    return false;
  }
  const nowMs = performance.now();
  const visualProgress = getAnswerSheetTestResultsButtonVisualProgress(testState, nowMs);
  stopAnswerSheetTestResultsButtonReleaseReverse(testState);
  testState.resultsButtonHoldActive = true;
  testState.resultsButtonHoldStartedAtMs =
    nowMs - clamp(visualProgress, 0, 1) * ANSWER_SHEET_RESULTS_BUTTON_HOLD_DURATION_MS;
  return true;
}

function stopAnswerSheetTestResultsButtonHold(testState = answerSheetEditor.testState) {
  if (!testState || typeof testState !== "object") {
    return false;
  }
  const changed = Boolean(testState.resultsButtonHoldActive) || Number(testState.resultsButtonHoldStartedAtMs) > 0;
  testState.resultsButtonHoldActive = false;
  testState.resultsButtonHoldStartedAtMs = 0;
  return changed;
}

function startAnswerSheetTestResultsButtonReleaseReverse(
  testState = answerSheetEditor.testState,
  startProgress = getAnswerSheetTestResultsButtonVisualProgress(testState)
) {
  if (!testState || typeof testState !== "object") {
    return false;
  }
  const normalizedStartProgress = clamp(Number(startProgress), 0, 1);
  stopAnswerSheetTestResultsButtonHold(testState);
  if (normalizedStartProgress <= 0) {
    return stopAnswerSheetTestResultsButtonReleaseReverse(testState);
  }
  testState.resultsButtonReleaseReverseActive = true;
  testState.resultsButtonReleaseReverseStartedAtMs = performance.now();
  testState.resultsButtonReleaseReverseStartProgress = normalizedStartProgress;
  return true;
}

function getAnswerSheetTestResultsButtonFrameEntries() {
  return {
    idleEntry: getSettingsGuiAssetImageBySlot("checkAnswersFillIdleFrames"),
    pressedEntry: getSettingsGuiAssetImageBySlot("checkAnswersFillPressedFrames"),
  };
}

function preloadAnswerSheetTestResultsButtonFrames(testState = answerSheetEditor.testState) {
  if (!testState || typeof testState !== "object") {
    return;
  }
  const { idleEntry, pressedEntry } = getAnswerSheetTestResultsButtonFrameEntries();
  const idleSources = getGuiImageFrameSources(idleEntry);
  const pressedSources = getGuiImageFrameSources(pressedEntry);
  const preloadKey = [
    idleEntry && idleEntry.id ? idleEntry.id : "",
    idleSources.length,
    pressedEntry && pressedEntry.id ? pressedEntry.id : "",
    pressedSources.length,
  ].join("|");
  if (testState.resultsButtonPreloadKey === preloadKey) {
    return;
  }
  testState.resultsButtonPreloadKey = preloadKey;
  testState.resultsButtonLastFrameSource = "";
  const uniqueSources = [];
  const seenSources = new Set();
  [...idleSources, ...pressedSources].forEach((source) => {
    const normalizedSource = String(source || "").trim();
    if (!normalizedSource || seenSources.has(normalizedSource)) {
      return;
    }
    seenSources.add(normalizedSource);
    uniqueSources.push(normalizedSource);
  });
  let redrawCallbackCount = 0;
  uniqueSources.forEach((source) => {
    if (redrawCallbackCount < 2) {
      redrawCallbackCount += 1;
      getOrLoadAnswerSheetImageSource(source, () => {
        queueAnswerSheetCanvasRedraw();
      });
    } else {
      getOrLoadAnswerSheetImageSource(source);
    }
  });
}

function getAnswerSheetTestResultsButtonBitmapImage(testState = answerSheetEditor.testState) {
  preloadAnswerSheetTestResultsButtonFrames(testState);
  const usePressedSequence = Boolean(testState && testState.resultsButtonHoldActive);
  const visualProgress = getAnswerSheetTestResultsButtonVisualProgress(testState);
  const { idleEntry, pressedEntry } = getAnswerSheetTestResultsButtonFrameEntries();
  const preferredEntry = usePressedSequence ? pressedEntry : idleEntry;
  const fallbackEntry = usePressedSequence ? idleEntry : pressedEntry;
  const frameProgress = visualProgress;
  const candidateSources = [];
  candidateSources.push(...getGuiImageFrameSourcesByProgressPreference(preferredEntry, frameProgress));
  candidateSources.push(...getGuiImageFrameSourcesByProgressPreference(fallbackEntry, frameProgress));
  if (testState && testState.resultsButtonLastFrameSource) {
    candidateSources.push(String(testState.resultsButtonLastFrameSource));
  }
  if (!candidateSources.length) {
    return null;
  }
  const seenCandidateSources = new Set();
  for (const source of candidateSources) {
    const normalizedSource = String(source || "").trim();
    if (!normalizedSource || seenCandidateSources.has(normalizedSource)) {
      continue;
    }
    seenCandidateSources.add(normalizedSource);
    const bitmapImage = getOrLoadAnswerSheetImageSource(normalizedSource);
    if (bitmapImage && bitmapImage.naturalWidth > 0 && bitmapImage.naturalHeight > 0) {
      if (testState && typeof testState === "object") {
        testState.resultsButtonLastFrameSource = normalizedSource;
      }
      return bitmapImage;
    }
  }
  return null;
}

function hasAnswerSheetTestResultsButtonBitmapAssets() {
  const { idleEntry, pressedEntry } = getAnswerSheetTestResultsButtonFrameEntries();
  return getGuiImageFrameCount(idleEntry) > 0 || getGuiImageFrameCount(pressedEntry) > 0;
}

function getAnswerSheetTestResultsButtonImageRect() {
  const viewport = answerSheetEditor.viewport;
  if (!viewport) {
    return null;
  }
  const testState =
    answerSheetEditor.testState && typeof answerSheetEditor.testState === "object"
      ? answerSheetEditor.testState
      : createAnswerSheetEditorTestState();
  const label = testState.showResults ? "Hide Results" : "Check Answers";
  const safeImageWidth = Math.max(1, Number(viewport.imageWidth) || 1);
  const safeImageHeight = Math.max(1, Number(viewport.imageHeight) || 1);
  const canonicalScale = Math.max(
    0.0001,
    Math.min(safeImageWidth / LEVEL_PREVIEW_GAME_NATIVE_WIDTH, safeImageHeight / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT)
  );
  const requestedWidth = Math.max(1, Math.round(ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_WIDTH * canonicalScale));
  const requestedHeight = Math.max(1, Math.round(ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_HEIGHT * canonicalScale));
  const margin = Math.max(1, Math.round(ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_MARGIN * canonicalScale));
  const maxWidth = Math.max(1, safeImageWidth - 2);
  const maxHeight = Math.max(1, safeImageHeight - 2);
  const width = clamp(requestedWidth, 1, maxWidth);
  const height = clamp(requestedHeight, 1, maxHeight);
  const x = clamp(safeImageWidth - width - margin, 0, Math.max(0, safeImageWidth - width));
  const y = clamp(safeImageHeight - height - margin, 0, Math.max(0, safeImageHeight - height));
  return { x, y, width, height, label };
}

function getAnswerSheetTestResultsButtonRect() {
  const imageRect = getAnswerSheetTestResultsButtonImageRect();
  if (!imageRect) {
    return null;
  }
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return null;
  }
  const label = String(imageRect.label || "");
  const x = Number(canvasRect.x);
  const y = Number(canvasRect.y);
  const width = Number(canvasRect.width);
  const height = Number(canvasRect.height);
  return { x, y, width, height, label };
}

function drawAnswerSheetTestResultsButton() {
  if (!answerSheetEditor.testMode) {
    return;
  }
  if (!answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
  }
  const testState = answerSheetEditor.testState;
  const shouldShowEditorResultsButton = !answerSheetEditor.previewOnly && !IS_RUNTIME_MODE;
  if (!shouldShowEditorResultsButton) {
    testState.showResults = false;
    testState.resultsButtonRect = null;
    stopAnswerSheetTestResultsButtonHold(testState);
    stopAnswerSheetTestResultsButtonReleaseReverse(testState);
    return;
  }
  const buttonRect = getAnswerSheetTestResultsButtonRect();
  if (!buttonRect) {
    testState.resultsButtonRect = null;
    stopAnswerSheetTestResultsButtonHold(testState);
    stopAnswerSheetTestResultsButtonReleaseReverse(testState);
    return;
  }
  testState.resultsButtonRect = {
    x: buttonRect.x,
    y: buttonRect.y,
    width: buttonRect.width,
    height: buttonRect.height,
  };
  stopAnswerSheetTestResultsButtonHold(testState);
  stopAnswerSheetTestResultsButtonReleaseReverse(testState);
  answerSheetCtx.save();
  answerSheetCtx.fillStyle = "rgba(12, 16, 20, 0.9)";
  answerSheetCtx.strokeStyle = testState.showResults ? ANSWER_SHEET_TEST_RESULT_CORRECT_COLOR : "rgba(223, 232, 238, 0.94)";
  answerSheetCtx.lineWidth = 1.6;
  answerSheetCtx.shadowColor = "rgba(0, 0, 0, 0.45)";
  answerSheetCtx.shadowBlur = 6;
  answerSheetCtx.shadowOffsetX = 0;
  answerSheetCtx.shadowOffsetY = 1;
  answerSheetCtx.fillRect(buttonRect.x, buttonRect.y, buttonRect.width, buttonRect.height);
  answerSheetCtx.strokeRect(buttonRect.x, buttonRect.y, buttonRect.width, buttonRect.height);
  answerSheetCtx.shadowColor = "rgba(0, 0, 0, 0)";
  answerSheetCtx.shadowBlur = 0;
  answerSheetCtx.shadowOffsetX = 0;
  answerSheetCtx.shadowOffsetY = 0;
  answerSheetCtx.font = '600 12px "Space Grotesk", sans-serif';
  answerSheetCtx.textAlign = "center";
  answerSheetCtx.textBaseline = "middle";
  answerSheetCtx.fillStyle = "#f4fbff";
  answerSheetCtx.fillText(buttonRect.label, buttonRect.x + buttonRect.width / 2, buttonRect.y + buttonRect.height / 2 + 0.5);
  answerSheetCtx.restore();
}

function isPointInsideAnswerSheetTestResultsButton(canvasPoint) {
  if (!canvasPoint || !answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
    return false;
  }
  const rect = answerSheetEditor.testState.resultsButtonRect;
  if (
    !rect ||
    !Number.isFinite(Number(rect.x)) ||
    !Number.isFinite(Number(rect.y)) ||
    !Number.isFinite(Number(rect.width)) ||
    !Number.isFinite(Number(rect.height))
  ) {
    return false;
  }
  return (
    canvasPoint.x >= rect.x &&
    canvasPoint.x <= rect.x + rect.width &&
    canvasPoint.y >= rect.y &&
    canvasPoint.y <= rect.y + rect.height
  );
}

function isAnswerSheetTestFullyCorrect(answerSheet, testState = answerSheetEditor.testState) {
  if (!answerSheet || !testState || typeof testState !== "object") {
    return false;
  }
  const slots = Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  const slotToToken = testState.slotToToken && typeof testState.slotToToken === "object" ? testState.slotToToken : {};
  const tokenIdSet = new Set(tokens.map((token) => token.id));
  let requiredCount = 0;
  for (const slot of slots) {
    const correctTokenId = String(slot && slot.correctTokenId ? slot.correctTokenId : "");
    if (!correctTokenId || !tokenIdSet.has(correctTokenId)) {
      continue;
    }
    requiredCount += 1;
    const selectedTokenId = String(slotToToken[slot.id] || "");
    if (selectedTokenId !== correctTokenId) {
      return false;
    }
  }

  const checkedCheckboxIdSet = new Set(normalizeInterfaceImageIdArray(testState.checkedCheckboxIds));
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  for (const group of checkboxGroups) {
    const checkboxIds = normalizeInterfaceImageIdArray(group && group.checkboxIds);
    if (!checkboxIds.length) {
      continue;
    }
    const checkboxIdSet = new Set(checkboxIds);
    const correctCheckboxId = String(group && group.correctCheckboxId ? group.correctCheckboxId : "");
    if (!correctCheckboxId || !checkboxIdSet.has(correctCheckboxId)) {
      continue;
    }
    requiredCount += 1;
    const selectedCheckboxId = checkboxIds.find((checkboxId) => checkedCheckboxIdSet.has(checkboxId)) || "";
    if (selectedCheckboxId !== correctCheckboxId) {
      return false;
    }
  }
  return requiredCount > 0;
}

function getAnswerSheetTestResultStatusMaps(answerSheet) {
  const slotStatusById = {};
  const checkboxStatusById = {};
  if (!answerSheet || !answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
    return { slotStatusById, checkboxStatusById };
  }
  const testState = answerSheetEditor.testState;
  const slots = Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  const tokenIdSet = new Set(tokens.map((token) => token.id));
  const slotToToken = testState.slotToToken && typeof testState.slotToToken === "object" ? testState.slotToToken : {};
  for (const slot of slots) {
    const correctTokenId = String(slot && slot.correctTokenId ? slot.correctTokenId : "");
    if (!correctTokenId || !tokenIdSet.has(correctTokenId)) {
      continue;
    }
    const selectedTokenId = String(slotToToken[slot.id] || "");
    if (!selectedTokenId || !tokenIdSet.has(selectedTokenId)) {
      continue;
    }
    slotStatusById[slot.id] = selectedTokenId === correctTokenId ? "correct" : "wrong";
  }

  const checkedCheckboxIdSet = new Set(normalizeInterfaceImageIdArray(testState.checkedCheckboxIds));
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  for (const group of checkboxGroups) {
    const checkboxIds = normalizeInterfaceImageIdArray(group && group.checkboxIds);
    if (!checkboxIds.length) {
      continue;
    }
    const checkboxIdSet = new Set(checkboxIds);
    const correctCheckboxId = String(group && group.correctCheckboxId ? group.correctCheckboxId : "");
    if (!correctCheckboxId || !checkboxIdSet.has(correctCheckboxId)) {
      continue;
    }
    const selectedCheckboxId = checkboxIds.find((checkboxId) => checkedCheckboxIdSet.has(checkboxId)) || "";
    if (selectedCheckboxId && selectedCheckboxId === correctCheckboxId) {
      checkboxStatusById[correctCheckboxId] = "correct";
    } else if (selectedCheckboxId && selectedCheckboxId !== correctCheckboxId) {
      checkboxStatusById[selectedCheckboxId] = "wrong";
    }
  }
  return { slotStatusById, checkboxStatusById };
}

function getAnswerSheetTestResultColorForStatus(status) {
  if (status === "correct") {
    return ANSWER_SHEET_TEST_RESULT_CORRECT_COLOR;
  }
  if (status === "wrong") {
    return ANSWER_SHEET_TEST_RESULT_WRONG_COLOR;
  }
  return "";
}

function drawAnswerSheetTestResultOutlineAtImageRect(imageRect, color, options = {}) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return;
  }
  const useInsetRect = options.useInsetRect !== false;
  const baseLineWidth = Number.isFinite(Number(options.lineWidth)) ? Number(options.lineWidth) : 2.4;
  const lineWidth = scaleAnswerSheetCanvasValue(baseLineWidth, { min: 0.35 });
  const outlineRect = useInsetRect
    ? getAnswerSheetTestOutlineRectFromCanvasRect(canvasRect, { lineWidth }) || canvasRect
    : canvasRect;
  const chamfer = options.chamfer === true;
  answerSheetCtx.save();
  answerSheetCtx.strokeStyle = color;
  answerSheetCtx.lineWidth = lineWidth;
  if (chamfer) {
    const chamferSize = getAnswerSheetTestChamferSizeForRect(outlineRect);
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.stroke();
    }
  } else {
    answerSheetCtx.strokeRect(outlineRect.x, outlineRect.y, outlineRect.width, outlineRect.height);
  }
  answerSheetCtx.restore();
}

function drawAnswerSheetTestResultHighlights(answerSheet) {
  const { slotStatusById, checkboxStatusById } = getAnswerSheetTestResultStatusMaps(answerSheet);
  const slots = Array.isArray(answerSheet && answerSheet.slots) ? answerSheet.slots : [];
  const checkboxes = Array.isArray(answerSheet && answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  for (const slot of slots) {
    const status = slotStatusById[slot.id];
    if (!status) {
      continue;
    }
    drawAnswerSheetTestResultOutlineAtImageRect(
      slot.rect,
      status === "correct" ? ANSWER_SHEET_TEST_RESULT_CORRECT_COLOR : ANSWER_SHEET_TEST_RESULT_WRONG_COLOR,
      { chamfer: true, useInsetRect: true, lineWidth: 2.4 }
    );
  }
  for (const checkbox of checkboxes) {
    const status = checkboxStatusById[checkbox.id];
    if (!status) {
      continue;
    }
    drawAnswerSheetTestResultOutlineAtImageRect(
      checkbox.rect,
      status === "correct" ? ANSWER_SHEET_TEST_RESULT_CORRECT_COLOR : ANSWER_SHEET_TEST_RESULT_WRONG_COLOR,
      { chamfer: false, useInsetRect: false, lineWidth: 2.4 }
    );
  }
}

function traceAnswerSheetTestOutlinePath(outlineRect, options = {}) {
  if (!outlineRect) {
    return false;
  }
  if (options && options.chamfer) {
    const providedChamfer = Number(options.chamferSize);
    const chamferSize = Number.isFinite(providedChamfer)
      ? Math.max(0, providedChamfer)
      : getAnswerSheetTestChamferSizeForRect(outlineRect);
    return traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize);
  }
  answerSheetCtx.beginPath();
  answerSheetCtx.rect(outlineRect.x, outlineRect.y, outlineRect.width, outlineRect.height);
  return true;
}

function drawAnswerSheetRuntimeCompletionNeonRacewayOutline(outlineRect, options = {}) {
  if (!outlineRect || !Number.isFinite(outlineRect.width) || !Number.isFinite(outlineRect.height)) {
    return;
  }
  const elapsedMs = Math.max(0, Number(options && options.elapsedMs) || 0);
  const lineWidth = Math.max(
    0.25,
    Number(options && options.lineWidth) || scaleAnswerSheetCanvasValue(1.45, { min: 0.42 })
  );
  const traceOptions = {
    chamfer: Boolean(options && options.chamfer),
    chamferSize: Number(options && options.chamferSize),
  };
  const baseColor =
    options && typeof options.baseColor === "string" && options.baseColor.trim()
      ? normalizeAnswerSheetTextColor(options.baseColor)
      : "";
  const pulsePhase =
    ((elapsedMs % ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_PULSE_PERIOD_MS) /
      ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_PULSE_PERIOD_MS) *
    Math.PI *
    2;
  const pulse = 0.5 + Math.sin(pulsePhase) * 0.5;
  const primaryDashLength = Math.max(
    1,
    scaleAnswerSheetCanvasValue(2.35 + pulse * 0.38, { min: 0.95 })
  );
  const primaryGapLength = Math.max(
    1,
    scaleAnswerSheetCanvasValue(0.84 + pulse * 0.22, { min: 0.65 })
  );
  const secondaryDashLength = Math.max(
    1,
    scaleAnswerSheetCanvasValue(1.42 + pulse * 0.24, { min: 0.72 })
  );
  const secondaryGapLength = Math.max(
    1,
    scaleAnswerSheetCanvasValue(1.22 + pulse * 0.3, { min: 0.8 })
  );
  const sparkDashLength = Math.max(
    1,
    scaleAnswerSheetCanvasValue(0.46 + pulse * 0.12, { min: 0.3 })
  );
  const sparkGapLength = Math.max(
    1,
    scaleAnswerSheetCanvasValue(2.3 + pulse * 0.62, { min: 1.25 })
  );
  const primaryTravel = primaryDashLength + primaryGapLength;
  const secondaryTravel = secondaryDashLength + secondaryGapLength;
  const sparkTravel = sparkDashLength + sparkGapLength;
  const primaryOffset =
    -((elapsedMs / ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_PRIMARY_LAP_MS) * primaryTravel * 8.4);
  const secondaryOffset =
    (elapsedMs / ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_SECONDARY_LAP_MS) * secondaryTravel * 7.2;
  const sparkOffset =
    -((elapsedMs / ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_SPARK_LAP_MS) * sparkTravel * 10.9);
  const neonTrackColor = "rgba(3, 10, 24, 0.94)";
  const neonLaneAColor = "rgba(0, 255, 244, 0.98)";
  const neonLaneBColor = "rgba(255, 70, 197, 0.96)";
  const neonSparkColor = "rgba(255, 241, 116, 0.98)";
  const neonCoreColor = "rgba(233, 255, 255, 0.98)";
  const accentAuraColor = baseColor || "rgba(73, 255, 225, 0.98)";

  answerSheetCtx.save();
  answerSheetCtx.setLineDash([]);
  answerSheetCtx.lineCap = "round";
  answerSheetCtx.lineJoin = "round";
  answerSheetCtx.miterLimit = 2;
  answerSheetCtx.globalCompositeOperation = "lighter";
  answerSheetCtx.setLineDash([
    Math.max(1, primaryDashLength * 1.34),
    Math.max(1, primaryGapLength * 1.18),
  ]);
  answerSheetCtx.lineDashOffset = primaryOffset * 0.82;
  answerSheetCtx.globalAlpha = 0.36 + pulse * 0.26;
  answerSheetCtx.strokeStyle = accentAuraColor;
  answerSheetCtx.lineWidth = lineWidth * (2.45 + pulse * 0.48);
  answerSheetCtx.shadowColor = accentAuraColor;
  answerSheetCtx.shadowBlur = scaleAnswerSheetCanvasValue(
    ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_GLOW_BLUR_UNITS + pulse * 4.4,
    { min: 2.2 }
  );
  answerSheetCtx.shadowOffsetX = 0;
  answerSheetCtx.shadowOffsetY = 0;
  if (traceAnswerSheetTestOutlinePath(outlineRect, traceOptions)) {
    answerSheetCtx.stroke();
  }

  answerSheetCtx.shadowColor = "rgba(0, 0, 0, 0)";
  answerSheetCtx.shadowBlur = 0;
  answerSheetCtx.shadowOffsetX = 0;
  answerSheetCtx.shadowOffsetY = 0;

  answerSheetCtx.globalCompositeOperation = "source-over";
  answerSheetCtx.setLineDash([
    Math.max(1, primaryDashLength * 1.08),
    Math.max(1, primaryGapLength * 1.05),
  ]);
  answerSheetCtx.lineDashOffset = primaryOffset * 0.95;
  answerSheetCtx.globalAlpha = 0.5 + pulse * 0.28;
  answerSheetCtx.lineWidth = lineWidth * (2.1 + pulse * 0.32);
  answerSheetCtx.strokeStyle = neonTrackColor;
  if (traceAnswerSheetTestOutlinePath(outlineRect, traceOptions)) {
    answerSheetCtx.stroke();
  }

  answerSheetCtx.globalCompositeOperation = "lighter";
  answerSheetCtx.setLineDash([primaryDashLength, primaryGapLength]);
  answerSheetCtx.lineDashOffset = primaryOffset;
  answerSheetCtx.globalAlpha = 0.98;
  answerSheetCtx.lineWidth = lineWidth * (1.52 + pulse * 0.16);
  answerSheetCtx.strokeStyle = neonLaneAColor;
  answerSheetCtx.shadowColor = neonLaneAColor;
  answerSheetCtx.shadowBlur = scaleAnswerSheetCanvasValue(
    ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_GLOW_BLUR_UNITS * (0.85 + pulse * 0.25),
    { min: 2 }
  );
  if (traceAnswerSheetTestOutlinePath(outlineRect, traceOptions)) {
    answerSheetCtx.stroke();
  }

  answerSheetCtx.setLineDash([secondaryDashLength, secondaryGapLength]);
  answerSheetCtx.lineDashOffset = secondaryOffset;
  answerSheetCtx.globalAlpha = 0.96;
  answerSheetCtx.lineWidth = lineWidth * (1.17 + pulse * 0.15);
  answerSheetCtx.strokeStyle = neonLaneBColor;
  answerSheetCtx.shadowColor = neonLaneBColor;
  answerSheetCtx.shadowBlur = scaleAnswerSheetCanvasValue(
    ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_GLOW_BLUR_UNITS * (0.7 + pulse * 0.2),
    { min: 1.6 }
  );
  if (traceAnswerSheetTestOutlinePath(outlineRect, traceOptions)) {
    answerSheetCtx.stroke();
  }

  answerSheetCtx.setLineDash([sparkDashLength, sparkGapLength]);
  answerSheetCtx.lineDashOffset = sparkOffset;
  answerSheetCtx.globalAlpha = 0.98;
  answerSheetCtx.lineWidth = lineWidth * (0.82 + pulse * 0.12);
  answerSheetCtx.strokeStyle = neonSparkColor;
  answerSheetCtx.shadowColor = neonSparkColor;
  answerSheetCtx.shadowBlur = scaleAnswerSheetCanvasValue(
    ANSWER_SHEET_RUNTIME_COMPLETION_NEON_RACEWAY_GLOW_BLUR_UNITS * (0.5 + pulse * 0.22),
    { min: 1.2 }
  );
  if (traceAnswerSheetTestOutlinePath(outlineRect, traceOptions)) {
    answerSheetCtx.stroke();
  }

  answerSheetCtx.setLineDash([]);
  answerSheetCtx.shadowColor = "rgba(0, 0, 0, 0)";
  answerSheetCtx.shadowBlur = 0;
  answerSheetCtx.shadowOffsetX = 0;
  answerSheetCtx.shadowOffsetY = 0;

  answerSheetCtx.globalCompositeOperation = "lighter";
  answerSheetCtx.setLineDash([
    Math.max(1, primaryDashLength * 0.44),
    Math.max(1, primaryGapLength * 1.52),
  ]);
  answerSheetCtx.lineDashOffset = secondaryOffset * 1.18;
  answerSheetCtx.globalAlpha = 0.88;
  answerSheetCtx.lineWidth = Math.max(scaleAnswerSheetCanvasValue(0.42, { min: 0.2 }), lineWidth * 0.54);
  answerSheetCtx.strokeStyle = neonCoreColor;
  if (traceAnswerSheetTestOutlinePath(outlineRect, traceOptions)) {
    answerSheetCtx.stroke();
  }

  answerSheetCtx.restore();
}

function createAnswerSheetBitmapCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(Number(width) || 1));
  canvas.height = Math.max(1, Math.round(Number(height) || 1));
  return canvas;
}

function createAnswerSheetBitmapViewport(imageWidth, imageHeight, renderScale = 1) {
  const normalizedWidth = Math.max(1, Math.round(Number(imageWidth) || 1));
  const normalizedHeight = Math.max(1, Math.round(Number(imageHeight) || 1));
  const normalizedRenderScale = Math.max(0.0001, Number(renderScale) || 1);
  const drawWidth = normalizedWidth * normalizedRenderScale;
  const drawHeight = normalizedHeight * normalizedRenderScale;
  return {
    drawX: 0,
    drawY: 0,
    drawWidth,
    drawHeight,
    scale: normalizedRenderScale,
    fitScale: normalizedRenderScale,
    imageWidth: normalizedWidth,
    imageHeight: normalizedHeight,
    canvasWidth: drawWidth,
    canvasHeight: drawHeight,
    canvasOffsetX: 0,
    canvasOffsetY: 0,
  };
}

function getAnswerSheetBitmapSourceDimensions(answerSheet, options = {}) {
  void options;
  return getAnswerSheetSheetDimensions(answerSheet);
}

function getAnswerSheetBitmapCanonicalRenderScale(sourceWidth, sourceHeight) {
  const safeWidth = Math.max(1, Number(sourceWidth) || 1);
  const safeHeight = Math.max(1, Number(sourceHeight) || 1);
  const scaleByWidth = ANSWER_SHEET_CANONICAL_BITMAP_MAX_WIDTH / safeWidth;
  const scaleByHeight = ANSWER_SHEET_CANONICAL_BITMAP_MAX_HEIGHT / safeHeight;
  const canonicalScale = Math.min(scaleByWidth, scaleByHeight);
  if (!Number.isFinite(canonicalScale) || canonicalScale <= 0) {
    return 1;
  }
  return canonicalScale;
}

function getAnswerSheetBitmapRenderInfo(answerSheet, options = {}) {
  const sourceDimensions = getAnswerSheetBitmapSourceDimensions(answerSheet, options);
  const sourceWidth = Math.max(1, Math.round(Number(sourceDimensions.width) || 1));
  const sourceHeight = Math.max(1, Math.round(Number(sourceDimensions.height) || 1));
  const requestedRenderScale = Number(options && options.renderScale);
  const renderScale =
    Number.isFinite(requestedRenderScale) && requestedRenderScale > 0
      ? Math.max(0.0001, requestedRenderScale)
      : getAnswerSheetBitmapCanonicalRenderScale(sourceWidth, sourceHeight);
  const bitmapWidth = Math.max(1, Math.round(sourceWidth * renderScale));
  const bitmapHeight = Math.max(1, Math.round(sourceHeight * renderScale));
  const exactScale = Math.max(0.0001, Math.min(bitmapWidth / sourceWidth, bitmapHeight / sourceHeight));
  return {
    sourceWidth,
    sourceHeight,
    renderScale: exactScale,
    bitmapWidth: Math.max(1, Math.round(sourceWidth * exactScale)),
    bitmapHeight: Math.max(1, Math.round(sourceHeight * exactScale)),
  };
}

function withAnswerSheetBitmapRenderTarget(targetContext, imageWidth, imageHeight, renderScale = 1, callback) {
  if (!targetContext || typeof callback !== "function") {
    return null;
  }
  const previousContext = answerSheetCtx;
  const previousViewport = answerSheetEditor.viewport;
  const previousPreviewOnly = answerSheetEditor.previewOnly;
  answerSheetCtx = targetContext;
  answerSheetEditor.viewport = createAnswerSheetBitmapViewport(imageWidth, imageHeight, renderScale);
  // Bitmap generation always happens in native image space so text and strokes
  // are rasterized once, then scaled uniformly as a bitmap.
  answerSheetEditor.previewOnly = false;
  try {
    return callback();
  } finally {
    answerSheetEditor.previewOnly = previousPreviewOnly;
    answerSheetEditor.viewport = previousViewport;
    answerSheetCtx = previousContext;
  }
}

function drawAnswerSheetBitmapToViewport(bitmapCanvas) {
  const viewport = answerSheetEditor.viewport;
  if (!bitmapCanvas || !viewport || !answerSheetCtx) {
    return;
  }
  answerSheetCtx.save();
  drawLevelPreviewImageAtRect(
    answerSheetCtx,
    bitmapCanvas,
    {
      x: viewport.drawX,
      y: viewport.drawY,
      width: viewport.drawWidth,
      height: viewport.drawHeight,
    },
    {
      highQualityResample: false,
      colorTune: false,
      sharpen: false,
    }
  );
  answerSheetCtx.restore();
}

function drawAnswerSheetBitmapAtImageRect(bitmapCanvas, imageRect) {
  if (!bitmapCanvas || !answerSheetCtx) {
    return;
  }
  const normalizedImageRect = normalizeAnswerSheetRect(imageRect);
  const targetCanvasRect = answerSheetImageRectToCanvasRect(normalizedImageRect);
  if (!normalizedImageRect || !targetCanvasRect) {
    return;
  }
  answerSheetCtx.save();
  drawLevelPreviewImageAtRect(
    answerSheetCtx,
    bitmapCanvas,
    targetCanvasRect,
    {
      highQualityResample: false,
      colorTune: false,
      sharpen: false,
    }
  );
  answerSheetCtx.restore();
}

function serializeAnswerSheetBitmapRect(rect) {
  const normalizedRect = normalizeAnswerSheetRect(rect);
  if (!normalizedRect) {
    return null;
  }
  return {
    x: normalizedRect.x,
    y: normalizedRect.y,
    width: normalizedRect.width,
    height: normalizedRect.height,
  };
}

function getAnswerSheetTestStaticLayerBitmapKey(
  answerSheet,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  const renderInfo =
    options && options.renderInfo ? options.renderInfo : getAnswerSheetBitmapRenderInfo(answerSheet, options);
  const suppressSlotAndCheckboxOutlines = Boolean(options && options.suppressSlotAndCheckboxOutlines);
  const slots = Array.isArray(answerSheet && answerSheet.slots) ? answerSheet.slots : [];
  const labels = Array.isArray(answerSheet && answerSheet.labels) ? answerSheet.labels : [];
  const groupBoxes = Array.isArray(answerSheet && answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
  const checkboxes = Array.isArray(answerSheet && answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  return JSON.stringify({
    sourceWidth: renderInfo.sourceWidth,
    sourceHeight: renderInfo.sourceHeight,
    bitmapWidth: renderInfo.bitmapWidth,
    bitmapHeight: renderInfo.bitmapHeight,
    renderScale: Number(renderInfo.renderScale.toFixed(4)),
    fontFamily: normalizeAnswerSheetFontFamily(answerSheetFontFamily),
    fontWeight: normalizeAnswerSheetFontWeight(answerSheetFontWeight),
    textColor: normalizeAnswerSheetTextColor(answerSheetTextColor),
    suppressSlotAndCheckboxOutlines,
    slotSignature: suppressSlotAndCheckboxOutlines
      ? []
      : slots.map((slot) => ({
          id: String(slot && slot.id ? slot.id : ""),
          rect: serializeAnswerSheetBitmapRect(slot && slot.rect),
          textColor: normalizeAnswerSheetTextColor(
            (slot && slot.textColor) || ANSWER_SHEET_TEST_SLOT_OUTLINE_DEFAULT_COLOR
          ),
          textGlowRadius: getEffectiveAnswerSheetTextGlowRadius(slot),
          textGlowOpacity: getEffectiveAnswerSheetTextGlowOpacity(slot),
        })),
    labelSignature: labels.map((label) => ({
      id: String(label && label.id ? label.id : ""),
      rect: serializeAnswerSheetBitmapRect(label && label.rect),
      text: normalizeAnswerSheetItemText((label && label.text) || "", ""),
      textAlign: normalizeAnswerSheetTextAlign((label && label.textAlign) || ANSWER_SHEET_TEXT_DEFAULT_ALIGN),
      textColor: normalizeAnswerSheetTextColor((label && label.textColor) || answerSheetTextColor),
      textGlowRadius: getEffectiveAnswerSheetTextGlowRadius(label),
      textGlowOpacity: getEffectiveAnswerSheetTextGlowOpacity(label),
    })),
    groupBoxSignature: groupBoxes.map((groupBox) => ({
      id: String(groupBox && groupBox.id ? groupBox.id : ""),
      rect: serializeAnswerSheetBitmapRect(groupBox && groupBox.rect),
      text: normalizeAnswerSheetItemText((groupBox && groupBox.text) || "", ""),
      fontSize:
        Number.isFinite(Number(groupBox && groupBox.fontSize)) && Number(groupBox.fontSize) > 0
          ? normalizeAnswerSheetFontSize(groupBox.fontSize)
          : null,
      textAlign: normalizeAnswerSheetTextAlign((groupBox && groupBox.textAlign) || ANSWER_SHEET_TEXT_DEFAULT_ALIGN),
      textColor: normalizeAnswerSheetTextColor((groupBox && groupBox.textColor) || answerSheetTextColor),
      textGlowRadius: getEffectiveAnswerSheetTextGlowRadius(groupBox),
      textGlowOpacity: getEffectiveAnswerSheetTextGlowOpacity(groupBox),
    })),
    checkboxSignature: suppressSlotAndCheckboxOutlines
      ? []
      : checkboxes.map((checkbox) => ({
          id: String(checkbox && checkbox.id ? checkbox.id : ""),
          rect: serializeAnswerSheetBitmapRect(checkbox && checkbox.rect),
          textColor: normalizeAnswerSheetCheckboxOutlineColor((checkbox && checkbox.textColor) || ""),
          textGlowRadius: getEffectiveAnswerSheetTextGlowRadius(checkbox),
          textGlowOpacity: getEffectiveAnswerSheetTextGlowOpacity(checkbox),
        })),
  });
}

function getOrBuildAnswerSheetTestStaticLayerBitmap(
  answerSheet,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  syncAnswerSheetTestState(answerSheet);
  const testState = answerSheetEditor.testState;
  const suppressSlotAndCheckboxOutlines = Boolean(options && options.suppressSlotAndCheckboxOutlines);
  const renderInfo = getAnswerSheetBitmapRenderInfo(answerSheet, options);
  const staticLayerKey = getAnswerSheetTestStaticLayerBitmapKey(
    answerSheet,
    answerSheetFontFamily,
    answerSheetFontWeight,
    answerSheetTextColor,
    { ...options, renderInfo }
  );
  if (
    testState.staticLayerBitmapCanvas &&
    testState.staticLayerBitmapKey === staticLayerKey &&
    testState.staticLayerBitmapCanvas.width === renderInfo.bitmapWidth &&
    testState.staticLayerBitmapCanvas.height === renderInfo.bitmapHeight
  ) {
    return testState.staticLayerBitmapCanvas;
  }

  const staticLayerCanvas = createAnswerSheetBitmapCanvas(renderInfo.bitmapWidth, renderInfo.bitmapHeight);
  const staticLayerContext = staticLayerCanvas.getContext("2d");
  if (!staticLayerContext) {
    testState.staticLayerBitmapCanvas = null;
    testState.staticLayerBitmapKey = "";
    return null;
  }

  staticLayerContext.clearRect(0, 0, staticLayerCanvas.width, staticLayerCanvas.height);
  withAnswerSheetBitmapRenderTarget(
    staticLayerContext,
    renderInfo.sourceWidth,
    renderInfo.sourceHeight,
    renderInfo.renderScale,
    () => {
    const slots = Array.isArray(answerSheet && answerSheet.slots) ? answerSheet.slots : [];
    const labels = Array.isArray(answerSheet && answerSheet.labels) ? answerSheet.labels : [];
    const checkboxes = Array.isArray(answerSheet && answerSheet.checkboxes) ? answerSheet.checkboxes : [];
    const groupBoxes = Array.isArray(answerSheet && answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];

    if (!suppressSlotAndCheckboxOutlines) {
      slots.forEach((slot) => {
        drawAnswerSheetTestSlotRectAtImageRect(slot, slot.rect);
      });
    }
    labels.forEach((label) => {
      drawAnswerSheetItemTextAtImageRect(
        label,
        label.rect,
        answerSheetFontFamily,
        answerSheetFontWeight,
        answerSheetTextColor
      );
    });
    if (!suppressSlotAndCheckboxOutlines) {
      checkboxes.forEach((checkbox, index) => {
        drawAnswerSheetCheckboxRect(checkbox, index, false, false, false);
      });
    }
    groupBoxes.forEach((groupBox, index) => {
      drawAnswerSheetGroupBoxRect(
        groupBox,
        index,
        false,
        false,
        false,
        answerSheetFontFamily,
        answerSheetFontWeight,
        answerSheetTextColor,
        false
      );
    });
    }
  );

  testState.staticLayerBitmapCanvas = staticLayerCanvas;
  testState.staticLayerBitmapKey = staticLayerKey;
  return staticLayerCanvas;
}

function getAnswerSheetTestTokenBitmapKey(
  answerSheet,
  token,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  const normalizedResultColor =
    options && typeof options.resultColor === "string" && options.resultColor.trim()
      ? normalizeAnswerSheetTextColor(options.resultColor)
      : "";
  return JSON.stringify({
    tokenId: String(token && token.id ? token.id : ""),
    sourceRect: serializeAnswerSheetBitmapRect(token && token.rect),
    tokenText: normalizeAnswerSheetItemText((token && token.text) || "", ""),
    tokenTextAlign: normalizeAnswerSheetTextAlign((token && token.textAlign) || ANSWER_SHEET_TEXT_DEFAULT_ALIGN),
    tokenTextColor: normalizeAnswerSheetTextColor(
      (token && token.textColor) || answerSheetTextColor || ANSWER_SHEET_TEXT_DEFAULT_COLOR
    ),
    tokenTextGlowRadius: getEffectiveAnswerSheetTextGlowRadius(token),
    tokenTextGlowOpacity: getEffectiveAnswerSheetTextGlowOpacity(token),
    fontFamily: normalizeAnswerSheetFontFamily(answerSheetFontFamily),
    fontWeight: normalizeAnswerSheetFontWeight(answerSheetFontWeight),
    answerSheetTextColor: normalizeAnswerSheetTextColor(answerSheetTextColor),
    renderScale: Number((Math.max(0.0001, Number(options && options.renderScale) || 1)).toFixed(4)),
    hoverHighlight: Boolean(options && options.hoverHighlight),
    resultColor: normalizedResultColor,
  });
}

function getOrBuildAnswerSheetTestTokenBitmap(
  answerSheet,
  token,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  if (!token || typeof token !== "object") {
    return null;
  }
  const sourceRect = normalizeAnswerSheetRect(token.rect);
  if (!sourceRect) {
    return null;
  }
  syncAnswerSheetTestState(answerSheet);
  const testState = answerSheetEditor.testState;
  if (!(testState.tokenBitmapCache instanceof Map)) {
    testState.tokenBitmapCache = new Map();
  }
  const cacheKey = getAnswerSheetTestTokenBitmapKey(
    answerSheet,
    token,
    answerSheetFontFamily,
    answerSheetFontWeight,
    answerSheetTextColor,
    options
  );
  const cachedBitmap = testState.tokenBitmapCache.get(cacheKey);
  if (cachedBitmap) {
    return cachedBitmap;
  }

  const requestedRenderScale = Number(options && options.renderScale);
  const tokenRenderScale = Math.max(0.0001, Number.isFinite(requestedRenderScale) ? requestedRenderScale : 1);
  const tokenBitmapCanvas = createAnswerSheetBitmapCanvas(
    sourceRect.width * tokenRenderScale,
    sourceRect.height * tokenRenderScale
  );
  const tokenBitmapContext = tokenBitmapCanvas.getContext("2d");
  if (!tokenBitmapContext) {
    return null;
  }

  tokenBitmapContext.clearRect(0, 0, tokenBitmapCanvas.width, tokenBitmapCanvas.height);
  withAnswerSheetBitmapRenderTarget(
    tokenBitmapContext,
    sourceRect.width,
    sourceRect.height,
    tokenRenderScale,
    () => {
      const localRect = {
        x: 0,
        y: 0,
        width: sourceRect.width,
        height: sourceRect.height,
      };
      drawAnswerSheetTestTokenRectAtImageRect(token, localRect, answerSheetTextColor, options);
      drawAnswerSheetTestTokenTextAtImageRect(
        token,
        localRect,
        answerSheetFontFamily,
        answerSheetFontWeight,
        answerSheetTextColor,
        options
      );
    }
  );

  if (testState.tokenBitmapCache.size >= 480) {
    testState.tokenBitmapCache.clear();
  }
  testState.tokenBitmapCache.set(cacheKey, tokenBitmapCanvas);
  return tokenBitmapCanvas;
}

function renderAnswerSheetTestInteractionLayerBitmap(answerSheet, options = {}) {
  syncAnswerSheetTestState(answerSheet);
  const testState = answerSheetEditor.testState;
  const renderInfo = getAnswerSheetBitmapRenderInfo(answerSheet, options);
  if (
    !testState.interactionLayerBitmapCanvas ||
    testState.interactionLayerBitmapCanvas.width !== renderInfo.bitmapWidth ||
    testState.interactionLayerBitmapCanvas.height !== renderInfo.bitmapHeight
  ) {
    testState.interactionLayerBitmapCanvas = createAnswerSheetBitmapCanvas(
      renderInfo.bitmapWidth,
      renderInfo.bitmapHeight
    );
  }
  const interactionCanvas = testState.interactionLayerBitmapCanvas;
  const interactionContext = interactionCanvas.getContext("2d");
  if (!interactionContext) {
    return null;
  }

  const hoveredSlotId = String(options && options.hoveredSlotId ? options.hoveredSlotId : "");
  const hoveredCheckboxId = String(options && options.hoveredCheckboxId ? options.hoveredCheckboxId : "");
  const checkedCheckboxIdSet =
    options && options.checkedCheckboxIdSet instanceof Set ? options.checkedCheckboxIdSet : new Set();
  const slotStatusById =
    options && options.slotStatusById && typeof options.slotStatusById === "object" ? options.slotStatusById : {};
  const checkboxStatusById =
    options && options.checkboxStatusById && typeof options.checkboxStatusById === "object"
      ? options.checkboxStatusById
      : {};
  const drawCelebrationSlotOutlines = Boolean(options && options.drawCelebrationSlotOutlines);
  const completionMarqueeElapsedMsRaw =
    options && options.completionMarqueeElapsedMs != null ? Number(options.completionMarqueeElapsedMs) : Number.NaN;
  const completionMarqueeElapsedMs =
    Number.isFinite(completionMarqueeElapsedMsRaw) && completionMarqueeElapsedMsRaw >= 0
      ? completionMarqueeElapsedMsRaw
      : null;

  let drewSomething = false;
  interactionContext.clearRect(0, 0, interactionCanvas.width, interactionCanvas.height);
  withAnswerSheetBitmapRenderTarget(
    interactionContext,
    renderInfo.sourceWidth,
    renderInfo.sourceHeight,
    renderInfo.renderScale,
    () => {
    if (drawCelebrationSlotOutlines && completionMarqueeElapsedMs !== null) {
      const slots = Array.isArray(answerSheet && answerSheet.slots) ? answerSheet.slots : [];
      slots.forEach((slot) => {
        const status = slotStatusById[slot.id];
        if (status !== "correct") {
          return;
        }
        drawAnswerSheetTestSlotRectAtImageRect(slot, slot.rect, {
          resultColor: getAnswerSheetTestResultColorForStatus(status),
          completionMarqueeElapsedMs,
        });
        drewSomething = true;
      });
    }
    if (hoveredSlotId) {
      const hoveredSlot = getAnswerSheetSlotById(answerSheet, hoveredSlotId);
      if (hoveredSlot) {
        drawAnswerSheetTestSlotRectAtImageRect(hoveredSlot, hoveredSlot.rect, { hoverHighlight: true });
        drewSomething = true;
      }
    }
    const checkboxes = Array.isArray(answerSheet && answerSheet.checkboxes) ? answerSheet.checkboxes : [];
    checkboxes.forEach((checkbox, index) => {
      const checkboxStatus = checkboxStatusById[checkbox.id];
      const resultColor = getAnswerSheetTestResultColorForStatus(checkboxStatus);
      const isChecked = checkedCheckboxIdSet.has(checkbox.id);
      const isHovered = hoveredCheckboxId === checkbox.id;
      if (!resultColor && !isChecked && !isHovered) {
        return;
      }
      const completionMarqueeForCheckbox =
        completionMarqueeElapsedMs !== null && checkboxStatus === "correct" ? completionMarqueeElapsedMs : null;
      drawAnswerSheetCheckboxRect(checkbox, index, false, false, isChecked, {
        hoverHighlight: isHovered,
        resultColor,
        completionMarqueeElapsedMs: completionMarqueeForCheckbox,
      });
      drewSomething = true;
    });
    }
  );
  return drewSomething ? interactionCanvas : null;
}

function drawAnswerSheetTestModeOverlays(
  answerSheet,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR
) {
  syncAnswerSheetTestState(answerSheet);
  const testState = answerSheetEditor.testState;
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  const checkedCheckboxIdSet = new Set(normalizeInterfaceImageIdArray(testState.checkedCheckboxIds));
  const reusableTokenIdSet = getAnswerSheetReusableTokenIdSet(answerSheet);
  const tokenById = new Map(tokens.map((token) => [token.id, token]));
  const slotToTokenEntries = Object.entries(testState.slotToToken || {}).filter(([slotId, tokenId]) => {
    return Boolean(getAnswerSheetSlotById(answerSheet, slotId) && tokenById.has(tokenId));
  });
  const interactiveResultStatusMaps = testState.showResults
    ? getAnswerSheetTestResultStatusMaps(answerSheet)
    : { slotStatusById: {}, checkboxStatusById: {} };
  const slotStatusById = interactiveResultStatusMaps.slotStatusById;
  const checkboxStatusById = interactiveResultStatusMaps.checkboxStatusById;
  const completionHoldActive = isRuntimeAnswerSheetCompletionHoldActive(testState);
  const hoveredSlotId = completionHoldActive ? "" : testState.draggingTokenId ? String(testState.hoveredSlotId || "") : "";
  const hoveredTokenId = completionHoldActive ? "" : testState.draggingTokenId ? "" : String(testState.hoveredTokenId || "");
  const hoveredCheckboxId = completionHoldActive
    ? ""
    : testState.draggingTokenId
    ? ""
    : String(testState.hoveredCheckboxId || "");
  const draggingTokenId = completionHoldActive ? "" : String(testState.draggingTokenId || "");
  const draggingToken = draggingTokenId ? tokenById.get(draggingTokenId) || null : null;
  const draggingRect = draggingToken ? cloneAnswerSheetRect(testState.dragRect) : null;
  const hasDraggingTokenOverlay = Boolean(draggingToken && draggingRect);
  const draggingTokenReusable = hasDraggingTokenOverlay && reusableTokenIdSet.has(draggingTokenId);
  const renderInfo = getAnswerSheetBitmapRenderInfo(answerSheet);
  const staticLayerBitmap = getOrBuildAnswerSheetTestStaticLayerBitmap(
    answerSheet,
    answerSheetFontFamily,
    answerSheetFontWeight,
    answerSheetTextColor,
    {
      renderScale: renderInfo.renderScale,
    }
  );
  drawAnswerSheetBitmapToViewport(staticLayerBitmap);

  const hoveredSlotLayerBitmap = renderAnswerSheetTestInteractionLayerBitmap(answerSheet, {
    hoveredSlotId,
    renderScale: renderInfo.renderScale,
  });
  drawAnswerSheetBitmapToViewport(hoveredSlotLayerBitmap);

  const drawTokenBitmapAtRect = (token, targetRect, options = {}) => {
    const normalizedTargetRect = normalizeAnswerSheetRect(targetRect);
    if (!normalizedTargetRect) {
      return;
    }
    const tokenBitmap = getOrBuildAnswerSheetTestTokenBitmap(
      answerSheet,
      token,
      answerSheetFontFamily,
      answerSheetFontWeight,
      answerSheetTextColor,
      {
        renderScale: renderInfo.renderScale,
        hoverHighlight: Boolean(options.hoverHighlight),
        resultColor: options.resultColor || "",
      }
    );
    drawAnswerSheetBitmapAtImageRect(tokenBitmap, normalizedTargetRect);
  };

  for (const token of tokens) {
    if (hasDraggingTokenOverlay && token.id === draggingTokenId) {
      if (draggingTokenReusable) {
        // Reusable tokens keep their source copy while a dragged copy follows the pointer.
        drawTokenBitmapAtRect(token, cloneAnswerSheetRect(token.rect));
      }
      continue;
    }
    const tokenReusable = reusableTokenIdSet.has(token.id);
    const targetRect = tokenReusable
      ? cloneAnswerSheetRect(token.rect)
      : cloneAnswerSheetRect(testState.tokenRects[token.id]) || cloneAnswerSheetRect(token.rect);
    const slotIdForToken = tokenReusable ? "" : String(testState.tokenToSlot[token.id] || "");
    const resultColor = getAnswerSheetTestResultColorForStatus(slotStatusById[slotIdForToken]);
    drawTokenBitmapAtRect(token, targetRect, {
      hoverHighlight: hoveredTokenId === token.id,
      resultColor,
    });
  }
  slotToTokenEntries.forEach(([slotId, tokenId]) => {
    if (!reusableTokenIdSet.has(tokenId)) {
      return;
    }
    const token = tokenById.get(tokenId);
    const slot = getAnswerSheetSlotById(answerSheet, slotId);
    if (!token || !slot) {
      return;
    }
    const resultColor = getAnswerSheetTestResultColorForStatus(slotStatusById[slot.id]);
    drawTokenBitmapAtRect(token, slot.rect, {
      hoverHighlight: hoveredTokenId === token.id,
      resultColor,
    });
  });

  const checkboxLayerBitmap = renderAnswerSheetTestInteractionLayerBitmap(answerSheet, {
    hoveredCheckboxId,
    checkedCheckboxIdSet,
    checkboxStatusById,
    renderScale: renderInfo.renderScale,
  });
  drawAnswerSheetBitmapToViewport(checkboxLayerBitmap);

  if (hasDraggingTokenOverlay) {
    const draggingSlotId = draggingTokenReusable ? "" : String(testState.tokenToSlot[draggingTokenId] || "");
    const draggingResultColor = getAnswerSheetTestResultColorForStatus(slotStatusById[draggingSlotId]);
    drawTokenBitmapAtRect(draggingToken, draggingRect, { resultColor: draggingResultColor });
  }
}

function toggleAnswerSheetTestMode() {
  finishAnswerSheetTokenInlineEdit({ commit: true });
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  if (!answerSheet) {
    return;
  }
  if (answerSheetEditor.testMode) {
    answerSheetEditor.testMode = false;
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    return;
  }

  answerSheetEditor.drawMode = ANSWER_SHEET_DRAW_MODE_NONE;
  answerSheetEditor.drawing = false;
  answerSheetEditor.panning = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.moving = false;
  answerSheetEditor.resizeTargetType = null;
  answerSheetEditor.resizeTargetId = null;
  answerSheetEditor.resizeCorner = null;
  answerSheetEditor.resizeStartRect = null;
  answerSheetEditor.resizeDirty = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  answerSheetEditor.selectGroupMode = false;
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  answerSheetEditor.showAnswerPairsMode = false;
  answerSheetEditor.hoveredAnswerPairSlotId = "";
  answerSheetEditor.testMode = true;
  resetAnswerSheetTestState(answerSheet);
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
}

function getResizedAnswerSheetRect(startRect, corner, imagePoint, itemType = null, item = null) {
  if (!startRect || !corner || !imagePoint) {
    return itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE || itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? normalizeAnswerSheetRect(startRect)
      : normalizeAnswerSheetItemRect(startRect);
  }
  const snappedPoint = snapAnswerSheetPointToGrid(imagePoint);
  if (!snappedPoint) {
    return itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE || itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? normalizeAnswerSheetRect(startRect)
      : normalizeAnswerSheetItemRect(startRect);
  }
  const normalizedStart =
    itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE || itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? normalizeAnswerSheetRect(startRect)
      : normalizeAnswerSheetItemRect(startRect);
  if (!normalizedStart) {
    return null;
  }
  const leftX = normalizedStart.x;
  const rightX = normalizedStart.x + normalizedStart.width;
  const topY = normalizedStart.y;
  const bottomY = normalizedStart.y + normalizedStart.height;
  if (itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE) {
    const sourceWidth = Number(item && item.sourceWidth);
    const sourceHeight = Number(item && item.sourceHeight);
    const ratio =
      Number.isFinite(sourceWidth) &&
      sourceWidth > 0 &&
      Number.isFinite(sourceHeight) &&
      sourceHeight > 0
        ? sourceHeight / sourceWidth
        : normalizedStart.height / Math.max(1, normalizedStart.width);
    const centerY = normalizedStart.y + normalizedStart.height / 2;
    if (corner === "l") {
      const nextLeftX = Math.min(snappedPoint.x, rightX - ANSWER_SHEET_GRID_SNAP);
      const nextWidth = Math.max(ANSWER_SHEET_GRID_SNAP, rightX - nextLeftX);
      const nextHeight = Math.max(ANSWER_SHEET_GRID_SNAP, Math.round(nextWidth * ratio));
      return normalizeAnswerSheetRect({
        x: rightX - nextWidth,
        y: Math.round(centerY - nextHeight / 2),
        width: nextWidth,
        height: nextHeight,
      });
    }
    if (corner === "r") {
      const nextRightX = Math.max(snappedPoint.x, leftX + ANSWER_SHEET_GRID_SNAP);
      const nextWidth = Math.max(ANSWER_SHEET_GRID_SNAP, nextRightX - leftX);
      const nextHeight = Math.max(ANSWER_SHEET_GRID_SNAP, Math.round(nextWidth * ratio));
      return normalizeAnswerSheetRect({
        x: leftX,
        y: Math.round(centerY - nextHeight / 2),
        width: nextWidth,
        height: nextHeight,
      });
    }
    return normalizeAnswerSheetRect(normalizedStart);
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
    if (corner === "l") {
      const nextLeftX = Math.min(snappedPoint.x, rightX - ANSWER_SHEET_GRID_SNAP);
      return normalizeAnswerSheetRect({
        x: nextLeftX,
        y: topY,
        width: rightX - nextLeftX,
        height: bottomY - topY,
      });
    }
    if (corner === "r") {
      const nextRightX = Math.max(snappedPoint.x, leftX + ANSWER_SHEET_GRID_SNAP);
      return normalizeAnswerSheetRect({
        x: leftX,
        y: topY,
        width: nextRightX - leftX,
        height: bottomY - topY,
      });
    }
    if (corner === "b") {
      const nextBottomY = Math.max(snappedPoint.y, topY + ANSWER_SHEET_GRID_SNAP);
      return normalizeAnswerSheetRect({
        x: leftX,
        y: topY,
        width: rightX - leftX,
        height: nextBottomY - topY,
      });
    }
    return normalizeAnswerSheetRect(normalizedStart);
  }
  if (corner === "l") {
    const nextLeftX = Math.min(snappedPoint.x, rightX - ANSWER_SHEET_GRID_SNAP);
    return normalizeAnswerSheetItemRect({
      x: nextLeftX,
      y: normalizedStart.y,
      width: rightX - nextLeftX,
      height: ANSWER_SHEET_GRID_SNAP,
    });
  }
  if (corner === "r") {
    const nextRightX = Math.max(snappedPoint.x, leftX + ANSWER_SHEET_GRID_SNAP);
    return normalizeAnswerSheetItemRect({
      x: leftX,
      y: normalizedStart.y,
      width: nextRightX - leftX,
      height: ANSWER_SHEET_GRID_SNAP,
    });
  }
  return normalizeAnswerSheetItemRect(normalizedStart);
}

function doAnswerSheetRectsIntersect(a, b) {
  const rectA = normalizeAnswerSheetRect(a);
  const rectB = normalizeAnswerSheetRect(b);
  if (!rectA || !rectB) {
    return false;
  }
  const aRight = rectA.x + rectA.width;
  const aBottom = rectA.y + rectA.height;
  const bRight = rectB.x + rectB.width;
  const bBottom = rectB.y + rectB.height;
  return rectA.x <= bRight && aRight >= rectB.x && rectA.y <= bBottom && aBottom >= rectB.y;
}

function drawAnswerSheetItemText(
  item,
  canvasRect,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR
) {
  if (!item || typeof item !== "object" || !canvasRect || !answerSheetEditor.viewport) {
    return;
  }
  if (item.id && answerSheetEditor.editingTokenId && item.id === answerSheetEditor.editingTokenId) {
    return;
  }
  const rawText = normalizeAnswerSheetItemText(item.text || "", "").trim();
  if (!rawText) {
    return;
  }
  const fontFamily = normalizeAnswerSheetFontFamily(answerSheetFontFamily);
  const fontWeight = normalizeAnswerSheetFontWeight(answerSheetFontWeight);
  const textColor = normalizeAnswerSheetTextColor(item.textColor || answerSheetTextColor);
  const textGlowRadius = getAnswerSheetCanvasTextGlowRadius(getEffectiveAnswerSheetTextGlowRadius(item));
  const textGlowOpacity = getEffectiveAnswerSheetTextGlowOpacity(item);
  const textGlowColor = getAnswerSheetTextGlowCssColor(textColor, textGlowOpacity);
  const textAlign = normalizeAnswerSheetTextAlign(item.textAlign || ANSWER_SHEET_TEXT_DEFAULT_ALIGN);
  const useLeftAlign = textAlign === "left";
  const useRightAlign = textAlign === "right";
  const lines = rawText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 8);
  if (!lines.length) {
    return;
  }
  const textPaddingX = answerSheetEditor.previewOnly ? scaleAnswerSheetCanvasValue(5, { min: 0.8 }) : 5;
  const clipInset = answerSheetEditor.previewOnly ? scaleAnswerSheetCanvasValue(1, { min: 0.15 }) : 1;
  const x = useLeftAlign
    ? canvasRect.x + textPaddingX
    : useRightAlign
    ? canvasRect.x + canvasRect.width - textPaddingX
    : canvasRect.x + canvasRect.width / 2;
  const maxTextWidth =
    useLeftAlign || useRightAlign
      ? Math.max(8, canvasRect.width - textPaddingX * 2)
      : Math.max(8, canvasRect.width - clipInset * 2);
  const metrics = getAnswerSheetTokenTextMetrics(canvasRect, lines.length);
  const canvasFontSize = fitAnswerSheetCanvasFontSizeToWidth(
    lines,
    fontFamily,
    fontWeight,
    metrics.canvasFontSize,
    maxTextWidth,
    answerSheetEditor.previewOnly ? 1 : ANSWER_SHEET_TEXT_MIN_SIZE
  );
  const lineHeight = canvasFontSize * metrics.lineHeightRatio;
  const centerY = canvasRect.y + canvasRect.height / 2;
  const verticalOffset = Math.max(answerSheetEditor.previewOnly ? 0 : 1, canvasFontSize * 0.08);
  const textBlockMetrics = measureAnswerSheetCanvasTextBlock(lines, fontFamily, fontWeight, canvasFontSize);
  const previewBaselineStartY =
    centerY - (textBlockMetrics.maxAscent + textBlockMetrics.maxDescent + lineHeight * (lines.length - 1)) / 2 +
    textBlockMetrics.maxAscent;
  const totalHeight = lineHeight * lines.length;

  answerSheetCtx.save();
  answerSheetCtx.beginPath();
  answerSheetCtx.rect(
    canvasRect.x + clipInset,
    canvasRect.y + clipInset,
    Math.max(1, canvasRect.width - clipInset * 2),
    Math.max(1, canvasRect.height - clipInset * 2)
  );
  answerSheetCtx.clip();
  answerSheetCtx.font = `${fontWeight} ${canvasFontSize}px ${fontFamily}`;
  answerSheetCtx.fillStyle = textColor;
  if (textGlowRadius > 0 && textGlowOpacity > 0) {
    answerSheetCtx.shadowColor = textGlowColor;
    answerSheetCtx.shadowBlur = textGlowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
  }
  answerSheetCtx.textAlign = useLeftAlign ? "left" : useRightAlign ? "right" : "center";
  answerSheetCtx.textBaseline = answerSheetEditor.previewOnly ? "alphabetic" : "middle";
  lines.forEach((line, index) => {
    const y = answerSheetEditor.previewOnly
      ? previewBaselineStartY + lineHeight * index
      : centerY - totalHeight / 2 + lineHeight * index + lineHeight / 2 - verticalOffset;
    answerSheetCtx.fillText(line, x, y);
  });
  answerSheetCtx.restore();
}

function drawAnswerSheetItemTextAtImageRect(
  item,
  imageRect,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR
) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return;
  }
  drawAnswerSheetItemText(item, canvasRect, answerSheetFontFamily, answerSheetFontWeight, answerSheetTextColor);
}

function getAnswerSheetTestChamferSizeForRect(rect) {
  if (!rect) {
    return 0;
  }
  const minSide = Math.min(rect.width, rect.height);
  if (!Number.isFinite(minSide) || minSide <= 0) {
    return 0;
  }
  const maxChamfer = Math.max(0, minSide / 2 - 0.4);
  return clamp(minSide * 0.24, 1.4, Math.max(1.4, Math.min(8, maxChamfer)));
}

function traceAnswerSheetTestChamferedRectPath(rect, chamferSize) {
  if (!rect) {
    return false;
  }
  const x = rect.x;
  const y = rect.y;
  const right = rect.x + rect.width;
  const bottom = rect.y + rect.height;
  const maxChamfer = Math.max(0, Math.min(rect.width, rect.height) / 2 - 0.01);
  const chamfer = clamp(Number(chamferSize) || 0, 0, maxChamfer);
  answerSheetCtx.beginPath();
  if (chamfer <= 0.01) {
    answerSheetCtx.rect(x, y, rect.width, rect.height);
    return true;
  }
  answerSheetCtx.moveTo(x + chamfer, y);
  answerSheetCtx.lineTo(right - chamfer, y);
  answerSheetCtx.lineTo(right, y + chamfer);
  answerSheetCtx.lineTo(right, bottom - chamfer);
  answerSheetCtx.lineTo(right - chamfer, bottom);
  answerSheetCtx.lineTo(x + chamfer, bottom);
  answerSheetCtx.lineTo(x, bottom - chamfer);
  answerSheetCtx.lineTo(x, y + chamfer);
  answerSheetCtx.closePath();
  return true;
}

function getAnswerSheetTestOutlineRectFromCanvasRect(canvasRect, options = {}) {
  if (!canvasRect) {
    return null;
  }
  const lineWidth = Number.isFinite(Number(options.lineWidth)) ? Math.max(0, Number(options.lineWidth)) : 0;
  // Keep strokes fully inside token bitmaps so both vertical and horizontal edges
  // render at the same thickness after blitting to preview/runtime surfaces.
  const strokeSafetyInset = lineWidth > 0 ? lineWidth / 2 + 0.2 : 0;
  const maxInsetX = Math.max(0, canvasRect.width / 2 - 0.5);
  const maxInsetY = Math.max(0, canvasRect.height / 2 - 0.5);
  const preferredInsetX = clamp(canvasRect.width * 0.015, 0.4, 2.2);
  const preferredInsetY = clamp(canvasRect.height * 0.06, 0.6, 4);
  const outlineInsetX = Math.min(maxInsetX, Math.max(preferredInsetX, strokeSafetyInset));
  const outlineInsetY = Math.min(maxInsetY, Math.max(preferredInsetY, strokeSafetyInset));
  return {
    x: canvasRect.x + outlineInsetX,
    y: canvasRect.y + outlineInsetY,
    width: Math.max(1, canvasRect.width - outlineInsetX * 2),
    height: Math.max(1, canvasRect.height - outlineInsetY * 2),
  };
}

function getAnswerSheetTestSlotOutlineColor(
  slot,
  fallbackColor = ANSWER_SHEET_TEST_SLOT_OUTLINE_DEFAULT_COLOR
) {
  const normalizedFallbackColor = normalizeAnswerSheetTextColor(fallbackColor);
  if (!slot || typeof slot !== "object") {
    return normalizedFallbackColor;
  }
  const normalizedSlotColor = normalizeAnswerSheetTextColor(slot.textColor);
  return normalizedSlotColor === ANSWER_SHEET_TEXT_DEFAULT_COLOR ? normalizedFallbackColor : normalizedSlotColor;
}

function getAnswerSheetTestCheckboxOutlineColor(
  checkbox,
  fallbackColor = ANSWER_SHEET_TEST_CHECKBOX_OUTLINE_DEFAULT_COLOR
) {
  const normalizedFallbackColor = normalizeAnswerSheetCheckboxOutlineColor(fallbackColor);
  if (!checkbox || typeof checkbox !== "object") {
    return normalizedFallbackColor;
  }
  return normalizeAnswerSheetCheckboxOutlineColor(checkbox.textColor);
}

function drawAnswerSheetTestSlotRectAtImageRect(slot, imageRect, options = {}) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return;
  }
  const completionMarqueeElapsedMs =
    options && options.completionMarqueeElapsedMs != null ? Number(options.completionMarqueeElapsedMs) : Number.NaN;
  const showCompletionMarquee =
    Number.isFinite(completionMarqueeElapsedMs) && completionMarqueeElapsedMs >= 0;
  const hasResultColor = Boolean(options && typeof options.resultColor === "string" && options.resultColor.trim());
  const resultColor = hasResultColor ? normalizeAnswerSheetTextColor(options.resultColor) : "";
  const slotOutlineColorBase = hasResultColor ? resultColor : getAnswerSheetTestSlotOutlineColor(slot);
  const slotOutlineColor =
    options && options.hoverHighlight
      ? getAnswerSheetColorWithBoostedHsvValue(
          slotOutlineColorBase,
          ANSWER_SHEET_TEST_SLOT_CHECKBOX_HOVER_VALUE_BOOST
        )
      : slotOutlineColorBase;
  const textGlowRadius = getAnswerSheetCanvasTextGlowRadius(getEffectiveAnswerSheetTextGlowRadius(slot));
  const textGlowOpacity = getEffectiveAnswerSheetTextGlowOpacity(slot);
  const glowColor = getAnswerSheetTextGlowCssColor(slotOutlineColor, textGlowOpacity);
  const strokeWidth = scaleAnswerSheetCanvasValue(1.15, { min: 0.35 });
  const innerGlowStrokeWidth = strokeWidth + Math.max(scaleAnswerSheetCanvasValue(0.3, { min: 0.05 }), textGlowRadius * 0.15);
  const outlineRect = getAnswerSheetTestOutlineRectFromCanvasRect(canvasRect, { lineWidth: strokeWidth });
  if (!outlineRect) {
    return;
  }
  const chamferSize = getAnswerSheetTestChamferSizeForRect(outlineRect);
  answerSheetCtx.save();
  if (!showCompletionMarquee) {
    answerSheetCtx.fillStyle = "#000";
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.fill();
    }
  }
  if (!showCompletionMarquee) {
    answerSheetCtx.strokeStyle = slotOutlineColor;
    answerSheetCtx.lineWidth = strokeWidth;
    if (textGlowRadius > 0 && textGlowOpacity > 0) {
      answerSheetCtx.shadowColor = glowColor;
      answerSheetCtx.shadowBlur = textGlowRadius;
      answerSheetCtx.shadowOffsetX = 0;
      answerSheetCtx.shadowOffsetY = 0;
    }
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.stroke();
    }
  }
  answerSheetCtx.restore();

  if (!showCompletionMarquee && textGlowRadius > 0 && textGlowOpacity > 0) {
    answerSheetCtx.save();
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.clip();
    }
    answerSheetCtx.strokeStyle = slotOutlineColor;
    answerSheetCtx.lineWidth = innerGlowStrokeWidth;
    answerSheetCtx.shadowColor = glowColor;
    answerSheetCtx.shadowBlur = textGlowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.stroke();
    }
    answerSheetCtx.restore();
  }
  if (showCompletionMarquee) {
    drawAnswerSheetRuntimeCompletionNeonRacewayOutline(outlineRect, {
      elapsedMs: completionMarqueeElapsedMs,
      baseColor: resultColor || slotOutlineColor,
      chamfer: true,
      chamferSize,
      lineWidth: strokeWidth,
    });
  }
}

function drawAnswerSheetTestTokenTextAtCanvasRect(
  token,
  canvasRect,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  if (!canvasRect) {
    return;
  }
  const maxInset = Math.max(0, canvasRect.height / 2 - 1);
  const textInsetY = clamp(canvasRect.height * 0.07, 0.45, Math.max(0.45, Math.min(3, maxInset)));
  const compactRect = {
    x: canvasRect.x,
    y: canvasRect.y + textInsetY,
    width: canvasRect.width,
    height: Math.max(1, canvasRect.height - textInsetY * 2),
  };
  const hasResultColor = Boolean(options && typeof options.resultColor === "string" && options.resultColor.trim());
  const renderToken = hasResultColor
    ? {
        ...(token && typeof token === "object" ? token : {}),
        textColor: normalizeAnswerSheetTextColor(options.resultColor),
      }
    : token;
  drawAnswerSheetItemText(renderToken, compactRect, answerSheetFontFamily, answerSheetFontWeight, answerSheetTextColor);
}

function drawAnswerSheetTestTokenTextAtImageRect(
  token,
  imageRect,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return;
  }
  drawAnswerSheetTestTokenTextAtCanvasRect(
    token,
    canvasRect,
    answerSheetFontFamily,
    answerSheetFontWeight,
    answerSheetTextColor,
    options
  );
}

function drawAnswerSheetTestTokenRectAtImageRect(
  token,
  imageRect,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  options = {}
) {
  const canvasRect = answerSheetImageRectToCanvasRect(imageRect);
  if (!canvasRect) {
    return;
  }
  const hasResultColor = Boolean(options && typeof options.resultColor === "string" && options.resultColor.trim());
  const tokenTextColorBase = hasResultColor
    ? normalizeAnswerSheetTextColor(options.resultColor)
    : normalizeAnswerSheetTextColor((token && token.textColor) || answerSheetTextColor);
  const tokenTextColor =
    !hasResultColor && options && options.hoverHighlight
      ? getAnswerSheetColorWithBoostedHsvValue(tokenTextColorBase, ANSWER_SHEET_TEST_TOKEN_HOVER_VALUE_BOOST)
      : tokenTextColorBase;
  const textGlowRadius = getAnswerSheetCanvasTextGlowRadius(getEffectiveAnswerSheetTextGlowRadius(token));
  const textGlowOpacity = getEffectiveAnswerSheetTextGlowOpacity(token);
  const glowColor = getAnswerSheetTextGlowCssColor(tokenTextColor, textGlowOpacity);
  const fillColor = getAnswerSheetCssColorWithAlpha(tokenTextColor, 0.18);
  const strokeWidth = scaleAnswerSheetCanvasValue(1.15, { min: 0.35 });
  const innerGlowStrokeWidth = strokeWidth + Math.max(scaleAnswerSheetCanvasValue(0.3, { min: 0.05 }), textGlowRadius * 0.15);
  const outlineRect = getAnswerSheetTestOutlineRectFromCanvasRect(canvasRect, { lineWidth: strokeWidth });
  if (!outlineRect) {
    return;
  }
  const chamferSize = getAnswerSheetTestChamferSizeForRect(outlineRect);

  answerSheetCtx.save();
  answerSheetCtx.fillStyle = fillColor;
  if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
    answerSheetCtx.fill();
  }
  answerSheetCtx.strokeStyle = tokenTextColor;
  answerSheetCtx.lineWidth = strokeWidth;
  if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
    answerSheetCtx.stroke();
  }
  answerSheetCtx.restore();

  if (textGlowRadius > 0 && textGlowOpacity > 0) {
    answerSheetCtx.save();
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.clip();
    }
    answerSheetCtx.strokeStyle = tokenTextColor;
    answerSheetCtx.lineWidth = innerGlowStrokeWidth;
    answerSheetCtx.shadowColor = glowColor;
    answerSheetCtx.shadowBlur = textGlowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
    if (traceAnswerSheetTestChamferedRectPath(outlineRect, chamferSize)) {
      answerSheetCtx.stroke();
    }
    answerSheetCtx.restore();
  }
}

function getAnswerSheetGroupBoxLabelFontSize(groupBox, canvasRect) {
  const previewTextCompensation = getAnswerSheetPreviewTextCompensationFactor();
  const automaticFontSize = clamp(
    canvasRect.height * 0.17 * previewTextCompensation,
    answerSheetEditor.previewOnly ? 1 : 11,
    answerSheetEditor.previewOnly ? 320 : 28
  );
  const viewport = answerSheetEditor.viewport;
  const useRelativeSizing = answerSheetEditor.previewOnly || answerSheetEditor.testMode;
  const explicitFontSize = Number(groupBox && groupBox.fontSize);
  if (Number.isFinite(explicitFontSize) && explicitFontSize > 0) {
    const normalizedFontSize = normalizeAnswerSheetFontSize(explicitFontSize);
    if (useRelativeSizing) {
      const sizeRatio = normalizedFontSize / ANSWER_SHEET_TEXT_DEFAULT_SIZE;
      const referenceTextSize = getAnswerSheetReferenceTextFontSize();
      if (Number.isFinite(Number(referenceTextSize)) && Number(referenceTextSize) > 0) {
        const previewFontSize = Number(referenceTextSize) * sizeRatio * 1.08;
        return clamp(previewFontSize, 1, 320);
      }
      const fallbackScale = answerSheetEditor.previewOnly ? getAnswerSheetGroupBoxRenderScale() : 1;
      return clamp(normalizedFontSize * fallbackScale, 1, 320);
    }
    const zoomScale =
      viewport &&
      Number.isFinite(viewport.scale) &&
      Number.isFinite(viewport.fitScale) &&
      viewport.fitScale > 0
        ? viewport.scale / viewport.fitScale
        : 1;
    return clamp(normalizedFontSize * zoomScale, ANSWER_SHEET_TEXT_MIN_SIZE, 320);
  }
  return automaticFontSize;
}

function getAnswerSheetGroupBoxTitleLayoutMetrics() {
  return {
    leftPadding: scaleAnswerSheetGroupBoxCanvasValue(ANSWER_SHEET_GROUPBOX_LABEL_LEFT_PADDING, { min: 2 }),
    rightPadding: scaleAnswerSheetGroupBoxCanvasValue(8, { min: 2 }),
    edgeInset: scaleAnswerSheetGroupBoxCanvasValue(2, { min: 0.5 }),
    overhang: scaleAnswerSheetGroupBoxCanvasValue(ANSWER_SHEET_GROUPBOX_LABEL_EDGE_GAP_OVERHANG, { min: 1 }),
    minTextWidth: scaleAnswerSheetGroupBoxCanvasValue(12, { min: 4 }),
  };
}

function getAnswerSheetReferenceTextFontSize() {
  if (!answerSheetEditor.viewport) {
    return null;
  }
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  if (!answerSheet) {
    return null;
  }
  const candidateHeights = [];
  const collectHeightsFromItems = (items) => {
    if (!Array.isArray(items)) {
      return;
    }
    items.forEach((item) => {
      const canvasRect = answerSheetImageRectToCanvasRect(item && item.rect);
      if (canvasRect && Number.isFinite(Number(canvasRect.height)) && canvasRect.height > 0) {
        candidateHeights.push(canvasRect.height);
      }
    });
  };
  collectHeightsFromItems(answerSheet.tokens);
  collectHeightsFromItems(answerSheet.labels);
  collectHeightsFromItems(answerSheet.slots);
  if (!candidateHeights.length) {
    return null;
  }
  candidateHeights.sort((a, b) => a - b);
  const medianHeight = candidateHeights[Math.floor((candidateHeights.length - 1) / 2)];
  const referenceMetrics = getAnswerSheetTokenTextMetrics(
    { width: Math.max(8, medianHeight * 4), height: Math.max(1, medianHeight) },
    1
  );
  return referenceMetrics && Number.isFinite(Number(referenceMetrics.canvasFontSize))
    ? Number(referenceMetrics.canvasFontSize)
    : null;
}

function drawAnswerSheetGroupBoxTitle(
  groupBox,
  canvasRect,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR
) {
  if (!groupBox || typeof groupBox !== "object" || !canvasRect || !answerSheetEditor.viewport) {
    return;
  }
  if (groupBox.id && answerSheetEditor.editingTokenId && groupBox.id === answerSheetEditor.editingTokenId) {
    return;
  }
  const rawText = normalizeAnswerSheetItemText(groupBox.text || "", "").trim();
  if (!rawText) {
    return;
  }
  const fontFamily = normalizeAnswerSheetFontFamily(answerSheetFontFamily);
  const fontWeight = normalizeAnswerSheetFontWeight(answerSheetFontWeight);
  const textColor = normalizeAnswerSheetTextColor(groupBox.textColor || answerSheetTextColor);
  const textGlowRadius = getAnswerSheetCanvasTextGlowRadius(getEffectiveAnswerSheetTextGlowRadius(groupBox));
  const textGlowOpacity = getEffectiveAnswerSheetTextGlowOpacity(groupBox);
  const textGlowColor = getAnswerSheetTextGlowCssColor(textColor, textGlowOpacity);
  const textAlign = normalizeAnswerSheetTextAlign(groupBox.textAlign || "left");
  const useLeftAlign = textAlign === "left";
  const useRightAlign = textAlign === "right";
  const lines = rawText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 2);
  if (!lines.length) {
    return;
  }
  const canvasFontSize = getAnswerSheetGroupBoxLabelFontSize(groupBox, canvasRect);
  const layout = getAnswerSheetGroupBoxTitleLayoutMetrics();
  const textX = useLeftAlign
    ? canvasRect.x + layout.leftPadding
    : useRightAlign
    ? canvasRect.x + canvasRect.width - layout.rightPadding
    : canvasRect.x + canvasRect.width / 2;
  const textCenterY = canvasRect.y;
  const maxTextWidth = Math.max(layout.minTextWidth, canvasRect.width - layout.leftPadding - layout.rightPadding);
  const fittedCanvasFontSize = fitAnswerSheetCanvasFontSizeToWidth(
    lines,
    fontFamily,
    fontWeight,
    canvasFontSize,
    maxTextWidth,
    answerSheetEditor.previewOnly ? 1 : ANSWER_SHEET_TEXT_MIN_SIZE
  );
  const lineHeight = Math.max(fittedCanvasFontSize + 1, Math.round(fittedCanvasFontSize * 1.08));
  const textBlockMetrics = measureAnswerSheetCanvasTextBlock(lines, fontFamily, fontWeight, fittedCanvasFontSize);
  const totalHeight = textBlockMetrics.maxAscent + textBlockMetrics.maxDescent + lineHeight * (lines.length - 1);
  const baselineStartY = textCenterY - totalHeight / 2 + textBlockMetrics.maxAscent;

  answerSheetCtx.save();
  answerSheetCtx.beginPath();
  answerSheetCtx.rect(
    canvasRect.x + layout.edgeInset,
    canvasRect.y - lineHeight * 2,
    Math.max(1, canvasRect.width - layout.edgeInset * 2),
    Math.max(1, lineHeight * 4)
  );
  answerSheetCtx.clip();
  answerSheetCtx.font = `${fontWeight} ${fittedCanvasFontSize}px ${fontFamily}`;
  answerSheetCtx.fillStyle = textColor;
  if (textGlowRadius > 0 && textGlowOpacity > 0) {
    answerSheetCtx.shadowColor = textGlowColor;
    answerSheetCtx.shadowBlur = textGlowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
  }
  answerSheetCtx.textAlign = useLeftAlign ? "left" : useRightAlign ? "right" : "center";
  answerSheetCtx.textBaseline = "alphabetic";
  lines.forEach((line, index) => {
    const y = baselineStartY + lineHeight * index;
    answerSheetCtx.fillText(line, textX, y);
  });
  answerSheetCtx.restore();
}

function getAnswerSheetGroupBoxTopEdgeGapRange(
  groupBox,
  canvasRect,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT
) {
  if (!groupBox || typeof groupBox !== "object" || !canvasRect || !answerSheetEditor.viewport) {
    return null;
  }
  const rawText = normalizeAnswerSheetItemText(groupBox.text || "", "").trim();
  if (!rawText) {
    return null;
  }
  const lines = rawText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 2);
  if (!lines.length) {
    return null;
  }
  const fontFamily = normalizeAnswerSheetFontFamily(answerSheetFontFamily);
  const fontWeight = normalizeAnswerSheetFontWeight(answerSheetFontWeight);
  const textAlign = normalizeAnswerSheetTextAlign(groupBox.textAlign || "left");
  const useLeftAlign = textAlign === "left";
  const useRightAlign = textAlign === "right";
  const canvasFontSize = getAnswerSheetGroupBoxLabelFontSize(groupBox, canvasRect);
  const layout = getAnswerSheetGroupBoxTitleLayoutMetrics();
  const maxTextWidth = Math.max(layout.minTextWidth, canvasRect.width - layout.leftPadding - layout.rightPadding);
  const fittedCanvasFontSize = fitAnswerSheetCanvasFontSizeToWidth(
    lines,
    fontFamily,
    fontWeight,
    canvasFontSize,
    maxTextWidth,
    answerSheetEditor.previewOnly ? 1 : ANSWER_SHEET_TEXT_MIN_SIZE
  );
  answerSheetCtx.save();
  answerSheetCtx.font = `${fontWeight} ${fittedCanvasFontSize}px ${fontFamily}`;
  const measuredTextWidth = lines.reduce(
    (maxWidth, line) => Math.max(maxWidth, answerSheetCtx.measureText(line).width),
    0
  );
  answerSheetCtx.restore();
  if (!Number.isFinite(measuredTextWidth) || measuredTextWidth <= 0) {
    return null;
  }
  const overhang = clamp(layout.overhang, layout.edgeInset, Math.max(layout.edgeInset, canvasRect.width / 5));
  let textLeft = 0;
  let textRight = 0;
  if (useLeftAlign) {
    textLeft = canvasRect.x + layout.leftPadding;
    textRight = textLeft + measuredTextWidth;
  } else if (useRightAlign) {
    textRight = canvasRect.x + canvasRect.width - layout.rightPadding;
    textLeft = textRight - measuredTextWidth;
  } else {
    const textCenter = canvasRect.x + canvasRect.width / 2;
    textLeft = textCenter - measuredTextWidth / 2;
    textRight = textCenter + measuredTextWidth / 2;
  }
  const minGapStart = canvasRect.x + layout.edgeInset;
  const maxGapEnd = canvasRect.x + canvasRect.width - layout.edgeInset;
  const gapStart = clamp(textLeft - overhang, minGapStart, maxGapEnd);
  const gapEnd = clamp(textRight + overhang, minGapStart, maxGapEnd);
  if (!Number.isFinite(gapStart) || !Number.isFinite(gapEnd) || gapEnd <= gapStart) {
    return null;
  }
  return { start: gapStart, end: gapEnd };
}

function drawAnswerSheetRectStrokeWithTopGap(canvasRect, gapRange = null) {
  if (!canvasRect) {
    return;
  }
  const x = canvasRect.x;
  const y = canvasRect.y;
  const right = canvasRect.x + canvasRect.width;
  const bottom = canvasRect.y + canvasRect.height;
  const hasGap =
    gapRange &&
    Number.isFinite(gapRange.start) &&
    Number.isFinite(gapRange.end) &&
    gapRange.end > gapRange.start;
  answerSheetCtx.beginPath();
  if (hasGap) {
    const topStart = clamp(gapRange.start, x, right);
    const topEnd = clamp(gapRange.end, x, right);
    if (topStart > x) {
      answerSheetCtx.moveTo(x, y);
      answerSheetCtx.lineTo(topStart, y);
    }
    if (topEnd < right) {
      answerSheetCtx.moveTo(topEnd, y);
      answerSheetCtx.lineTo(right, y);
    }
  } else {
    answerSheetCtx.moveTo(x, y);
    answerSheetCtx.lineTo(right, y);
  }
  answerSheetCtx.moveTo(right, y);
  answerSheetCtx.lineTo(right, bottom);
  answerSheetCtx.moveTo(right, bottom);
  answerSheetCtx.lineTo(x, bottom);
  answerSheetCtx.moveTo(x, bottom);
  answerSheetCtx.lineTo(x, y);
  answerSheetCtx.stroke();
}

function drawAnswerSheetGroupBoxRect(
  groupBox,
  groupIndex = 0,
  selected = false,
  showHandles = false,
  showDelete = false,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  showSelectIcon = true
) {
  const viewport = answerSheetEditor.viewport;
  const rect = normalizeAnswerSheetRect(groupBox && groupBox.rect);
  if (!viewport || !rect) {
    return;
  }
  const canvasRect = answerSheetImageRectToCanvasRect(rect);
  if (!canvasRect) {
    return;
  }
  const topGapRange = getAnswerSheetGroupBoxTopEdgeGapRange(
    groupBox,
    canvasRect,
    answerSheetFontFamily,
    answerSheetFontWeight
  );
  const inTestMode = answerSheetEditor.testMode === true;
  const borderColor = inTestMode
    ? normalizeAnswerSheetTextColor((groupBox && groupBox.textColor) || answerSheetTextColor)
    : ANSWER_SHEET_GROUPBOX_COLOR;
  const baseLineWidth = scaleAnswerSheetGroupBoxCanvasValue(selected ? 3 : 2, { min: 0.35 });
  const glowRadius = inTestMode ? getAnswerSheetCanvasTextGlowRadius(getEffectiveAnswerSheetTextGlowRadius(groupBox)) : 0;
  const glowOpacity = inTestMode ? getEffectiveAnswerSheetTextGlowOpacity(groupBox) : 0;
  const hasBorderGlow = inTestMode && glowRadius > 0 && glowOpacity > 0;
  const glowColor = hasBorderGlow ? getAnswerSheetTextGlowCssColor(borderColor, glowOpacity) : "rgba(0, 0, 0, 0)";
  const innerGlowStrokeWidth =
    baseLineWidth + Math.max(scaleAnswerSheetGroupBoxCanvasValue(0.3, { min: 0.05 }), glowRadius * 0.15);

  answerSheetCtx.save();
  answerSheetCtx.strokeStyle = borderColor;
  answerSheetCtx.lineWidth = baseLineWidth;
  if (hasBorderGlow) {
    answerSheetCtx.shadowColor = glowColor;
    answerSheetCtx.shadowBlur = glowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
  }
  drawAnswerSheetRectStrokeWithTopGap(canvasRect, topGapRange);
  if (selected) {
    answerSheetCtx.strokeStyle = ANSWER_SHEET_SELECTION_OUTLINE;
    answerSheetCtx.lineWidth = scaleAnswerSheetGroupBoxCanvasValue(1.6, { min: 0.35 });
    const selectionInset = scaleAnswerSheetGroupBoxCanvasValue(2, { min: 0.35 });
    const outlineRect = {
      x: canvasRect.x - selectionInset,
      y: canvasRect.y - selectionInset,
      width: canvasRect.width + selectionInset * 2,
      height: canvasRect.height + selectionInset * 2,
    };
    const outlineGapRange = topGapRange
      ? {
          start: topGapRange.start - selectionInset,
          end: topGapRange.end + selectionInset,
        }
      : null;
    drawAnswerSheetRectStrokeWithTopGap(outlineRect, outlineGapRange);
  }
  answerSheetCtx.restore();
  if (hasBorderGlow) {
    answerSheetCtx.save();
    answerSheetCtx.beginPath();
    answerSheetCtx.rect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
    answerSheetCtx.clip();
    answerSheetCtx.strokeStyle = borderColor;
    answerSheetCtx.lineWidth = innerGlowStrokeWidth;
    answerSheetCtx.shadowColor = glowColor;
    answerSheetCtx.shadowBlur = glowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
    drawAnswerSheetRectStrokeWithTopGap(canvasRect, topGapRange);
    answerSheetCtx.restore();
  }
  drawAnswerSheetGroupBoxTitle(groupBox, canvasRect, answerSheetFontFamily, answerSheetFontWeight, answerSheetTextColor);
  if (showSelectIcon) {
    drawAnswerSheetGroupBoxSelectIcon(groupBox, selected);
  }
  if (showHandles) {
    drawAnswerSheetResizeHandles(canvasRect, borderColor, ANSWER_SHEET_DRAW_MODE_GROUPBOX);
  }
  if (showDelete) {
    drawAnswerSheetDeleteHandle(canvasRect);
  }
}

function drawAnswerSheetOverlayRect(
  imageRect,
  label,
  fillColor,
  strokeColor,
  selected,
  showHandles = false,
  showDelete = false,
  textItem = null,
  answerSheetFontFamily = ANSWER_SHEET_TEXT_DEFAULT_FAMILY,
  answerSheetFontWeight = ANSWER_SHEET_TEXT_DEFAULT_WEIGHT,
  answerSheetTextColor = ANSWER_SHEET_TEXT_DEFAULT_COLOR,
  showLabelTag = true
) {
  const viewport = answerSheetEditor.viewport;
  const rect = normalizeAnswerSheetRect(imageRect);
  if (!viewport || !rect) {
    return;
  }
  const canvasRect = answerSheetImageRectToCanvasRect(rect);
  if (!canvasRect) {
    return;
  }

  answerSheetCtx.save();
  answerSheetCtx.fillStyle = fillColor;
  answerSheetCtx.strokeStyle = strokeColor;
  answerSheetCtx.lineWidth = selected ? 3 : 2;
  answerSheetCtx.fillRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  answerSheetCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  if (selected) {
    answerSheetCtx.strokeStyle = ANSWER_SHEET_SELECTION_OUTLINE;
    answerSheetCtx.lineWidth = 1.6;
    answerSheetCtx.strokeRect(canvasRect.x - 2, canvasRect.y - 2, canvasRect.width + 4, canvasRect.height + 4);
  }

  if (showLabelTag && label) {
    answerSheetCtx.font = '600 10px "IBM Plex Mono", monospace';
    answerSheetCtx.textBaseline = "top";
    const tagPaddingX = 4;
    const tagPaddingY = 2;
    const tagWidth = answerSheetCtx.measureText(label).width + tagPaddingX * 2;
    const tagHeight = 14;
    answerSheetCtx.fillStyle = strokeColor;
    answerSheetCtx.fillRect(canvasRect.x, canvasRect.y, tagWidth, tagHeight);
    answerSheetCtx.fillStyle = "#fff";
    answerSheetCtx.fillText(label, canvasRect.x + tagPaddingX, canvasRect.y + tagPaddingY);
  }
  drawAnswerSheetItemText(textItem, canvasRect, answerSheetFontFamily, answerSheetFontWeight, answerSheetTextColor);
  answerSheetCtx.restore();
  if (showHandles) {
    drawAnswerSheetResizeHandles(canvasRect, strokeColor);
  }
  if (showDelete) {
    drawAnswerSheetDeleteHandle(canvasRect);
  }
}

function drawAnswerSheetCheckboxRect(
  checkbox,
  _checkboxIndex = 0,
  selected = false,
  showDelete = false,
  checked = false,
  options = {}
) {
  const viewport = answerSheetEditor.viewport;
  const rawRect = normalizeAnswerSheetItemRect(checkbox && checkbox.rect);
  if (!viewport || !rawRect) {
    return;
  }
  const rect = normalizeAnswerSheetItemRect({
    x: rawRect.x,
    y: rawRect.y,
    width: ANSWER_SHEET_GRID_SNAP,
    height: ANSWER_SHEET_GRID_SNAP,
  });
  const canvasRect = answerSheetImageRectToCanvasRect(rect);
  if (!canvasRect) {
    return;
  }
  const inTestMode = answerSheetEditor.testMode === true;
  const outlineColor = inTestMode ? getAnswerSheetTestCheckboxOutlineColor(checkbox) : ANSWER_SHEET_CHECKBOX_COLOR;
  const hasResultColor = Boolean(options && typeof options.resultColor === "string" && options.resultColor.trim());
  const resultColor = hasResultColor ? normalizeAnswerSheetTextColor(options.resultColor) : "";
  const hoverHighlightEnabled = Boolean(options && options.hoverHighlight);
  const highlightedOutlineColor =
    inTestMode && hasResultColor
      ? resultColor
      : inTestMode && hoverHighlightEnabled
      ? getAnswerSheetColorWithBoostedHsvValue(
          outlineColor,
          ANSWER_SHEET_TEST_SLOT_CHECKBOX_HOVER_VALUE_BOOST
        )
      : outlineColor;
  const outlineLineWidth = scaleAnswerSheetCanvasValue(selected ? 2.8 : 2, { min: 0.35 });
  const textGlowRadius = inTestMode ? getAnswerSheetCanvasTextGlowRadius(getEffectiveAnswerSheetTextGlowRadius(checkbox)) : 0;
  const textGlowOpacity = inTestMode ? getEffectiveAnswerSheetTextGlowOpacity(checkbox) : 0;
  const hasOutlineGlow = inTestMode && textGlowRadius > 0 && textGlowOpacity > 0;
  const glowColor = hasOutlineGlow
    ? getAnswerSheetTextGlowCssColor(highlightedOutlineColor, textGlowOpacity)
    : "rgba(0, 0, 0, 0)";
  const completionMarqueeElapsedMs =
    options && options.completionMarqueeElapsedMs != null ? Number(options.completionMarqueeElapsedMs) : Number.NaN;
  const showCompletionMarquee =
    inTestMode && Number.isFinite(completionMarqueeElapsedMs) && completionMarqueeElapsedMs >= 0;
  const innerGlowStrokeWidth =
    outlineLineWidth + Math.max(scaleAnswerSheetCanvasValue(0.3, { min: 0.05 }), textGlowRadius * 0.15);

  answerSheetCtx.save();
  answerSheetCtx.fillStyle = ANSWER_SHEET_CHECKBOX_FILL;
  answerSheetCtx.fillRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  if (!showCompletionMarquee) {
    answerSheetCtx.strokeStyle = highlightedOutlineColor;
    answerSheetCtx.lineWidth = outlineLineWidth;
    if (hasOutlineGlow) {
      answerSheetCtx.shadowColor = glowColor;
      answerSheetCtx.shadowBlur = textGlowRadius;
      answerSheetCtx.shadowOffsetX = 0;
      answerSheetCtx.shadowOffsetY = 0;
    }
    answerSheetCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  }
  if (selected) {
    answerSheetCtx.shadowColor = "rgba(0, 0, 0, 0)";
    answerSheetCtx.shadowBlur = 0;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
    answerSheetCtx.strokeStyle = ANSWER_SHEET_SELECTION_OUTLINE;
    answerSheetCtx.lineWidth = scaleAnswerSheetCanvasValue(1.6, { min: 0.35 });
    const selectionInset = scaleAnswerSheetCanvasValue(2, { min: 0.35 });
    answerSheetCtx.strokeRect(
      canvasRect.x - selectionInset,
      canvasRect.y - selectionInset,
      canvasRect.width + selectionInset * 2,
      canvasRect.height + selectionInset * 2
    );
  }
  answerSheetCtx.restore();
  if (!showCompletionMarquee && hasOutlineGlow) {
    answerSheetCtx.save();
    answerSheetCtx.beginPath();
    answerSheetCtx.rect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
    answerSheetCtx.clip();
    answerSheetCtx.strokeStyle = highlightedOutlineColor;
    answerSheetCtx.lineWidth = innerGlowStrokeWidth;
    answerSheetCtx.shadowColor = glowColor;
    answerSheetCtx.shadowBlur = textGlowRadius;
    answerSheetCtx.shadowOffsetX = 0;
    answerSheetCtx.shadowOffsetY = 0;
    answerSheetCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
    answerSheetCtx.restore();
  }
  if (showCompletionMarquee) {
    drawAnswerSheetRuntimeCompletionNeonRacewayOutline(canvasRect, {
      elapsedMs: completionMarqueeElapsedMs,
      baseColor: hasResultColor ? resultColor : highlightedOutlineColor,
      chamfer: false,
      lineWidth: outlineLineWidth,
    });
  }
  if (checked) {
    answerSheetCtx.save();
    const minSide = Math.min(canvasRect.width, canvasRect.height);
    const inset = Math.max(scaleAnswerSheetCanvasValue(1.2, { min: 0.25 }), minSide * 0.2);
    const checkmarkColor = inTestMode ? highlightedOutlineColor : ANSWER_SHEET_CHECKBOX_CHECK_COLOR;
    answerSheetCtx.strokeStyle = checkmarkColor;
    answerSheetCtx.lineWidth = Math.max(scaleAnswerSheetCanvasValue(1.6, { min: 0.35 }), minSide * 0.16);
    answerSheetCtx.lineCap = "round";
    answerSheetCtx.lineJoin = "round";
    if (inTestMode && textGlowRadius > 0 && textGlowOpacity > 0) {
      answerSheetCtx.shadowColor = getAnswerSheetTextGlowCssColor(checkmarkColor, textGlowOpacity);
      answerSheetCtx.shadowBlur = textGlowRadius;
      answerSheetCtx.shadowOffsetX = 0;
      answerSheetCtx.shadowOffsetY = 0;
    }
    answerSheetCtx.beginPath();
    answerSheetCtx.moveTo(canvasRect.x + inset, canvasRect.y + canvasRect.height * 0.56);
    answerSheetCtx.lineTo(canvasRect.x + canvasRect.width * 0.42, canvasRect.y + canvasRect.height - inset);
    answerSheetCtx.lineTo(canvasRect.x + canvasRect.width - inset, canvasRect.y + inset);
    answerSheetCtx.stroke();
    answerSheetCtx.restore();
  }
  if (showDelete) {
    drawAnswerSheetDeleteHandle(canvasRect);
  }
}

function getAnswerSheetGroupBoxSelectIconRect(imageRect) {
  const rect = normalizeAnswerSheetRect(imageRect);
  if (!rect) {
    return null;
  }
  const baseIconSize = clamp(
    Math.min(rect.width, rect.height) * 0.25,
    ANSWER_SHEET_GRID_SNAP,
    Math.min(ANSWER_SHEET_GROUPBOX_SELECT_ICON_MAX_UNITS, Math.min(rect.width, rect.height))
  );
  const iconSize = Math.max(0.5, baseIconSize * ANSWER_SHEET_GROUPBOX_SELECT_ICON_SCALE);
  return {
    x: rect.x + rect.width - iconSize,
    y: rect.y + rect.height - iconSize,
    width: iconSize,
    height: iconSize,
  };
}

function isPointOnAnswerSheetGroupBoxSelectIcon(imagePoint, imageRect) {
  const iconRect = getAnswerSheetGroupBoxSelectIconRect(imageRect);
  if (
    !iconRect ||
    !imagePoint ||
    !Number.isFinite(iconRect.x) ||
    !Number.isFinite(iconRect.y) ||
    !Number.isFinite(iconRect.width) ||
    !Number.isFinite(iconRect.height)
  ) {
    return false;
  }
  return (
    imagePoint.x >= iconRect.x &&
    imagePoint.x <= iconRect.x + iconRect.width &&
    imagePoint.y >= iconRect.y &&
    imagePoint.y <= iconRect.y + iconRect.height
  );
}

function drawAnswerSheetGroupBoxSelectIcon(groupBox, selected = false) {
  if (answerSheetEditor.testMode) {
    return;
  }
  const iconRect = getAnswerSheetGroupBoxSelectIconRect(groupBox && groupBox.rect);
  const viewport = answerSheetEditor.viewport;
  if (
    !viewport ||
    !iconRect ||
    !Number.isFinite(iconRect.x) ||
    !Number.isFinite(iconRect.y) ||
    !Number.isFinite(iconRect.width) ||
    !Number.isFinite(iconRect.height)
  ) {
    return;
  }
  const canvasRect = {
    x: viewport.drawX + iconRect.x * viewport.scale,
    y: viewport.drawY + iconRect.y * viewport.scale,
    width: iconRect.width * viewport.scale,
    height: iconRect.height * viewport.scale,
  };
  const minSide = Math.min(canvasRect.width, canvasRect.height);
  const glyphPad = Math.max(0.4, minSide * 0.04);
  answerSheetCtx.save();
  answerSheetCtx.fillStyle = selected ? ANSWER_SHEET_GROUPBOX_COLOR : "#ffffff";
  answerSheetCtx.strokeStyle = ANSWER_SHEET_GROUPBOX_COLOR;
  answerSheetCtx.lineWidth = 1.6;
  answerSheetCtx.fillRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  answerSheetCtx.strokeRect(canvasRect.x, canvasRect.y, canvasRect.width, canvasRect.height);
  answerSheetCtx.strokeStyle = selected ? "#ffffff" : ANSWER_SHEET_GROUPBOX_COLOR;
  answerSheetCtx.lineWidth = Math.max(1, minSide * 0.12);
  answerSheetCtx.beginPath();
  answerSheetCtx.moveTo(canvasRect.x + glyphPad, canvasRect.y + glyphPad);
  answerSheetCtx.lineTo(canvasRect.x + canvasRect.width - glyphPad, canvasRect.y + canvasRect.height - glyphPad);
  answerSheetCtx.moveTo(canvasRect.x + canvasRect.width - glyphPad, canvasRect.y + glyphPad);
  answerSheetCtx.lineTo(canvasRect.x + glyphPad, canvasRect.y + canvasRect.height - glyphPad);
  answerSheetCtx.stroke();
  answerSheetCtx.restore();
}

function toAnswerSheetImageSpace(event, options = {}) {
  const viewport = answerSheetEditor.viewport;
  if (!viewport) {
    return null;
  }
  const allowOutside = Boolean(options.allowOutside);
  const point = getCanvasPoint(event, elements.answerSheetCanvas);
  const isOutsideImage =
    point.x < viewport.drawX ||
    point.x > viewport.drawX + viewport.drawWidth ||
    point.y < viewport.drawY ||
    point.y > viewport.drawY + viewport.drawHeight;
  if (!allowOutside && isOutsideImage) {
    return null;
  }
  return {
    x: clamp((point.x - viewport.drawX) / viewport.scale, 0, viewport.imageWidth),
    y: clamp((point.y - viewport.drawY) / viewport.scale, 0, viewport.imageHeight),
  };
}

function handleAnswerSheetPointerDown(event) {
  if (!isAnswerSheetCanvasActive()) {
    return;
  }
  if (isLevelPreviewQuitWindowBlockingAnswerSheetInput()) {
    event.preventDefault();
    return;
  }
  if (
    answerSheetEditor.previewOnly &&
    levelPreviewState.activeSection === "answers" &&
    levelPreviewState.hintOverlayOpen
  ) {
    closeLevelPreviewHintOverlay();
    renderLevelPreviewModal();
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
    if (typeof event.stopPropagation === "function") {
      event.stopPropagation();
    }
    return;
  }
  if (event.button !== 0 && event.button !== 2) {
    return;
  }
  if (answerSheetEditor.editingTokenId) {
    finishAnswerSheetTokenInlineEdit({ commit: true });
  }

  const panRequested = event.button === 2;
  if (panRequested) {
    // Right-click panning is an editor affordance only; keep preview/runtime answer sheets fixed.
    if (answerSheetEditor.previewOnly || IS_RUNTIME_MODE) {
      event.preventDefault();
      return;
    }
    const point = getCanvasPoint(event, elements.answerSheetCanvas);
    answerSheetEditor.panning = true;
    answerSheetEditor.moving = false;
    answerSheetEditor.moveStartX = 0;
    answerSheetEditor.moveStartY = 0;
    answerSheetEditor.moveStartRects = null;
    answerSheetEditor.moveDirty = false;
    answerSheetEditor.moveStartItemType = null;
    answerSheetEditor.moveStartItemId = "";
    answerSheetEditor.drawing = false;
    answerSheetEditor.draftRect = null;
    answerSheetEditor.panStartX = point.x;
    answerSheetEditor.panStartY = point.y;
    answerSheetEditor.panOriginX = answerSheetEditor.panX;
    answerSheetEditor.panOriginY = answerSheetEditor.panY;
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    event.preventDefault();
    return;
  }

  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  if (!answerSheet) {
    return;
  }
  const drawMode = answerSheetEditor.drawMode;
  const canDrawRects =
    drawMode === ANSWER_SHEET_DRAW_MODE_SLOT ||
    drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN ||
    drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX ||
    drawMode === ANSWER_SHEET_DRAW_MODE_LABEL ||
    drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX;
  const canvasPoint = getCanvasPoint(event, elements.answerSheetCanvas);
  const imagePoint = toAnswerSheetImageSpace(event);
  if (!imagePoint) {
    return;
  }
  const snappedImagePoint = snapAnswerSheetPointToGrid(imagePoint);
  if (!snappedImagePoint) {
    return;
  }

  if (answerSheetEditor.testMode) {
    if (tryHandleRuntimeAnswerSheetCompletionHoldInput(event)) {
      return;
    }
    if (isRuntimeAnswerSheetCompletionHoldActive(answerSheetEditor.testState)) {
      event.preventDefault();
      return;
    }
    if (event.button === 0 && isPointInsideAnswerSheetTestResultsButton(canvasPoint)) {
      if (!answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
        answerSheetEditor.testState = createAnswerSheetEditorTestState();
      }
      stopAnswerSheetTestResultsButtonHold(answerSheetEditor.testState);
      stopAnswerSheetTestResultsButtonReleaseReverse(answerSheetEditor.testState);
      answerSheetEditor.testState.showResults = !Boolean(answerSheetEditor.testState.showResults);
      answerSheetEditor.testState.hoveredTokenId = "";
      answerSheetEditor.testState.hoveredCheckboxId = "";
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      event.preventDefault();
      return;
    }
    const startedTokenDrag = beginAnswerSheetTestTokenDrag(answerSheet, imagePoint);
    if (!startedTokenDrag) {
      const checkbox = findAnswerSheetTestCheckboxAtImagePoint(answerSheet, imagePoint);
      if (checkbox) {
        toggleAnswerSheetTestCheckbox(answerSheet, checkbox.id);
      }
      if (answerSheetEditor.testState && typeof answerSheetEditor.testState === "object") {
        answerSheetEditor.testState.hoveredTokenId = "";
        answerSheetEditor.testState.hoveredCheckboxId = checkbox ? checkbox.id : "";
      }
    }
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    event.preventDefault();
    return;
  }

  if (answerSheetEditor.showAnswerPairsMode) {
    const clickedItem = findAnswerSheetItemAtImagePoint(answerSheet, imagePoint);
    if (clickedItem) {
      const pair = getAnswerSheetCorrectPairForItem(answerSheet, clickedItem.itemType, clickedItem.item.id);
      answerSheetEditor.hoveredAnswerPairSlotId = pair ? pair.slot.id : "";
    } else {
      answerSheetEditor.hoveredAnswerPairSlotId = "";
    }
    drawAnswerSheetCanvas();
    event.preventDefault();
    return;
  }

  if (answerSheetEditor.selectGroupMode) {
    const clickedItem = findAnswerSheetItemAtImagePoint(answerSheet, imagePoint);
    if (clickedItem) {
      const group = getAnswerSheetGroupForItem(answerSheet, clickedItem.itemType, clickedItem.item.id);
      const checkboxGroup = getAnswerSheetCheckboxGroupForItem(answerSheet, clickedItem.itemType, clickedItem.item.id);
      if (group) {
        applyAnswerSheetGroupSelection(answerSheet, group.id);
        answerSheetEditor.hoveredGroupId = group.id;
        answerSheetEditor.hoveredCheckboxGroupId = "";
      } else if (checkboxGroup) {
        applyAnswerSheetCheckboxGroupSelection(answerSheet, checkboxGroup.id);
        answerSheetEditor.hoveredGroupId = "";
        answerSheetEditor.hoveredCheckboxGroupId = checkboxGroup.id;
      } else {
        answerSheetEditor.hoveredGroupId = "";
        answerSheetEditor.hoveredCheckboxGroupId = "";
        answerSheetEditor.selectedGroupId = "";
        answerSheetEditor.selectedCheckboxGroupId = "";
      }
    } else {
      answerSheetEditor.hoveredGroupId = "";
      answerSheetEditor.hoveredCheckboxGroupId = "";
    }
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    event.preventDefault();
    return;
  }

  const singleSelection = getSingleAnswerSheetSelectionDescriptor(answerSheet);
  if (singleSelection) {
    const deleteRequested = isPointOnAnswerSheetDeleteHandle(canvasPoint, singleSelection.item.rect);
    if (deleteRequested) {
      const itemLabel =
        singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_SLOT
          ? "answer slot"
          : singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_TOKEN
          ? "answer token"
          : singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX
          ? "checkbox"
          : singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_LABEL
          ? "text label"
          : singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
          ? "group box"
          : "overlay image";
      const accepted = window.confirm(`Delete this ${itemLabel}?`);
      if (accepted) {
        const items = getAnswerSheetItemsForMode(answerSheet, singleSelection.itemType);
        const nextItems = items.filter((item) => item.id !== singleSelection.item.id);
        if (singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
          answerSheet.slots = nextItems;
        } else if (singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_TOKEN) {
          answerSheet.tokens = nextItems;
        } else if (singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
          answerSheet.checkboxes = nextItems;
        } else if (singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_LABEL) {
          answerSheet.labels = nextItems;
        } else if (singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
          answerSheet.groupBoxes = nextItems;
        } else if (singleSelection.itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE) {
          answerSheet.placedImages = nextItems;
        }
        setAnswerSheetSingleSelection(singleSelection.itemType, "", { clearOther: false });
        pruneAnswerSheetLinks(answerSheet);
        saveState();
        renderLevelAnswerSheetPanel();
        renderAnswerSheetEditorPanels();
        drawAnswerSheetCanvas();
      }
      event.preventDefault();
      return;
    }

    const corner =
      singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX
        ? null
        : findAnswerSheetResizeHandleAtCanvasPoint(
            canvasPoint,
            singleSelection.item.rect,
            singleSelection.itemType
          );
    if (corner) {
      answerSheetEditor.resizing = true;
      answerSheetEditor.resizeTargetType = singleSelection.itemType;
      answerSheetEditor.resizeTargetId = singleSelection.item.id;
      answerSheetEditor.resizeCorner = corner;
      answerSheetEditor.resizeStartRect =
        singleSelection.itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE ||
        singleSelection.itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
          ? normalizeAnswerSheetRect(singleSelection.item.rect)
          : normalizeAnswerSheetItemRect(singleSelection.item.rect);
      answerSheetEditor.resizeDirty = false;
      answerSheetEditor.moving = false;
      answerSheetEditor.moveStartX = 0;
      answerSheetEditor.moveStartY = 0;
      answerSheetEditor.moveStartRects = null;
      answerSheetEditor.moveDirty = false;
      answerSheetEditor.moveStartItemType = null;
      answerSheetEditor.moveStartItemId = "";
      answerSheetEditor.drawing = false;
      answerSheetEditor.draftRect = null;
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      event.preventDefault();
      return;
    }
  }

  const clickedItem = findAnswerSheetItemAtImagePoint(answerSheet, imagePoint, {
    allowSelectedGroupBoxBody: true,
  });
  if (clickedItem) {
    if (event.shiftKey) {
      toggleAnswerSheetSelection(clickedItem.itemType, clickedItem.item.id);
      renderAnswerSheetEditorPanels();
      drawAnswerSheetCanvas();
      event.preventDefault();
      return;
    }

    const clickedIsSelected =
      (clickedItem.itemType === ANSWER_SHEET_DRAW_MODE_SLOT &&
        answerSheetEditor.selectedSlotIds.includes(clickedItem.item.id)) ||
      (clickedItem.itemType === ANSWER_SHEET_DRAW_MODE_TOKEN &&
        answerSheetEditor.selectedTokenIds.includes(clickedItem.item.id)) ||
      (clickedItem.itemType === ANSWER_SHEET_DRAW_MODE_CHECKBOX &&
        answerSheetEditor.selectedCheckboxIds.includes(clickedItem.item.id)) ||
      (clickedItem.itemType === ANSWER_SHEET_DRAW_MODE_LABEL &&
        answerSheetEditor.selectedLabelIds.includes(clickedItem.item.id)) ||
      (clickedItem.itemType === ANSWER_SHEET_DRAW_MODE_GROUPBOX &&
        answerSheetEditor.selectedGroupBoxIds.includes(clickedItem.item.id)) ||
      (clickedItem.itemType === ANSWER_SHEET_ITEM_TYPE_IMAGE &&
        answerSheetEditor.selectedPlacedImageIds.includes(clickedItem.item.id));
    if (!clickedIsSelected) {
      setAnswerSheetSingleSelection(clickedItem.itemType, clickedItem.item.id, { clearOther: true });
    }
    answerSheetEditor.moveStartItemType = clickedItem.itemType;
    answerSheetEditor.moveStartItemId = clickedItem.item.id;
    const startedMove = beginAnswerSheetSelectionMove(answerSheet, snappedImagePoint);
    if (startedMove) {
      renderAnswerSheetEditorPanels();
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      event.preventDefault();
      return;
    }
    answerSheetEditor.moveStartItemType = null;
    answerSheetEditor.moveStartItemId = "";

    if (!clickedIsSelected) {
      renderAnswerSheetEditorPanels();
      drawAnswerSheetCanvas();
      event.preventDefault();
      return;
    }
    event.preventDefault();
    return;
  }

  answerSheetEditor.moving = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";

  if (!canDrawRects) {
    answerSheetEditor.groupSelecting = true;
    answerSheetEditor.groupSelectStartX = snappedImagePoint.x;
    answerSheetEditor.groupSelectStartY = snappedImagePoint.y;
    answerSheetEditor.groupSelectAppend = Boolean(event.shiftKey);
    answerSheetEditor.groupSelectRect = { x: snappedImagePoint.x, y: snappedImagePoint.y, width: 1, height: 1 };
    answerSheetEditor.drawing = false;
    answerSheetEditor.resizing = false;
    answerSheetEditor.resizeTargetType = null;
    answerSheetEditor.resizeTargetId = null;
    answerSheetEditor.resizeCorner = null;
    answerSheetEditor.resizeStartRect = null;
    answerSheetEditor.resizeDirty = false;
    answerSheetEditor.draftRect = null;
    drawAnswerSheetCanvas();
    event.preventDefault();
    return;
  }

  if (event.shiftKey) {
    answerSheetEditor.groupSelecting = true;
    answerSheetEditor.groupSelectStartX = snappedImagePoint.x;
    answerSheetEditor.groupSelectStartY = snappedImagePoint.y;
    answerSheetEditor.groupSelectAppend = true;
    answerSheetEditor.groupSelectRect = { x: snappedImagePoint.x, y: snappedImagePoint.y, width: 1, height: 1 };
    answerSheetEditor.drawing = false;
    answerSheetEditor.resizing = false;
    answerSheetEditor.resizeTargetType = null;
    answerSheetEditor.resizeTargetId = null;
    answerSheetEditor.resizeCorner = null;
    answerSheetEditor.resizeStartRect = null;
    answerSheetEditor.resizeDirty = false;
    answerSheetEditor.draftRect = null;
    drawAnswerSheetCanvas();
    event.preventDefault();
    return;
  }

  answerSheetEditor.panning = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.resizeTargetType = null;
  answerSheetEditor.resizeTargetId = null;
  answerSheetEditor.resizeCorner = null;
  answerSheetEditor.resizeStartRect = null;
  answerSheetEditor.resizeDirty = false;
  answerSheetEditor.moving = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";
  answerSheetEditor.drawing = true;
  answerSheetEditor.startX = snappedImagePoint.x;
  answerSheetEditor.startY = snappedImagePoint.y;
  answerSheetEditor.draftRect = {
    x: snappedImagePoint.x,
    y: snappedImagePoint.y,
    width: ANSWER_SHEET_GRID_SNAP,
    height: ANSWER_SHEET_GRID_SNAP,
  };
  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
  event.preventDefault();
}

function handleAnswerSheetPointerMove(event) {
  if (!isAnswerSheetCanvasActive()) {
    return;
  }
  if (isLevelPreviewQuitWindowBlockingAnswerSheetInput()) {
    event.preventDefault();
    return;
  }
  if (answerSheetEditor.panning) {
    const point = getCanvasPoint(event, elements.answerSheetCanvas);
    const dx = point.x - answerSheetEditor.panStartX;
    const dy = point.y - answerSheetEditor.panStartY;
    answerSheetEditor.panX = answerSheetEditor.panOriginX + dx;
    answerSheetEditor.panY = answerSheetEditor.panOriginY + dy;
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    event.preventDefault();
    return;
  }

  if (answerSheetEditor.testMode) {
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    if (!answerSheet) {
      return;
    }
    syncAnswerSheetTestState(answerSheet);
    const testState = answerSheetEditor.testState;
    if (isRuntimeAnswerSheetCompletionHoldActive(testState)) {
      if (testState.hoveredSlotId || testState.hoveredTokenId || testState.hoveredCheckboxId) {
        testState.hoveredSlotId = "";
        testState.hoveredTokenId = "";
        testState.hoveredCheckboxId = "";
        drawAnswerSheetCanvas();
        setAnswerSheetEditorHint();
      }
      event.preventDefault();
      return;
    }
    if (testState.resultsButtonHoldActive) {
      const canvasPoint = getCanvasPoint(event, elements.answerSheetCanvas);
      if (!isPointInsideAnswerSheetTestResultsButton(canvasPoint)) {
        const holdProgress = getAnswerSheetTestResultsButtonHoldProgress(testState);
        startAnswerSheetTestResultsButtonReleaseReverse(testState, holdProgress);
        drawAnswerSheetCanvas();
        setAnswerSheetEditorHint();
      }
      event.preventDefault();
      return;
    }
    if (testState.draggingTokenId) {
      const imagePoint = toAnswerSheetImageSpace(event, { allowOutside: true });
      if (!imagePoint) {
        return;
      }
      const moved = moveAnswerSheetTestTokenDrag(answerSheet, imagePoint);
      if (moved) {
        drawAnswerSheetCanvas();
        setAnswerSheetEditorHint();
        event.preventDefault();
      }
      return;
    }
    const imagePoint = toAnswerSheetImageSpace(event);
    const hoveredToken = imagePoint ? findAnswerSheetTestTokenAtImagePoint(answerSheet, imagePoint) : null;
    const hoveredCheckbox = hoveredToken ? null : imagePoint ? findAnswerSheetTestCheckboxAtImagePoint(answerSheet, imagePoint) : null;
    const nextHoveredTokenId = hoveredToken ? hoveredToken.id : "";
    const nextHoveredCheckboxId = hoveredCheckbox ? hoveredCheckbox.id : "";
    if (nextHoveredTokenId !== testState.hoveredTokenId || nextHoveredCheckboxId !== testState.hoveredCheckboxId) {
      testState.hoveredTokenId = nextHoveredTokenId;
      testState.hoveredCheckboxId = nextHoveredCheckboxId;
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      event.preventDefault();
    }
    return;
  }

  if (answerSheetEditor.moving) {
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    const imagePoint = toAnswerSheetImageSpace(event, { allowOutside: true });
    if (!answerSheet || !imagePoint) {
      return;
    }
    const moved = moveAnswerSheetSelection(answerSheet, imagePoint);
    if (moved) {
      drawAnswerSheetCanvas();
      event.preventDefault();
    }
    return;
  }

  if (answerSheetEditor.groupSelecting) {
    const imagePoint = toAnswerSheetImageSpace(event, { allowOutside: true });
    if (!imagePoint) {
      return;
    }
    const snappedPoint = snapAnswerSheetPointToGrid(imagePoint);
    if (!snappedPoint) {
      return;
    }
    answerSheetEditor.groupSelectRect = normalizeAnswerSheetRect(
      buildRectFromPoints(
        answerSheetEditor.groupSelectStartX,
        answerSheetEditor.groupSelectStartY,
        snappedPoint.x,
        snappedPoint.y
      )
    );
    drawAnswerSheetCanvas();
    event.preventDefault();
    return;
  }

  if (answerSheetEditor.resizing) {
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    const imagePoint = toAnswerSheetImageSpace(event, { allowOutside: true });
    if (!answerSheet || !imagePoint) {
      return;
    }
    const items = getAnswerSheetItemsForMode(answerSheet, answerSheetEditor.resizeTargetType);
    const target = items.find((item) => item.id === answerSheetEditor.resizeTargetId);
    if (!target) {
      return;
    }
    const nextRect = getResizedAnswerSheetRect(
      answerSheetEditor.resizeStartRect,
      answerSheetEditor.resizeCorner,
      imagePoint,
      answerSheetEditor.resizeTargetType,
      target
    );
    const viewport = answerSheetEditor.viewport;
    const imageWidth = viewport ? viewport.imageWidth : answerSheet.width;
    const imageHeight = viewport ? viewport.imageHeight : answerSheet.height;
    const clampedRect = clampAnswerSheetRectToImageBounds(nextRect, imageWidth, imageHeight);
    if (!clampedRect) {
      return;
    }
    const normalizedItemRect =
      answerSheetEditor.resizeTargetType === ANSWER_SHEET_ITEM_TYPE_IMAGE ||
      answerSheetEditor.resizeTargetType === ANSWER_SHEET_DRAW_MODE_GROUPBOX
        ? normalizeAnswerSheetRect(clampedRect)
        : normalizeAnswerSheetItemRect(clampedRect);
    if (!normalizedItemRect) {
      return;
    }
    target.rect = normalizedItemRect;
    answerSheetEditor.resizeDirty = true;
    drawAnswerSheetCanvas();
    event.preventDefault();
    return;
  }

  if (answerSheetEditor.showAnswerPairsMode && !answerSheetEditor.drawing) {
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    let nextHoveredPairSlotId = "";
    if (answerSheet) {
      const imagePoint = toAnswerSheetImageSpace(event);
      if (imagePoint) {
        const hoveredItem = findAnswerSheetItemAtImagePoint(answerSheet, imagePoint);
        if (hoveredItem) {
          const pair = getAnswerSheetCorrectPairForItem(answerSheet, hoveredItem.itemType, hoveredItem.item.id);
          nextHoveredPairSlotId = pair ? pair.slot.id : "";
        }
      }
    }
    if (nextHoveredPairSlotId !== answerSheetEditor.hoveredAnswerPairSlotId) {
      answerSheetEditor.hoveredAnswerPairSlotId = nextHoveredPairSlotId;
      drawAnswerSheetCanvas();
    }
    return;
  }

  if (answerSheetEditor.selectGroupMode && !answerSheetEditor.drawing) {
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    let nextHoveredGroupId = "";
    let nextHoveredCheckboxGroupId = "";
    if (answerSheet) {
      const imagePoint = toAnswerSheetImageSpace(event);
      if (imagePoint) {
        const hoveredItem = findAnswerSheetItemAtImagePoint(answerSheet, imagePoint);
        if (hoveredItem) {
          const group = getAnswerSheetGroupForItem(answerSheet, hoveredItem.itemType, hoveredItem.item.id);
          if (group) {
            nextHoveredGroupId = group.id;
          } else {
            const checkboxGroup = getAnswerSheetCheckboxGroupForItem(answerSheet, hoveredItem.itemType, hoveredItem.item.id);
            nextHoveredCheckboxGroupId = checkboxGroup ? checkboxGroup.id : "";
          }
        }
      }
    }
    if (
      nextHoveredGroupId !== answerSheetEditor.hoveredGroupId ||
      nextHoveredCheckboxGroupId !== answerSheetEditor.hoveredCheckboxGroupId
    ) {
      answerSheetEditor.hoveredGroupId = nextHoveredGroupId;
      answerSheetEditor.hoveredCheckboxGroupId = nextHoveredCheckboxGroupId;
      drawAnswerSheetCanvas();
    }
    return;
  }

  if (!answerSheetEditor.drawing) {
    return;
  }
  const imagePoint = toAnswerSheetImageSpace(event, { allowOutside: true });
  if (!imagePoint) {
    return;
  }
  const snappedPoint = snapAnswerSheetPointToGrid(imagePoint);
  if (!snappedPoint) {
    return;
  }
  if (
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_SLOT ||
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN ||
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX ||
    answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_LABEL
  ) {
    const startX = answerSheetEditor.startX;
    const startY = answerSheetEditor.startY;
    const leftX = Math.min(startX, snappedPoint.x);
    const rightX = Math.max(startX, snappedPoint.x);
    if (answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
      answerSheetEditor.draftRect = normalizeAnswerSheetItemRect({
        x: startX,
        y: startY,
        width: ANSWER_SHEET_GRID_SNAP,
        height: ANSWER_SHEET_GRID_SNAP,
      });
    } else {
      answerSheetEditor.draftRect = normalizeAnswerSheetItemRect({
        x: leftX,
        y: startY,
        width: Math.max(ANSWER_SHEET_GRID_SNAP, rightX - leftX),
        height: ANSWER_SHEET_GRID_SNAP,
      });
    }
  } else {
    answerSheetEditor.draftRect = normalizeAnswerSheetRect(
      buildRectFromPoints(
        answerSheetEditor.startX,
        answerSheetEditor.startY,
        snappedPoint.x,
        snappedPoint.y
      )
    );
  }
  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
  event.preventDefault();
}

function handleAnswerSheetPointerUp(event) {
  if (!isAnswerSheetCanvasActive()) {
    return;
  }
  if (isLevelPreviewQuitWindowBlockingAnswerSheetInput()) {
    if (event) {
      event.preventDefault();
    }
    return;
  }
  if (event && event.type === "mouseleave") {
    let shouldRedraw = false;
    if (
      answerSheetEditor.selectGroupMode &&
      (answerSheetEditor.hoveredGroupId || answerSheetEditor.hoveredCheckboxGroupId)
    ) {
      answerSheetEditor.hoveredGroupId = "";
      answerSheetEditor.hoveredCheckboxGroupId = "";
      shouldRedraw = true;
    }
    if (answerSheetEditor.showAnswerPairsMode && answerSheetEditor.hoveredAnswerPairSlotId) {
      answerSheetEditor.hoveredAnswerPairSlotId = "";
      shouldRedraw = true;
    }
    if (shouldRedraw) {
      drawAnswerSheetCanvas();
    }
  }

  if (answerSheetEditor.testMode) {
    if (answerSheetEditor.panning) {
      answerSheetEditor.panning = false;
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      if (event) {
        event.preventDefault();
      }
      return;
    }
    if (!answerSheetEditor.testState || typeof answerSheetEditor.testState !== "object") {
      answerSheetEditor.testState = createAnswerSheetEditorTestState();
    }
    const testState = answerSheetEditor.testState;
    if (isRuntimeAnswerSheetCompletionHoldActive(testState)) {
      if (event) {
        event.preventDefault();
      }
      return;
    }
    if (testState.resultsButtonHoldActive) {
      const canvasPoint =
        event && event.type !== "mouseleave" ? getCanvasPoint(event, elements.answerSheetCanvas) : null;
      const releasedInside = canvasPoint ? isPointInsideAnswerSheetTestResultsButton(canvasPoint) : false;
      const holdProgress = getAnswerSheetTestResultsButtonHoldProgress(testState);
      const holdCompleted = releasedInside && holdProgress >= 1;
      startAnswerSheetTestResultsButtonReleaseReverse(testState, holdProgress);
      if (holdCompleted) {
        testState.showResults = !Boolean(testState.showResults);
      }
      testState.hoveredTokenId = "";
      testState.hoveredCheckboxId = "";
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      if (event) {
        event.preventDefault();
      }
      return;
    }
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    const imagePoint = event && event.type !== "mouseleave" ? toAnswerSheetImageSpace(event) : null;
    if (answerSheet) {
      endAnswerSheetTestTokenDrag(answerSheet, imagePoint);
      syncAnswerSheetTestState(answerSheet);
      if (event && event.type === "mouseleave") {
        testState.hoveredTokenId = "";
        testState.hoveredCheckboxId = "";
      } else {
        const hoveredToken = imagePoint ? findAnswerSheetTestTokenAtImagePoint(answerSheet, imagePoint) : null;
        const hoveredCheckbox = hoveredToken
          ? null
          : imagePoint
          ? findAnswerSheetTestCheckboxAtImagePoint(answerSheet, imagePoint)
          : null;
        testState.hoveredTokenId = hoveredToken ? hoveredToken.id : "";
        testState.hoveredCheckboxId = hoveredCheckbox ? hoveredCheckbox.id : "";
      }
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
    }
    if (event) {
      event.preventDefault();
    }
    return;
  }

  if (answerSheetEditor.panning) {
    answerSheetEditor.panning = false;
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    if (event) {
      event.preventDefault();
    }
    return;
  }

  if (answerSheetEditor.moving) {
    const moveStartedFromType = answerSheetEditor.moveStartItemType;
    const moveStartedFromId = answerSheetEditor.moveStartItemId;
    const movedSelection = answerSheetEditor.moveDirty;
    answerSheetEditor.moving = false;
    answerSheetEditor.moveStartX = 0;
    answerSheetEditor.moveStartY = 0;
    answerSheetEditor.moveStartRects = null;
    answerSheetEditor.moveStartItemType = null;
    answerSheetEditor.moveStartItemId = "";
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    if (movedSelection && answerSheet) {
      pruneAnswerSheetLinks(answerSheet);
      saveState();
      renderLevelAnswerSheetPanel();
      renderAnswerSheetEditorPanels();
    }
    answerSheetEditor.moveDirty = false;
    const shouldStartTokenInlineEdit =
      !movedSelection &&
      moveStartedFromType === ANSWER_SHEET_DRAW_MODE_TOKEN &&
      moveStartedFromId &&
      answerSheet &&
      (!event || event.type !== "mouseleave") &&
      answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_NONE &&
      answerSheetEditor.selectedSlotIds.length === 0 &&
      answerSheetEditor.selectedTokenIds.length === 1 &&
      answerSheetEditor.selectedCheckboxIds.length === 0 &&
      answerSheetEditor.selectedLabelIds.length === 0 &&
      answerSheetEditor.selectedGroupBoxIds.length === 0 &&
      answerSheetEditor.selectedPlacedImageIds.length === 0 &&
      answerSheetEditor.selectedTokenIds[0] === moveStartedFromId;
    const shouldStartLabelInlineEdit =
      !movedSelection &&
      moveStartedFromType === ANSWER_SHEET_DRAW_MODE_LABEL &&
      moveStartedFromId &&
      answerSheet &&
      (!event || event.type !== "mouseleave") &&
      answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_NONE &&
      answerSheetEditor.selectedSlotIds.length === 0 &&
      answerSheetEditor.selectedTokenIds.length === 0 &&
      answerSheetEditor.selectedCheckboxIds.length === 0 &&
      answerSheetEditor.selectedLabelIds.length === 1 &&
      answerSheetEditor.selectedGroupBoxIds.length === 0 &&
      answerSheetEditor.selectedPlacedImageIds.length === 0 &&
      answerSheetEditor.selectedLabelIds[0] === moveStartedFromId;
    const shouldStartGroupBoxInlineEdit =
      !movedSelection &&
      moveStartedFromType === ANSWER_SHEET_DRAW_MODE_GROUPBOX &&
      moveStartedFromId &&
      answerSheet &&
      (!event || event.type !== "mouseleave") &&
      answerSheetEditor.drawMode === ANSWER_SHEET_DRAW_MODE_NONE &&
      answerSheetEditor.selectedSlotIds.length === 0 &&
      answerSheetEditor.selectedTokenIds.length === 0 &&
      answerSheetEditor.selectedCheckboxIds.length === 0 &&
      answerSheetEditor.selectedLabelIds.length === 0 &&
      answerSheetEditor.selectedGroupBoxIds.length === 1 &&
      answerSheetEditor.selectedPlacedImageIds.length === 0 &&
      answerSheetEditor.selectedGroupBoxIds[0] === moveStartedFromId;
    const shouldStartInlineEdit =
      shouldStartTokenInlineEdit || shouldStartLabelInlineEdit || shouldStartGroupBoxInlineEdit;
    if (shouldStartInlineEdit) {
      const started = beginAnswerSheetTokenInlineEdit(moveStartedFromId, moveStartedFromType);
      if (started) {
        if (event) {
          event.preventDefault();
        }
        return;
      }
    }
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    if (event) {
      event.preventDefault();
    }
    return;
  }

  if (answerSheetEditor.groupSelecting) {
    answerSheetEditor.groupSelecting = false;
    const level = getAnswerSheetEditorLevel();
    const answerSheet = level ? getAnswerSheetForLevel(level) : null;
    const selectRect = normalizeAnswerSheetRect(answerSheetEditor.groupSelectRect);
    answerSheetEditor.groupSelectRect = null;
    if (answerSheet && selectRect) {
      const hitSlotIds = answerSheet.slots
        .filter((slot) => doAnswerSheetRectsIntersect(slot.rect, selectRect))
        .map((slot) => slot.id);
      const hitTokenIds = answerSheet.tokens
        .filter((token) => doAnswerSheetRectsIntersect(token.rect, selectRect))
        .map((token) => token.id);
      const hitCheckboxIds = (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [])
        .filter((checkbox) => doAnswerSheetRectsIntersect(checkbox.rect, selectRect))
        .map((checkbox) => checkbox.id);
      const hitLabelIds = (Array.isArray(answerSheet.labels) ? answerSheet.labels : [])
        .filter((label) => doAnswerSheetRectsIntersect(label.rect, selectRect))
        .map((label) => label.id);
        const hitGroupBoxIds = (Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [])
        .filter((groupBox) =>
          doAnswerSheetRectsIntersect(getAnswerSheetGroupBoxSelectIconRect(groupBox.rect), selectRect)
        )
        .map((groupBox) => groupBox.id);
      const hitPlacedImageIds = (Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [])
        .filter((placedImage) => doAnswerSheetRectsIntersect(placedImage.rect, selectRect))
        .map((placedImage) => placedImage.id);
      if (answerSheetEditor.groupSelectAppend) {
        answerSheetEditor.selectedSlotIds = normalizeInterfaceImageIdArray([
          ...answerSheetEditor.selectedSlotIds,
          ...hitSlotIds,
        ]);
        answerSheetEditor.selectedTokenIds = normalizeInterfaceImageIdArray([
          ...answerSheetEditor.selectedTokenIds,
          ...hitTokenIds,
        ]);
        answerSheetEditor.selectedCheckboxIds = normalizeInterfaceImageIdArray([
          ...answerSheetEditor.selectedCheckboxIds,
          ...hitCheckboxIds,
        ]);
        answerSheetEditor.selectedLabelIds = normalizeInterfaceImageIdArray([
          ...answerSheetEditor.selectedLabelIds,
          ...hitLabelIds,
        ]);
        answerSheetEditor.selectedGroupBoxIds = normalizeInterfaceImageIdArray([
          ...answerSheetEditor.selectedGroupBoxIds,
          ...hitGroupBoxIds,
        ]);
        answerSheetEditor.selectedPlacedImageIds = normalizeInterfaceImageIdArray([
          ...answerSheetEditor.selectedPlacedImageIds,
          ...hitPlacedImageIds,
        ]);
      } else {
        answerSheetEditor.selectedSlotIds = hitSlotIds;
        answerSheetEditor.selectedTokenIds = hitTokenIds;
        answerSheetEditor.selectedCheckboxIds = hitCheckboxIds;
        answerSheetEditor.selectedLabelIds = hitLabelIds;
        answerSheetEditor.selectedGroupBoxIds = hitGroupBoxIds;
        answerSheetEditor.selectedPlacedImageIds = hitPlacedImageIds;
      }
      answerSheetEditor.selectedGroupId = "";
      answerSheetEditor.selectedCheckboxGroupId = "";
      answerSheetEditor.groupSelectAppend = false;
      renderAnswerSheetEditorPanels();
      drawAnswerSheetCanvas();
    }
    answerSheetEditor.groupSelectAppend = false;
    if (event) {
      event.preventDefault();
    }
    return;
  }

  if (answerSheetEditor.resizing) {
    answerSheetEditor.resizing = false;
    answerSheetEditor.resizeTargetType = null;
    answerSheetEditor.resizeTargetId = null;
    answerSheetEditor.resizeCorner = null;
    answerSheetEditor.resizeStartRect = null;
    if (answerSheetEditor.resizeDirty) {
      const level = getAnswerSheetEditorLevel();
      const answerSheet = level ? getAnswerSheetForLevel(level) : null;
      if (answerSheet) {
        pruneAnswerSheetLinks(answerSheet);
        saveState();
        renderLevelAnswerSheetPanel();
        renderAnswerSheetEditorPanels();
      }
    }
    answerSheetEditor.resizeDirty = false;
    drawAnswerSheetCanvas();
    setAnswerSheetEditorHint();
    if (event) {
      event.preventDefault();
    }
    return;
  }

  if (!answerSheetEditor.drawing) {
    return;
  }
  answerSheetEditor.drawing = false;
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  const viewport = answerSheetEditor.viewport;
  const imageWidth = viewport ? viewport.imageWidth : answerSheet ? answerSheet.width : ANSWER_SHEET_DEFAULT_WIDTH;
  const imageHeight = viewport ? viewport.imageHeight : answerSheet ? answerSheet.height : ANSWER_SHEET_DEFAULT_HEIGHT;
  const drawMode = answerSheetEditor.drawMode;
  const normalizedRect =
    drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX
      ? normalizeAnswerSheetRect(clampAnswerSheetRectToImageBounds(answerSheetEditor.draftRect, imageWidth, imageHeight))
      : normalizeAnswerSheetItemRect(clampAnswerSheetRectToImageBounds(answerSheetEditor.draftRect, imageWidth, imageHeight));
  answerSheetEditor.draftRect = null;

  if (answerSheet && normalizedRect) {
    const isGroupBoxMode = drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX;
    const isCheckboxMode = drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX;
    const shouldUseDefaultSize = isGroupBoxMode
      ? normalizedRect.width <= ANSWER_SHEET_GRID_SNAP || normalizedRect.height <= ANSWER_SHEET_GRID_SNAP
      : isCheckboxMode
      ? true
      : normalizedRect.width <= ANSWER_SHEET_GRID_SNAP;
    const baseRect = shouldUseDefaultSize
      ? createAnswerSheetDefaultRectAtPoint(
          { x: answerSheetEditor.startX, y: answerSheetEditor.startY },
          imageWidth,
          imageHeight,
          {
            widthUnits: isGroupBoxMode
              ? ANSWER_SHEET_GROUPBOX_DEFAULT_WIDTH_UNITS
              : isCheckboxMode
              ? ANSWER_SHEET_GRID_SNAP
              : ANSWER_SHEET_NEW_ITEM_DEFAULT_WIDTH_UNITS,
            heightUnits: isGroupBoxMode
              ? ANSWER_SHEET_GROUPBOX_DEFAULT_HEIGHT_UNITS
              : isCheckboxMode
              ? ANSWER_SHEET_GRID_SNAP
              : ANSWER_SHEET_NEW_ITEM_DEFAULT_HEIGHT_UNITS,
          }
        )
      : normalizedRect;
    const normalizedBaseRect = isGroupBoxMode ? normalizeAnswerSheetRect(baseRect) : normalizeAnswerSheetItemRect(baseRect);
    if (!normalizedBaseRect) {
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      if (event) {
        event.preventDefault();
      }
      return;
    }
    if (drawMode === ANSWER_SHEET_DRAW_MODE_SLOT) {
      const slotId = createId("answer_slot");
      answerSheet.slots.push({
        id: slotId,
        rect: normalizedBaseRect,
        correctTokenId: "",
      });
      setAnswerSheetSingleSelection(ANSWER_SHEET_DRAW_MODE_SLOT, slotId);
    } else if (drawMode === ANSWER_SHEET_DRAW_MODE_TOKEN) {
      const tokenId = createId("answer_token");
      answerSheet.tokens.push({
        id: tokenId,
        rect: normalizedBaseRect,
        text: "",
      });
      setAnswerSheetSingleSelection(ANSWER_SHEET_DRAW_MODE_TOKEN, tokenId);
    } else if (drawMode === ANSWER_SHEET_DRAW_MODE_CHECKBOX) {
      const checkboxId = createId("answer_checkbox");
      answerSheet.checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
      answerSheet.checkboxes.push({
        id: checkboxId,
        rect: normalizeAnswerSheetItemRect({
          x: normalizedBaseRect.x,
          y: normalizedBaseRect.y,
          width: ANSWER_SHEET_GRID_SNAP,
          height: ANSWER_SHEET_GRID_SNAP,
        }),
      });
      setAnswerSheetSingleSelection(ANSWER_SHEET_DRAW_MODE_CHECKBOX, checkboxId);
    } else if (drawMode === ANSWER_SHEET_DRAW_MODE_LABEL) {
      const labelId = createId("answer_label");
      answerSheet.labels.push({
        id: labelId,
        rect: normalizedBaseRect,
        text: "Label",
      });
      setAnswerSheetSingleSelection(ANSWER_SHEET_DRAW_MODE_LABEL, labelId);
    } else if (drawMode === ANSWER_SHEET_DRAW_MODE_GROUPBOX) {
      const groupBoxId = createId("answer_groupbox");
      answerSheet.groupBoxes = Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
      answerSheet.groupBoxes.push({
        id: groupBoxId,
        rect: normalizedBaseRect,
        text: "Group Box",
      });
      setAnswerSheetSingleSelection(ANSWER_SHEET_DRAW_MODE_GROUPBOX, groupBoxId);
    } else {
      drawAnswerSheetCanvas();
      setAnswerSheetEditorHint();
      if (event) {
        event.preventDefault();
      }
      return;
    }
    pruneAnswerSheetLinks(answerSheet);
    saveState();
    renderLevelAnswerSheetPanel();
    renderAnswerSheetEditorPanels();
  }

  drawAnswerSheetCanvas();
  setAnswerSheetEditorHint();
  if (event) {
    event.preventDefault();
  }
}

function handleAnswerSlotListClick(event) {
  const removeButton = event.target.closest("button[data-remove-answer-slot-id]");
  if (!removeButton) {
    return;
  }
  const slotId = removeButton.dataset.removeAnswerSlotId;
  const level = getAnswerSheetEditorLevel();
  if (!slotId || !level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const nextSlots = answerSheet.slots.filter((slot) => slot.id !== slotId);
  if (nextSlots.length === answerSheet.slots.length) {
    return;
  }
  answerSheet.slots = nextSlots;
  answerSheetEditor.selectedSlotIds = answerSheetEditor.selectedSlotIds.filter((id) => id !== slotId);
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerSlotListChange(event) {
  const selectToggle = event.target.closest("input[data-answer-slot-select-id]");
  if (selectToggle) {
    const slotId = selectToggle.dataset.answerSlotSelectId;
    if (!slotId) {
      return;
    }
    if (selectToggle.checked) {
      if (!answerSheetEditor.selectedSlotIds.includes(slotId)) {
        answerSheetEditor.selectedSlotIds.push(slotId);
      }
    } else {
      answerSheetEditor.selectedSlotIds = answerSheetEditor.selectedSlotIds.filter((id) => id !== slotId);
    }
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  if (applyAnswerSheetItemStyleControlChange(event, ANSWER_SHEET_DRAW_MODE_SLOT)) {
    return;
  }
}

function handleAnswerSlotListInput(event) {
  applyAnswerSheetItemStyleControlChange(event, ANSWER_SHEET_DRAW_MODE_SLOT);
}

function applyAnswerSheetItemStyleControlChange(event, itemType) {
  if (!event || !event.target) {
    return false;
  }
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    return false;
  }
  const isToken = itemType === ANSWER_SHEET_DRAW_MODE_TOKEN;
  const isLabel = itemType === ANSWER_SHEET_DRAW_MODE_LABEL;
  if (!isToken && !isLabel) {
    return false;
  }
  const idPrefix = isToken ? "answerToken" : "answerLabel";
  const textDatasetKey = `${idPrefix}TextId`;
  const target = event.target;
  const itemId = target.dataset[textDatasetKey];
  if (!itemId) {
    return false;
  }
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return false;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const items = isToken
    ? Array.isArray(answerSheet.tokens)
      ? answerSheet.tokens
      : []
    : Array.isArray(answerSheet.labels)
    ? answerSheet.labels
    : [];
  const item = items.find((entry) => entry.id === itemId);
  if (!item) {
    return false;
  }
  item.text = normalizeAnswerSheetItemText(target.value || "", "");
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  drawAnswerSheetCanvas();
  return true;
}

function handleAnswerTokenListClick(event) {
  const removeButton = event.target.closest("button[data-remove-answer-token-id]");
  if (!removeButton) {
    return;
  }
  const tokenId = removeButton.dataset.removeAnswerTokenId;
  const level = getAnswerSheetEditorLevel();
  if (!tokenId || !level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const nextTokens = answerSheet.tokens.filter((token) => token.id !== tokenId);
  if (nextTokens.length === answerSheet.tokens.length) {
    return;
  }
  answerSheet.tokens = nextTokens;
  answerSheetEditor.selectedTokenIds = answerSheetEditor.selectedTokenIds.filter((id) => id !== tokenId);
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerTokenListChange(event) {
  const selectToggle = event.target.closest("input[data-answer-token-select-id]");
  if (selectToggle) {
    const tokenId = selectToggle.dataset.answerTokenSelectId;
    if (!tokenId) {
      return;
    }
    if (selectToggle.checked) {
      if (!answerSheetEditor.selectedTokenIds.includes(tokenId)) {
        answerSheetEditor.selectedTokenIds.push(tokenId);
      }
    } else {
      answerSheetEditor.selectedTokenIds = answerSheetEditor.selectedTokenIds.filter((id) => id !== tokenId);
    }
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  if (applyAnswerSheetItemStyleControlChange(event, ANSWER_SHEET_DRAW_MODE_TOKEN)) {
    return;
  }
}

function handleAnswerTokenListInput(event) {
  applyAnswerSheetItemStyleControlChange(event, ANSWER_SHEET_DRAW_MODE_TOKEN);
}

function handleAnswerLabelListClick(event) {
  const removeButton = event.target.closest("button[data-remove-answer-label-id]");
  if (!removeButton) {
    return;
  }
  const labelId = removeButton.dataset.removeAnswerLabelId;
  const level = getAnswerSheetEditorLevel();
  if (!labelId || !level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const currentLabels = Array.isArray(answerSheet.labels) ? answerSheet.labels : [];
  const nextLabels = currentLabels.filter((label) => label.id !== labelId);
  if (nextLabels.length === currentLabels.length) {
    return;
  }
  answerSheet.labels = nextLabels;
  answerSheetEditor.selectedLabelIds = answerSheetEditor.selectedLabelIds.filter((id) => id !== labelId);
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerLabelListChange(event) {
  const selectToggle = event.target.closest("input[data-answer-label-select-id]");
  if (selectToggle) {
    const labelId = selectToggle.dataset.answerLabelSelectId;
    if (!labelId) {
      return;
    }
    if (selectToggle.checked) {
      if (!answerSheetEditor.selectedLabelIds.includes(labelId)) {
        answerSheetEditor.selectedLabelIds.push(labelId);
      }
    } else {
      answerSheetEditor.selectedLabelIds = answerSheetEditor.selectedLabelIds.filter((id) => id !== labelId);
    }
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  if (applyAnswerSheetItemStyleControlChange(event, ANSWER_SHEET_DRAW_MODE_LABEL)) {
    return;
  }
}

function handleAnswerLabelListInput(event) {
  applyAnswerSheetItemStyleControlChange(event, ANSWER_SHEET_DRAW_MODE_LABEL);
}

function createAnswerSheetGroupFromCurrentSelection(answerSheet) {
  const tokenIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedTokenIds).filter((tokenId) =>
    answerSheet.tokens.some((token) => token.id === tokenId)
  );
  const slotIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedSlotIds).filter((slotId) =>
    answerSheet.slots.some((slot) => slot.id === slotId)
  );
  if (!tokenIds.length || !slotIds.length) {
    return false;
  }

  const groupName = `Group ${answerSheet.groups.length + 1}`;
  const groupId = createId("answer_group");
  answerSheet.groups.push({
    id: groupId,
    name: groupName,
    tokenIds,
    slotIds,
    allowTokenReuse: false,
  });
  pruneAnswerSheetLinks(answerSheet);
  applyAnswerSheetGroupSelection(answerSheet, groupId);
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  return true;
}

function createAnswerSheetCheckboxGroupFromCurrentSelection(answerSheet) {
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  const checkboxIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedCheckboxIds).filter((checkboxId) =>
    checkboxes.some((checkbox) => checkbox.id === checkboxId)
  );
  if (!checkboxIds.length) {
    return false;
  }
  answerSheet.checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  const groupName = `Checkbox Group ${answerSheet.checkboxGroups.length + 1}`;
  answerSheet.checkboxGroups.push({
    id: createId("answer_checkbox_group"),
    name: groupName,
    checkboxIds,
    correctCheckboxId: "",
  });
  pruneAnswerSheetLinks(answerSheet);
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  return true;
}

function toggleAnswerSheetGroupSelectionMode() {
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  if (!answerSheet) {
    return;
  }
  answerSheetEditor.selectGroupMode = !answerSheetEditor.selectGroupMode;
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  answerSheetEditor.drawing = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.panning = false;
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  if (answerSheetEditor.selectGroupMode) {
    answerSheetEditor.showAnswerPairsMode = false;
    answerSheetEditor.hoveredAnswerPairSlotId = "";
  } else {
    answerSheetEditor.hoveredGroupId = "";
    answerSheetEditor.hoveredCheckboxGroupId = "";
  }
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function deleteSelectedAnswerSheetGroup() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedGroup = getAnswerSheetGroupById(answerSheet, answerSheetEditor.selectedGroupId);
  if (!selectedGroup) {
    window.alert("Select a group first.");
    return;
  }
  const groupLabel = selectedGroup.name || "this group";
  const accepted = window.confirm(`Delete ${groupLabel}?`);
  if (!accepted) {
    return;
  }
  answerSheet.groups = answerSheet.groups.filter((group) => group.id !== selectedGroup.id);
  answerSheetEditor.selectedGroupId = "";
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.selectedCheckboxGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  answerSheetEditor.selectedSlotIds = [];
  answerSheetEditor.selectedTokenIds = [];
  answerSheetEditor.selectedCheckboxIds = [];
  answerSheetEditor.selectedLabelIds = [];
  answerSheetEditor.selectedGroupBoxIds = [];
  answerSheetEditor.selectedPlacedImageIds = [];
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function showAnswerSheetAnswerPairs() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  pruneAnswerSheetLinks(answerSheet);
  const answerPairs = getAnswerSheetCorrectAnswerPairs(answerSheet);
  if (!answerPairs.length) {
    answerSheetEditor.showAnswerPairsMode = false;
    answerSheetEditor.hoveredAnswerPairSlotId = "";
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }
  answerSheetEditor.showAnswerPairsMode = !answerSheetEditor.showAnswerPairsMode;
  if (answerSheetEditor.showAnswerPairsMode) {
    answerSheetEditor.selectGroupMode = false;
    answerSheetEditor.hoveredGroupId = "";
    answerSheetEditor.hoveredCheckboxGroupId = "";
  }
  if (!answerSheetEditor.showAnswerPairsMode) {
    answerSheetEditor.hoveredAnswerPairSlotId = "";
  }
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  answerSheetEditor.drawing = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.panning = false;
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function setAnswerSheetCorrectAnswerFromSelection() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedSlotIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedSlotIds).filter((slotId) =>
    answerSheet.slots.some((slot) => slot.id === slotId)
  );
  const selectedTokenIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedTokenIds).filter((tokenId) =>
    answerSheet.tokens.some((token) => token.id === tokenId)
  );
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  const selectedCheckboxIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedCheckboxIds).filter((checkboxId) =>
    checkboxes.some((checkbox) => checkbox.id === checkboxId)
  );
  const labels = Array.isArray(answerSheet.labels) ? answerSheet.labels : [];
  const selectedLabelIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedLabelIds).filter((labelId) =>
    labels.some((label) => label.id === labelId)
  );
  const groupBoxes = Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
  const selectedGroupBoxIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedGroupBoxIds).filter((groupBoxId) =>
    groupBoxes.some((groupBox) => groupBox.id === groupBoxId)
  );
  const placedImages = Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [];
  const selectedPlacedImageIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedPlacedImageIds).filter(
    (placedImageId) => placedImages.some((placedImage) => placedImage.id === placedImageId)
  );
  if (
    selectedSlotIds.length !== 1 ||
    selectedTokenIds.length !== 1 ||
    selectedCheckboxIds.length > 0 ||
    selectedLabelIds.length > 0 ||
    selectedGroupBoxIds.length > 0 ||
    selectedPlacedImageIds.length > 0
  ) {
    window.alert("Select exactly one answer slot and one answer token before setting the correct answer.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const slot = answerSheet.slots.find((entry) => entry.id === selectedSlotIds[0]);
  const token = answerSheet.tokens.find((entry) => entry.id === selectedTokenIds[0]);
  if (!slot || !token) {
    window.alert("Could not find the selected slot/token. Please reselect and try again.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const selectedPairReusable = isAnswerSheetSlotTokenPairReusable(answerSheet, slot.id, token.id);
  const conflictingSlot = selectedPairReusable
    ? null
    : answerSheet.slots.find((entry) => entry.id !== slot.id && entry.correctTokenId === token.id);
  if (conflictingSlot) {
    const tokenLabel = getAnswerSheetTokenLabel(answerSheet, token.id);
    const slotLabel = getAnswerSheetSlotLabel(answerSheet, conflictingSlot.id);
    window.alert(`${tokenLabel} is already assigned to ${slotLabel}. Each token can only be the correct answer for one slot.`);
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  slot.correctTokenId = token.id;
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function setAnswerSheetCorrectCheckboxFromSelection() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedSlotIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedSlotIds).filter((slotId) =>
    answerSheet.slots.some((slot) => slot.id === slotId)
  );
  const selectedTokenIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedTokenIds).filter((tokenId) =>
    answerSheet.tokens.some((token) => token.id === tokenId)
  );
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  const selectedCheckboxIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedCheckboxIds).filter((checkboxId) =>
    checkboxes.some((checkbox) => checkbox.id === checkboxId)
  );
  const labels = Array.isArray(answerSheet.labels) ? answerSheet.labels : [];
  const selectedLabelIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedLabelIds).filter((labelId) =>
    labels.some((label) => label.id === labelId)
  );
  const groupBoxes = Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [];
  const selectedGroupBoxIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedGroupBoxIds).filter((groupBoxId) =>
    groupBoxes.some((groupBox) => groupBox.id === groupBoxId)
  );
  const placedImages = Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [];
  const selectedPlacedImageIds = normalizeInterfaceImageIdArray(answerSheetEditor.selectedPlacedImageIds).filter(
    (placedImageId) => placedImages.some((placedImage) => placedImage.id === placedImageId)
  );
  if (
    selectedCheckboxIds.length !== 1 ||
    selectedSlotIds.length > 0 ||
    selectedTokenIds.length > 0 ||
    selectedLabelIds.length > 0 ||
    selectedGroupBoxIds.length > 0 ||
    selectedPlacedImageIds.length > 0
  ) {
    window.alert("Select exactly one checkbox before setting the correct checkbox.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const checkboxId = selectedCheckboxIds[0];
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  const owningGroups = checkboxGroups.filter((group) =>
    normalizeInterfaceImageIdArray(group.checkboxIds).includes(checkboxId)
  );
  if (!owningGroups.length) {
    window.alert("The selected checkbox is not in a checkbox group. Create a checkbox group first.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }
  if (owningGroups.length > 1) {
    window.alert(
      "The selected checkbox belongs to multiple checkbox groups. Keep it in only one group, then set the correct checkbox."
    );
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const owningGroup = owningGroups[0];
  owningGroup.correctCheckboxId = checkboxId;
  answerSheetEditor.selectedCheckboxGroupId = owningGroup.id;
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function setAnswerSheetSelectedGroupTokenReuse(allowTokenReuse, options = {}) {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return false;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedGroup = getAnswerSheetGroupById(answerSheet, answerSheetEditor.selectedGroupId);
  if (!selectedGroup) {
    if (options.showAlertOnMissingGroup !== false) {
      window.alert("Select a slot/token group first, then set its multi-slot token mode.");
    }
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return false;
  }
  selectedGroup.allowTokenReuse = allowTokenReuse === true;
  pruneAnswerSheetLinks(answerSheet);
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
  return true;
}

function toggleAnswerSheetSelectedGroupTokenReuse() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const selectedGroup = getAnswerSheetGroupById(answerSheet, answerSheetEditor.selectedGroupId);
  if (!selectedGroup) {
    window.alert("Select a slot/token group first, then toggle its multi-slot token mode.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }
  setAnswerSheetSelectedGroupTokenReuse(selectedGroup.allowTokenReuse !== true, { showAlertOnMissingGroup: false });
}

function handleAnswerSheetGroupMultiSlotChange(event) {
  const nextChecked = Boolean(event && event.target && event.target.checked);
  setAnswerSheetSelectedGroupTokenReuse(nextChecked, { showAlertOnMissingGroup: true });
}

function createAnswerSheetGroupRuleFromSelection() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const created = createAnswerSheetGroupFromCurrentSelection(answerSheet);
  if (!created) {
    window.alert("Select at least one answer slot and one answer token before creating the group.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function createAnswerSheetCheckboxGroupRuleFromSelection() {
  const level = getAnswerSheetEditorLevel();
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const created = createAnswerSheetCheckboxGroupFromCurrentSelection(answerSheet);
  if (!created) {
    window.alert("Select one or more checkboxes before creating a checkbox group.");
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }
  saveState();
  renderLevelAnswerSheetPanel();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function handleAnswerGroupListClick(event) {
  const removeButton = event.target.closest("button[data-remove-answer-group-id]");
  if (removeButton) {
    const groupId = removeButton.dataset.removeAnswerGroupId;
    const level = getAnswerSheetEditorLevel();
    if (!groupId || !level) {
      return;
    }
    const answerSheet = getAnswerSheetForLevel(level);
    const nextGroups = answerSheet.groups.filter((group) => group.id !== groupId);
    if (nextGroups.length === answerSheet.groups.length) {
      return;
    }
    answerSheet.groups = nextGroups;
    saveState();
    renderLevelAnswerSheetPanel();
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const toggleTokenReuseButton = event.target.closest("button[data-toggle-answer-group-token-reuse-id]");
  if (toggleTokenReuseButton) {
    const groupId = toggleTokenReuseButton.dataset.toggleAnswerGroupTokenReuseId;
    const level = getAnswerSheetEditorLevel();
    if (!groupId || !level) {
      return;
    }
    const answerSheet = getAnswerSheetForLevel(level);
    const group = answerSheet.groups.find((entry) => entry.id === groupId);
    if (!group) {
      return;
    }
    group.allowTokenReuse = group.allowTokenReuse !== true;
    pruneAnswerSheetLinks(answerSheet);
    saveState();
    renderLevelAnswerSheetPanel();
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const removeCheckboxGroupButton = event.target.closest("button[data-remove-answer-checkbox-group-id]");
  if (removeCheckboxGroupButton) {
    const checkboxGroupId = removeCheckboxGroupButton.dataset.removeAnswerCheckboxGroupId;
    const level = getAnswerSheetEditorLevel();
    if (!checkboxGroupId || !level) {
      return;
    }
    const answerSheet = getAnswerSheetForLevel(level);
    const nextCheckboxGroups = (Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : []).filter(
      (group) => group.id !== checkboxGroupId
    );
    if (nextCheckboxGroups.length === (Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups.length : 0)) {
      return;
    }
    answerSheet.checkboxGroups = nextCheckboxGroups;
    saveState();
    renderLevelAnswerSheetPanel();
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const useSelectionButton = event.target.closest("button[data-use-answer-group-id]");
  if (useSelectionButton) {
    const groupId = useSelectionButton.dataset.useAnswerGroupId;
    const level = getAnswerSheetEditorLevel();
    if (!groupId || !level) {
      return;
    }
    const answerSheet = getAnswerSheetForLevel(level);
    const group = answerSheet.groups.find((entry) => entry.id === groupId);
    if (!group) {
      return;
    }
    applyAnswerSheetGroupSelection(answerSheet, group.id);
    answerSheetEditor.hoveredGroupId = group.id;
    answerSheetEditor.hoveredCheckboxGroupId = "";
    renderAnswerSheetEditorPanels();
    drawAnswerSheetCanvas();
    return;
  }

  const useCheckboxGroupSelectionButton = event.target.closest("button[data-use-answer-checkbox-group-id]");
  if (!useCheckboxGroupSelectionButton) {
    return;
  }
  const checkboxGroupId = useCheckboxGroupSelectionButton.dataset.useAnswerCheckboxGroupId;
  const level = getAnswerSheetEditorLevel();
  if (!checkboxGroupId || !level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const checkboxGroup = (Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : []).find(
    (entry) => entry.id === checkboxGroupId
  );
  if (!checkboxGroup) {
    return;
  }
  applyAnswerSheetCheckboxGroupSelection(answerSheet, checkboxGroup.id);
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = checkboxGroup.id;
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function pruneAnswerSheetLinks(answerSheet) {
  if (!answerSheet || typeof answerSheet !== "object") {
    return;
  }
  answerSheet.tokens = ensureUniqueIds(
    (Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [])
      .map(normalizeAnswerSheetToken)
      .filter(Boolean),
    "answer_token"
  );
  answerSheet.slots = ensureUniqueIds(
    (Array.isArray(answerSheet.slots) ? answerSheet.slots : [])
      .map(normalizeAnswerSheetSlot)
      .filter(Boolean),
    "answer_slot"
  );
  answerSheet.labels = ensureUniqueIds(
    (Array.isArray(answerSheet.labels) ? answerSheet.labels : [])
      .map(normalizeAnswerSheetLabel)
      .filter(Boolean),
    "answer_label"
  );
  answerSheet.checkboxes = ensureUniqueIds(
    (Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [])
      .map(normalizeAnswerSheetCheckbox)
      .filter(Boolean),
    "answer_checkbox"
  );
  answerSheet.groupBoxes = ensureUniqueIds(
    (Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes : [])
      .map(normalizeAnswerSheetGroupBox)
      .filter(Boolean),
    "answer_groupbox"
  );
  answerSheet.placedImages = ensureUniqueIds(
    (Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [])
      .map(normalizeAnswerSheetPlacedImage)
      .filter(Boolean),
    "answer_sheet_image"
  );
  const tokenIdSet = new Set(answerSheet.tokens.map((token) => token.id));
  const slotIdSet = new Set(answerSheet.slots.map((slot) => slot.id));
  const labelIdSet = new Set(answerSheet.labels.map((label) => label.id));
  const checkboxIdSet = new Set(answerSheet.checkboxes.map((checkbox) => checkbox.id));
  const groupBoxIdSet = new Set(answerSheet.groupBoxes.map((groupBox) => groupBox.id));
  const placedImageIdSet = new Set(answerSheet.placedImages.map((placedImage) => placedImage.id));
  const claimedCorrectTokenIds = new Set();
  for (const slot of answerSheet.slots) {
    if (!tokenIdSet.has(slot.correctTokenId)) {
      slot.correctTokenId = "";
      continue;
    }
    if (!slot.correctTokenId) {
      continue;
    }
    const reusablePair = isAnswerSheetSlotTokenPairReusable(answerSheet, slot.id, slot.correctTokenId);
    if (reusablePair) {
      continue;
    }
    if (claimedCorrectTokenIds.has(slot.correctTokenId)) {
      slot.correctTokenId = "";
      continue;
    }
    claimedCorrectTokenIds.add(slot.correctTokenId);
  }
  answerSheet.groups = ensureUniqueIds(
    (Array.isArray(answerSheet.groups) ? answerSheet.groups : [])
      .map(normalizeAnswerSheetGroup)
      .filter(Boolean),
    "answer_group"
  )
    .map((group) => ({
      ...group,
      tokenIds: normalizeInterfaceImageIdArray(group.tokenIds).filter((id) => tokenIdSet.has(id)),
      slotIds: normalizeInterfaceImageIdArray(group.slotIds).filter((id) => slotIdSet.has(id)),
      allowTokenReuse: group.allowTokenReuse === true,
    }))
    .filter((group) => group.tokenIds.length && group.slotIds.length);
  answerSheet.checkboxGroups = ensureUniqueIds(
    (Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [])
      .map(normalizeAnswerSheetCheckboxGroup)
      .filter(Boolean),
    "answer_checkbox_group"
  )
    .map((group) => {
      const checkboxIds = normalizeInterfaceImageIdArray(group.checkboxIds).filter((id) => checkboxIdSet.has(id));
      const correctCheckboxId = String(group.correctCheckboxId || "");
      return {
        ...group,
        checkboxIds,
        correctCheckboxId: checkboxIds.includes(correctCheckboxId) ? correctCheckboxId : "",
      };
    })
    .filter((group) => group.checkboxIds.length);
  const groupIdSet = new Set(answerSheet.groups.map((group) => group.id));
  const checkboxGroupIdSet = new Set(answerSheet.checkboxGroups.map((group) => group.id));
  answerSheetEditor.selectedTokenIds = answerSheetEditor.selectedTokenIds.filter((id) => tokenIdSet.has(id));
  answerSheetEditor.selectedSlotIds = answerSheetEditor.selectedSlotIds.filter((id) => slotIdSet.has(id));
  answerSheetEditor.selectedLabelIds = answerSheetEditor.selectedLabelIds.filter((id) => labelIdSet.has(id));
  answerSheetEditor.selectedCheckboxIds = answerSheetEditor.selectedCheckboxIds.filter((id) => checkboxIdSet.has(id));
  answerSheetEditor.selectedGroupBoxIds = answerSheetEditor.selectedGroupBoxIds.filter((id) => groupBoxIdSet.has(id));
  answerSheetEditor.selectedPlacedImageIds = answerSheetEditor.selectedPlacedImageIds.filter((id) => placedImageIdSet.has(id));
  if (answerSheetEditor.placedImageCache instanceof Map) {
    for (const cacheId of [...answerSheetEditor.placedImageCache.keys()]) {
      if (!placedImageIdSet.has(cacheId)) {
        answerSheetEditor.placedImageCache.delete(cacheId);
      }
    }
  }
  if (!groupIdSet.has(answerSheetEditor.selectedGroupId)) {
    answerSheetEditor.selectedGroupId = "";
  }
  if (!groupIdSet.has(answerSheetEditor.hoveredGroupId)) {
    answerSheetEditor.hoveredGroupId = "";
  }
  if (!checkboxGroupIdSet.has(answerSheetEditor.selectedCheckboxGroupId)) {
    answerSheetEditor.selectedCheckboxGroupId = "";
  }
  if (!checkboxGroupIdSet.has(answerSheetEditor.hoveredCheckboxGroupId)) {
    answerSheetEditor.hoveredCheckboxGroupId = "";
  }
  if (answerSheetEditor.hoveredAnswerPairSlotId) {
    const hoveredPairSlot = answerSheet.slots.find((slot) => slot.id === answerSheetEditor.hoveredAnswerPairSlotId);
    if (!hoveredPairSlot || !hoveredPairSlot.correctTokenId || !tokenIdSet.has(hoveredPairSlot.correctTokenId)) {
      answerSheetEditor.hoveredAnswerPairSlotId = "";
    }
  }
  if (answerSheetEditor.testState && typeof answerSheetEditor.testState === "object") {
    answerSheetEditor.testState.checkedCheckboxIds = normalizeInterfaceImageIdArray(
      answerSheetEditor.testState.checkedCheckboxIds
    ).filter((id) => checkboxIdSet.has(id));
  }
}

function renderLevelAnswerSheetPanel() {
  const level = getSelectedLevel();
  const hasLevel = Boolean(level);
  const answerSheet = hasLevel ? getAnswerSheetForLevel(level) : createEmptyAnswerSheet();
  const hasGroupMaskImage = Boolean(answerSheet.groupMaskImage);
  const slotCount = answerSheet.slots.length;
  const tokenCount = answerSheet.tokens.length;
  const checkboxCount = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes.length : 0;
  const labelCount = answerSheet.labels.length;
  const groupBoxCount = Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes.length : 0;
  const placedImageCount = Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages.length : 0;
  const groupCount = answerSheet.groups.length;
  const checkboxGroupCount = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups.length : 0;

  elements.answerSheetGroupMaskUploadInput.disabled = !hasLevel;
  elements.editAnswerSheetBtn.disabled = !hasLevel;
  elements.removeAnswerSheetBtn.disabled =
    !hasLevel ||
    (!hasGroupMaskImage &&
      !slotCount &&
      !tokenCount &&
      !checkboxCount &&
      !labelCount &&
      !groupBoxCount &&
      !placedImageCount &&
      !checkboxGroupCount);

  if (!hasLevel) {
    elements.answerSheetSummary.textContent = "No level selected.";
    elements.answerSheetGroupMaskSummary.textContent = "No level selected.";
    return;
  }
  const sheetDimensions = getAnswerSheetSheetDimensions(answerSheet);
  if (slotCount || tokenCount || checkboxCount || labelCount || groupBoxCount || placedImageCount) {
    elements.answerSheetSummary.textContent =
      `Sheet ${sheetDimensions.width}x${sheetDimensions.height} | ${slotCount} slot(s), ${tokenCount} token(s), ${checkboxCount} checkbox(es), ${labelCount} label(s), ${groupBoxCount} group box(es), ${placedImageCount} image overlay(s), ${groupCount} color group(s), ${checkboxGroupCount} checkbox group(s)`;
  } else {
    elements.answerSheetSummary.textContent =
      `Blank sheet ready (${sheetDimensions.width}x${sheetDimensions.height}).`;
  }

  if (!hasGroupMaskImage) {
    elements.answerSheetGroupMaskSummary.textContent = "No group mask PNG on this level yet.";
    return;
  }

  const maskName = answerSheet.groupMaskFileName || "Group mask PNG";
  elements.answerSheetGroupMaskSummary.textContent =
    `${maskName} | ${slotCount} slot(s), ${tokenCount} token(s), ${checkboxCount} checkbox(es), ${labelCount} label(s), ${groupBoxCount} group box(es), ${placedImageCount} image overlay(s), ${groupCount} color group(s), ${checkboxGroupCount} checkbox group(s)`;
}

function renderLevelHintsPanel() {
  const level = getSelectedLevel();
  const hasLevel = Boolean(level);
  const hintImages = hasLevel ? getLevelHintImages(level) : [];
  if (elements.levelHintsUploadInput) {
    elements.levelHintsUploadInput.disabled = !hasLevel;
  }
  if (!elements.levelHintsSummary || !elements.levelHintsList) {
    return;
  }
  if (!hasLevel) {
    elements.levelHintsSummary.textContent = "No level selected.";
    elements.levelHintsList.innerHTML = '<p class="list-empty">No level selected.</p>';
    return;
  }
  if (!hintImages.length) {
    elements.levelHintsSummary.textContent = "No hint images selected for this level yet.";
    elements.levelHintsList.innerHTML = '<p class="list-empty">No hint images added yet.</p>';
    return;
  }
  elements.levelHintsSummary.textContent = `${hintImages.length} hint image(s) in sequence.`;
  elements.levelHintsList.innerHTML = hintImages
    .map((entry, index) => {
      const hintId = escapeHtml(String(entry.id || ""));
      const label = entry.fileName ? String(entry.fileName) : `Hint ${index + 1}`;
      const moveUpDisabled = index === 0 ? ' disabled="disabled"' : "";
      const moveDownDisabled = index === hintImages.length - 1 ? ' disabled="disabled"' : "";
      return (
        '<div class="level-hint-image">' +
        `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(label)}">` +
        '<div class="level-hint-image-main">' +
        `<span class="level-hint-image-name">${escapeHtml(label)}</span>` +
        `<span class="level-hint-image-meta">Hint ${index + 1}</span>` +
        "</div>" +
        '<div class="level-hint-image-actions">' +
        `<button type="button" class="btn" data-move-up-level-hint-id="${hintId}"${moveUpDisabled}>Up</button>` +
        `<button type="button" class="btn" data-move-down-level-hint-id="${hintId}"${moveDownDisabled}>Down</button>` +
        `<button type="button" class="btn btn-danger" data-remove-level-hint-id="${hintId}">Remove</button>` +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

function renderLevelSelectionImagePanel() {
  const level = getSelectedLevel();
  const hasLevel = Boolean(level);
  const selectionImage = hasLevel ? getLevelSelectionImage(level) : { image: "", fileName: "" };
  if (elements.levelSelectionImageUploadInput) {
    elements.levelSelectionImageUploadInput.disabled = !hasLevel;
  }
  if (elements.removeLevelSelectionImageBtn) {
    elements.removeLevelSelectionImageBtn.disabled = !hasLevel || !selectionImage.image;
  }
  if (!elements.levelSelectionImageSummary || !elements.levelSelectionImagePreview) {
    return;
  }
  if (!hasLevel) {
    elements.levelSelectionImageSummary.textContent = "No level selected.";
    elements.levelSelectionImagePreview.innerHTML = '<p class="list-empty">No level selected.</p>';
    return;
  }
  if (!selectionImage.image) {
    elements.levelSelectionImageSummary.textContent = "No level selection image assigned yet.";
    elements.levelSelectionImagePreview.innerHTML = '<p class="list-empty">No image selected yet.</p>';
    return;
  }
  const label = selectionImage.fileName ? String(selectionImage.fileName) : "Level selection image";
  elements.levelSelectionImageSummary.textContent = `${label} assigned to this level.`;
  elements.levelSelectionImagePreview.innerHTML =
    '<div class="level-selection-image-card">' +
    `<img src="${escapeHtml(selectionImage.image)}" alt="${escapeHtml(label)}">` +
    '<div class="level-selection-image-main">' +
    `<span class="level-selection-image-name">${escapeHtml(label)}</span>` +
    '<span class="level-selection-image-meta">Used on the level selection screen.</span>' +
    "</div>" +
    "</div>";
}

function getAnswerSheetTokenLabel(answerSheet, tokenId) {
  const index = answerSheet.tokens.findIndex((token) => token.id === tokenId);
  return index >= 0 ? `Token ${index + 1}` : "Unlinked Token";
}

function getAnswerSheetSlotLabel(answerSheet, slotId) {
  const index = answerSheet.slots.findIndex((slot) => slot.id === slotId);
  return index >= 0 ? `Slot ${index + 1}` : "Unlinked Slot";
}

function getAnswerSheetCheckboxLabel(answerSheet, checkboxId) {
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  const index = checkboxes.findIndex((checkbox) => checkbox.id === checkboxId);
  return index >= 0 ? `Checkbox ${index + 1}` : "Unlinked Checkbox";
}

function buildAnswerSheetSelectOptions(options, selectedValue) {
  return options
    .map((option) => {
      const value = typeof option === "string" ? option : option.value;
      const label = typeof option === "string" ? option : option.label;
      return `<option value="${escapeHtml(value)}" ${value === selectedValue ? "selected" : ""}>${escapeHtml(label)}</option>`;
    })
    .join("");
}

function buildAnswerSheetItemTextStyleControls(item, itemType) {
  if (itemType === ANSWER_SHEET_DRAW_MODE_SLOT) {
    return '<span class="answer-sheet-item-meta">Slot labels are hidden (no slot text).</span>';
  }
  if (itemType !== ANSWER_SHEET_DRAW_MODE_TOKEN && itemType !== ANSWER_SHEET_DRAW_MODE_LABEL) {
    return "";
  }
  const isToken = itemType === ANSWER_SHEET_DRAW_MODE_TOKEN;
  const id = isToken ? "token" : "label";
  const textLabel = isToken ? "Token Text" : "Label Text";
  const itemId = escapeHtml(item.id);
  const text = escapeHtml(normalizeAnswerSheetItemText(item.text, ""));
  return `<label class="answer-sheet-item-field">${textLabel}<input type="text" maxlength="${ANSWER_SHEET_TOKEN_TEXT_MAX_LENGTH}" data-answer-${id}-text-id="${itemId}" value="${text}" placeholder="Enter text..."></label>`;
}

function renderAnswerSheetEditorPanels() {
  if (elements.answerSheetEditorModal.classList.contains("hidden")) {
    return;
  }
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : createEmptyAnswerSheet();
  const sheetDimensions = getAnswerSheetSheetDimensions(answerSheet);
  answerSheet.width = sheetDimensions.width;
  answerSheet.height = sheetDimensions.height;
  pruneAnswerSheetLinks(answerSheet);
  const labels = Array.isArray(answerSheet.labels) ? answerSheet.labels : [];
  const checkboxGroups = Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups : [];
  const answerPairs = getAnswerSheetCorrectAnswerPairs(answerSheet);
  if (!answerSheet.groups.length && !checkboxGroups.length && answerSheetEditor.selectGroupMode) {
    answerSheetEditor.selectGroupMode = false;
    answerSheetEditor.hoveredGroupId = "";
    answerSheetEditor.hoveredCheckboxGroupId = "";
  }
  if (!answerPairs.length && answerSheetEditor.showAnswerPairsMode) {
    answerSheetEditor.showAnswerPairsMode = false;
    answerSheetEditor.hoveredAnswerPairSlotId = "";
  }
  const selectedGroup = getAnswerSheetGroupById(answerSheet, answerSheetEditor.selectedGroupId);
  const hasSelectedGroup = Boolean(selectedGroup);
  if (!hasSelectedGroup) {
    answerSheetEditor.selectedGroupId = "";
  }
  const selectedCheckboxGroup = getAnswerSheetCheckboxGroupById(answerSheet, answerSheetEditor.selectedCheckboxGroupId);
  const hasSelectedCheckboxGroup = Boolean(selectedCheckboxGroup);
  if (!hasSelectedCheckboxGroup) {
    answerSheetEditor.selectedCheckboxGroupId = "";
  }
  const selectedSlotCount = answerSheetEditor.selectedSlotIds.length;
  const selectedTokenCount = answerSheetEditor.selectedTokenIds.length;
  const selectedCheckboxCount = answerSheetEditor.selectedCheckboxIds.length;
  const selectedLabelCount = answerSheetEditor.selectedLabelIds.length;
  const selectedGroupBoxCount = answerSheetEditor.selectedGroupBoxIds.length;
  const selectedPlacedImageCount = answerSheetEditor.selectedPlacedImageIds.length;
  const selectedSlots = getSelectedAnswerSheetSlots(answerSheet);
  const selectedCheckboxes = getSelectedAnswerSheetCheckboxes(answerSheet);
  const selectedTokens = getSelectedAnswerSheetTokens(answerSheet);
  const selectedLabels = getSelectedAnswerSheetLabels(answerSheet);
  const selectedGroupBoxes = getSelectedAnswerSheetGroupBoxes(answerSheet);
  const selectedTextItems = getSelectedAnswerSheetTextItems(answerSheet);
  const hasSelectedTextItems = selectedTextItems.length > 0;
  const hasSelectedLabels = selectedLabels.length > 0;
  const hasSelectedGroupBoxes = selectedGroupBoxes.length > 0;
  const canCreateGroupFromSelection = selectedTokenCount > 0 && selectedSlotCount > 0;
  const canCreateCheckboxGroupFromSelection = selectedCheckboxCount > 0;
  const hasSingleCorrectAnswerSelection =
    selectedSlotCount === 1 &&
    selectedTokenCount === 1 &&
    selectedCheckboxCount === 0 &&
    selectedLabelCount === 0 &&
    selectedGroupBoxCount === 0 &&
    selectedPlacedImageCount === 0;
  let tokenAlreadyAssignedToDifferentSlot = false;
  if (hasSingleCorrectAnswerSelection) {
    const selectedSlotId = answerSheetEditor.selectedSlotIds[0];
    const selectedTokenId = answerSheetEditor.selectedTokenIds[0];
    const selectedPairReusable = isAnswerSheetSlotTokenPairReusable(answerSheet, selectedSlotId, selectedTokenId);
    tokenAlreadyAssignedToDifferentSlot = selectedPairReusable
      ? false
      : answerSheet.slots.some((slot) => slot.id !== selectedSlotId && slot.correctTokenId === selectedTokenId);
  }
  const canSetCorrectAnswer = hasSingleCorrectAnswerSelection && !tokenAlreadyAssignedToDifferentSlot;
  const hasSingleCorrectCheckboxSelection =
    selectedCheckboxCount === 1 &&
    selectedSlotCount === 0 &&
    selectedTokenCount === 0 &&
    selectedLabelCount === 0 &&
    selectedGroupBoxCount === 0 &&
    selectedPlacedImageCount === 0;
  let selectedCheckboxGroupCount = 0;
  if (hasSingleCorrectCheckboxSelection) {
    selectedCheckboxGroupCount = getAnswerSheetCheckboxGroupIdsForCheckbox(answerSheet, answerSheetEditor.selectedCheckboxIds[0]).length;
  }
  const canSetCorrectCheckbox = hasSingleCorrectCheckboxSelection && selectedCheckboxGroupCount === 1;
  elements.createAnswerGroupBtn.textContent = "Create Group From Selection";
  elements.createAnswerGroupBtn.classList.remove("active");
  elements.createAnswerGroupBtn.title = canCreateGroupFromSelection
    ? "Create a color group from the currently selected tokens and slots."
    : "Select at least one token and one slot, then create a group.";
  const selectedGroupTokenReuseEnabled = hasSelectedGroup && selectedGroup.allowTokenReuse === true;
  elements.answerSheetGroupMultiSlotInput.checked = selectedGroupTokenReuseEnabled;
  elements.answerSheetGroupMultiSlotInput.title = hasSelectedGroup
    ? selectedGroupTokenReuseEnabled
      ? "Selected group allows each token to map to multiple slots in test mode."
      : "Selected group uses one slot per token in test mode."
    : "Select a slot/token group, then toggle multi-slot token mode.";
  elements.createAnswerCheckboxGroupBtn.textContent = "Create Checkbox Group";
  elements.createAnswerCheckboxGroupBtn.classList.remove("active");
  elements.createAnswerCheckboxGroupBtn.title = canCreateCheckboxGroupFromSelection
    ? "Create a checkbox group from the currently selected checkboxes."
    : "Select one or more checkboxes, then create a checkbox group.";
  elements.setCorrectCheckboxBtn.textContent = "Set Correct Checkbox";
  elements.setCorrectCheckboxBtn.classList.remove("active");
  if (!hasSingleCorrectCheckboxSelection) {
    elements.setCorrectCheckboxBtn.title = "Select exactly one checkbox before setting the correct checkbox.";
  } else if (selectedCheckboxGroupCount === 0) {
    elements.setCorrectCheckboxBtn.title = "The selected checkbox must belong to a checkbox group.";
  } else if (selectedCheckboxGroupCount > 1) {
    elements.setCorrectCheckboxBtn.title =
      "The selected checkbox is in multiple checkbox groups. Keep it in one group first.";
  } else {
    elements.setCorrectCheckboxBtn.title = "Set the selected checkbox as the correct checkbox for its group.";
  }
  elements.selectAnswerGroupBtn.classList.toggle("active", answerSheetEditor.selectGroupMode);
  elements.showAnswerPairsBtn.classList.toggle("active", answerSheetEditor.showAnswerPairsMode);
  elements.testAnswerSheetBtn.classList.toggle("active", answerSheetEditor.testMode);
  elements.testAnswerSheetBtn.classList.toggle("btn-solid", answerSheetEditor.testMode);
  elements.answerSheetGridThemeToggleBtn.classList.toggle("active", answerSheetEditor.darkGridTheme);
  elements.answerSheetGridThemeToggleBtn.classList.toggle("btn-solid", answerSheetEditor.darkGridTheme);
  elements.answerSheetGridThemeToggleBtn.textContent = answerSheetEditor.darkGridTheme
    ? "White BG / Dark Grid"
    : "Black BG / Light Grid";
  elements.answerSheetGridThemeToggleBtn.title = answerSheetEditor.darkGridTheme
    ? "Switch to white background with dark grid."
    : "Switch to black background with light grid.";
  elements.answerSheetFontFamilySelect.value = normalizeAnswerSheetFontFamily(answerSheet.fontFamily);
  elements.answerSheetFontFamilySelect.disabled = !level;
  elements.answerSheetFontFamilySelect.title = "Applies to all token/label/group box text on this answer sheet.";
  elements.answerSheetFontWeightSelect.value = normalizeAnswerSheetFontWeight(answerSheet.fontWeight);
  elements.answerSheetFontWeightSelect.disabled = !level;
  elements.answerSheetFontWeightSelect.title = "Applies to all token/label/group box text on this answer sheet.";
  const firstSelectedTextItem = hasSelectedTextItems ? selectedTextItems[0] : null;
  const firstSelectedTextItemIsSlot = Boolean(
    firstSelectedTextItem && selectedSlots.some((slot) => slot.id === firstSelectedTextItem.id)
  );
  const firstSelectedTextItemIsCheckbox = Boolean(
    firstSelectedTextItem && selectedCheckboxes.some((checkbox) => checkbox.id === firstSelectedTextItem.id)
  );
  elements.answerSheetTextColorInput.value = normalizeAnswerSheetTextColor(
    hasSelectedTextItems
      ? firstSelectedTextItemIsSlot
        ? getAnswerSheetTestSlotOutlineColor(firstSelectedTextItem)
        : firstSelectedTextItemIsCheckbox
        ? getAnswerSheetTestCheckboxOutlineColor(firstSelectedTextItem)
        : firstSelectedTextItem.textColor || answerSheet.textColor
      : answerSheet.textColor
  );
  elements.answerSheetTextColorInput.disabled = !level || !hasSelectedTextItems;
  elements.answerSheetTextColorInput.title = hasSelectedTextItems
    ? "Applies to selected token/slot/checkbox/label/group box styling (slot and checkbox outlines in test mode)."
    : "Select at least one token, slot, checkbox, label, or group box to edit text color.";
  elements.answerSheetTextGlowRadiusInput.value = String(
    hasSelectedTextItems
      ? getEffectiveAnswerSheetTextGlowRadius(selectedTextItems[0])
      : ANSWER_SHEET_TEXT_GLOW_RADIUS_DEFAULT
  );
  elements.answerSheetTextGlowRadiusInput.disabled = !level || !hasSelectedTextItems;
  elements.answerSheetTextGlowRadiusInput.title = hasSelectedTextItems
    ? "Applies glow radius to selected token/slot/checkbox/label/group box styling (slot and checkbox outlines in test mode)."
    : "Select at least one token, slot, checkbox, label, or group box to edit glow radius.";
  elements.answerSheetTextGlowOpacityInput.value = String(
    hasSelectedTextItems
      ? getEffectiveAnswerSheetTextGlowOpacity(selectedTextItems[0])
      : ANSWER_SHEET_TEXT_GLOW_OPACITY_DEFAULT
  );
  elements.answerSheetTextGlowOpacityInput.disabled = !level || !hasSelectedTextItems;
  elements.answerSheetTextGlowOpacityInput.title = hasSelectedTextItems
    ? "Applies glow opacity to selected token/slot/checkbox/label/group box styling (slot and checkbox outlines in test mode)."
    : "Select at least one token, slot, checkbox, label, or group box to edit glow opacity.";
  elements.answerSheetGroupBoxFontSizeInput.value = String(
    hasSelectedGroupBoxes
      ? normalizeAnswerSheetFontSize(
          Number.isFinite(Number(selectedGroupBoxes[0].fontSize))
            ? Number(selectedGroupBoxes[0].fontSize)
            : ANSWER_SHEET_TEXT_DEFAULT_SIZE
        )
      : ANSWER_SHEET_TEXT_DEFAULT_SIZE
  );
  elements.answerSheetGroupBoxFontSizeInput.disabled = !level || !hasSelectedGroupBoxes;
  elements.answerSheetGroupBoxFontSizeInput.title = hasSelectedGroupBoxes
    ? "Applies to selected group box labels."
    : "Select one or more group boxes to set label text size.";
  elements.answerSheetLabelAlignSelect.value =
    hasSelectedLabels && selectedLabels[0].textAlign === "left" ? "left" : "center";
  elements.answerSheetLabelAlignSelect.disabled = !level || !hasSelectedLabels;
  elements.answerSheetLabelAlignSelect.title = hasSelectedLabels
    ? "Applies to selected text labels."
    : "Select one or more text labels to set alignment.";
  elements.duplicateAnswerTokenBtn.disabled = !level || selectedTokens.length === 0;
  elements.duplicateAnswerTokenBtn.title =
    selectedTokens.length > 0 ? "Duplicate selected token(s)." : "Select one or more tokens to duplicate.";
  elements.answerSheetWidthInput.value = String(sheetDimensions.width);
  elements.answerSheetHeightInput.value = String(sheetDimensions.height);
  elements.answerSheetWidthInput.disabled = !level;
  elements.answerSheetHeightInput.disabled = !level;
  elements.answerSheetWidthInput.title = "Set the answer-sheet width in design units.";
  elements.answerSheetHeightInput.title = "Set the answer-sheet height in design units.";
  elements.addAnswerSheetOverlayBtn.title = "Upload an image from disk and place it on this answer sheet.";

  if (!level) {
    elements.createAnswerGroupBtn.disabled = true;
    elements.answerSheetGroupMultiSlotInput.disabled = true;
    elements.answerSheetGroupMultiSlotInput.checked = false;
    elements.createAnswerCheckboxGroupBtn.disabled = true;
    elements.selectAnswerGroupBtn.disabled = true;
    elements.deleteAnswerGroupBtn.disabled = true;
    elements.setCorrectAnswerBtn.disabled = true;
    elements.setCorrectCheckboxBtn.disabled = true;
    elements.showAnswerPairsBtn.disabled = true;
    elements.answerSheetModeSlotBtn.disabled = true;
    elements.answerSheetModeTokenBtn.disabled = true;
    elements.answerSheetModeCheckboxBtn.disabled = true;
    elements.duplicateAnswerTokenBtn.disabled = true;
    elements.answerSheetModeLabelBtn.disabled = true;
    elements.answerSheetModeGroupBoxBtn.disabled = true;
    elements.addAnswerSheetOverlayBtn.disabled = true;
    elements.answerSheetGridThemeToggleBtn.disabled = true;
    elements.testAnswerSheetBtn.disabled = true;
    elements.answerSheetGroupBoxFontSizeInput.disabled = true;
    elements.answerSheetLabelAlignSelect.disabled = true;
    elements.answerSheetTextColorInput.disabled = true;
    elements.answerSheetTextGlowRadiusInput.disabled = true;
    elements.answerSheetTextGlowOpacityInput.disabled = true;
    elements.answerSlotList.innerHTML = '<p class="list-empty">No answer sheet loaded.</p>';
    elements.answerTokenList.innerHTML = '<p class="list-empty">No answer sheet loaded.</p>';
    elements.answerLabelList.innerHTML = '<p class="list-empty">No answer sheet loaded.</p>';
    elements.answerGroupList.innerHTML = '<p class="list-empty">No groups yet.</p>';
    elements.answerPairList.innerHTML = '<p class="list-empty">No answer pairs yet.</p>';
    return;
  }
  elements.createAnswerGroupBtn.disabled = !canCreateGroupFromSelection;
  elements.answerSheetGroupMultiSlotInput.disabled = !hasSelectedGroup;
  elements.createAnswerCheckboxGroupBtn.disabled = !canCreateCheckboxGroupFromSelection;
  elements.selectAnswerGroupBtn.disabled = !answerSheet.groups.length && !checkboxGroups.length;
  elements.deleteAnswerGroupBtn.disabled = true;
  elements.setCorrectAnswerBtn.disabled = !canSetCorrectAnswer;
  elements.setCorrectCheckboxBtn.disabled = !canSetCorrectCheckbox;
  elements.showAnswerPairsBtn.disabled = !answerPairs.length;
  elements.answerSheetModeSlotBtn.disabled = false;
  elements.answerSheetModeTokenBtn.disabled = false;
  elements.answerSheetModeCheckboxBtn.disabled = false;
  elements.duplicateAnswerTokenBtn.disabled = selectedTokens.length === 0;
  elements.answerSheetModeLabelBtn.disabled = false;
  elements.answerSheetModeGroupBoxBtn.disabled = false;
  elements.addAnswerSheetOverlayBtn.disabled = false;
  elements.answerSheetGridThemeToggleBtn.disabled = false;
  elements.testAnswerSheetBtn.disabled = false;
  if (answerSheetEditor.testMode) {
    elements.createAnswerGroupBtn.disabled = true;
    elements.answerSheetGroupMultiSlotInput.disabled = true;
    elements.createAnswerCheckboxGroupBtn.disabled = true;
    elements.selectAnswerGroupBtn.disabled = true;
    elements.deleteAnswerGroupBtn.disabled = true;
    elements.setCorrectAnswerBtn.disabled = true;
    elements.setCorrectCheckboxBtn.disabled = true;
    elements.showAnswerPairsBtn.disabled = true;
    elements.answerSheetModeSlotBtn.disabled = true;
    elements.answerSheetModeTokenBtn.disabled = true;
    elements.answerSheetModeCheckboxBtn.disabled = true;
    elements.duplicateAnswerTokenBtn.disabled = true;
    elements.answerSheetModeLabelBtn.disabled = true;
    elements.answerSheetModeGroupBoxBtn.disabled = true;
    elements.addAnswerSheetOverlayBtn.disabled = true;
    elements.answerSheetGridThemeToggleBtn.disabled = true;
    elements.answerSheetGroupBoxFontSizeInput.disabled = true;
    elements.answerSheetLabelAlignSelect.disabled = true;
    elements.answerSheetTextColorInput.disabled = true;
    elements.answerSheetTextGlowRadiusInput.disabled = true;
    elements.answerSheetTextGlowOpacityInput.disabled = true;
  }

  if (!answerSheet.slots.length) {
    elements.answerSlotList.innerHTML =
      '<p class="list-empty">No answer slots yet. Click Draw Answer Slot (default new size: 5x1 grid units), then drag to place/resize.</p>';
  } else {
    elements.answerSlotList.innerHTML = answerSheet.slots
      .map((slot, index) => {
        const selected = answerSheetEditor.selectedSlotIds.includes(slot.id);
        const rect = normalizeAnswerSheetRect(slot.rect);
        const linkedGroupCount = answerSheet.groups.filter((group) => group.slotIds.includes(slot.id)).length;
        return (
          `<div class="answer-sheet-item ${selected ? "selected" : ""}">` +
          '<div class="answer-sheet-item-head">' +
          `<label class="answer-sheet-select-toggle"><input type="checkbox" data-answer-slot-select-id="${escapeHtml(slot.id)}" ${
            selected ? "checked" : ""
          }><span>${escapeHtml(`Slot ${index + 1}`)}</span></label>` +
          `<button type="button" class="btn btn-danger" data-remove-answer-slot-id="${escapeHtml(slot.id)}">Remove</button>` +
          "</div>" +
          `<span class="answer-sheet-item-meta">x:${Math.round(rect ? rect.x : 0)}, y:${Math.round(
            rect ? rect.y : 0
          )}, w:${Math.round(rect ? rect.width : 0)}, h:${Math.round(rect ? rect.height : 0)}</span>` +
          `<span class="answer-sheet-item-meta">${linkedGroupCount} color group(s)</span>` +
          buildAnswerSheetItemTextStyleControls(slot, ANSWER_SHEET_DRAW_MODE_SLOT) +
          "</div>"
        );
      })
      .join("");
  }

  if (!answerSheet.tokens.length) {
    elements.answerTokenList.innerHTML =
      '<p class="list-empty">No answer tokens yet. Click Draw Answer Token (default new size: 5x1 grid units), then drag to place/resize.</p>';
  } else {
    elements.answerTokenList.innerHTML = answerSheet.tokens
      .map((token, index) => {
        const selected = answerSheetEditor.selectedTokenIds.includes(token.id);
        const rect = normalizeAnswerSheetRect(token.rect);
        const linkedGroupCount = answerSheet.groups.filter((group) => group.tokenIds.includes(token.id)).length;
        return (
          `<div class="answer-sheet-item ${selected ? "selected" : ""}">` +
          '<div class="answer-sheet-item-head">' +
          `<label class="answer-sheet-select-toggle"><input type="checkbox" data-answer-token-select-id="${escapeHtml(
            token.id
          )}" ${selected ? "checked" : ""}><span>${escapeHtml(`Token ${index + 1}`)}</span></label>` +
          `<button type="button" class="btn btn-danger" data-remove-answer-token-id="${escapeHtml(token.id)}">Remove</button>` +
          "</div>" +
          `<span class="answer-sheet-item-meta">x:${Math.round(rect ? rect.x : 0)}, y:${Math.round(
            rect ? rect.y : 0
          )}, w:${Math.round(rect ? rect.width : 0)}, h:${Math.round(rect ? rect.height : 0)}</span>` +
          `<span class="answer-sheet-item-meta">${linkedGroupCount} color group(s)</span>` +
          buildAnswerSheetItemTextStyleControls(token, ANSWER_SHEET_DRAW_MODE_TOKEN) +
          "</div>"
        );
      })
      .join("");
  }

  if (!labels.length) {
    elements.answerLabelList.innerHTML =
      '<p class="list-empty">No text labels yet. Click Draw Text Label (default new size: 5x1 grid units), then drag to place/resize.</p>';
  } else {
    elements.answerLabelList.innerHTML = labels
      .map((label, index) => {
        const selected = answerSheetEditor.selectedLabelIds.includes(label.id);
        const rect = normalizeAnswerSheetRect(label.rect);
        return (
          `<div class="answer-sheet-item ${selected ? "selected" : ""}">` +
          '<div class="answer-sheet-item-head">' +
          `<label class="answer-sheet-select-toggle"><input type="checkbox" data-answer-label-select-id="${escapeHtml(
            label.id
          )}" ${selected ? "checked" : ""}><span>${escapeHtml(`Label ${index + 1}`)}</span></label>` +
          `<button type="button" class="btn btn-danger" data-remove-answer-label-id="${escapeHtml(label.id)}">Remove</button>` +
          "</div>" +
          `<span class="answer-sheet-item-meta">x:${Math.round(rect ? rect.x : 0)}, y:${Math.round(
            rect ? rect.y : 0
          )}, w:${Math.round(rect ? rect.width : 0)}, h:${Math.round(rect ? rect.height : 0)}</span>` +
          buildAnswerSheetItemTextStyleControls(label, ANSWER_SHEET_DRAW_MODE_LABEL) +
          "</div>"
        );
      })
      .join("");
  }

  if (!answerSheet.groups.length && !checkboxGroups.length) {
    elements.answerGroupList.innerHTML = '<p class="list-empty">No groups detected yet.</p>';
  } else {
    const colorGroupHtml = answerSheet.groups
      .map((group, index) => {
        const tokenLabels = group.tokenIds.map((tokenId) => getAnswerSheetTokenLabel(answerSheet, tokenId)).join(", ");
        const slotLabels = group.slotIds.map((slotId) => getAnswerSheetSlotLabel(answerSheet, slotId)).join(", ");
        return (
          '<div class="answer-group-item">' +
          '<div class="answer-group-main">' +
          `<span class="answer-group-name">${escapeHtml(group.name || `Group ${index + 1}`)}</span>` +
          `<span class="answer-group-meta">Tokens: ${escapeHtml(tokenLabels || "None")}</span>` +
          `<span class="answer-group-meta">Slots: ${escapeHtml(slotLabels || "None")}</span>` +
          `<span class="answer-group-meta">Token Multi-Slot: ${group.allowTokenReuse === true ? "On" : "Off"}</span>` +
          "</div>" +
          '<div class="answer-group-actions">' +
          `<button type="button" class="btn" data-use-answer-group-id="${escapeHtml(group.id)}">Use Selection</button>` +
          `<button type="button" class="btn" data-toggle-answer-group-token-reuse-id="${escapeHtml(group.id)}">${
            group.allowTokenReuse === true ? "Multi-Slot: On" : "Multi-Slot: Off"
          }</button>` +
          `<button type="button" class="btn btn-danger" data-remove-answer-group-id="${escapeHtml(group.id)}">Remove</button>` +
          "</div>" +
          "</div>"
        );
      })
      .join("");
    const checkboxGroupHtml = checkboxGroups
      .map((group, index) => {
        const checkboxLabels = normalizeInterfaceImageIdArray(group.checkboxIds)
          .map((checkboxId) => getAnswerSheetCheckboxLabel(answerSheet, checkboxId))
          .join(", ");
        const correctCheckboxLabel = group.correctCheckboxId
          ? getAnswerSheetCheckboxLabel(answerSheet, group.correctCheckboxId)
          : "None";
        return (
          '<div class="answer-group-item">' +
          '<div class="answer-group-main">' +
          `<span class="answer-group-name">${escapeHtml(group.name || `Checkbox Group ${index + 1}`)}</span>` +
          `<span class="answer-group-meta">Checkboxes: ${escapeHtml(checkboxLabels || "None")}</span>` +
          `<span class="answer-group-meta">Correct Checkbox: ${escapeHtml(correctCheckboxLabel)}</span>` +
          "</div>" +
          '<div class="answer-group-actions">' +
          `<button type="button" class="btn" data-use-answer-checkbox-group-id="${escapeHtml(group.id)}">Use Selection</button>` +
          `<button type="button" class="btn btn-danger" data-remove-answer-checkbox-group-id="${escapeHtml(
            group.id
          )}">Remove</button>` +
          "</div>" +
          "</div>"
        );
      })
      .join("");
    elements.answerGroupList.innerHTML = `${colorGroupHtml}${checkboxGroupHtml}`;
  }

  if (!answerPairs.length) {
    elements.answerPairList.innerHTML = '<p class="list-empty">No correct answer pairs set yet.</p>';
    return;
  }

  elements.answerPairList.innerHTML = answerPairs
    .map(({ slot, slotIndex }) => {
      const tokenLabel = getAnswerSheetTokenLabel(answerSheet, slot.correctTokenId);
      return (
        '<div class="answer-group-item answer-pair-item">' +
        '<div class="answer-group-main">' +
        `<span class="answer-group-name">${escapeHtml(`Slot ${slotIndex + 1}`)}</span>` +
        `<span class="answer-group-meta">Correct Token: ${escapeHtml(tokenLabel)}</span>` +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

async function uploadDialogImage(event) {
  const hotspot = getSelectedHotspot();
  const file = event.target.files && event.target.files[0];
  if (!hotspot || !file || hotspot.type !== HOTSPOT_TYPE_CLOSEUP) {
    event.target.value = "";
    return;
  }
  try {
    const source = await readFileAsDataUrl(file);
    setActiveBackgroundForHotspot(hotspot, source, file.name);
    saveState();
    renderHotspotPanel();
    drawCanvas();
  } catch (error) {
    console.error("Dialog image upload failed:", error);
    window.alert(`Could not load "${file.name}" as a dialog image.`);
  }
  event.target.value = "";
}

function removeDialogImage() {
  const hotspot = getSelectedHotspot();
  if (!hotspot || hotspot.type !== HOTSPOT_TYPE_CLOSEUP) {
    return;
  }
  clearActiveBackgroundForHotspot(hotspot);
  saveState();
  renderHotspotPanel();
  drawCanvas();
}

function exportLevelsJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    gameTitle: cleanName(state.gameTitle, DEFAULT_GAME_TITLE),
    gameIconFileName: state.gameIconFileName || "",
    gameIconDataUrl: state.gameIconDataUrl || "",
    levels: state.levels,
    inventoryImageLibrary: state.inventoryImageLibrary,
    guiImageLibrary: state.guiImageLibrary,
    soundEffectSlots: getSoundEffectSlots(),
    settingsGuiAssets: state.settingsGuiAssets,
    guiBackgroundSlots: state.guiBackgroundSlots,
    interfaceImageLibrary: state.interfaceImageLibrary,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `deduction-levels-${timestamp}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

function buildDemoGameName(gameName) {
  const cleanGameName = cleanName(gameName, DEFAULT_GAME_TITLE);
  return /\bdemo\b/i.test(cleanGameName) ? cleanGameName : `${cleanGameName} Demo`;
}

function applyDemoMedalAssetsToSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object") {
    return;
  }
  const settingsAssets = getSettingsGuiAssets(snapshot);
  const demoMedalsImageId = String(settingsAssets[GUI_DEMO_MEDAL_CABINET_SLOT_KEY] || "").trim();
  if (!demoMedalsImageId || !getGuiImageById(demoMedalsImageId, snapshot)) {
    return;
  }
  settingsAssets[GUI_MEDAL_CABINET_SLOT_KEY] = demoMedalsImageId;
}

function buildDemoStateSnapshot() {
  const snapshot = buildStateSnapshot();
  const demoLevels = Array.isArray(snapshot.levels) ? snapshot.levels.filter(isLevelIncludedInDemo) : [];
  snapshot.levels = demoLevels;
  if (!demoLevels.length) {
    return snapshot;
  }
  applyDemoMedalAssetsToSnapshot(snapshot);
  if (!demoLevels.some((level) => level && level.id === snapshot.selectedLevelId)) {
    snapshot.selectedLevelId = demoLevels[0].id;
    snapshot.selectedEvidenceId = null;
    snapshot.selectedHotspotId = null;
  }
  snapshot.gameTitle = buildDemoGameName(snapshot.gameTitle);
  ensureSelections(snapshot);
  return snapshot;
}

function getPublishButtonForTarget(publishTarget) {
  return publishTarget === "demo" ? elements.publishDemoBtn : elements.publishGameBtn;
}

function setPublishButtonsDisabled(disabled) {
  if (elements.publishGameBtn) {
    elements.publishGameBtn.disabled = Boolean(disabled);
  }
  if (elements.publishDemoBtn) {
    elements.publishDemoBtn.disabled = Boolean(disabled);
  }
}

function publishDemoBuild(event) {
  return publishGameBuild(event, { publishTarget: "demo" });
}

async function publishGameBuild(event, options = {}) {
  if (!canPublishGameBuild()) {
    window.alert("Publishing is only available in the desktop Electron editor.");
    return;
  }
  const host = getEditorHostBridge();
  if (!host) {
    window.alert("Desktop host bridge unavailable.");
    return;
  }

  ensureSelections();
  const selectedLevel = getSelectedLevel();
  const publishTarget = options && options.publishTarget === "demo" ? "demo" : "game";
  const isDemoPublish = publishTarget === "demo";
  const stateSnapshot = isDemoPublish ? buildDemoStateSnapshot() : buildStateSnapshot();
  const publishLevels = Array.isArray(stateSnapshot.levels) ? stateSnapshot.levels.filter(Boolean) : [];
  if (isDemoPublish && !publishLevels.length) {
    window.alert("Flag at least one level as part of the demo before publishing the demo build.");
    return;
  }
  const configuredGameName = cleanName(state.gameTitle, DEFAULT_GAME_TITLE);
  const publishGameName = isDemoPublish ? buildDemoGameName(configuredGameName) : configuredGameName;
  const changeOutputDirectory = Boolean(event && event.shiftKey);
  const publishButton = getPublishButtonForTarget(publishTarget);
  const previousButtonLabel = publishButton ? publishButton.textContent : "";
  if (publishButton) {
    setPublishButtonsDisabled(true);
    publishButton.textContent = isDemoPublish ? "Publishing Demo..." : "Publishing...";
  }

  try {
    const selectedPublishLevel =
      (selectedLevel && publishLevels.find((level) => level && level.id === selectedLevel.id)) ||
      publishLevels.find((level) => level && level.id === stateSnapshot.selectedLevelId) ||
      publishLevels[0] ||
      null;
    const payload = {
      exportedAt: new Date().toISOString(),
      publishTarget,
      gameName: publishGameName,
      gameIconFileName: state.gameIconFileName || "",
      gameIconDataUrl: state.gameIconDataUrl || "",
      selectedLevelId: selectedPublishLevel ? selectedPublishLevel.id : null,
      changeOutputDirectory,
      state: stateSnapshot,
    };
    const result = await host.publishGame(payload);
    if (!result || typeof result !== "object") {
      throw new Error("No response from the desktop host.");
    }
    if (result.canceled) {
      return;
    }
    if (!result.ok) {
      throw new Error(result.message || "Publish failed.");
    }
    if (result.launched === false) {
      const launchErrorMessage = result.launchError || "Unknown launch error.";
      window.alert(`Publish succeeded, but auto-launch failed: ${launchErrorMessage}`);
    }
  } catch (error) {
    console.error(`${isDemoPublish ? "Publish demo" : "Publish game"} failed:`, error);
    window.alert(`Publish failed: ${error && error.message ? error.message : "Unknown error."}`);
  } finally {
    if (publishButton) {
      publishButton.textContent = previousButtonLabel || (isDemoPublish ? "Publish Demo" : "Publish Game");
      setPublishButtonsDisabled(false);
    }
  }
}

function startRuntimePlayerExperience() {
  document.body.classList.add("runtime-mode");
  loadRuntimePlayerProgress();
  const preferredLevelId = String(runtimePlayerProgress.currentLevelId || "") || getRuntimeStartLevelId();
  const selectedLevel = selectRuntimeLevelForPreview(preferredLevelId);
  if (!selectedLevel) {
    stopRuntimeBootLoadingScreen();
    return;
  }
  setRuntimeCurrentLevel(selectedLevel.id, { save: false });
  saveRuntimePlayerProgress();
  setRuntimeFrontFlowPhase(RUNTIME_FRONT_FLOW_PHASE_TITLE);
  renderAll();
  openLevelPreviewModal();
  stopRuntimeBootLoadingScreen();
  preloadRuntimeFrontFlowAssets();
  renderLevelPreviewModal();
  queueLevelPreviewStageCanvasRedraw();
  void syncRuntimeFullscreenCheckboxFromHost();
}

function stopRuntimeBootLoadingScreen() {
  if (!IS_RUNTIME_MODE) {
    return;
  }
  const loadingScreen = window.__DGE_RUNTIME_LOADING_SCREEN__;
  if (loadingScreen && typeof loadingScreen.stop === "function") {
    try {
      loadingScreen.stop();
    } catch (error) {
      console.warn("Could not stop runtime loading screen:", error);
    }
  }
  window.__DGE_RUNTIME_LOADING_SCREEN__ = null;
}

function tryHandleRuntimeTitleScreenAdvanceInput(event) {
  if (
    !IS_RUNTIME_MODE ||
    !event ||
    runtimeFrontFlowState.phase !== RUNTIME_FRONT_FLOW_PHASE_TITLE ||
    !elements.levelPreviewModal ||
    elements.levelPreviewModal.classList.contains("hidden") ||
    levelPreviewState.quitWindowOpen
  ) {
    return false;
  }
  const eventType = String(event.type || "");
  if (eventType === "mousedown" || eventType === "pointerdown") {
    const existingSuppressUntil = Number(levelPreviewSettingsSliderState.suppressClickUntil) || 0;
    levelPreviewSettingsSliderState.suppressClickUntil = Math.max(existingSuppressUntil, Date.now() + 220);
  }
  setRuntimeFrontFlowPhase(RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT);
  renderLevelPreviewModal();
  if (typeof event.preventDefault === "function") {
    event.preventDefault();
  }
  if (typeof event.stopImmediatePropagation === "function") {
    event.stopImmediatePropagation();
  }
  if (typeof event.stopPropagation === "function") {
    event.stopPropagation();
  }
  return true;
}

function handleRuntimeEscapeKeyDown(event) {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return false;
  }
  let handled = false;
  if (runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_GAME) {
    if (levelPreviewState.quitWindowOpen) {
      handled = true;
    } else {
      handled = returnToRuntimeLevelSelectScreen();
    }
  } else if (runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_TITLE) {
    if (levelPreviewState.quitWindowOpen) {
      closeLevelPreviewQuitWindow({ render: false });
    }
    handled = returnToRuntimeLevelSelectScreen();
  } else {
    if (isRuntimeMedalsOverlayVisible()) {
      handled = closeRuntimeMedalsOverlay();
    } else {
      handled = openLevelPreviewQuitWindow({ forceRender: true });
    }
  }
  if (!handled) {
    return false;
  }
  if (event) {
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
    if (typeof event.stopPropagation === "function") {
      event.stopPropagation();
    }
  }
  return true;
}

function getRuntimeStartLevelId() {
  const requestedLevelId =
    typeof RUNTIME_CONFIG.startLevelId === "string" ? RUNTIME_CONFIG.startLevelId.trim() : "";
  const levels = Array.isArray(state.levels) ? state.levels.filter((entry) => Boolean(entry && entry.id)) : [];
  const hasEvidence = (level) =>
    Boolean(
      level &&
        Array.isArray(level.evidence) &&
        level.evidence.some((entry) => Boolean(entry && entry.sourceImage))
    );
  const requestedLevel = requestedLevelId ? levels.find((entry) => entry.id === requestedLevelId) || null : null;
  if (requestedLevel && hasEvidence(requestedLevel)) {
    return requestedLevel.id;
  }
  const firstLevelWithEvidence = levels.find((entry) => hasEvidence(entry));
  if (firstLevelWithEvidence) {
    return firstLevelWithEvidence.id;
  }
  if (requestedLevel) {
    return requestedLevel.id;
  }
  return levels.length ? levels[0].id : "";
}

function getRuntimeStartEvidenceId(level) {
  if (!level || !Array.isArray(level.evidence)) {
    return "";
  }
  const requestedEvidenceId =
    typeof RUNTIME_CONFIG.startEvidenceId === "string" ? RUNTIME_CONFIG.startEvidenceId.trim() : "";
  if (requestedEvidenceId) {
    const requestedEvidence = level.evidence.find(
      (entry) => entry && entry.id === requestedEvidenceId && entry.sourceImage
    );
    if (requestedEvidence) {
      return requestedEvidence.id;
    }
  }
  const firstEvidence = level.evidence.find((entry) => entry && entry.id && entry.sourceImage);
  return firstEvidence ? firstEvidence.id : "";
}

function getRuntimeFrontFlowLevels() {
  return Array.isArray(state.levels) ? state.levels.filter((entry) => Boolean(entry && entry.id)) : [];
}

function createRuntimePlayerProgressDefaults(levels = getRuntimeFrontFlowLevels()) {
  const runtimeLevels = Array.isArray(levels) ? levels.filter((entry) => Boolean(entry && entry.id)) : [];
  const firstLevelId = runtimeLevels.length ? String(runtimeLevels[0].id || "") : "";
  const unlockedLevelIds = firstLevelId ? [firstLevelId] : [];
  return {
    currentLevelId: firstLevelId,
    completedLevelIds: [],
    unlockedLevelIds,
    answerSheetByLevelId: {},
  };
}

function getRuntimeProgressStorageKey() {
  if (!IS_RUNTIME_MODE) {
    return "";
  }
  const path = window && window.location && typeof window.location.pathname === "string" ? window.location.pathname : "";
  return path ? `${RUNTIME_PROGRESS_STORAGE_KEY}:${path}` : RUNTIME_PROGRESS_STORAGE_KEY;
}

function normalizeRuntimeLevelIdArray(value, levelIdSet) {
  const allowedLevelIdSet = levelIdSet instanceof Set ? levelIdSet : new Set();
  const seenLevelIds = new Set();
  const normalized = [];
  if (!Array.isArray(value)) {
    return normalized;
  }
  value.forEach((entry) => {
    const levelId = String(entry || "");
    if (!levelId || seenLevelIds.has(levelId) || (allowedLevelIdSet.size && !allowedLevelIdSet.has(levelId))) {
      return;
    }
    seenLevelIds.add(levelId);
    normalized.push(levelId);
  });
  return normalized;
}

function normalizeRuntimeSavedAnswerSheetTestState(level, rawEntry) {
  if (!level || !rawEntry || typeof rawEntry !== "object") {
    return null;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  if (!answerSheet) {
    return null;
  }
  const slots = Array.isArray(answerSheet.slots) ? answerSheet.slots : [];
  const tokens = Array.isArray(answerSheet.tokens) ? answerSheet.tokens : [];
  const checkboxes = Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes : [];
  const validTokenIdSet = new Set(tokens.map((token) => String(token && token.id ? token.id : "")));
  const reusableTokenIdSet = getAnswerSheetReusableTokenIdSet(answerSheet);
  const rawSlotToToken = rawEntry.slotToToken && typeof rawEntry.slotToToken === "object" ? rawEntry.slotToToken : {};
  const rawCheckedCheckboxIdSet = new Set(
    normalizeInterfaceImageIdArray(rawEntry.checkedCheckboxIds).map((checkboxId) => String(checkboxId || ""))
  );
  const claimedSingleUseTokenIds = new Set();
  const nextSlotToToken = {};
  slots.forEach((slot) => {
    const slotId = String(slot && slot.id ? slot.id : "");
    if (!slotId) {
      return;
    }
    const tokenId = String(rawSlotToToken[slotId] || "");
    if (!tokenId || !validTokenIdSet.has(tokenId)) {
      return;
    }
    const tokenReusable = isAnswerSheetTokenReusable(answerSheet, tokenId, reusableTokenIdSet);
    if (!tokenReusable && claimedSingleUseTokenIds.has(tokenId)) {
      return;
    }
    nextSlotToToken[slotId] = tokenId;
    if (!tokenReusable) {
      claimedSingleUseTokenIds.add(tokenId);
    }
  });

  const nextTokenToSlot = {};
  Object.entries(nextSlotToToken).forEach(([slotId, tokenId]) => {
    if (isAnswerSheetTokenReusable(answerSheet, tokenId, reusableTokenIdSet)) {
      return;
    }
    if (!nextTokenToSlot[tokenId]) {
      nextTokenToSlot[tokenId] = slotId;
    }
  });

  const checkedCheckboxIds = checkboxes
    .map((checkbox) => String(checkbox && checkbox.id ? checkbox.id : ""))
    .filter((checkboxId) => Boolean(checkboxId) && rawCheckedCheckboxIdSet.has(checkboxId));

  return {
    slotToToken: nextSlotToToken,
    tokenToSlot: nextTokenToSlot,
    checkedCheckboxIds,
  };
}

function normalizeRuntimePlayerProgress(rawProgress, levels = getRuntimeFrontFlowLevels()) {
  const runtimeLevels = Array.isArray(levels) ? levels.filter((entry) => Boolean(entry && entry.id)) : [];
  const defaults = createRuntimePlayerProgressDefaults(runtimeLevels);
  if (!runtimeLevels.length) {
    return defaults;
  }
  const levelOrder = runtimeLevels.map((level) => String(level.id || "")).filter(Boolean);
  const levelIdSet = new Set(levelOrder);
  const raw = rawProgress && typeof rawProgress === "object" ? rawProgress : {};
  const completedLevelIdSet = new Set(normalizeRuntimeLevelIdArray(raw.completedLevelIds, levelIdSet));
  const unlockedLevelIdSet = new Set(normalizeRuntimeLevelIdArray(raw.unlockedLevelIds, levelIdSet));
  if (defaults.unlockedLevelIds[0]) {
    unlockedLevelIdSet.add(defaults.unlockedLevelIds[0]);
  }

  completedLevelIdSet.forEach((completedLevelId) => {
    unlockedLevelIdSet.add(completedLevelId);
    const completedIndex = levelOrder.indexOf(completedLevelId);
    if (completedIndex >= 0 && completedIndex + 1 < levelOrder.length) {
      unlockedLevelIdSet.add(levelOrder[completedIndex + 1]);
    }
  });

  const unlockedLevelIds = levelOrder.filter((levelId) => unlockedLevelIdSet.has(levelId));
  const completedLevelIds = levelOrder.filter((levelId) => completedLevelIdSet.has(levelId));
  const preferredCurrentLevelId = String(raw.currentLevelId || "");
  const currentLevelId = unlockedLevelIdSet.has(preferredCurrentLevelId)
    ? preferredCurrentLevelId
    : unlockedLevelIds[0] || defaults.currentLevelId;
  const answerSheetByLevelId = {};
  const rawAnswerSheetByLevelId =
    raw.answerSheetByLevelId && typeof raw.answerSheetByLevelId === "object" ? raw.answerSheetByLevelId : {};
  runtimeLevels.forEach((level) => {
    const levelId = String(level.id || "");
    const normalizedEntry = normalizeRuntimeSavedAnswerSheetTestState(level, rawAnswerSheetByLevelId[levelId]);
    if (normalizedEntry) {
      answerSheetByLevelId[levelId] = normalizedEntry;
    }
  });

  return {
    currentLevelId,
    completedLevelIds,
    unlockedLevelIds,
    answerSheetByLevelId,
  };
}

function loadRuntimePlayerProgress() {
  const runtimeLevels = getRuntimeFrontFlowLevels();
  const defaults = createRuntimePlayerProgressDefaults(runtimeLevels);
  if (!IS_RUNTIME_MODE) {
    runtimePlayerProgress = defaults;
    return runtimePlayerProgress;
  }
  let parsed = null;
  const storageKey = getRuntimeProgressStorageKey();
  if (storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      parsed = raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn("Could not load runtime progress:", error);
    }
  }
  runtimePlayerProgress = normalizeRuntimePlayerProgress(parsed, runtimeLevels);
  return runtimePlayerProgress;
}

function saveRuntimePlayerProgress() {
  if (!IS_RUNTIME_MODE) {
    return;
  }
  if (isRuntimeLevelSelectCheatActive()) {
    return;
  }
  const runtimeLevels = getRuntimeFrontFlowLevels();
  runtimePlayerProgress = normalizeRuntimePlayerProgress(runtimePlayerProgress, runtimeLevels);
  const storageKey = getRuntimeProgressStorageKey();
  if (!storageKey) {
    return;
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(runtimePlayerProgress));
  } catch (error) {
    console.warn("Could not save runtime progress:", error);
  }
}

function isRuntimeLevelUnlocked(levelId) {
  if (!IS_RUNTIME_MODE) {
    return true;
  }
  const normalizedLevelId = String(levelId || "");
  if (!normalizedLevelId) {
    return false;
  }
  if (isRuntimeLevelSelectCheatActive()) {
    return getRuntimeFrontFlowLevels().some((level) => String(level && level.id ? level.id : "") === normalizedLevelId);
  }
  const unlockedLevelIdSet = new Set(normalizeInterfaceImageIdArray(runtimePlayerProgress.unlockedLevelIds));
  return unlockedLevelIdSet.has(normalizedLevelId);
}

function setRuntimeCurrentLevel(levelId, options = {}) {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  const normalizedLevelId = String(levelId || "");
  if (!normalizedLevelId || !isRuntimeLevelUnlocked(normalizedLevelId)) {
    return false;
  }
  if (runtimePlayerProgress.currentLevelId === normalizedLevelId) {
    return false;
  }
  runtimePlayerProgress.currentLevelId = normalizedLevelId;
  if (!options || options.save !== false) {
    saveRuntimePlayerProgress();
  }
  return true;
}

function markRuntimeLevelCompleted(levelId) {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (!runtimeLevels.length) {
    return false;
  }
  runtimePlayerProgress = normalizeRuntimePlayerProgress(runtimePlayerProgress, runtimeLevels);
  const normalizedLevelId = String(levelId || "");
  if (!normalizedLevelId) {
    return false;
  }
  const levelOrder = runtimeLevels.map((level) => String(level.id || "")).filter(Boolean);
  const levelIndex = levelOrder.indexOf(normalizedLevelId);
  if (levelIndex < 0) {
    return false;
  }
  const completedLevelIdSet = new Set(runtimePlayerProgress.completedLevelIds);
  const unlockedLevelIdSet = new Set(runtimePlayerProgress.unlockedLevelIds);
  const previousCompletedSize = completedLevelIdSet.size;
  const previousUnlockedSize = unlockedLevelIdSet.size;
  completedLevelIdSet.add(normalizedLevelId);
  unlockedLevelIdSet.add(levelOrder[0]);
  if (levelIndex + 1 < levelOrder.length) {
    unlockedLevelIdSet.add(levelOrder[levelIndex + 1]);
  }
  runtimePlayerProgress.completedLevelIds = levelOrder.filter((entryLevelId) => completedLevelIdSet.has(entryLevelId));
  runtimePlayerProgress.unlockedLevelIds = levelOrder.filter((entryLevelId) => unlockedLevelIdSet.has(entryLevelId));
  if (!isRuntimeLevelUnlocked(runtimePlayerProgress.currentLevelId)) {
    runtimePlayerProgress.currentLevelId = runtimePlayerProgress.unlockedLevelIds[0] || levelOrder[0] || "";
  }
  const changed =
    completedLevelIdSet.size !== previousCompletedSize || unlockedLevelIdSet.size !== previousUnlockedSize;
  if (changed) {
    saveRuntimePlayerProgress();
  }
  return changed;
}

function persistRuntimeAnswerSheetProgressForLevel(levelId, answerSheet, testState = answerSheetEditor.testState) {
  if (!IS_RUNTIME_MODE || !answerSheet || !testState || typeof testState !== "object") {
    return false;
  }
  const normalizedLevelId = String(levelId || "");
  if (!normalizedLevelId) {
    return false;
  }
  const runtimeLevels = getRuntimeFrontFlowLevels();
  const level = runtimeLevels.find((entry) => String(entry && entry.id ? entry.id : "") === normalizedLevelId);
  if (!level) {
    return false;
  }
  const normalizedEntry = normalizeRuntimeSavedAnswerSheetTestState(level, {
    slotToToken: testState.slotToToken,
    tokenToSlot: testState.tokenToSlot,
    checkedCheckboxIds: testState.checkedCheckboxIds,
  });
  if (!normalizedEntry) {
    return false;
  }
  runtimePlayerProgress = normalizeRuntimePlayerProgress(runtimePlayerProgress, runtimeLevels);
  if (!runtimePlayerProgress.answerSheetByLevelId || typeof runtimePlayerProgress.answerSheetByLevelId !== "object") {
    runtimePlayerProgress.answerSheetByLevelId = {};
  }
  const previousEntry = runtimePlayerProgress.answerSheetByLevelId[normalizedLevelId];
  const changed = JSON.stringify(previousEntry || null) !== JSON.stringify(normalizedEntry);
  if (!changed) {
    return false;
  }
  runtimePlayerProgress.answerSheetByLevelId[normalizedLevelId] = normalizedEntry;
  saveRuntimePlayerProgress();
  return true;
}

function clearRuntimeAnswerSheetProgressForLevel(levelId, options = {}) {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  const normalizedLevelId = String(levelId || "");
  if (!normalizedLevelId) {
    return false;
  }
  if (!runtimePlayerProgress.answerSheetByLevelId || typeof runtimePlayerProgress.answerSheetByLevelId !== "object") {
    runtimePlayerProgress.answerSheetByLevelId = {};
    return false;
  }
  if (!Object.prototype.hasOwnProperty.call(runtimePlayerProgress.answerSheetByLevelId, normalizedLevelId)) {
    return false;
  }
  delete runtimePlayerProgress.answerSheetByLevelId[normalizedLevelId];
  if (!options || options.save !== false) {
    saveRuntimePlayerProgress();
  }
  return true;
}

function getRuntimeSavedAnswerSheetTestStateForLevel(level) {
  if (!IS_RUNTIME_MODE || !level) {
    return null;
  }
  const levelId = String(level.id || "");
  if (!levelId || !runtimePlayerProgress.answerSheetByLevelId || typeof runtimePlayerProgress.answerSheetByLevelId !== "object") {
    return null;
  }
  const normalizedEntry = normalizeRuntimeSavedAnswerSheetTestState(level, runtimePlayerProgress.answerSheetByLevelId[levelId]);
  if (!normalizedEntry) {
    return null;
  }
  const restoredTestState = createAnswerSheetEditorTestState();
  restoredTestState.slotToToken = { ...normalizedEntry.slotToToken };
  restoredTestState.tokenToSlot = { ...normalizedEntry.tokenToSlot };
  restoredTestState.checkedCheckboxIds = [...normalizedEntry.checkedCheckboxIds];
  return restoredTestState;
}

function isRuntimeLevelSelectCheatActive() {
  return IS_RUNTIME_MODE && Boolean(runtimeFrontFlowState.levelSelectCheatUnlockAllLevels);
}

function resetRuntimeLevelSelectCheatBuffer() {
  runtimeFrontFlowState.levelSelectCheatBuffer = "";
}

function isRuntimeLevelSelectCheatInputAllowed() {
  return Boolean(
    IS_RUNTIME_MODE &&
      runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT &&
      elements.levelPreviewModal &&
      !elements.levelPreviewModal.classList.contains("hidden") &&
      !levelPreviewState.quitWindowOpen &&
      !isRuntimeMedalsOverlayVisible()
  );
}

function activateRuntimeLevelSelectCheat() {
  const wasActive = isRuntimeLevelSelectCheatActive();
  runtimeFrontFlowState.levelSelectCheatUnlockAllLevels = true;
  runtimeFrontFlowState.hoveredLevelId = "";
  renderLevelPreviewModal();
  queueLevelPreviewStageCanvasRedraw();
  return !wasActive;
}

function tryHandleRuntimeLevelSelectCheatKeyDown(event) {
  if (!IS_RUNTIME_MODE || !event) {
    return false;
  }
  if (!isRuntimeLevelSelectCheatInputAllowed()) {
    resetRuntimeLevelSelectCheatBuffer();
    return false;
  }
  if (event.repeat) {
    return false;
  }
  const key = typeof event.key === "string" ? event.key : "";
  if (!/^[0-9]$/.test(key)) {
    resetRuntimeLevelSelectCheatBuffer();
    return false;
  }

  const cheatCode = RUNTIME_LEVEL_SELECT_UNLOCK_CHEAT_CODE;
  runtimeFrontFlowState.levelSelectCheatBuffer = `${runtimeFrontFlowState.levelSelectCheatBuffer || ""}${key}`.slice(
    -cheatCode.length
  );
  if (runtimeFrontFlowState.levelSelectCheatBuffer !== cheatCode) {
    return false;
  }

  resetRuntimeLevelSelectCheatBuffer();
  activateRuntimeLevelSelectCheat();
  if (typeof event.preventDefault === "function") {
    event.preventDefault();
  }
  if (typeof event.stopImmediatePropagation === "function") {
    event.stopImmediatePropagation();
  }
  if (typeof event.stopPropagation === "function") {
    event.stopPropagation();
  }
  return true;
}

function getRuntimeLevelSelectionCarouselMaxIndex(levels = getRuntimeFrontFlowLevels()) {
  return Math.max(0, Array.isArray(levels) ? levels.length - 1 : 0);
}

function clampRuntimeLevelSelectionCarouselIndex(index, levels = getRuntimeFrontFlowLevels()) {
  const numericIndex = Number(index);
  const safeIndex = Number.isFinite(numericIndex) ? numericIndex : 0;
  return clamp(safeIndex, 0, getRuntimeLevelSelectionCarouselMaxIndex(levels));
}

function syncRuntimeLevelSelectionCarouselState(levels = getRuntimeFrontFlowLevels()) {
  const maxIndex = getRuntimeLevelSelectionCarouselMaxIndex(levels);
  const currentIndex = clampRuntimeLevelSelectionCarouselIndex(
    runtimeFrontFlowState.levelSelectCarouselIndex,
    levels
  );
  const targetIndex = clampRuntimeLevelSelectionCarouselIndex(
    runtimeFrontFlowState.levelSelectCarouselTargetIndex,
    levels
  );
  runtimeFrontFlowState.levelSelectCarouselIndex = currentIndex;
  runtimeFrontFlowState.levelSelectCarouselTargetIndex = targetIndex;
  if (maxIndex <= 0) {
    runtimeFrontFlowState.levelSelectCarouselIndex = 0;
    runtimeFrontFlowState.levelSelectCarouselTargetIndex = 0;
  }
  return {
    currentIndex: runtimeFrontFlowState.levelSelectCarouselIndex,
    targetIndex: runtimeFrontFlowState.levelSelectCarouselTargetIndex,
    maxIndex,
  };
}

function setRuntimeLevelSelectionCarouselTargetIndex(nextIndex, options = {}) {
  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (!runtimeLevels.length) {
    syncRuntimeLevelSelectionCarouselState(runtimeLevels);
    return false;
  }
  const clampedIndex = clampRuntimeLevelSelectionCarouselIndex(nextIndex, runtimeLevels);
  const immediate = Boolean(options && options.immediate);
  const previousIndex = Number(runtimeFrontFlowState.levelSelectCarouselIndex) || 0;
  const previousTargetIndex = Number(runtimeFrontFlowState.levelSelectCarouselTargetIndex) || 0;
  runtimeFrontFlowState.levelSelectCarouselTargetIndex = clampedIndex;
  if (immediate) {
    runtimeFrontFlowState.levelSelectCarouselIndex = clampedIndex;
  }
  syncRuntimeLevelSelectionCarouselState(runtimeLevels);
  const changed =
    Math.abs(previousIndex - runtimeFrontFlowState.levelSelectCarouselIndex) > 0.001 ||
    Math.abs(previousTargetIndex - runtimeFrontFlowState.levelSelectCarouselTargetIndex) > 0.001;
  if (changed && (!options || options.render !== false)) {
    queueLevelPreviewStageCanvasRedraw();
  }
  return changed;
}

function focusRuntimeLevelSelectionCarouselOnLevel(levelId, options = {}) {
  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (!runtimeLevels.length) {
    return false;
  }
  const normalizedLevelId = String(levelId || "");
  const targetIndex = normalizedLevelId
    ? runtimeLevels.findIndex((level) => String(level && level.id ? level.id : "") === normalizedLevelId)
    : -1;
  return setRuntimeLevelSelectionCarouselTargetIndex(targetIndex >= 0 ? targetIndex : 0, options);
}

function getRuntimeLevelSelectionCarouselDisplayIndex(levels = getRuntimeFrontFlowLevels()) {
  const carousel = syncRuntimeLevelSelectionCarouselState(levels);
  const delta = carousel.targetIndex - carousel.currentIndex;
  if (Math.abs(delta) <= 0.001) {
    runtimeFrontFlowState.levelSelectCarouselIndex = carousel.targetIndex;
    return runtimeFrontFlowState.levelSelectCarouselIndex;
  }
  runtimeFrontFlowState.levelSelectCarouselIndex =
    carousel.currentIndex + delta * RUNTIME_LEVEL_SELECT_CAROUSEL_ANIMATION_LERP;
  queueLevelPreviewStageCanvasRedraw();
  return runtimeFrontFlowState.levelSelectCarouselIndex;
}

function getRuntimeLevelSelectionCarouselFocusedIndex(levels = getRuntimeFrontFlowLevels()) {
  const carousel = syncRuntimeLevelSelectionCarouselState(levels);
  return Math.round(clampRuntimeLevelSelectionCarouselIndex(carousel.targetIndex, levels));
}

function getRuntimeLevelSelectionUnlockedIndices(levels = getRuntimeFrontFlowLevels()) {
  const runtimeLevels = Array.isArray(levels) ? levels : [];
  const unlockedIndices = [];
  runtimeLevels.forEach((level, index) => {
    const levelId = String(level && level.id ? level.id : "");
    if (levelId && isRuntimeLevelUnlocked(levelId)) {
      unlockedIndices.push(index);
    }
  });
  return unlockedIndices;
}

function getNearestRuntimeLevelSelectionUnlockedIndex(index, levels = getRuntimeFrontFlowLevels()) {
  const unlockedIndices = getRuntimeLevelSelectionUnlockedIndices(levels);
  if (!unlockedIndices.length) {
    return clampRuntimeLevelSelectionCarouselIndex(index, levels);
  }
  const targetIndex = Number(index);
  const safeTargetIndex = Number.isFinite(targetIndex) ? targetIndex : 0;
  return unlockedIndices.reduce((bestIndex, candidateIndex) => {
    const bestDistance = Math.abs(bestIndex - safeTargetIndex);
    const candidateDistance = Math.abs(candidateIndex - safeTargetIndex);
    return candidateDistance < bestDistance ? candidateIndex : bestIndex;
  }, unlockedIndices[0]);
}

function getRuntimeLevelSelectionUnlockedNavigationIndex(currentIndex, direction, levels = getRuntimeFrontFlowLevels()) {
  const unlockedIndices = getRuntimeLevelSelectionUnlockedIndices(levels);
  if (!unlockedIndices.length) {
    return clampRuntimeLevelSelectionCarouselIndex(currentIndex, levels);
  }
  const numericCurrentIndex = Number(currentIndex);
  const safeCurrentIndex = Number.isFinite(numericCurrentIndex) ? numericCurrentIndex : 0;
  const normalizedDirection = Math.sign(Number(direction) || 0);
  if (normalizedDirection > 0) {
    return (
      unlockedIndices.find((index) => index > safeCurrentIndex + 0.001) ??
      getNearestRuntimeLevelSelectionUnlockedIndex(safeCurrentIndex, levels)
    );
  }
  if (normalizedDirection < 0) {
    for (let index = unlockedIndices.length - 1; index >= 0; index -= 1) {
      if (unlockedIndices[index] < safeCurrentIndex - 0.001) {
        return unlockedIndices[index];
      }
    }
    return getNearestRuntimeLevelSelectionUnlockedIndex(safeCurrentIndex, levels);
  }
  return getNearestRuntimeLevelSelectionUnlockedIndex(safeCurrentIndex, levels);
}

function isRuntimeLevelSelectCarouselInputAllowed() {
  return Boolean(
    IS_RUNTIME_MODE &&
      runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT &&
      elements.levelPreviewModal &&
      !elements.levelPreviewModal.classList.contains("hidden") &&
      !levelPreviewState.quitWindowOpen &&
      !isRuntimeMedalsOverlayVisible()
  );
}

function tryHandleRuntimeLevelSelectCarouselWheel(event) {
  if (!isRuntimeLevelSelectCarouselInputAllowed() || !event) {
    return false;
  }
  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (runtimeLevels.length < 2) {
    return false;
  }
  const deltaX = Number(event.deltaX) || 0;
  const deltaY = Number(event.deltaY) || 0;
  const dominantDelta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
  if (Math.abs(dominantDelta) < 2) {
    return false;
  }
  const now = performance.now();
  if (now - Number(runtimeFrontFlowState.levelSelectCarouselWheelLastAtMs || 0) >= RUNTIME_LEVEL_SELECT_CAROUSEL_WHEEL_THROTTLE_MS) {
    const focusedIndex = getRuntimeLevelSelectionCarouselFocusedIndex(runtimeLevels);
    const targetIndex = getRuntimeLevelSelectionUnlockedNavigationIndex(
      focusedIndex,
      dominantDelta > 0 ? 1 : -1,
      runtimeLevels
    );
    setRuntimeLevelSelectionCarouselTargetIndex(targetIndex);
    runtimeFrontFlowState.levelSelectCarouselWheelLastAtMs = now;
  }
  if (typeof event.preventDefault === "function") {
    event.preventDefault();
  }
  return true;
}

function tryHandleRuntimeLevelSelectCarouselKeyDown(event) {
  if (!isRuntimeLevelSelectCarouselInputAllowed() || !event || event.repeat) {
    return false;
  }
  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (!runtimeLevels.length) {
    return false;
  }
  const focusedIndex = getRuntimeLevelSelectionCarouselFocusedIndex(runtimeLevels);
  let handled = false;
  if (event.key === "ArrowLeft") {
    setRuntimeLevelSelectionCarouselTargetIndex(
      getRuntimeLevelSelectionUnlockedNavigationIndex(focusedIndex, -1, runtimeLevels)
    );
    handled = true;
  } else if (event.key === "ArrowRight") {
    setRuntimeLevelSelectionCarouselTargetIndex(
      getRuntimeLevelSelectionUnlockedNavigationIndex(focusedIndex, 1, runtimeLevels)
    );
    handled = true;
  } else if (event.key === "Home") {
    const unlockedIndices = getRuntimeLevelSelectionUnlockedIndices(runtimeLevels);
    setRuntimeLevelSelectionCarouselTargetIndex(unlockedIndices.length ? unlockedIndices[0] : 0);
    handled = true;
  } else if (event.key === "End") {
    const unlockedIndices = getRuntimeLevelSelectionUnlockedIndices(runtimeLevels);
    setRuntimeLevelSelectionCarouselTargetIndex(
      unlockedIndices.length ? unlockedIndices[unlockedIndices.length - 1] : runtimeLevels.length - 1
    );
    handled = true;
  } else if (event.key === "Enter" || event.key === " ") {
    const focusedLevel = runtimeLevels[focusedIndex] || null;
    const focusedLevelId = String(focusedLevel && focusedLevel.id ? focusedLevel.id : "");
    if (focusedLevelId && isRuntimeLevelUnlocked(focusedLevelId)) {
      startRuntimeGameplayFromLevel(focusedLevelId);
      handled = true;
    }
  }
  if (!handled) {
    return false;
  }
  if (typeof event.preventDefault === "function") {
    event.preventDefault();
  }
  if (typeof event.stopImmediatePropagation === "function") {
    event.stopImmediatePropagation();
  }
  if (typeof event.stopPropagation === "function") {
    event.stopPropagation();
  }
  return true;
}

function selectRuntimeLevelForPreview(levelId) {
  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (!runtimeLevels.length) {
    return null;
  }
  const wantedLevelId = String(levelId || "");
  const targetLevel = (wantedLevelId ? runtimeLevels.find((entry) => entry.id === wantedLevelId) : null) || runtimeLevels[0];
  if (!targetLevel) {
    return null;
  }
  state.selectedLevelId = targetLevel.id;
  ensureSelections();
  const selectedLevel = getSelectedLevel();
  if (!selectedLevel) {
    return null;
  }
  const evidenceEntries = Array.isArray(selectedLevel.evidence) ? selectedLevel.evidence.filter((entry) => Boolean(entry)) : [];
  state.selectedEvidenceId = getRuntimeStartEvidenceId(selectedLevel) || (evidenceEntries.length ? evidenceEntries[0].id : null);
  state.selectedHotspotId = null;
  return selectedLevel;
}

function setRuntimeFrontFlowPhase(nextPhase) {
  const normalizedPhase =
    nextPhase === RUNTIME_FRONT_FLOW_PHASE_TITLE || nextPhase === RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT
      ? nextPhase
      : RUNTIME_FRONT_FLOW_PHASE_GAME;
  const changed = runtimeFrontFlowState.phase !== normalizedPhase;
  runtimeFrontFlowState.phase = normalizedPhase;
  runtimeFrontFlowState.hoveredLevelId = "";
  runtimeFrontFlowState.hoveredViewMedalsButton = false;
  resetRuntimeLevelSelectCheatBuffer();
  if (normalizedPhase === RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT) {
    focusRuntimeLevelSelectionCarouselOnLevel(runtimePlayerProgress.currentLevelId || state.selectedLevelId, {
      immediate: true,
      render: false,
    });
  }
  runtimeFrontFlowState.medalsOverlayOpen = false;
  runtimeFrontFlowState.medalsOverlayClosing = false;
  runtimeFrontFlowState.medalsOverlayOpenedAtMs = 0;
  return changed;
}

function isRuntimeMedalsOverlayVisible() {
  return Boolean(runtimeFrontFlowState.medalsOverlayOpen || runtimeFrontFlowState.medalsOverlayClosing);
}

function openRuntimeMedalsOverlay(options = {}) {
  const render = !options || options.render !== false;
  const restartAnimation = Boolean(options && options.restartAnimation);
  const wasOpen = isRuntimeMedalsOverlayVisible();
  const shouldPlayOpenSound = !wasOpen || restartAnimation;
  runtimeFrontFlowState.medalsOverlayOpen = true;
  runtimeFrontFlowState.medalsOverlayClosing = false;
  if (!wasOpen || restartAnimation || !(runtimeFrontFlowState.medalsOverlayOpenedAtMs > 0)) {
    runtimeFrontFlowState.medalsOverlayOpenedAtMs = performance.now();
  }
  if (shouldPlayOpenSound) {
    playLevelPreviewSoundEffect("medalsCaseOpen");
  }
  if (render) {
    renderLevelPreviewModal();
  }
  return !wasOpen;
}

function closeRuntimeMedalsOverlay(options = {}) {
  const render = !options || options.render !== false;
  const immediate = Boolean(options && options.immediate);
  const wasOpen = isRuntimeMedalsOverlayVisible() || runtimeFrontFlowState.medalsOverlayOpenedAtMs > 0;
  if (!wasOpen) {
    return false;
  }
  if (!immediate && runtimeFrontFlowState.medalsOverlayClosing && !runtimeFrontFlowState.medalsOverlayOpen) {
    return true;
  }
  if (immediate) {
    runtimeFrontFlowState.medalsOverlayOpen = false;
    runtimeFrontFlowState.medalsOverlayClosing = false;
    runtimeFrontFlowState.medalsOverlayOpenedAtMs = 0;
    if (render) {
      renderLevelPreviewModal();
    }
    return true;
  }
  runtimeFrontFlowState.medalsOverlayOpen = false;
  runtimeFrontFlowState.medalsOverlayClosing = true;
  runtimeFrontFlowState.medalsOverlayOpenedAtMs = performance.now();
  playLevelPreviewSoundEffect("medalsCaseClose");
  if (render && wasOpen) {
    renderLevelPreviewModal();
  }
  return wasOpen;
}

function isRuntimeFrontFlowActive() {
  return IS_RUNTIME_MODE && runtimeFrontFlowState.phase !== RUNTIME_FRONT_FLOW_PHASE_GAME;
}

function getRuntimeLevelSelectionPreviewSource(level) {
  if (!level) {
    return "";
  }
  const selectionImage = getLevelSelectionImage(level);
  if (selectionImage && selectionImage.image) {
    return selectionImage.image;
  }
  if (!Array.isArray(level.evidence)) {
    return "";
  }
  const fallbackEvidence = level.evidence.find((entry) => entry && entry.sourceImage);
  return fallbackEvidence ? String(fallbackEvidence.sourceImage || "") : "";
}

function preloadRuntimeFrontFlowAssets() {
  if (!IS_RUNTIME_MODE) {
    return;
  }
  const titleBackgroundEntry = getGuiBackgroundImageBySection(GUI_TITLE_SCREEN_SECTION_ID);
  if (titleBackgroundEntry && titleBackgroundEntry.image) {
    getOrLoadAnswerSheetImageSource(titleBackgroundEntry.image, queueLevelPreviewStageCanvasRedraw);
  }
  const viewMedalsButtonEntry = getSettingsGuiAssetImageBySlot(GUI_VIEW_MEDALS_BUTTON_SLOT_KEY);
  if (viewMedalsButtonEntry && viewMedalsButtonEntry.image) {
    getOrLoadAnswerSheetImageSource(viewMedalsButtonEntry.image, queueLevelPreviewStageCanvasRedraw);
  }
  const medalCabinetEntry = getSettingsGuiAssetImageBySlot(GUI_MEDAL_CABINET_SLOT_KEY);
  getGuiImageFrameSources(medalCabinetEntry).forEach((frameSource) => {
    if (!frameSource) {
      return;
    }
    getOrLoadAnswerSheetImageSource(frameSource, queueLevelPreviewStageCanvasRedraw);
  });
  getRuntimeFrontFlowLevels().forEach((level) => {
    const selectionSource = getRuntimeLevelSelectionPreviewSource(level);
    if (!selectionSource) {
      return;
    }
    getOrLoadAnswerSheetImageSource(selectionSource, queueLevelPreviewStageCanvasRedraw);
  });
}

function startRuntimeGameplayFromLevel(levelId) {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  if (!isRuntimeLevelUnlocked(levelId)) {
    return false;
  }
  const selectedLevel = selectRuntimeLevelForPreview(levelId);
  if (!selectedLevel) {
    return false;
  }
  setRuntimeCurrentLevel(selectedLevel.id);
  setRuntimeFrontFlowPhase(RUNTIME_FRONT_FLOW_PHASE_GAME);
  openLevelPreviewModal();
  return true;
}

function returnToRuntimeLevelSelectScreen(options = {}) {
  if (!IS_RUNTIME_MODE) {
    return false;
  }
  const suppressClickDurationMs = Math.max(0, Number(options && options.suppressClickDurationMs) || 0);
  const shouldOpenMedalsOverlay = Boolean(options && options.openMedalsOverlay);
  if (suppressClickDurationMs > 0) {
    const existingSuppressUntil = Number(levelPreviewSettingsSliderState.suppressClickUntil) || 0;
    levelPreviewSettingsSliderState.suppressClickUntil = Math.max(
      existingSuppressUntil,
      Date.now() + suppressClickDurationMs
    );
  }
  const changed = setRuntimeFrontFlowPhase(RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT);
  if (shouldOpenMedalsOverlay) {
    openRuntimeMedalsOverlay({ render: false, restartAnimation: true });
  } else {
    closeRuntimeMedalsOverlay({ render: false, immediate: true });
  }
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return changed;
  }
  renderLevelPreviewModal();
  queueLevelPreviewStageCanvasRedraw();
  return true;
}

function triggerImportJsonPicker() {
  if (!elements.importJsonInput) {
    return;
  }
  elements.importJsonInput.click();
}

function openHotspotEditorModal() {
  const hotspot = getSelectedHotspot();
  if (!hotspot) {
    return;
  }
  renderHotspotPanel();
  elements.hotspotEditorModal.classList.remove("hidden");
}

function closeHotspotEditorModal() {
  elements.hotspotEditorModal.classList.add("hidden");
  closeComputerInterfaceRectModal();
  closeGuiBackgroundRectModal();
}

async function importLevelsJson(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    return;
  }

  try {
    const content = await readFileAsText(file);
    const parsed = JSON.parse(content);
    const importedPayload = Array.isArray(parsed) ? { levels: parsed } : parsed;
    if (!importedPayload || !Array.isArray(importedPayload.levels)) {
      throw new Error("JSON must include a top-level levels array.");
    }
    const normalizedState = normalizeLoadedState(
      {
        gameTitle: importedPayload.gameTitle || importedPayload.gameName || "",
        gameIconFileName:
          importedPayload.gameIconFileName ||
          (importedPayload.gameIcon && importedPayload.gameIcon.fileName) ||
          "",
        gameIconDataUrl:
          importedPayload.gameIconDataUrl ||
          (importedPayload.gameIcon && importedPayload.gameIcon.dataUrl) ||
          "",
        levels: importedPayload.levels,
        inventoryImageLibrary: Array.isArray(importedPayload.inventoryImageLibrary)
          ? importedPayload.inventoryImageLibrary
          : [],
        guiImageLibrary: Array.isArray(importedPayload.guiImageLibrary) ? importedPayload.guiImageLibrary : [],
        soundEffectSlots: importedPayload.soundEffectSlots || importedPayload.soundEffects || importedPayload.sfx || null,
        soundEffectLibrary: Array.isArray(importedPayload.soundEffectLibrary) ? importedPayload.soundEffectLibrary : [],
        settingsGuiAssets: importedPayload.settingsGuiAssets || importedPayload.guiSettingsAssets || null,
        guiBackgroundSlots:
          importedPayload.guiBackgroundSlots || importedPayload.guiSectionBackgrounds || importedPayload.backgroundGuiSlots || null,
        interfaceImageLibrary: Array.isArray(importedPayload.interfaceImageLibrary)
          ? importedPayload.interfaceImageLibrary
          : [],
        selectedLevelId: null,
        selectedEvidenceId: null,
        selectedHotspotId: null,
        previewMode: false,
      },
      buildDefaultState()
    );
    if (!normalizedState.levels.length) {
      throw new Error("No valid levels found in the file.");
    }

    imageCache.clear();
    state = normalizedState;
    state.previewMode = false;
    closeLevelPreviewModal();
    closeDialogModal();
    closeGuiBackgroundRectModal();
    ensureSelections();
    saveState();
    renderAll();
  } catch (error) {
    console.error("Import failed:", error);
    window.alert(`Import failed: ${error.message}`);
  }
  event.target.value = "";
}

function resetAllData() {
  const accepted = window.confirm("Reset all levels, evidence photos, hotspots, and answer-sheet mappings?");
  if (!accepted) {
    return;
  }
  imageCache.clear();
  state = buildDefaultState();
  closeLevelPreviewModal();
  closeDialogModal();
  closeGuiBackgroundRectModal();
  closeAnswerSheetEditorModal();
  saveState();
  renderAll();
}

function switchSidebarTab(tabId) {
  if (
    tabId !== "levels" &&
    tabId !== "computer_use" &&
    tabId !== "inventory_images" &&
    tabId !== "gui_images" &&
    tabId !== "sound_effects"
  ) {
    return;
  }
  activeSidebarTab = tabId;
  renderSidebarTabs();
}

function renderSidebarTabs() {
  const showLevels = activeSidebarTab === "levels";
  const showComputerUse = activeSidebarTab === "computer_use";
  const showInventoryImages = activeSidebarTab === "inventory_images";
  const showGuiImages = activeSidebarTab === "gui_images";
  const showSoundEffects = activeSidebarTab === "sound_effects";
  elements.sidebarTabLevelsBtn.classList.toggle("active", showLevels);
  elements.sidebarTabComputerUseBtn.classList.toggle("active", showComputerUse);
  elements.sidebarTabInventoryImagesBtn.classList.toggle("active", showInventoryImages);
  elements.sidebarTabGuiImagesBtn.classList.toggle("active", showGuiImages);
  elements.sidebarTabSoundEffectsBtn.classList.toggle("active", showSoundEffects);
  elements.sidebarTabLevelsBtn.setAttribute("aria-selected", showLevels ? "true" : "false");
  elements.sidebarTabComputerUseBtn.setAttribute("aria-selected", showComputerUse ? "true" : "false");
  elements.sidebarTabInventoryImagesBtn.setAttribute("aria-selected", showInventoryImages ? "true" : "false");
  elements.sidebarTabGuiImagesBtn.setAttribute("aria-selected", showGuiImages ? "true" : "false");
  elements.sidebarTabSoundEffectsBtn.setAttribute("aria-selected", showSoundEffects ? "true" : "false");
  elements.sidebarPaneLevels.hidden = !showLevels;
  elements.sidebarPaneComputerUse.hidden = !showComputerUse;
  elements.sidebarPaneInventoryImages.hidden = !showInventoryImages;
  elements.sidebarPaneGuiImages.hidden = !showGuiImages;
  elements.sidebarPaneSoundEffects.hidden = !showSoundEffects;
}

function renderAll() {
  ensureSelections();
  renderSidebarTabs();
  renderLevelList();
  renderLevelAnswerSheetPanel();
  renderLevelHintsPanel();
  renderLevelSelectionImagePanel();
  renderEvidenceList();
  renderInventoryImageLibraryPanel();
  renderGuiImageLibraryPanel();
  renderSoundEffectLibraryPanel();
  renderInterfaceImageLibraryPanel();
  renderToolbar();
  renderLevelPreviewModal();
  renderHotspotPanel();
  renderMetaInputs();
  drawCanvas();
  renderAnswerSheetEditorPanels();
  drawAnswerSheetCanvas();
}

function renderLevelList() {
  if (!state.levels.length) {
    elements.levelList.innerHTML = '<p class="list-empty">No levels yet.</p>';
    return;
  }
  elements.levelList.innerHTML = state.levels
    .map((level, index) => {
      const isActive = level.id === state.selectedLevelId ? "active" : "";
      const demoLabel = isLevelIncludedInDemo(level) ? " | Demo" : "";
      return (
        `<button type="button" class="${isActive}" data-level-id="${escapeHtml(level.id)}" draggable="true">` +
        `${escapeHtml(level.name || `Level ${index + 1}`)}` +
        `<span class="meta-line">${level.evidence.length} evidence photo(s)${escapeHtml(demoLabel)}</span>` +
        "</button>"
      );
    })
    .join("");
}

function renderEvidenceList() {
  const level = getSelectedLevel();
  if (!level || !level.evidence.length) {
    elements.evidenceList.innerHTML = '<p class="list-empty">No evidence photos in this level.</p>';
    return;
  }
  elements.evidenceList.innerHTML = level.evidence
    .map((evidence) => {
      const isActive = evidence.id === state.selectedEvidenceId ? "active" : "";
      return `<button type="button" class="${isActive}" data-evidence-id="${escapeHtml(evidence.id)}" draggable="true">${escapeHtml(
        evidence.name
      )}</button>`;
    })
    .join("");
}

function renderInventoryImageLibraryPanel() {
  const inventoryLibrary = getInventoryImageLibrary();
  if (!inventoryLibrary.length) {
    elements.inventoryLibraryList.innerHTML = '<p class="list-empty">No inventory images loaded yet.</p>';
    return;
  }

  elements.inventoryLibraryList.innerHTML = inventoryLibrary
    .map((entry, index) => {
      const label = entry.fileName || `Inventory Image ${index + 1}`;
      return (
        '<div class="inventory-library-image">' +
        `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(label)}">` +
        '<div class="inventory-library-image-main">' +
        `<span class="inventory-library-image-name">${escapeHtml(label)}</span>` +
        "</div>" +
        '<div class="inventory-library-image-actions">' +
        `<button type="button" class="btn" data-replace-inventory-library-id="${escapeHtml(entry.id)}">Replace</button>` +
        `<button type="button" class="btn btn-danger" data-remove-inventory-library-id="${escapeHtml(entry.id)}">Remove</button>` +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

function renderGuiImageLibraryPanel() {
  elements.guiLibraryList.innerHTML = GUI_IMAGE_SLOT_DEFINITIONS.map((definition) => {
    const assignedImage = getGuiSlotAssignedImage(definition.key);
    const canEditTriggerRect = isGuiBackgroundTriggerRectEditableDefinition(definition);
    const assignedFrameCount = assignedImage ? getGuiImageFrameCount(assignedImage) : 0;
    const assignedName = assignedImage ? assignedImage.fileName || "Assigned image" : "";
    const fileLabel = assignedImage
      ? assignedFrameCount > 1
        ? `${assignedName} (${assignedFrameCount} frames)`
        : assignedName
      : "No image set";
    const triggerRect =
      assignedImage && canEditTriggerRect ? normalizeInterfaceTriggerRect(assignedImage.triggerRect) : null;
    const triggerSummary =
      canEditTriggerRect
        ? triggerRect
          ? `Click rect x:${Math.round(triggerRect.x)} y:${Math.round(triggerRect.y)} w:${Math.round(
              triggerRect.width
            )} h:${Math.round(triggerRect.height)}`
          : "No click rectangle set yet."
        : "";
    const replaceDisabled = assignedImage ? "" : ' disabled="disabled"';
    const editRectButtonMarkup =
      canEditTriggerRect
        ? `<button type="button" class="btn" data-edit-gui-slot-rect-key="${escapeHtml(definition.key)}"${replaceDisabled}>${
            triggerRect ? "Edit Rectangle" : "Set Rectangle"
          }</button>`
        : "";
    return (
      '<div class="gui-element-slot-row">' +
      '<div class="gui-element-slot-meta">' +
      `<span class="gui-element-slot-name">${escapeHtml(definition.label)}</span>` +
      `<span class="gui-element-slot-file">${escapeHtml(fileLabel)}</span>` +
      `${
        canEditTriggerRect
          ? `<span class="gui-element-slot-file">${escapeHtml(triggerSummary)}</span>`
          : ""
      }` +
      "</div>" +
      '<div class="gui-element-slot-actions">' +
      `<button type="button" class="btn" data-set-gui-slot-key="${escapeHtml(definition.key)}">Set</button>` +
      `<button type="button" class="btn" data-replace-gui-slot-key="${escapeHtml(definition.key)}"${replaceDisabled}>Replace</button>` +
      editRectButtonMarkup +
      "</div>" +
      "</div>"
    );
  }).join("");
}

function renderInterfaceImageLibraryPanel() {
  const interfaceLibrary = getInterfaceImageLibrary();
  if (!interfaceLibrary.length) {
    elements.interfaceLibraryList.innerHTML = '<p class="list-empty">No computer use images loaded yet.</p>';
    return;
  }

  elements.interfaceLibraryList.innerHTML = interfaceLibrary
    .map((entry, index) => {
      const label = entry.fileName || `Computer Use Image ${index + 1}`;
      const triggerRect = normalizeInterfaceTriggerRect(entry.triggerRect);
      return (
        '<div class="computer-interface-image">' +
        `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(label)}">` +
        '<div class="computer-interface-image-main">' +
        `<span class="computer-interface-image-name">${escapeHtml(label)}</span>` +
        "</div>" +
        '<div class="computer-interface-image-actions">' +
        `<button type="button" class="btn" data-edit-library-interface-id="${escapeHtml(entry.id)}">${
          triggerRect ? "Edit Rectangle" : "Set Rectangle"
        }</button>` +
        `<button type="button" class="btn" data-replace-library-interface-id="${escapeHtml(entry.id)}">Replace</button>` +
        `<button type="button" class="btn btn-danger" data-remove-library-interface-id="${escapeHtml(entry.id)}">Remove</button>` +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

function renderSoundEffectLibraryPanel() {
  elements.soundEffectLibraryList.innerHTML = SOUND_EFFECT_SLOT_DEFINITIONS.map((definition) => {
    const entry = getSoundEffectSlotEntry(definition.key);
    const hasSound = Boolean(entry && entry.audio);
    const volume = normalizeSoundEffectVolume(entry ? entry.volume : SOUND_EFFECT_DEFAULT_VOLUME);
    const volumePercentLabel = hasSound ? formatSoundEffectVolumePercentLabel(volume) : "--";
    const volumeInputId = `sound-effect-volume-${definition.key}`;
    const playDisabled = hasSound ? "" : ' disabled="disabled"';
    const replaceDisabled = hasSound ? "" : ' disabled="disabled"';
    const volumeDisabled = hasSound ? "" : ' disabled="disabled"';
    const audioMarkup = hasSound
      ? `<audio preload="none" data-sound-effect-audio-slot-key="${escapeHtml(definition.key)}" src="${escapeHtml(
          entry.audio
        )}"></audio>`
      : "";
    return (
      '<div class="sound-effect-item">' +
      '<div class="sound-effect-item-main">' +
      `<span class="sound-effect-slot-name">${escapeHtml(definition.label)}</span>` +
      '<div class="sound-effect-volume-row">' +
      `<button type="button" class="btn sound-effect-play-btn" data-play-sound-effect-slot-key="${escapeHtml(
        definition.key
      )}"${playDisabled}>Play</button>` +
      `<input id="${escapeHtml(volumeInputId)}" type="range" min="${SOUND_EFFECT_VOLUME_MIN}" max="${SOUND_EFFECT_VOLUME_MAX}" step="${SOUND_EFFECT_VOLUME_STEP}" value="${escapeHtml(
        formatSoundEffectVolumeInputValue(volume)
      )}" data-sound-effect-volume-slot-key="${escapeHtml(definition.key)}"${volumeDisabled}>` +
      `<span class="sound-effect-volume-value" data-sound-effect-volume-label>${escapeHtml(volumePercentLabel)}</span>` +
      "</div>" +
      "</div>" +
      '<div class="sound-effect-item-actions">' +
      `<button type="button" class="btn" data-set-sound-effect-slot-key="${escapeHtml(definition.key)}">Set</button>` +
      `<button type="button" class="btn" data-replace-sound-effect-slot-key="${escapeHtml(definition.key)}"${replaceDisabled}>Replace</button>` +
      "</div>" +
      audioMarkup +
      "</div>"
    );
  }).join("");

  const audioElements = elements.soundEffectLibraryList.querySelectorAll("audio[data-sound-effect-audio-slot-key]");
  audioElements.forEach((audioElement) => {
    const slotKey = String(audioElement.dataset.soundEffectAudioSlotKey || "");
    const entry = getSoundEffectSlotEntry(slotKey);
    audioElement.volume = normalizeSoundEffectVolume(entry ? entry.volume : SOUND_EFFECT_DEFAULT_VOLUME);
    audioElement.onplay = () => {
      setSoundEffectPlayButtonState(slotKey, true);
    };
    audioElement.onpause = () => {
      setSoundEffectPlayButtonState(slotKey, false);
    };
    audioElement.onended = () => {
      setSoundEffectPlayButtonState(slotKey, false);
    };
  });
}

function renderToolbar() {
  if (elements.gameTitleInput) {
    elements.gameTitleInput.value = cleanName(state.gameTitle, DEFAULT_GAME_TITLE);
    elements.gameTitleInput.title = "Used for the published EXE filename and installed Start Menu entry.";
  }
  if (elements.gameIconName) {
    const hasCustomIcon = Boolean(state.gameIconDataUrl);
    const iconFileName = hasCustomIcon ? normalizeGameIconFileName(state.gameIconFileName) : "Default icon";
    elements.gameIconName.textContent = iconFileName;
    elements.gameIconName.title = hasCustomIcon
      ? `Published EXE icon: ${iconFileName}`
      : "Published EXE will use the default Electron icon.";
  }
  if (elements.gameIconClearBtn) {
    elements.gameIconClearBtn.disabled = !state.gameIconDataUrl;
  }
  elements.previewToggleBtn.classList.toggle("active", state.previewMode);
  elements.previewToggleBtn.textContent = state.previewMode ? "Preview On" : "Preview Clicks";
  elements.canvas.classList.toggle("preview-mode", state.previewMode);
  const level = getSelectedLevel();
  elements.previewLevelBtn.disabled = !level;
  if (state.previewMode) {
    resetCanvasCursorState();
  }
}

function renderHotspotPanel() {
  const evidence = getSelectedEvidence();
  const hotspot = getSelectedHotspot();
  const hasEvidence = Boolean(evidence);
  const hasHotspot = Boolean(hotspot);
  const hotspotType = hasHotspot ? normalizeHotspotType(hotspot.type) : HOTSPOT_TYPE_CLOSEUP;
  const isCloseupType = hasHotspot && hotspotType === HOTSPOT_TYPE_CLOSEUP;
  const isInventoryType = hasHotspot && hotspotType === HOTSPOT_TYPE_INVENTORY;
  const isComputerType = hasHotspot && hotspotType === HOTSPOT_TYPE_COMPUTER;
  const canEditDialogBackground = hasHotspot && isCloseupType;
  const activeBackground = canEditDialogBackground
    ? getActiveBackgroundForHotspot(hotspot)
    : { image: "", fileName: "", type: hotspotType };

  elements.hotspotTypeSelect.disabled = !hasHotspot;
  elements.dialogImageInput.disabled = !canEditDialogBackground;
  elements.removeDialogImageBtn.disabled = !canEditDialogBackground || !activeBackground.image;
  elements.inventoryLibrarySelect.disabled = !isInventoryType;
  elements.assignInventoryItemBtn.disabled = !isInventoryType;
  elements.computerInterfaceLibrarySelect.disabled = !isComputerType;
  elements.assignComputerInterfaceBtn.disabled = !isComputerType;
  elements.dialogImageLabel.style.display = canEditDialogBackground ? "" : "none";
  elements.dialogImageInput.style.display = canEditDialogBackground ? "" : "none";
  elements.dialogPreviewShell.style.display = canEditDialogBackground ? "" : "none";
  elements.removeDialogImageBtn.style.display = canEditDialogBackground ? "" : "none";

  if (!hasEvidence) {
    closeHotspotEditorModal();
    elements.hotspotTypeSelect.value = HOTSPOT_TYPE_CLOSEUP;
    elements.hotspotTypeHint.textContent = HOTSPOT_TYPE_HINTS[HOTSPOT_TYPE_CLOSEUP];
    elements.dialogImageLabel.textContent = HOTSPOT_BACKGROUND_FIELDS[HOTSPOT_TYPE_CLOSEUP].label;
    elements.inventoryItemsSection.style.display = "none";
    elements.inventoryLibrarySelect.innerHTML = '<option value="">No saved inventory images yet</option>';
    elements.inventoryItemList.innerHTML = "";
    elements.computerInterfaceImagesSection.style.display = "none";
    elements.computerInterfaceLibrarySelect.innerHTML = '<option value="">No saved interface images yet</option>';
    elements.computerInterfaceImageList.innerHTML = "";
    elements.dialogPreviewImage.style.display = "none";
    elements.dialogPreviewEmpty.style.display = "block";
    elements.dialogPreviewEmpty.textContent = "No background image assigned.";
    return;
  }

  if (!hasHotspot) {
    closeHotspotEditorModal();
    elements.hotspotTypeSelect.value = HOTSPOT_TYPE_CLOSEUP;
    elements.hotspotTypeHint.textContent = HOTSPOT_TYPE_HINTS[HOTSPOT_TYPE_CLOSEUP];
    elements.dialogImageLabel.textContent = HOTSPOT_BACKGROUND_FIELDS[HOTSPOT_TYPE_CLOSEUP].label;
    elements.inventoryItemsSection.style.display = "none";
    elements.inventoryLibrarySelect.innerHTML = '<option value="">No saved inventory images yet</option>';
    elements.inventoryItemList.innerHTML = "";
    elements.computerInterfaceImagesSection.style.display = "none";
    elements.computerInterfaceLibrarySelect.innerHTML = '<option value="">No saved interface images yet</option>';
    elements.computerInterfaceImageList.innerHTML = "";
    elements.dialogPreviewImage.style.display = "none";
    elements.dialogPreviewEmpty.style.display = "block";
    elements.dialogPreviewEmpty.textContent = "No background image assigned.";
    return;
  }

  hotspot.type = hotspotType;
  syncLegacyDialogFieldsFromType(hotspot);
  elements.hotspotTypeSelect.value = hotspotType;
  elements.hotspotTypeHint.textContent = HOTSPOT_TYPE_HINTS[hotspotType];
  elements.dialogImageLabel.textContent = HOTSPOT_BACKGROUND_FIELDS[hotspotType].label;
  elements.inventoryItemsSection.style.display = isInventoryType ? "block" : "none";
  elements.computerInterfaceImagesSection.style.display = isComputerType ? "block" : "none";

  if (isInventoryType) {
    renderInventoryLibrarySelect(hotspot);
    renderInventoryItemList(hotspot);
    elements.computerInterfaceLibrarySelect.innerHTML = '<option value="">Select saved interface image...</option>';
    elements.computerInterfaceImageList.innerHTML = "";
    elements.dialogPreviewImage.src = "";
    elements.dialogPreviewImage.style.display = "none";
    elements.dialogPreviewEmpty.style.display = "block";
    elements.dialogPreviewEmpty.textContent =
      "Inventory hotspots use item images. Mark any item as a computer interface and assign saved computer use images.";
    return;
  }

  if (isComputerType) {
    renderComputerInterfaceLibrarySelect(hotspot);
    renderComputerInterfaceImageList(hotspot);
    elements.inventoryItemList.innerHTML = "";
    elements.dialogPreviewImage.src = "";
    elements.dialogPreviewImage.style.display = "none";
    elements.dialogPreviewEmpty.style.display = "block";
    const count = Array.isArray(hotspot.computerInterfaceImageIds) ? hotspot.computerInterfaceImageIds.length : 0;
    elements.dialogPreviewEmpty.textContent = count
      ? `${count} computer interface image(s) assigned to this hotspot.`
      : "No computer interface images assigned yet.";
    return;
  }

  elements.inventoryItemList.innerHTML = "";
  elements.inventoryLibrarySelect.innerHTML = '<option value="">Select saved inventory image...</option>';
  elements.computerInterfaceLibrarySelect.innerHTML = '<option value="">Select saved interface image...</option>';
  elements.computerInterfaceImageList.innerHTML = "";
  const currentBackground = getActiveBackgroundForHotspot(hotspot);

  if (currentBackground.image) {
    elements.dialogPreviewImage.src = currentBackground.image;
    elements.dialogPreviewImage.style.display = "block";
    elements.dialogPreviewEmpty.style.display = "none";
    elements.dialogPreviewEmpty.textContent = currentBackground.fileName
      ? `Assigned image: ${currentBackground.fileName}`
      : "Background image assigned.";
  } else {
    elements.dialogPreviewImage.src = "";
    elements.dialogPreviewImage.style.display = "none";
    elements.dialogPreviewEmpty.style.display = "block";
    elements.dialogPreviewEmpty.textContent = "No background image assigned.";
  }
}

function renderInventoryItemList(hotspot) {
  const items = Array.isArray(hotspot.inventoryItems) ? hotspot.inventoryItems : [];
  if (!items.length) {
    elements.inventoryItemList.innerHTML = '<p class="list-empty">No inventory item images added yet.</p>';
    return;
  }

  elements.inventoryItemList.innerHTML = items
    .map((item, index) => {
      const label = item.fileName || `Item ${index + 1}`;
      const itemId = escapeHtml(item.id);
      const isComputerInterface = Boolean(item.isComputerInterface);
      const allowLargeView = Boolean(item.allowLargeView);
      const interfaceImageIds = Array.isArray(item.computerInterfaceImageIds) ? item.computerInterfaceImageIds : [];
      const interfaceImages = getAssignedInterfaceImagesByIds(interfaceImageIds);
      const checkedAttribute = isComputerInterface ? " checked" : "";
      const largeViewCheckedAttribute = allowLargeView ? " checked" : "";
      const interfacePanelDisplay = isComputerInterface ? "" : ' style="display: none"';
      const assignableInterfaceImages = getAssignableInterfaceLibraryEntries(interfaceImageIds);
      const assignButtonDisabled = assignableInterfaceImages.length ? "" : " disabled";
      return (
        '<div class="inventory-item">' +
        `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(label)}">` +
        '<div class="inventory-item-main">' +
        `<span class="inventory-item-name">${escapeHtml(label)}</span>` +
        '<div class="inventory-item-toggle-group">' +
        '<label class="inventory-item-toggle">' +
        `<input type="checkbox" data-toggle-interface-item-id="${itemId}"${checkedAttribute}>` +
        "<span>Computer interface item</span>" +
        "</label>" +
        '<label class="inventory-item-toggle">' +
        `<input type="checkbox" data-toggle-large-view-item-id="${itemId}"${largeViewCheckedAttribute}>` +
        "<span>Allow larger view</span>" +
        "</label>" +
        "</div>" +
        `<p class="inventory-item-meta">${interfaceImages.length} interface image(s)</p>` +
        `<div class="inventory-interface-panel"${interfacePanelDisplay}>` +
        '<div class="inventory-interface-assign-row">' +
        `<select data-interface-library-select-item-id="${itemId}">${buildInterfaceLibrarySelectOptions(interfaceImageIds)}</select>` +
        `<button type="button" class="btn" data-assign-interface-item-id="${itemId}"${assignButtonDisabled}>Assign Saved</button>` +
        "</div>" +
        `<div class="inventory-interface-list">${renderInventoryInterfaceImageList(item, item.id)}</div>` +
        "</div>" +
        "</div>" +
        `<button type="button" class="btn btn-danger" data-remove-item-id="${itemId}">Remove</button>` +
        "</div>"
      );
    })
    .join("");
}

function renderInventoryLibrarySelect(hotspot) {
  const assignedIds = Array.isArray(hotspot.inventoryItems)
    ? hotspot.inventoryItems
        .map((item) => String((item && item.sourceInventoryImageId) || ""))
        .filter((id) => Boolean(id))
    : [];
  const assignableEntries = getAssignableInventoryLibraryEntries(assignedIds);
  elements.inventoryLibrarySelect.innerHTML = buildInventoryLibrarySelectOptions(assignedIds);
  const disabled = !assignableEntries.length;
  elements.inventoryLibrarySelect.disabled = disabled;
  elements.assignInventoryItemBtn.disabled = disabled;
}

function renderInventoryInterfaceImageList(item, itemId) {
  const interfaceImageIds = Array.isArray(item.computerInterfaceImageIds) ? item.computerInterfaceImageIds : [];
  const interfaceImages = getAssignedInterfaceImagesByIds(interfaceImageIds);
  if (!interfaceImages.length) {
    return '<p class="list-empty">No computer interface images added yet.</p>';
  }

  return interfaceImages
    .map((interfaceImage, index) => {
      const label = interfaceImage.fileName || `Interface ${index + 1}`;
      const triggerRect = normalizeInterfaceTriggerRect(interfaceImage.triggerRect);
      const rectSummary = triggerRect
        ? `Rect x:${Math.round(triggerRect.x)} y:${Math.round(triggerRect.y)} w:${Math.round(
            triggerRect.width
          )} h:${Math.round(triggerRect.height)}`
        : "No trigger rectangle set yet.";
      return (
        '<div class="inventory-interface-image">' +
        `<img src="${escapeHtml(interfaceImage.image)}" alt="${escapeHtml(label)}">` +
        '<div class="inventory-interface-image-main">' +
        `<span class="inventory-interface-image-name">${escapeHtml(label)}</span>` +
        `<span class="inventory-interface-image-meta">${escapeHtml(rectSummary)}</span>` +
        "</div>" +
        `<button type="button" class="btn btn-danger" data-interface-item-id="${escapeHtml(
          itemId
        )}" data-remove-interface-image-id="${escapeHtml(interfaceImage.id)}">Unassign</button>` +
        "</div>"
      );
    })
    .join("");
}

function renderComputerInterfaceLibrarySelect(hotspot) {
  const assignedIds = Array.isArray(hotspot.computerInterfaceImageIds) ? hotspot.computerInterfaceImageIds : [];
  const assignableEntries = getAssignableInterfaceLibraryEntries(assignedIds);
  elements.computerInterfaceLibrarySelect.innerHTML = buildInterfaceLibrarySelectOptions(assignedIds);
  const disabled = !assignableEntries.length;
  elements.computerInterfaceLibrarySelect.disabled = disabled;
  elements.assignComputerInterfaceBtn.disabled = disabled;
}

function renderComputerInterfaceImageList(hotspot) {
  const imageIds = Array.isArray(hotspot.computerInterfaceImageIds) ? hotspot.computerInterfaceImageIds : [];
  const images = getAssignedInterfaceImagesByIds(imageIds);
  if (!images.length) {
    elements.computerInterfaceImageList.innerHTML = '<p class="list-empty">No computer interface images added yet.</p>';
    return;
  }

  elements.computerInterfaceImageList.innerHTML = images
    .map((entry, index) => {
      const label = entry.fileName || `Computer Interface ${index + 1}`;
      const triggerRect = normalizeInterfaceTriggerRect(entry.triggerRect);
      const hasTriggerRect = Boolean(triggerRect);
      const triggerSummary = hasTriggerRect
        ? `Rect x:${Math.round(triggerRect.x)} y:${Math.round(triggerRect.y)} w:${Math.round(triggerRect.width)} h:${Math.round(
            triggerRect.height
          )}`
        : "No trigger rectangle set yet.";
      return (
        '<div class="computer-interface-image">' +
        `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(label)}">` +
        '<div class="computer-interface-image-main">' +
        `<span class="computer-interface-image-name">${escapeHtml(label)}</span>` +
        `<span class="computer-interface-image-meta">${escapeHtml(triggerSummary)}</span>` +
        "</div>" +
        '<div class="computer-interface-image-actions">' +
        `<button type="button" class="btn btn-danger" data-remove-computer-interface-image-id="${escapeHtml(entry.id)}">Unassign</button>` +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

function getAssignableInterfaceLibraryEntries(excludedIds = []) {
  const excludeSet = new Set(normalizeInterfaceImageIdArray(excludedIds));
  return getInterfaceImageLibrary().filter((entry) => !excludeSet.has(entry.id));
}

function getAssignableInventoryLibraryEntries(excludedIds = []) {
  const excludeSet = new Set(normalizeInterfaceImageIdArray(excludedIds));
  return getInventoryImageLibrary().filter((entry) => !excludeSet.has(entry.id));
}

function buildInventoryLibrarySelectOptions(excludedIds = []) {
  const assignableEntries = getAssignableInventoryLibraryEntries(excludedIds);
  if (!assignableEntries.length) {
    return '<option value="">No saved inventory images available</option>';
  }
  const optionsMarkup = assignableEntries
    .map(
      (entry, index) =>
        `<option value="${escapeHtml(entry.id)}">${escapeHtml(entry.fileName || `Inventory Image ${index + 1}`)}</option>`
    )
    .join("");
  return `<option value="">Select saved inventory image...</option>${optionsMarkup}`;
}

function buildInterfaceLibrarySelectOptions(excludedIds = []) {
  const assignableEntries = getAssignableInterfaceLibraryEntries(excludedIds);
  if (!assignableEntries.length) {
    return '<option value="">No saved interface images available</option>';
  }
  const optionsMarkup = assignableEntries
    .map(
      (entry, index) =>
        `<option value="${escapeHtml(entry.id)}">${escapeHtml(entry.fileName || `Interface ${index + 1}`)}</option>`
    )
    .join("");
  return `<option value="">Select saved interface image...</option>${optionsMarkup}`;
}

function renderMetaInputs() {
  const level = getSelectedLevel();
  const evidence = getSelectedEvidence();

  elements.levelNameInput.value = level ? level.name : "";
  elements.evidenceNameInput.value = evidence ? evidence.name : "";
  elements.levelNameInput.disabled = !level;
  if (elements.levelDemoIncludeInput) {
    elements.levelDemoIncludeInput.checked = Boolean(level && isLevelIncludedInDemo(level));
    elements.levelDemoIncludeInput.disabled = !level;
  }
  elements.evidenceNameInput.disabled = !evidence;
  elements.removeEvidenceBtn.disabled = !evidence;
  elements.replaceEvidenceBtn.disabled = !evidence;

  if (!evidence) {
    elements.canvasTip.textContent = "Upload and select an evidence photo to start placing hotspots.";
  } else if (state.previewMode) {
    elements.canvasTip.textContent = "Preview mode: click any hotspot circle to open its type-specific background image.";
  } else {
    elements.canvasTip.textContent = "";
  }
}

function syncCanvasResolution() {
  const rect = elements.canvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.round(rect.width || elements.canvas.clientWidth || 960));
  const cssHeight = Math.max(1, Math.round(rect.height || elements.canvas.clientHeight || 580));
  const dpr = Math.max(1, window.devicePixelRatio || 1);

  const pixelWidth = Math.max(1, Math.round(cssWidth * dpr));
  const pixelHeight = Math.max(1, Math.round(cssHeight * dpr));
  if (elements.canvas.width !== pixelWidth || elements.canvas.height !== pixelHeight) {
    elements.canvas.width = pixelWidth;
    elements.canvas.height = pixelHeight;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  return { width: cssWidth, height: cssHeight };
}

function drawCanvas() {
  const evidence = getSelectedEvidence();
  const { width, height } = syncCanvasResolution();

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  canvasViewport = null;

  if (!evidence) {
    drawEmptyCanvasState("No evidence selected.", width, height);
    return;
  }

  const image = getImageForEvidence(evidence);
  if (!image.complete || !image.naturalWidth) {
    drawEmptyCanvasState("Loading evidence photo...", width, height);
    return;
  }

  const padding = 20;
  const availableWidth = width - padding * 2;
  const availableHeight = height - padding * 2;
  const scale = Math.min(availableWidth / image.naturalWidth, availableHeight / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const drawX = (width - drawWidth) / 2;
  const drawY = (height - drawHeight) / 2;

  canvasViewport = {
    drawX,
    drawY,
    drawWidth,
    drawHeight,
    scale,
    imageWidth: image.naturalWidth,
    imageHeight: image.naturalHeight,
  };

  drawLevelPreviewImageAtRect(
    ctx,
    image,
    { x: drawX, y: drawY, width: drawWidth, height: drawHeight },
    {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
    }
  );
  drawOverlayGrid(drawX, drawY, drawWidth, drawHeight);
  drawHotspots(evidence.hotspots);
}

function drawEmptyCanvasState(message, width, height) {
  ctx.fillStyle = "#f4efe4";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#5f6970";
  ctx.font = '600 22px "Space Grotesk", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(message, width / 2, height / 2);
}

function drawOverlayGrid(x, y, w, h) {
  ctx.save();
  ctx.strokeStyle = "rgba(19, 56, 62, 0.10)";
  ctx.lineWidth = 1;
  const segments = 8;
  for (let i = 1; i < segments; i += 1) {
    const px = x + (w / segments) * i;
    const py = y + (h / segments) * i;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHotspots(hotspots) {
  if (!canvasViewport) {
    return;
  }

  hotspots.forEach((hotspot, index) => {
    const geometry = getHotspotCanvasGeometry(hotspot);
    if (!geometry) {
      return;
    }
    const { cx, cy, radiusPx } = geometry;
    const isSelected = hotspot.id === state.selectedHotspotId;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radiusPx, 0, Math.PI * 2);

    if (state.previewMode) {
      ctx.fillStyle = "rgba(30, 107, 117, 0.24)";
      ctx.strokeStyle = "rgba(17, 75, 83, 0.85)";
      ctx.lineWidth = 2.2;
    } else if (isSelected) {
      ctx.fillStyle = "rgba(197, 75, 45, 0.30)";
      ctx.strokeStyle = "rgba(135, 45, 22, 0.95)";
      ctx.lineWidth = 3;
    } else {
      ctx.fillStyle = "rgba(33, 109, 121, 0.20)";
      ctx.strokeStyle = "rgba(12, 72, 81, 0.86)";
      ctx.lineWidth = 2;
    }

    ctx.fill();
    ctx.stroke();

    if (!state.previewMode) {
      ctx.fillStyle = isSelected ? "#5e1f12" : "#123b42";
      ctx.font = 'bold 14px "IBM Plex Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(index + 1), cx, cy);
      drawEditHandle(hotspot);
      if (isSelected) {
        drawDeleteHandle(hotspot);
        drawResizeHandle(hotspot);
      }
    }
    ctx.restore();
  });
}

function drawDeleteHandle(hotspot) {
  const handle = getDeleteHandleCanvasPoint(hotspot);
  if (!handle) {
    return;
  }
  ctx.save();
  ctx.fillStyle = "#9f2713";
  ctx.strokeStyle = "#fff6f1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(handle.x, handle.y, DELETE_HANDLE_SIZE, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 14px "IBM Plex Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("x", handle.x, handle.y + 0.5);
  ctx.restore();
}

function drawEditHandle(hotspot) {
  const handle = getEditHandleCanvasPoint(hotspot);
  if (!handle) {
    return;
  }
  ctx.save();
  ctx.fillStyle = "#1f6b75";
  ctx.strokeStyle = "#f4fbfc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(handle.x, handle.y, EDIT_HANDLE_SIZE, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 13px "IBM Plex Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("e", handle.x, handle.y + 0.5);
  ctx.restore();
}

function drawResizeHandle(hotspot) {
  const handle = getResizeHandleCanvasPoint(hotspot);
  if (!handle) {
    return;
  }
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#5e1f12";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(handle.x, handle.y, RESIZE_HANDLE_SIZE, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function getCanvasPoint(event, canvasElement = elements.canvas) {
  const rect = canvasElement.getBoundingClientRect();
  if (IS_RUNTIME_MODE && canvasElement === elements.levelPreviewStageCanvas) {
    const safeRectWidth = Math.max(1, Number(rect.width) || 1);
    const safeRectHeight = Math.max(1, Number(rect.height) || 1);
    const scaleX = (Number(canvasElement.width) || LEVEL_PREVIEW_GAME_NATIVE_WIDTH) / safeRectWidth;
    const scaleY = (Number(canvasElement.height) || LEVEL_PREVIEW_GAME_NATIVE_HEIGHT) / safeRectHeight;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}

function toImageSpace(event, options = {}) {
  if (!canvasViewport) {
    return null;
  }
  const allowOutside = Boolean(options.allowOutside);

  const point = getCanvasPoint(event);
  const x = point.x;
  const y = point.y;
  const isOutsideImage =
    x < canvasViewport.drawX ||
    x > canvasViewport.drawX + canvasViewport.drawWidth ||
    y < canvasViewport.drawY ||
    y > canvasViewport.drawY + canvasViewport.drawHeight;

  if (!allowOutside && isOutsideImage) {
    return null;
  }

  return {
    x: clamp((x - canvasViewport.drawX) / canvasViewport.scale, 0, canvasViewport.imageWidth),
    y: clamp((y - canvasViewport.drawY) / canvasViewport.scale, 0, canvasViewport.imageHeight),
  };
}

function getHotspotCanvasGeometry(hotspot) {
  if (!canvasViewport || !hotspot) {
    return null;
  }
  const cx = canvasViewport.drawX + hotspot.x * canvasViewport.scale;
  const cy = canvasViewport.drawY + hotspot.y * canvasViewport.scale;
  const radiusPx = Math.max(4, hotspot.radius * canvasViewport.scale);
  return { cx, cy, radiusPx };
}

function getResizeHandleCanvasPoint(hotspot) {
  const geometry = getHotspotCanvasGeometry(hotspot);
  if (!geometry) {
    return null;
  }
  return {
    x: geometry.cx + geometry.radiusPx,
    y: geometry.cy,
  };
}

function getDeleteHandleCanvasPoint(hotspot) {
  const geometry = getHotspotCanvasGeometry(hotspot);
  if (!geometry) {
    return null;
  }
  const angle = (-3 * Math.PI) / 4;
  return {
    x: geometry.cx + Math.cos(angle) * geometry.radiusPx,
    y: geometry.cy + Math.sin(angle) * geometry.radiusPx,
  };
}

function getEditHandleCanvasPoint(hotspot) {
  const geometry = getHotspotCanvasGeometry(hotspot);
  if (!geometry) {
    return null;
  }
  const angle = -Math.PI / 4;
  return {
    x: geometry.cx + Math.cos(angle) * geometry.radiusPx,
    y: geometry.cy + Math.sin(angle) * geometry.radiusPx,
  };
}

function isPointOnDeleteHandle(canvasPoint, hotspot) {
  const handle = getDeleteHandleCanvasPoint(hotspot);
  if (!handle) {
    return false;
  }
  return Math.hypot(canvasPoint.x - handle.x, canvasPoint.y - handle.y) <= DELETE_HANDLE_SIZE + 4;
}

function isPointOnEditHandle(canvasPoint, hotspot) {
  const handle = getEditHandleCanvasPoint(hotspot);
  if (!handle) {
    return false;
  }
  return Math.hypot(canvasPoint.x - handle.x, canvasPoint.y - handle.y) <= EDIT_HANDLE_SIZE + 4;
}

function isPointOnResizeHandle(canvasPoint, hotspot) {
  const handle = getResizeHandleCanvasPoint(hotspot);
  if (!handle) {
    return false;
  }
  return Math.hypot(canvasPoint.x - handle.x, canvasPoint.y - handle.y) <= RESIZE_HANDLE_SIZE + 4;
}

function findHotspotByHandle(canvasPoint, hotspots, matcher) {
  let match = null;
  for (const hotspot of hotspots) {
    if (matcher(canvasPoint, hotspot)) {
      match = hotspot;
    }
  }
  return match;
}

function findHotspotAt(x, y, hotspots) {
  let winner = null;
  let closestDistance = Infinity;
  for (const hotspot of hotspots) {
    const distance = Math.hypot(x - hotspot.x, y - hotspot.y);
    if (distance <= hotspot.radius && distance < closestDistance) {
      winner = hotspot;
      closestDistance = distance;
    }
  }
  return winner;
}

function getLevelPreviewLevel() {
  if (!levelPreviewState.levelId) {
    return null;
  }
  return state.levels.find((level) => level && level.id === levelPreviewState.levelId) || null;
}

function getLevelPreviewEvidence(level = getLevelPreviewLevel()) {
  if (!level || !Array.isArray(level.evidence) || !levelPreviewState.evidenceId) {
    return null;
  }
  return level.evidence.find((entry) => entry && entry.id === levelPreviewState.evidenceId) || null;
}

function getLevelPreviewHintImages(level = getLevelPreviewLevel()) {
  if (!level) {
    return [];
  }
  return getLevelHintImages(level).filter((entry) => Boolean(entry && entry.image));
}

function getLevelPreviewHintImageIndex(hintImages = getLevelPreviewHintImages()) {
  const maxIndex = Math.max(0, hintImages.length - 1);
  if (!hintImages.length) {
    return -1;
  }
  const rawIndex = Math.floor(Number(levelPreviewState.hintImageIndex));
  if (!Number.isFinite(rawIndex)) {
    return -1;
  }
  return clamp(rawIndex, -1, maxIndex);
}

function getLevelPreviewActiveHintImage(level = getLevelPreviewLevel()) {
  const hintImages = getLevelPreviewHintImages(level);
  if (!hintImages.length) {
    return null;
  }
  const hintImageIndex = getLevelPreviewHintImageIndex(hintImages);
  if (hintImageIndex < 0) {
    return null;
  }
  return hintImages[hintImageIndex] || null;
}

function openLevelPreviewHintOverlay(level = getLevelPreviewLevel()) {
  const hintImages = getLevelPreviewHintImages(level);
  if (!hintImages.length) {
    return false;
  }
  levelPreviewState.hintImageIndex = getLevelPreviewHintImageIndex(hintImages);
  levelPreviewState.hintOverlayOpen = true;
  levelPreviewState.hintNextButtonPressed = false;
  levelPreviewState.hintNextHoldActive = false;
  levelPreviewState.hintNextHoldStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseActive = false;
  levelPreviewState.hintNextReleaseReverseStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseStartProgress = 0;
  levelPreviewState.suppressHintOverlayClick = false;
  return true;
}

function closeLevelPreviewHintOverlay(options = {}) {
  const resetIndex = options && options.resetIndex === true;
  const didChange =
    Boolean(levelPreviewState.hintOverlayOpen) ||
    Boolean(levelPreviewState.hintNextButtonPressed) ||
    Boolean(levelPreviewState.hintNextHoldActive) ||
    Number(levelPreviewState.hintNextHoldStartedAtMs) > 0 ||
    Boolean(levelPreviewState.hintNextReleaseReverseActive) ||
    Number(levelPreviewState.hintNextReleaseReverseStartedAtMs) > 0 ||
    Number(levelPreviewState.hintNextReleaseReverseStartProgress) > 0 ||
    Boolean(levelPreviewState.suppressHintOverlayClick) ||
    (resetIndex && Number(levelPreviewState.hintImageIndex) !== -1);
  levelPreviewState.hintOverlayOpen = false;
  levelPreviewState.hintNextButtonPressed = false;
  levelPreviewState.hintNextHoldActive = false;
  levelPreviewState.hintNextHoldStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseActive = false;
  levelPreviewState.hintNextReleaseReverseStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseStartProgress = 0;
  levelPreviewState.suppressHintOverlayClick = false;
  if (resetIndex) {
    levelPreviewState.hintImageIndex = -1;
  }
  return didChange;
}

function showNextLevelPreviewHintImage(level = getLevelPreviewLevel()) {
  const hintImages = getLevelPreviewHintImages(level);
  if (!hintImages.length) {
    return false;
  }
  const currentIndex = getLevelPreviewHintImageIndex(hintImages);
  const nextIndex = clamp(currentIndex + 1, 0, hintImages.length - 1);
  levelPreviewState.hintImageIndex = nextIndex;
  const didAdvance = nextIndex !== currentIndex;
  if (didAdvance) {
    playLevelPreviewSoundEffect("newHintReveal");
  }
  return didAdvance;
}

function getLevelPreviewHintNextButtonHoldProgress(nowMs = performance.now()) {
  if (!levelPreviewState.hintNextHoldActive) {
    return 0;
  }
  const startedAtMs = Number(levelPreviewState.hintNextHoldStartedAtMs);
  if (!Number.isFinite(startedAtMs) || startedAtMs <= 0) {
    return 0;
  }
  const elapsedMs = Math.max(0, Number(nowMs) - startedAtMs);
  return clamp(elapsedMs / LEVEL_PREVIEW_HINT_NEXT_BUTTON_HOLD_DURATION_MS, 0, 1);
}

function getLevelPreviewHintNextButtonReleaseReverseProgress(nowMs = performance.now()) {
  if (!levelPreviewState.hintNextReleaseReverseActive) {
    return 0;
  }
  const startedAtMs = Number(levelPreviewState.hintNextReleaseReverseStartedAtMs);
  const startProgress = clamp(Number(levelPreviewState.hintNextReleaseReverseStartProgress), 0, 1);
  if (!Number.isFinite(startedAtMs) || startedAtMs <= 0 || startProgress <= 0) {
    return 0;
  }
  const elapsedMs = Math.max(0, Number(nowMs) - startedAtMs);
  return clamp(startProgress - elapsedMs / LEVEL_PREVIEW_HINT_NEXT_BUTTON_HOLD_DURATION_MS, 0, 1);
}

function stopLevelPreviewHintNextButtonReleaseReverse() {
  const changed =
    Boolean(levelPreviewState.hintNextReleaseReverseActive) ||
    Number(levelPreviewState.hintNextReleaseReverseStartedAtMs) > 0 ||
    Number(levelPreviewState.hintNextReleaseReverseStartProgress) > 0;
  levelPreviewState.hintNextReleaseReverseActive = false;
  levelPreviewState.hintNextReleaseReverseStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseStartProgress = 0;
  return changed;
}

function getLevelPreviewHintNextButtonVisualProgress(nowMs = performance.now()) {
  if (levelPreviewState.hintNextHoldActive) {
    return getLevelPreviewHintNextButtonHoldProgress(nowMs);
  }
  const reverseProgress = getLevelPreviewHintNextButtonReleaseReverseProgress(nowMs);
  if (levelPreviewState.hintNextReleaseReverseActive && reverseProgress <= 0) {
    stopLevelPreviewHintNextButtonReleaseReverse();
  }
  return reverseProgress;
}

function startLevelPreviewHintNextButtonHold() {
  const nowMs = performance.now();
  const visualProgress = getLevelPreviewHintNextButtonVisualProgress(nowMs);
  stopLevelPreviewHintNextButtonReleaseReverse();
  levelPreviewState.hintNextHoldActive = true;
  levelPreviewState.hintNextHoldStartedAtMs =
    nowMs - clamp(visualProgress, 0, 1) * LEVEL_PREVIEW_HINT_NEXT_BUTTON_HOLD_DURATION_MS;
}

function stopLevelPreviewHintNextButtonHold() {
  const changed = Boolean(levelPreviewState.hintNextHoldActive) || Number(levelPreviewState.hintNextHoldStartedAtMs) > 0;
  levelPreviewState.hintNextHoldActive = false;
  levelPreviewState.hintNextHoldStartedAtMs = 0;
  return changed;
}

function startLevelPreviewHintNextButtonReleaseReverse(
  startProgress = getLevelPreviewHintNextButtonVisualProgress()
) {
  const normalizedStartProgress = clamp(Number(startProgress), 0, 1);
  stopLevelPreviewHintNextButtonHold();
  if (normalizedStartProgress <= 0) {
    return stopLevelPreviewHintNextButtonReleaseReverse();
  }
  levelPreviewState.hintNextReleaseReverseActive = true;
  levelPreviewState.hintNextReleaseReverseStartedAtMs = performance.now();
  levelPreviewState.hintNextReleaseReverseStartProgress = normalizedStartProgress;
  return true;
}

function resetLevelPreviewDialogInventorySelection() {
  levelPreviewState.dialogInventoryItemId = null;
  levelPreviewState.dialogInventoryInterfaceImageId = null;
  levelPreviewStageHoveredInventoryItemId = "";
  levelPreviewStageHoveredInventoryInterfaceTabId = "";
  resetLevelPreviewInventoryInterfaceOpenAnimation();
}

function getLevelPreviewDialogHotspot(level = getLevelPreviewLevel(), evidence = getLevelPreviewEvidence(level)) {
  if (!evidence || !Array.isArray(evidence.hotspots) || !levelPreviewState.dialogHotspotId) {
    return null;
  }
  return evidence.hotspots.find((entry) => entry && entry.id === levelPreviewState.dialogHotspotId) || null;
}

function getLevelPreviewDialogSelectedInventoryItem(hotspot) {
  if (!hotspot || !Array.isArray(hotspot.inventoryItems) || !levelPreviewState.dialogInventoryItemId) {
    return null;
  }
  return (
    hotspot.inventoryItems.find((item) => item && item.id === levelPreviewState.dialogInventoryItemId) || null
  );
}

function getLevelPreviewDialogInventoryInterfaceImages(hotspot, selectedInventoryItem = null) {
  if (!hotspot || normalizeHotspotType(hotspot.type) !== HOTSPOT_TYPE_INVENTORY) {
    return [];
  }
  const selectedItem =
    selectedInventoryItem || getLevelPreviewDialogSelectedInventoryItem(hotspot);
  if (!selectedItem || !selectedItem.isComputerInterface) {
    return [];
  }
  return getAssignedInterfaceImagesByIds(selectedItem.computerInterfaceImageIds);
}

function preloadLevelPreviewInterfaceImagesByIds(interfaceImageIds) {
  const interfaceEntries = getAssignedInterfaceImagesByIds(interfaceImageIds);
  interfaceEntries.forEach((entry) => {
    if (!entry || !entry.image) {
      return;
    }
    getOrLoadAnswerSheetImageSource(entry.image, () => {
      if (
        elements.levelPreviewModal &&
        !elements.levelPreviewModal.classList.contains("hidden") &&
        levelPreviewState.activeSection === "evidence"
      ) {
        queueLevelPreviewStageCanvasRedraw();
      }
    });
  });
}

function clampLevelPreviewCardToModalBounds() {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  const card = elements.levelPreviewModal.querySelector(".level-preview-card");
  if (!card) {
    return;
  }
  const modalWidth = Math.max(1, elements.levelPreviewModal.clientWidth);
  const modalHeight = Math.max(1, elements.levelPreviewModal.clientHeight);
  const edgePadding = 8;
  const cardRect = card.getBoundingClientRect();
  const numericLeft = Number.parseFloat(card.style.left);
  const numericTop = Number.parseFloat(card.style.top);
  const currentLeft = Number.isFinite(numericLeft) ? numericLeft : cardRect.left;
  const currentTop = Number.isFinite(numericTop) ? numericTop : cardRect.top;
  const maxLeft = Math.max(edgePadding, modalWidth - card.offsetWidth - edgePadding);
  const maxTop = Math.max(edgePadding, modalHeight - card.offsetHeight - edgePadding);
  const nextLeft = clamp(currentLeft, edgePadding, maxLeft);
  const nextTop = clamp(currentTop, edgePadding, maxTop);
  card.style.left = `${Math.round(nextLeft)}px`;
  card.style.top = `${Math.round(nextTop)}px`;
}

function applyLevelPreviewDialogSizePreset(presetValue) {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  const card = elements.levelPreviewModal.querySelector(".level-preview-card");
  if (!card) {
    return;
  }
  const stage = card.querySelector(".level-preview-stage");
  if (!stage) {
    return;
  }
  const preset = LEVEL_PREVIEW_SIZE_PRESET_MAP.get(String(presetValue || ""));
  if (!preset) {
    return;
  }

  // Resolution presets are expressed in display pixels. Convert to CSS pixels
  // using hardware scale only, so browser/app zoom does not distort preset size.
  const dpr = Math.max(1, Number(window.devicePixelRatio) || 1);
  const viewportScale =
    window.visualViewport && Number.isFinite(Number(window.visualViewport.scale)) && Number(window.visualViewport.scale) > 0
      ? Number(window.visualViewport.scale)
      : 1;
  const displayScale = Math.max(1, dpr / viewportScale);
  const targetStageWidth = Math.max(1, preset.width / displayScale);
  const targetStageHeight = Math.max(1, preset.height / displayScale);

  const cardRect = card.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const chromeWidth = Math.max(0, cardRect.width - stageRect.width);
  const chromeHeight = Math.max(0, cardRect.height - stageRect.height);

  const computedCardStyles = window.getComputedStyle(card);
  const baseMinWidth = Number.parseFloat(card.dataset.baseMinWidth || computedCardStyles.minWidth) || 0;
  const baseMinHeight = Number.parseFloat(card.dataset.baseMinHeight || computedCardStyles.minHeight) || 0;
  card.dataset.baseMinWidth = String(baseMinWidth);
  card.dataset.baseMinHeight = String(baseMinHeight);
  const minWidth = Math.min(baseMinWidth, targetStageWidth + chromeWidth);
  const minHeight = Math.min(baseMinHeight, targetStageHeight + chromeHeight);
  const parsedMaxWidth = Number.parseFloat(computedCardStyles.maxWidth);
  const parsedMaxHeight = Number.parseFloat(computedCardStyles.maxHeight);
  const maxWidth = Number.isFinite(parsedMaxWidth) && parsedMaxWidth > 0 ? parsedMaxWidth : Number.POSITIVE_INFINITY;
  const maxHeight = Number.isFinite(parsedMaxHeight) && parsedMaxHeight > 0 ? parsedMaxHeight : Number.POSITIVE_INFINITY;

  const nextCardWidth = clamp(targetStageWidth + chromeWidth, minWidth, maxWidth);
  const nextCardHeight = clamp(targetStageHeight + chromeHeight, minHeight, maxHeight);

  card.style.minWidth = `${Math.round(minWidth)}px`;
  card.style.minHeight = `${Math.round(minHeight)}px`;
  card.style.width = `${Math.round(nextCardWidth)}px`;
  card.style.height = `${Math.round(nextCardHeight)}px`;
  clampLevelPreviewCardToModalBounds();
  queueLevelPreviewStageCanvasRedraw();
  queueLevelPreviewAnswerSheetLayoutUpdate();
}

function centerLevelPreviewCard() {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  const card = elements.levelPreviewModal.querySelector(".level-preview-card");
  if (!card) {
    return;
  }
  const modalWidth = Math.max(1, elements.levelPreviewModal.clientWidth);
  const modalHeight = Math.max(1, elements.levelPreviewModal.clientHeight);
  const cardWidth = Math.max(1, card.offsetWidth);
  const cardHeight = Math.max(1, card.offsetHeight);
  const edgePadding = 16;
  const centeredLeft = Math.max(edgePadding, Math.round((modalWidth - cardWidth) / 2));
  const centeredTop = Math.max(edgePadding, Math.round((modalHeight - cardHeight) / 2));
  card.style.left = `${centeredLeft}px`;
  card.style.top = `${centeredTop}px`;
}

function initializeLevelPreviewDialogDrag() {
  if (!elements.levelPreviewModal) {
    return;
  }
  if (!elements.levelPreviewHeader) {
    return;
  }
  elements.levelPreviewHeader.addEventListener("mousedown", beginLevelPreviewDialogDrag);
}

function beginLevelPreviewDialogDrag(event) {
  if (event.button !== 0) {
    return;
  }
  if (event.target instanceof Element && event.target.closest(".level-preview-header-controls")) {
    return;
  }
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  const card = elements.levelPreviewModal.querySelector(".level-preview-card");
  if (!card) {
    return;
  }
  const numericLeft = Number.parseFloat(card.style.left);
  const numericTop = Number.parseFloat(card.style.top);
  const cardRect = card.getBoundingClientRect();
  levelPreviewDialogDragState.active = true;
  levelPreviewDialogDragState.startClientX = event.clientX;
  levelPreviewDialogDragState.startClientY = event.clientY;
  levelPreviewDialogDragState.startLeft = Number.isFinite(numericLeft) ? numericLeft : cardRect.left;
  levelPreviewDialogDragState.startTop = Number.isFinite(numericTop) ? numericTop : cardRect.top;
  card.classList.add("dragging");
  window.addEventListener("mousemove", handleLevelPreviewDialogDragMove);
  window.addEventListener("mouseup", endLevelPreviewDialogDrag);
  event.preventDefault();
}

function handleLevelPreviewDialogDragMove(event) {
  if (!levelPreviewDialogDragState.active) {
    return;
  }
  const card = elements.levelPreviewModal ? elements.levelPreviewModal.querySelector(".level-preview-card") : null;
  if (!card || !elements.levelPreviewModal) {
    return;
  }
  const deltaX = event.clientX - levelPreviewDialogDragState.startClientX;
  const deltaY = event.clientY - levelPreviewDialogDragState.startClientY;
  const modalWidth = Math.max(1, elements.levelPreviewModal.clientWidth);
  const modalHeight = Math.max(1, elements.levelPreviewModal.clientHeight);
  const edgePadding = 8;
  const maxLeft = Math.max(edgePadding, modalWidth - card.offsetWidth - edgePadding);
  const maxTop = Math.max(edgePadding, modalHeight - card.offsetHeight - edgePadding);
  const nextLeft = clamp(levelPreviewDialogDragState.startLeft + deltaX, edgePadding, maxLeft);
  const nextTop = clamp(levelPreviewDialogDragState.startTop + deltaY, edgePadding, maxTop);
  card.style.left = `${Math.round(nextLeft)}px`;
  card.style.top = `${Math.round(nextTop)}px`;
}

function endLevelPreviewDialogDrag() {
  if (!levelPreviewDialogDragState.active) {
    return;
  }
  levelPreviewDialogDragState.active = false;
  const card = elements.levelPreviewModal ? elements.levelPreviewModal.querySelector(".level-preview-card") : null;
  if (card) {
    card.classList.remove("dragging");
  }
  window.removeEventListener("mousemove", handleLevelPreviewDialogDragMove);
  window.removeEventListener("mouseup", endLevelPreviewDialogDrag);
}

function queueLevelPreviewStageCanvasRedraw() {
  if (levelPreviewStageCanvasRafId) {
    return;
  }
  levelPreviewStageCanvasRafId = window.requestAnimationFrame(() => {
    levelPreviewStageCanvasRafId = null;
    if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
      return;
    }
    renderLevelPreviewModal();
  });
}

function syncLevelPreviewStageCanvasResolution() {
  if (!elements.levelPreviewStageCanvas || !levelPreviewStageCtx) {
    return null;
  }
  if (IS_RUNTIME_MODE) {
    const fixedWidth = LEVEL_PREVIEW_GAME_NATIVE_WIDTH;
    const fixedHeight = LEVEL_PREVIEW_GAME_NATIVE_HEIGHT;
    const stageContainer = elements.levelPreviewStageCanvas.parentElement;
    if (stageContainer) {
      const stageRect = stageContainer.getBoundingClientRect();
      const availableWidth = Math.max(1, Number(stageRect.width) || fixedWidth);
      const availableHeight = Math.max(1, Number(stageRect.height) || fixedHeight);
      const scale = Math.min(availableWidth / fixedWidth, availableHeight / fixedHeight);
      // Snap presentation dimensions to whole pixels to avoid fractional CSS scaling blur.
      const cssWidth = Math.max(1, Math.floor(Math.min(availableWidth, fixedWidth * scale)));
      const cssHeight = Math.max(1, Math.floor(Math.min(availableHeight, fixedHeight * scale)));
      const nextCssWidth = `${cssWidth}px`;
      const nextCssHeight = `${cssHeight}px`;
      if (elements.levelPreviewStageCanvas.style.width !== nextCssWidth) {
        elements.levelPreviewStageCanvas.style.width = nextCssWidth;
      }
      if (elements.levelPreviewStageCanvas.style.height !== nextCssHeight) {
        elements.levelPreviewStageCanvas.style.height = nextCssHeight;
      }
    }
    if (elements.levelPreviewStageCanvas.width !== fixedWidth || elements.levelPreviewStageCanvas.height !== fixedHeight) {
      elements.levelPreviewStageCanvas.width = fixedWidth;
      elements.levelPreviewStageCanvas.height = fixedHeight;
    }
    levelPreviewStageCtx.setTransform(1, 0, 0, 1, 0, 0);
    levelPreviewStageCtx.imageSmoothingEnabled = true;
    levelPreviewStageCtx.imageSmoothingQuality = "high";
    return { width: fixedWidth, height: fixedHeight };
  }
  const rect = elements.levelPreviewStageCanvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.round(rect.width || elements.levelPreviewStageCanvas.clientWidth || 960));
  const cssHeight = Math.max(1, Math.round(rect.height || elements.levelPreviewStageCanvas.clientHeight || 540));
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const pixelWidth = Math.max(1, Math.round(cssWidth * dpr));
  const pixelHeight = Math.max(1, Math.round(cssHeight * dpr));
  if (elements.levelPreviewStageCanvas.width !== pixelWidth || elements.levelPreviewStageCanvas.height !== pixelHeight) {
    elements.levelPreviewStageCanvas.width = pixelWidth;
    elements.levelPreviewStageCanvas.height = pixelHeight;
  }
  levelPreviewStageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  levelPreviewStageCtx.imageSmoothingEnabled = true;
  levelPreviewStageCtx.imageSmoothingQuality = "high";
  return { width: cssWidth, height: cssHeight };
}

function clearLevelPreviewStageHitRegions() {
  levelPreviewStageHitRegions = [];
}

function addLevelPreviewStageRectHitRegion(type, rect, data = null) {
  if (!rect || !Number.isFinite(rect.x) || !Number.isFinite(rect.y) || !Number.isFinite(rect.width) || !Number.isFinite(rect.height)) {
    return;
  }
  levelPreviewStageHitRegions.push({
    shape: "rect",
    type,
    data,
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height,
  });
}

function addLevelPreviewStageCircleHitRegion(type, circle, data = null) {
  if (!circle || !Number.isFinite(circle.cx) || !Number.isFinite(circle.cy) || !Number.isFinite(circle.radius)) {
    return;
  }
  levelPreviewStageHitRegions.push({
    shape: "circle",
    type,
    data,
    cx: circle.cx,
    cy: circle.cy,
    radius: circle.radius,
  });
}

function doesLevelPreviewStageCircleIntersectRect(circle, rect) {
  if (
    !circle ||
    !rect ||
    !Number.isFinite(circle.cx) ||
    !Number.isFinite(circle.cy) ||
    !Number.isFinite(circle.radius) ||
    !Number.isFinite(rect.x) ||
    !Number.isFinite(rect.y) ||
    !Number.isFinite(rect.width) ||
    !Number.isFinite(rect.height)
  ) {
    return false;
  }
  const safeRadius = Math.max(0, Number(circle.radius) || 0);
  if (safeRadius <= 0) {
    return false;
  }
  const rectRight = rect.x + rect.width;
  const rectBottom = rect.y + rect.height;
  const closestX = clamp(circle.cx, rect.x, rectRight);
  const closestY = clamp(circle.cy, rect.y, rectBottom);
  const dx = circle.cx - closestX;
  const dy = circle.cy - closestY;
  return dx * dx + dy * dy <= safeRadius * safeRadius;
}

function isPointInLevelPreviewStageRegion(point, region) {
  if (!point || !region) {
    return false;
  }
  if (region.shape === "circle") {
    const dx = point.x - region.cx;
    const dy = point.y - region.cy;
    return dx * dx + dy * dy <= region.radius * region.radius;
  }
  return (
    point.x >= region.x &&
    point.x <= region.x + region.width &&
    point.y >= region.y &&
    point.y <= region.y + region.height
  );
}

function findLevelPreviewStageHitRegion(point) {
  for (let index = levelPreviewStageHitRegions.length - 1; index >= 0; index -= 1) {
    const region = levelPreviewStageHitRegions[index];
    if (isPointInLevelPreviewStageRegion(point, region)) {
      return region;
    }
  }
  return null;
}

function findLevelPreviewStageHitRegionExcludingTypes(point, excludedTypes = []) {
  const excluded = excludedTypes instanceof Set ? excludedTypes : new Set(excludedTypes);
  for (let index = levelPreviewStageHitRegions.length - 1; index >= 0; index -= 1) {
    const region = levelPreviewStageHitRegions[index];
    if (excluded.has(region.type)) {
      continue;
    }
    if (isPointInLevelPreviewStageRegion(point, region)) {
      return region;
    }
  }
  return null;
}

function findLevelPreviewStageHitRegionByType(point, type) {
  const wantedType = String(type || "");
  if (!wantedType) {
    return null;
  }
  for (let index = levelPreviewStageHitRegions.length - 1; index >= 0; index -= 1) {
    const region = levelPreviewStageHitRegions[index];
    if (!region || region.type !== wantedType) {
      continue;
    }
    if (isPointInLevelPreviewStageRegion(point, region)) {
      return region;
    }
  }
  return null;
}

function isLevelPreviewDialogOverlayHitType(type) {
  const normalizedType = String(type || "");
  return (
    normalizedType === "dialog-body" ||
    normalizedType === "dialog-backdrop" ||
    normalizedType === "dialog-close" ||
    normalizedType === "inventory-panel" ||
    normalizedType === "inventory-interface-panel" ||
    normalizedType === "inventory-item" ||
    normalizedType === "dialog-interface-trigger"
  );
}

function drawLevelPreviewCanvasGlowText(stageCtx, text, x, y, sizePx, options = {}) {
  const fontSize = Math.max(10, Number(sizePx) || 10);
  const align = options.align || "center";
  const baseline = options.baseline || "middle";
  stageCtx.save();
  stageCtx.font = `${fontSize}px VT323`;
  stageCtx.textAlign = align;
  stageCtx.textBaseline = baseline;
  stageCtx.fillStyle = LEVEL_PREVIEW_STAGE_LABEL_COLOR;
  stageCtx.shadowColor = LEVEL_PREVIEW_STAGE_TEXT_SHADOW_1;
  stageCtx.shadowBlur = Math.max(2, fontSize * 0.18);
  stageCtx.fillText(text, x, y);
  stageCtx.shadowColor = LEVEL_PREVIEW_STAGE_TEXT_SHADOW_2;
  stageCtx.shadowBlur = Math.max(3, fontSize * 0.3);
  stageCtx.fillText(text, x, y);
  stageCtx.shadowColor = LEVEL_PREVIEW_STAGE_TEXT_SHADOW_3;
  stageCtx.shadowBlur = Math.max(4, fontSize * 0.45);
  stageCtx.fillText(text, x, y);
  stageCtx.restore();
}

function getLevelPreviewGlowTextBitmap(text, widthPx, heightPx, fontSizePx, options = {}) {
  const normalizedText = String(text || "");
  const safeWidth = Math.max(1, Math.round(Number(widthPx) || 1));
  const safeHeight = Math.max(1, Math.round(Number(heightPx) || 1));
  const safeFontSize = Math.max(8, Number(fontSizePx) || 8);
  const centerYOffset = Number.isFinite(Number(options.centerYOffset)) ? Number(options.centerYOffset) : 0;
  const cacheKey = `${normalizedText}\n${safeWidth}\n${safeHeight}\n${safeFontSize}\n${centerYOffset}`;
  if (levelPreviewGlowTextBitmapCache.has(cacheKey)) {
    return levelPreviewGlowTextBitmapCache.get(cacheKey);
  }
  const bitmapCanvas = document.createElement("canvas");
  bitmapCanvas.width = safeWidth;
  bitmapCanvas.height = safeHeight;
  const bitmapCtx = bitmapCanvas.getContext("2d");
  if (!bitmapCtx) {
    return null;
  }
  bitmapCtx.clearRect(0, 0, safeWidth, safeHeight);
  drawLevelPreviewCanvasGlowText(
    bitmapCtx,
    normalizedText,
    safeWidth / 2,
    safeHeight / 2 + centerYOffset,
    safeFontSize,
    { align: "center", baseline: "middle" }
  );
  levelPreviewGlowTextBitmapCache.set(cacheKey, bitmapCanvas);
  while (levelPreviewGlowTextBitmapCache.size > LEVEL_PREVIEW_TEXT_BITMAP_CACHE_MAX) {
    const oldestKey = levelPreviewGlowTextBitmapCache.keys().next().value;
    if (!oldestKey) {
      break;
    }
    levelPreviewGlowTextBitmapCache.delete(oldestKey);
  }
  return bitmapCanvas;
}

function getLevelPreviewEvidenceViewerLayerContext(widthPx, heightPx) {
  const safeWidth = Math.max(1, Math.round(Number(widthPx) || 1));
  const safeHeight = Math.max(1, Math.round(Number(heightPx) || 1));
  const needsResize =
    !levelPreviewEvidenceViewerLayerCanvas ||
    !levelPreviewEvidenceViewerLayerCtx ||
    levelPreviewEvidenceViewerLayerCanvas.width !== safeWidth ||
    levelPreviewEvidenceViewerLayerCanvas.height !== safeHeight;
  if (needsResize) {
    const canvas = document.createElement("canvas");
    canvas.width = safeWidth;
    canvas.height = safeHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      levelPreviewEvidenceViewerLayerCanvas = null;
      levelPreviewEvidenceViewerLayerCtx = null;
      return null;
    }
    levelPreviewEvidenceViewerLayerCanvas = canvas;
    levelPreviewEvidenceViewerLayerCtx = context;
  }
  return levelPreviewEvidenceViewerLayerCtx;
}

function drawLevelPreviewCanvasMessage(stageCtx, width, height, message) {
  const size = clamp(Math.round(Math.min(width, height) * 0.055), 16, 42);
  drawLevelPreviewCanvasGlowText(stageCtx, message, width / 2, height / 2, size, { align: "center", baseline: "middle" });
}

function drawLevelPreviewCanvasMessageInRect(stageCtx, rect, message) {
  if (!rect) {
    return;
  }
  const size = clamp(Math.round(Math.min(rect.width, rect.height) * 0.055), 16, 42);
  drawLevelPreviewCanvasGlowText(
    stageCtx,
    message,
    rect.x + rect.width / 2,
    rect.y + rect.height / 2,
    size,
    { align: "center", baseline: "middle" }
  );
}

function getLevelPreviewFittedGameRect(canvasWidth, canvasHeight) {
  const safeCanvasWidth = Math.max(1, Number(canvasWidth) || 1);
  const safeCanvasHeight = Math.max(1, Number(canvasHeight) || 1);
  if (IS_RUNTIME_MODE) {
    return { x: 0, y: 0, width: safeCanvasWidth, height: safeCanvasHeight };
  }
  const scale = Math.min(
    safeCanvasWidth / LEVEL_PREVIEW_GAME_NATIVE_WIDTH,
    safeCanvasHeight / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT
  );
  const width = Math.max(1, LEVEL_PREVIEW_GAME_NATIVE_WIDTH * scale);
  const height = Math.max(1, LEVEL_PREVIEW_GAME_NATIVE_HEIGHT * scale);
  const x = (safeCanvasWidth - width) / 2;
  const y = (safeCanvasHeight - height) / 2;
  return { x, y, width, height };
}

function getLevelPreviewAnswerSheetFrameRect(gameRect, contentRect = null, fallbackRect = null) {
  if (!gameRect) {
    return fallbackRect;
  }
  const canonicalFrameRect = {
    x:
      EVIDENCE_PREVIEW_MEDIA_CANONICAL_X +
      (EVIDENCE_PREVIEW_MEDIA_CANONICAL_WIDTH - ANSWER_SHEET_CANONICAL_BITMAP_MAX_WIDTH) / 2,
    y:
      EVIDENCE_PREVIEW_MEDIA_CANONICAL_Y +
      (EVIDENCE_PREVIEW_MEDIA_CANONICAL_HEIGHT - ANSWER_SHEET_CANONICAL_BITMAP_MAX_HEIGHT) / 2,
    width: ANSWER_SHEET_CANONICAL_BITMAP_MAX_WIDTH,
    height: ANSWER_SHEET_CANONICAL_BITMAP_MAX_HEIGHT,
  };
  const mappedCanonicalFrameRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalFrameRect, gameRect);
  if (mappedCanonicalFrameRect) {
    return mappedCanonicalFrameRect;
  }
  const safeGameWidth = Math.max(1, Number(gameRect.width) || 1);
  const safeGameHeight = Math.max(1, Number(gameRect.height) || 1);
  const scale = Math.min(
    safeGameWidth / LEVEL_PREVIEW_GAME_NATIVE_WIDTH,
    safeGameHeight / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT
  );
  const frameWidth = ANSWER_SHEET_CANONICAL_BITMAP_MAX_WIDTH * scale;
  const frameHeight = ANSWER_SHEET_CANONICAL_BITMAP_MAX_HEIGHT * scale;
  const centeredX = Number(gameRect.x || 0) + (safeGameWidth - frameWidth) / 2;
  const centeredY = Number(gameRect.y || 0) + (safeGameHeight - frameHeight) / 2;
  let frameX = centeredX;
  if (contentRect) {
    const gameCenterX = Number(gameRect.x || 0) + safeGameWidth / 2;
    const contentCenterX = Number(contentRect.x || 0) + Math.max(1, Number(contentRect.width) || 1) / 2;
    const desiredNudgeX = (contentCenterX - gameCenterX) * 0.55;
    const maxShiftLeft = centeredX - Number(gameRect.x || 0);
    const maxShiftRight = Number(gameRect.x || 0) + safeGameWidth - (centeredX + frameWidth);
    frameX = centeredX + clamp(desiredNudgeX, -maxShiftLeft, maxShiftRight);
  }
  return {
    x: frameX,
    y: centeredY,
    width: frameWidth,
    height: frameHeight,
  };
}

function getLevelPreviewStageLayout(width, height, offsetX = 0, offsetY = 0, options = {}) {
  const safeWidth = Math.max(1, Number(width) || 1);
  const safeHeight = Math.max(1, Number(height) || 1);
  const safeOffsetX = Number.isFinite(Number(offsetX)) ? Number(offsetX) : 0;
  const safeOffsetY = Number.isFinite(Number(offsetY)) ? Number(offsetY) : 0;
  const targetRects =
    options && Array.isArray(options.backgroundTargetRects) ? options.backgroundTargetRects : [];
  const defaultRailWidth = clamp(Math.round(safeWidth * 0.18), 120, 280);
  const railPadding = clamp(Math.round(safeWidth * 0.012), 8, 20);
  const maxRailWidth = Math.max(defaultRailWidth, Math.round(safeWidth * 0.45));
  let hotspotReservedWidth = 0;
  targetRects.forEach((target) => {
    const rect = target && target.rect ? target.rect : null;
    if (!rect) {
      return;
    }
    const rectX = Number(rect.x);
    const rectWidth = Number(rect.width);
    if (!Number.isFinite(rectX) || !Number.isFinite(rectWidth) || rectWidth <= 0) {
      return;
    }
    const rightEdge = rectX + rectWidth;
    hotspotReservedWidth = Math.max(hotspotReservedWidth, rightEdge - safeOffsetX);
  });
  const requestedRailWidth = Math.max(
    defaultRailWidth,
    hotspotReservedWidth > 0 ? hotspotReservedWidth + railPadding : 0
  );
  const railWidth = Math.max(0, Math.min(Math.round(requestedRailWidth), Math.min(maxRailWidth, safeWidth - 1)));
  const contentGap = railWidth > 0 ? Math.max(0, Math.min(railPadding, safeWidth - railWidth - 1)) : 0;
  const contentRect = {
    x: safeOffsetX + railWidth + contentGap,
    y: safeOffsetY,
    width: Math.max(1, safeWidth - railWidth - contentGap),
    height: safeHeight,
  };
  const thirdHeight = safeHeight / LEVEL_PREVIEW_STAGE_SECTION_ORDER.length;
  const sections = LEVEL_PREVIEW_STAGE_SECTION_ORDER.map((sectionId, index) => ({
    sectionId,
    label: LEVEL_PREVIEW_STAGE_SECTION_LABELS[sectionId] || sectionId,
    rect: {
      x: safeOffsetX,
      y: safeOffsetY + index * thirdHeight,
      width: railWidth,
      height:
        index === LEVEL_PREVIEW_STAGE_SECTION_ORDER.length - 1
          ? Math.max(1, safeHeight - index * thirdHeight)
          : thirdHeight,
    },
  }));
  return {
    width: safeWidth,
    height: safeHeight,
    railRect: { x: safeOffsetX, y: safeOffsetY, width: railWidth, height: safeHeight },
    contentRect,
    sections,
  };
}

function getLevelPreviewSectionLabelFontSize(stageCtx, layout) {
  if (!stageCtx || !layout || !Array.isArray(layout.sections) || !layout.sections.length) {
    return 12;
  }
  const sectionRect = layout.sections[0] && layout.sections[0].rect ? layout.sections[0].rect : null;
  if (!sectionRect) {
    return 12;
  }
  // Keep the rail label size tied to rail width so section switches cannot rescale text.
  const baseByWidth = clamp(Math.round(sectionRect.width * 0.34), 10, 72);
  const horizontalPadding = clamp(Math.round(sectionRect.width * 0.14), 6, 28);
  const maxLabelWidth = Math.max(12, sectionRect.width - horizontalPadding * 2);
  const longestLabelLength = layout.sections.reduce((maxLength, section) => {
    const label = String(section && section.label ? section.label : "");
    return Math.max(maxLength, label.length);
  }, 0);
  if (!longestLabelLength) {
    return baseByWidth;
  }
  // Avoid runtime text measurement to keep sizing deterministic across renders.
  const estimatedWidthLimitedSize = Math.floor(maxLabelWidth / (longestLabelLength * 0.56)); // VT323 avg glyph width
  return clamp(Math.min(baseByWidth, estimatedWidthLimitedSize), 10, 72);
}

function normalizeLevelPreviewGuiImageName(value) {
  return String(value || "").toLowerCase();
}

function getLevelPreviewSectionGuiImageMap() {
  const mapping = new Map();
  const guiLibrary = getGuiImageLibrary().filter((entry) => entry && entry.image && !entry.isBackground);
  if (!guiLibrary.length) {
    return mapping;
  }

  const usedIndices = new Set();
  const unresolvedSections = [];

  for (const sectionId of LEVEL_PREVIEW_STAGE_SECTION_ORDER) {
    const keywords = Array.isArray(LEVEL_PREVIEW_STAGE_SECTION_IMAGE_KEYWORDS[sectionId])
      ? LEVEL_PREVIEW_STAGE_SECTION_IMAGE_KEYWORDS[sectionId]
      : [];
    if (!keywords.length) {
      unresolvedSections.push(sectionId);
      continue;
    }

    let matchedIndex = -1;
    for (let index = 0; index < guiLibrary.length; index += 1) {
      if (usedIndices.has(index)) {
        continue;
      }
      const entry = guiLibrary[index];
      const fileName = normalizeLevelPreviewGuiImageName(entry.fileName);
      if (keywords.some((keyword) => fileName.includes(keyword))) {
        matchedIndex = index;
        break;
      }
    }

    if (matchedIndex >= 0) {
      mapping.set(sectionId, guiLibrary[matchedIndex]);
      usedIndices.add(matchedIndex);
    } else {
      unresolvedSections.push(sectionId);
    }
  }

  let nextIndex = 0;
  for (const sectionId of unresolvedSections) {
    while (nextIndex < guiLibrary.length && usedIndices.has(nextIndex)) {
      nextIndex += 1;
    }
    if (nextIndex >= guiLibrary.length) {
      break;
    }
    mapping.set(sectionId, guiLibrary[nextIndex]);
    usedIndices.add(nextIndex);
    nextIndex += 1;
  }

  return mapping;
}

function getLevelPreviewBackgroundEntries() {
  const slots = getGuiBackgroundSlots();
  const entries = [];
  const seenIds = new Set();
  for (const sectionId of LEVEL_PREVIEW_STAGE_SECTION_ORDER) {
    const imageId = String(slots[sectionId] || "");
    if (!imageId || seenIds.has(imageId)) {
      continue;
    }
    const entry = getGuiImageById(imageId);
    if (!entry || !entry.image) {
      continue;
    }
    entry.isBackground = true;
    entries.push(entry);
    seenIds.add(imageId);
  }
  if (entries.length) {
    return entries;
  }
  return getGuiImageLibrary().filter((entry) => entry && entry.image && entry.isBackground);
}

function ensureLevelPreviewBackgroundImageStateMap() {
  if (!levelPreviewState.backgroundImageIdsBySection || typeof levelPreviewState.backgroundImageIdsBySection !== "object") {
    levelPreviewState.backgroundImageIdsBySection = {};
  }
  for (const sectionId of LEVEL_PREVIEW_STAGE_SECTION_ORDER) {
    if (!Object.prototype.hasOwnProperty.call(levelPreviewState.backgroundImageIdsBySection, sectionId)) {
      levelPreviewState.backgroundImageIdsBySection[sectionId] = null;
    }
  }
  return levelPreviewState.backgroundImageIdsBySection;
}

function inferLevelPreviewSectionFromBackgroundEntry(entry) {
  if (!entry) {
    return null;
  }
  const slots = getGuiBackgroundSlots();
  for (const sectionId of LEVEL_PREVIEW_STAGE_SECTION_ORDER) {
    if (String(slots[sectionId] || "") === String(entry.id || "")) {
      return sectionId;
    }
  }
  const fileName = normalizeLevelPreviewGuiImageName(entry.fileName);
  for (const sectionId of LEVEL_PREVIEW_STAGE_SECTION_ORDER) {
    const keywords = Array.isArray(LEVEL_PREVIEW_STAGE_SECTION_IMAGE_KEYWORDS[sectionId])
      ? LEVEL_PREVIEW_STAGE_SECTION_IMAGE_KEYWORDS[sectionId]
      : [];
    if (!keywords.length) {
      continue;
    }
    if (keywords.some((keyword) => fileName.includes(keyword))) {
      return sectionId;
    }
  }
  return null;
}

function getLevelPreviewSectionIdForBackgroundImageId(imageId) {
  const normalizedId = String(imageId || "");
  if (!normalizedId) {
    return "";
  }
  const entry = getGuiImageById(normalizedId);
  const inferredSectionId = inferLevelPreviewSectionFromBackgroundEntry(entry);
  return LEVEL_PREVIEW_STAGE_SECTION_ORDER.includes(inferredSectionId) ? inferredSectionId : "";
}

function getLevelPreviewInteractiveSectionIdsFromBackgroundTargetRects(targetRects) {
  const sectionIds = new Set();
  if (!Array.isArray(targetRects) || !targetRects.length) {
    return sectionIds;
  }
  for (const target of targetRects) {
    if (!target || !target.data || !target.data.imageId) {
      continue;
    }
    const sectionId = getLevelPreviewSectionIdForBackgroundImageId(target.data.imageId);
    if (!sectionId) {
      continue;
    }
    sectionIds.add(sectionId);
  }
  return sectionIds;
}

function chooseLevelPreviewDefaultBackgroundIdForSection(sectionId, entries) {
  if (!Array.isArray(entries) || !entries.length) {
    return "";
  }
  const explicitEntry = getGuiBackgroundImageBySection(sectionId);
  if (explicitEntry && explicitEntry.id && entries.some((entry) => entry && entry.id === explicitEntry.id)) {
    return explicitEntry.id;
  }
  const sectionMatch = entries.find((entry) => inferLevelPreviewSectionFromBackgroundEntry(entry) === sectionId);
  if (sectionMatch) {
    return sectionMatch.id;
  }
  return entries[0].id;
}

function getLevelPreviewSelectedBackgroundEntryForSection(sectionId, entries) {
  const availableEntries = Array.isArray(entries) ? entries : getLevelPreviewBackgroundEntries();
  if (!availableEntries.length) {
    const stateMap = ensureLevelPreviewBackgroundImageStateMap();
    stateMap[sectionId] = null;
    return null;
  }
  const stateMap = ensureLevelPreviewBackgroundImageStateMap();
  const selectedId = String(stateMap[sectionId] || "");
  let selected = availableEntries.find((entry) => entry.id === selectedId) || null;
  if (selected) {
    return selected;
  }
  const fallbackId = chooseLevelPreviewDefaultBackgroundIdForSection(sectionId, availableEntries);
  stateMap[sectionId] = fallbackId || null;
  selected = availableEntries.find((entry) => entry.id === fallbackId) || null;
  return selected;
}

function buildLevelPreviewBackgroundTargetHitRects(selectedEntry, entries, drawnImageRect, imageWidth, imageHeight) {
  if (!selectedEntry || !Array.isArray(entries) || !entries.length || !drawnImageRect) {
    return [];
  }
  const safeImageWidth = Number(imageWidth) > 0 ? Number(imageWidth) : 1;
  const safeImageHeight = Number(imageHeight) > 0 ? Number(imageHeight) : 1;
  const targetRects = [];

  const pushTargetRect = (rawTriggerRect, sourceWidth, sourceHeight, imageId) => {
    if (!imageId) {
      return;
    }
    const safeSourceWidth = Number(sourceWidth) > 0 ? Number(sourceWidth) : safeImageWidth;
    const safeSourceHeight = Number(sourceHeight) > 0 ? Number(sourceHeight) : safeImageHeight;
    const triggerRect = clampInterfaceTriggerRectToImageBounds(rawTriggerRect, safeSourceWidth, safeSourceHeight);
    if (!triggerRect) {
      return;
    }
    targetRects.push({
      rect: {
        x: drawnImageRect.x + (triggerRect.x / safeSourceWidth) * drawnImageRect.width,
        y: drawnImageRect.y + (triggerRect.y / safeSourceHeight) * drawnImageRect.height,
        width: (triggerRect.width / safeSourceWidth) * drawnImageRect.width,
        height: (triggerRect.height / safeSourceHeight) * drawnImageRect.height,
      },
      data: { imageId },
    });
  };

  pushTargetRect(selectedEntry.triggerRect, safeImageWidth, safeImageHeight, selectedEntry.id);
  for (const targetEntry of entries) {
    if (!targetEntry || !targetEntry.id || targetEntry.id === selectedEntry.id) {
      continue;
    }
    const targetImage = getLevelPreviewStageImage(targetEntry.image);
    const targetImageWidth = targetImage ? targetImage.naturalWidth || targetImage.width || safeImageWidth : safeImageWidth;
    const targetImageHeight = targetImage ? targetImage.naturalHeight || targetImage.height || safeImageHeight : safeImageHeight;
    pushTargetRect(targetEntry.triggerRect, targetImageWidth, targetImageHeight, targetEntry.id);
  }
  return targetRects;
}

function addLevelPreviewBackgroundTargetHitRegions(targetRects) {
  if (!Array.isArray(targetRects) || !targetRects.length) {
    return;
  }
  for (const target of targetRects) {
    if (!target || !target.rect || !target.data || !target.data.imageId) {
      continue;
    }
    addLevelPreviewStageRectHitRegion("background-target", target.rect, target.data);
  }
}

function drawLevelPreviewBackgroundForSection(stageCtx, gameRect, sectionId) {
  const entries = getLevelPreviewBackgroundEntries();
  const selectedEntry = getLevelPreviewSelectedBackgroundEntryForSection(sectionId, entries);
  if (!selectedEntry || !selectedEntry.image) {
    return { status: "missing", entries, selectedEntry: null, targetRects: [], drawnImageRect: null };
  }
  const selectedImage = getLevelPreviewStageImage(selectedEntry.image);
  if (!selectedImage) {
    return { status: "loading", entries, selectedEntry, targetRects: [], drawnImageRect: null };
  }
  const drawnImageRect = drawLevelPreviewContainedImage(stageCtx, selectedImage, gameRect, {
    matteColor: LEVEL_PREVIEW_BOXING_COLOR,
  });
  if (!drawnImageRect) {
    return { status: "error", entries, selectedEntry, targetRects: [], drawnImageRect: null };
  }
  const imageWidth = selectedImage.naturalWidth || selectedImage.width || 1;
  const imageHeight = selectedImage.naturalHeight || selectedImage.height || 1;
  const targetRects = buildLevelPreviewBackgroundTargetHitRects(
    selectedEntry,
    entries,
    drawnImageRect,
    imageWidth,
    imageHeight
  );
  return { status: "ready", entries, selectedEntry, targetRects, drawnImageRect };
}

function mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, referenceRect) {
  if (!canonicalRect || !referenceRect) {
    return null;
  }
  const scaleX = Math.max(0.0001, (Number(referenceRect.width) || 0) / LEVEL_PREVIEW_GAME_NATIVE_WIDTH);
  const scaleY = Math.max(0.0001, (Number(referenceRect.height) || 0) / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT);
  const width = Math.max(0, (Number(canonicalRect.width) || 0) * scaleX);
  const height = Math.max(0, (Number(canonicalRect.height) || 0) * scaleY);
  return {
    x: Number(referenceRect.x || 0) + (Number(canonicalRect.x) || 0) * scaleX,
    y: Number(referenceRect.y || 0) + (Number(canonicalRect.y) || 0) * scaleY,
    width,
    height,
  };
}

function mapLevelPreviewCanvasRectToCanonicalRect(canvasRect, referenceRect) {
  if (!canvasRect || !referenceRect) {
    return null;
  }
  const scaleX = Math.max(0.0001, (Number(referenceRect.width) || 0) / LEVEL_PREVIEW_GAME_NATIVE_WIDTH);
  const scaleY = Math.max(0.0001, (Number(referenceRect.height) || 0) / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT);
  return {
    x: ((Number(canvasRect.x) || 0) - Number(referenceRect.x || 0)) / scaleX,
    y: ((Number(canvasRect.y) || 0) - Number(referenceRect.y || 0)) / scaleY,
    width: Math.max(0, (Number(canvasRect.width) || 0) / scaleX),
    height: Math.max(0, (Number(canvasRect.height) || 0) / scaleY),
  };
}

function mapLevelPreviewCanvasPointToCanonicalPoint(point, referenceRect) {
  if (!point || !referenceRect) {
    return null;
  }
  const scaleX = Math.max(0.0001, (Number(referenceRect.width) || 0) / LEVEL_PREVIEW_GAME_NATIVE_WIDTH);
  const scaleY = Math.max(0.0001, (Number(referenceRect.height) || 0) / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT);
  return {
    x: ((Number(point.x) || 0) - Number(referenceRect.x || 0)) / scaleX,
    y: ((Number(point.y) || 0) - Number(referenceRect.y || 0)) / scaleY,
  };
}

function mapSettingsPreviewCanonicalRectToCanvasRect(canonicalRect, drawnBackgroundRect) {
  return mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, drawnBackgroundRect);
}

function drawRuntimeFrontFlowTitleScreen(stageCtx, gameRect) {
  const titleEntry = getGuiBackgroundImageBySection(GUI_TITLE_SCREEN_SECTION_ID);
  const titleImage = titleEntry && titleEntry.image ? getLevelPreviewStageImage(titleEntry.image) : null;
  if (titleImage) {
    drawLevelPreviewContainedImage(stageCtx, titleImage, gameRect, {
      matteColor: LEVEL_PREVIEW_BOXING_COLOR,
      pixelAlign: true,
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
    });
  } else {
    stageCtx.save();
    stageCtx.fillStyle = "#000";
    stageCtx.fillRect(gameRect.x, gameRect.y, gameRect.width, gameRect.height);
    stageCtx.restore();
    const hasAssignedTitleImage = Boolean(titleEntry && titleEntry.image);
    const message = hasAssignedTitleImage ? "Loading title screen..." : "No title screen image assigned.";
    drawLevelPreviewCanvasMessageInRect(stageCtx, gameRect, message);
  }
}

function getRuntimeLevelSelectionBaseCardLayout(levels, gameRect, options = {}) {
  if (!Array.isArray(levels) || !levels.length || !gameRect) {
    return {
      cardHeight: 0,
      gap: 0,
      widths: [],
      centers: [],
      trackWidth: 0,
      averageStep: 0,
    };
  }
  const aspectRatioByLevelId =
    options && options.aspectRatioByLevelId && typeof options.aspectRatioByLevelId === "object"
      ? options.aspectRatioByLevelId
      : {};
  const gameScale = Math.max(
    0.0001,
    Math.min(gameRect.width / LEVEL_PREVIEW_GAME_NATIVE_WIDTH, gameRect.height / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT)
  );
  const gap = Math.max(0, RUNTIME_LEVEL_SELECT_CAROUSEL_GAP_CANONICAL * gameScale);
  const cardHeight = Math.max(1, gameRect.height * RUNTIME_LEVEL_SELECT_CARD_HEIGHT_SCALE);
  const widths = levels.map((level) => {
    const levelId = String(level && level.id ? level.id : "");
    const aspectRatio = Math.max(0.05, Number(aspectRatioByLevelId[levelId]) || 1);
    return cardHeight * aspectRatio;
  });
  const centers = [];
  let cursorX = 0;
  widths.forEach((width) => {
    centers.push(cursorX + width / 2);
    cursorX += width + gap;
  });
  const trackWidth = Math.max(0, cursorX - gap);
  const steps = [];
  for (let index = 1; index < centers.length; index += 1) {
    steps.push(Math.max(1, centers[index] - centers[index - 1]));
  }
  const averageStep = steps.length
    ? steps.reduce((sum, step) => sum + step, 0) / steps.length
    : Math.max(1, gameRect.width * 0.42);
  return {
    cardHeight,
    gap,
    widths,
    centers,
    trackWidth,
    averageStep,
  };
}

function interpolateRuntimeLevelSelectionTrackCenter(centers, carouselIndex) {
  if (!Array.isArray(centers) || !centers.length) {
    return 0;
  }
  const maxIndex = centers.length - 1;
  const clampedIndex = clamp(Number(carouselIndex) || 0, 0, maxIndex);
  const lowerIndex = Math.floor(clampedIndex);
  const upperIndex = Math.min(maxIndex, lowerIndex + 1);
  const mix = clampedIndex - lowerIndex;
  return centers[lowerIndex] + (centers[upperIndex] - centers[lowerIndex]) * mix;
}

function getRuntimeLevelSelectionCardScale(distance) {
  const safeDistance = Math.max(0, Number(distance) || 0);
  if (safeDistance <= 1) {
    return RUNTIME_LEVEL_SELECT_CAROUSEL_SIDE_SCALE +
      (1 - RUNTIME_LEVEL_SELECT_CAROUSEL_SIDE_SCALE) * (1 - safeDistance);
  }
  const fade = clamp(1 - (safeDistance - 1) / 1.75, 0, 1);
  return RUNTIME_LEVEL_SELECT_CAROUSEL_MIN_SCALE +
    (RUNTIME_LEVEL_SELECT_CAROUSEL_SIDE_SCALE - RUNTIME_LEVEL_SELECT_CAROUSEL_MIN_SCALE) * fade;
}

function isRuntimeLevelSelectionCarouselSettled(displayIndex) {
  const currentIndex = Number(displayIndex);
  const targetIndex = Number(runtimeFrontFlowState.levelSelectCarouselTargetIndex);
  if (!Number.isFinite(currentIndex) || !Number.isFinite(targetIndex)) {
    return false;
  }
  return Math.abs(currentIndex - targetIndex) <= RUNTIME_LEVEL_SELECT_CAROUSEL_SETTLE_EPSILON;
}

function isRuntimeLevelSelectionCardAtQualityEndpoint(entry) {
  const scale = Number(entry && entry.scale);
  if (!Number.isFinite(scale)) {
    return false;
  }
  return (
    Math.abs(scale - 1) <= RUNTIME_LEVEL_SELECT_CAROUSEL_QUALITY_ENDPOINT_EPSILON ||
    Math.abs(scale - RUNTIME_LEVEL_SELECT_CAROUSEL_MIN_SCALE) <= RUNTIME_LEVEL_SELECT_CAROUSEL_QUALITY_ENDPOINT_EPSILON
  );
}

function shouldUseRuntimeLevelSelectionCrispCardImage(entry, carouselSettled) {
  return Boolean(carouselSettled && isRuntimeLevelSelectionCardAtQualityEndpoint(entry));
}

function getRuntimeLevelSelectionCardLayout(levels, gameRect, options = {}) {
  if (!Array.isArray(levels) || !levels.length || !gameRect) {
    return [];
  }
  const baseLayout = getRuntimeLevelSelectionBaseCardLayout(levels, gameRect, options);
  const carouselIndex = clampRuntimeLevelSelectionCarouselIndex(
    options && Object.prototype.hasOwnProperty.call(options, "carouselIndex")
      ? options.carouselIndex
      : runtimeFrontFlowState.levelSelectCarouselIndex,
    levels
  );
  const focusTrackCenter = interpolateRuntimeLevelSelectionTrackCenter(baseLayout.centers, carouselIndex);
  const viewportCenterX = gameRect.x + gameRect.width / 2;
  const cardY = gameRect.y + (gameRect.height - baseLayout.cardHeight) / 2;
  runtimeFrontFlowState.levelSelectCarouselStepPx = Math.max(80, Number(baseLayout.averageStep) || 540);

  return levels.map((level, index) => {
    const cardWidth = Math.max(1, Number(baseLayout.widths[index]) || baseLayout.cardHeight || 1);
    const distance = Math.abs(index - carouselIndex);
    const scale = getRuntimeLevelSelectionCardScale(distance);
    const scaledWidth = Math.max(1, cardWidth * scale);
    const scaledHeight = Math.max(1, baseLayout.cardHeight * scale);
    const centerX = viewportCenterX + (Number(baseLayout.centers[index]) || 0) - focusTrackCenter;
    const centerY = cardY + baseLayout.cardHeight / 2;
    const rect = {
      x: centerX - scaledWidth / 2,
      y: centerY - scaledHeight / 2,
      width: scaledWidth,
      height: scaledHeight,
    };
    return {
      level,
      rect,
      index,
      distance,
      scale,
    };
  });
}

function getRuntimeViewMedalsButtonCanvasRect(gameRect) {
  if (!gameRect) {
    return null;
  }
  const buttonEntry = getSettingsGuiAssetImageBySlot(GUI_VIEW_MEDALS_BUTTON_SLOT_KEY);
  const buttonImage = buttonEntry && buttonEntry.image ? getLevelPreviewStageImage(buttonEntry.image) : null;
  const imageWidth = buttonImage ? Math.max(1, Number(buttonImage.naturalWidth || buttonImage.width || 1)) : 0;
  const imageHeight = buttonImage ? Math.max(1, Number(buttonImage.naturalHeight || buttonImage.height || 1)) : 0;
  const rawWidth = imageWidth > 0 ? imageWidth : RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_FALLBACK_CANONICAL_WIDTH;
  const rawHeight = imageHeight > 0 ? imageHeight : RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_FALLBACK_CANONICAL_HEIGHT;
  const maxWidth = Math.max(1, LEVEL_PREVIEW_GAME_NATIVE_WIDTH - RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_CANONICAL_X * 2);
  const maxHeight = Math.max(1, LEVEL_PREVIEW_GAME_NATIVE_HEIGHT - RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_CANONICAL_Y * 2);
  const canonicalRect = {
    x: RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_CANONICAL_X,
    y: RUNTIME_LEVEL_SELECT_VIEW_MEDALS_BUTTON_CANONICAL_Y,
    width: clamp(rawWidth, 1, maxWidth),
    height: clamp(rawHeight, 1, maxHeight),
  };
  const canvasRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, gameRect);
  if (!canvasRect || canvasRect.width <= 0 || canvasRect.height <= 0) {
    return null;
  }
  return {
    image: imageWidth > 0 && imageHeight > 0 ? buttonImage : null,
    canvasRect,
  };
}

function getRuntimeFrontFlowGameRectFromStageCanvas() {
  if (!elements.levelPreviewStageCanvas) {
    return null;
  }
  const stageCanvas = elements.levelPreviewStageCanvas;
  const canvasWidth = IS_RUNTIME_MODE
    ? Number(stageCanvas.width) || Number(stageCanvas.clientWidth) || 0
    : Number(stageCanvas.clientWidth) || 0;
  const canvasHeight = IS_RUNTIME_MODE
    ? Number(stageCanvas.height) || Number(stageCanvas.clientHeight) || 0
    : Number(stageCanvas.clientHeight) || 0;
  if (canvasWidth <= 0 || canvasHeight <= 0) {
    return null;
  }
  return getLevelPreviewFittedGameRect(canvasWidth, canvasHeight);
}

function isPointOverRuntimeViewMedalsButton(point) {
  if (!point) {
    return false;
  }
  const gameRect = getRuntimeFrontFlowGameRectFromStageCanvas();
  if (!gameRect) {
    return false;
  }
  const buttonMetrics = getRuntimeViewMedalsButtonCanvasRect(gameRect);
  if (!buttonMetrics || !buttonMetrics.canvasRect) {
    return false;
  }
  return isPointInsideCanvasRect(point, buttonMetrics.canvasRect);
}

function getRuntimeMedalCabinetImage() {
  const medalCabinetEntry = getSettingsGuiAssetImageBySlot(GUI_MEDAL_CABINET_SLOT_KEY);
  const frameSources = getGuiImageFrameSources(medalCabinetEntry);
  if (!frameSources.length) {
    return null;
  }
  const runtimeLevels = getRuntimeFrontFlowLevels();
  const completedLevelIds = new Set(normalizeInterfaceImageIdArray(runtimePlayerProgress.completedLevelIds));
  let completedCount = 0;
  runtimeLevels.forEach((level) => {
    const levelId = String(level && level.id ? level.id : "");
    if (levelId && completedLevelIds.has(levelId)) {
      completedCount += 1;
    }
  });
  const frameIndex = clamp(completedCount, 0, frameSources.length - 1);
  const selectedFrameSource = String(frameSources[frameIndex] || "").trim();
  if (!selectedFrameSource) {
    return null;
  }
  return getLevelPreviewStageImage(selectedFrameSource);
}

function drawRuntimeFrontFlowMedalsOverlay(stageCtx, gameRect) {
  if (!stageCtx || !gameRect || !isRuntimeMedalsOverlayVisible()) {
    return;
  }

  const isClosing = Boolean(runtimeFrontFlowState.medalsOverlayClosing) && !runtimeFrontFlowState.medalsOverlayOpen;
  const animationDurationMs = Math.max(1, Number(RUNTIME_MEDALS_OVERLAY_SLIDE_IN_DURATION_MS) || 1);
  const startedAtMs = Number(runtimeFrontFlowState.medalsOverlayOpenedAtMs) || 0;
  const elapsedMs = startedAtMs > 0 ? Math.max(0, performance.now() - startedAtMs) : animationDurationMs;
  const rawProgress = clamp(elapsedMs / animationDurationMs, 0, 1);
  if (isClosing && rawProgress >= 1) {
    runtimeFrontFlowState.medalsOverlayClosing = false;
    runtimeFrontFlowState.medalsOverlayOpenedAtMs = 0;
    queueLevelPreviewStageCanvasRedraw();
    return;
  }

  const backdropRect = {
    x: Number(gameRect.x) || 0,
    y: Number(gameRect.y) || 0,
    width: Math.max(1, Number(gameRect.width) || 1),
    height: Math.max(1, Number(gameRect.height) || 1),
  };
  stageCtx.save();
  stageCtx.fillStyle = `rgba(0, 0, 0, ${RUNTIME_MEDALS_OVERLAY_BACKDROP_ALPHA})`;
  stageCtx.fillRect(backdropRect.x, backdropRect.y, backdropRect.width, backdropRect.height);
  stageCtx.restore();
  addLevelPreviewStageRectHitRegion("runtime-medals-backdrop", backdropRect);

  const medalCabinetImage = getRuntimeMedalCabinetImage();
  if (!medalCabinetImage || !(medalCabinetImage.naturalWidth > 0) || !(medalCabinetImage.naturalHeight > 0)) {
    return;
  }

  const overlayRect = mapLevelPreviewCanonicalRectToCanvasRect(RUNTIME_MEDALS_OVERLAY_CANONICAL_RECT, gameRect);
  if (!overlayRect || overlayRect.width <= 0 || overlayRect.height <= 0) {
    return;
  }
  const progress = isClosing ? 1 - rawProgress : rawProgress;
  const slideEase = easeOutBack(progress, RUNTIME_MEDALS_OVERLAY_SLIDE_IN_OVERSHOOT);
  const slideInset = Math.max(24, Math.round((Number(gameRect.width) || 0) * 0.04));
  const startX = Number(gameRect.x || 0) - Number(overlayRect.width || 0) - slideInset;
  const targetX = Number(overlayRect.x || 0);
  const animatedOverlayRect = {
    x: startX + (targetX - startX) * slideEase,
    y: Number(overlayRect.y || 0),
    width: Number(overlayRect.width || 0),
    height: Number(overlayRect.height || 0),
  };
  const drawnImageRect = drawLevelPreviewContainedImage(stageCtx, medalCabinetImage, animatedOverlayRect, { fitMode: "contain" });
  if (!drawnImageRect || drawnImageRect.width <= 0 || drawnImageRect.height <= 0) {
    return;
  }
  if (isClosing || rawProgress < 1) {
    queueLevelPreviewStageCanvasRedraw();
  }
  addLevelPreviewStageRectHitRegion("runtime-medals-image", drawnImageRect);
  const closeRect = getLevelPreviewCloseButtonRect(drawnImageRect, {
    fallbackWidthPx: clamp(Math.round(Math.min(drawnImageRect.width, drawnImageRect.height) * 0.06), 24, 54),
    fallbackHeightPx: clamp(Math.round(Math.min(drawnImageRect.width, drawnImageRect.height) * 0.06), 24, 54),
  });
  if (closeRect && closeRect.width > 0 && closeRect.height > 0) {
    drawLevelPreviewCanvasCloseButton(stageCtx, closeRect);
    addLevelPreviewStageRectHitRegion("runtime-medals-close", closeRect);
  }
}

function drawRuntimeFrontFlowLevelSelectScreen(stageCtx, gameRect) {
  stageCtx.save();
  stageCtx.fillStyle = "#000";
  stageCtx.fillRect(gameRect.x, gameRect.y, gameRect.width, gameRect.height);
  stageCtx.restore();

  const runtimeLevels = getRuntimeFrontFlowLevels();
  if (!runtimeLevels.length) {
    drawLevelPreviewCanvasMessageInRect(stageCtx, gameRect, "No levels available in this build.");
    return;
  }

  const imageByLevelId = {};
  const aspectRatioByLevelId = {};
  runtimeLevels.forEach((level) => {
    const levelId = String(level && level.id ? level.id : "");
    if (!levelId) {
      return;
    }
    const imageSource = getRuntimeLevelSelectionPreviewSource(level);
    const cardImage = imageSource ? getLevelPreviewStageImage(imageSource) : null;
    imageByLevelId[levelId] = cardImage || null;
    if (cardImage && cardImage.naturalWidth > 0 && cardImage.naturalHeight > 0) {
      aspectRatioByLevelId[levelId] = cardImage.naturalWidth / cardImage.naturalHeight;
    }
  });
  const carouselIndex = getRuntimeLevelSelectionCarouselDisplayIndex(runtimeLevels);
  const carouselSettled = isRuntimeLevelSelectionCarouselSettled(carouselIndex);
  const focusedIndex = getRuntimeLevelSelectionCarouselFocusedIndex(runtimeLevels);
  const layoutCards = getRuntimeLevelSelectionCardLayout(runtimeLevels, gameRect, {
    aspectRatioByLevelId,
    carouselIndex,
  });
  const completedLevelIdSet = new Set(normalizeInterfaceImageIdArray(runtimePlayerProgress.completedLevelIds));
  const orderedCards = layoutCards.slice().sort((left, right) => {
    const leftDistance = Number(left && left.distance) || 0;
    const rightDistance = Number(right && right.distance) || 0;
    return rightDistance - leftDistance;
  });
  stageCtx.save();
  stageCtx.beginPath();
  stageCtx.rect(gameRect.x, gameRect.y, gameRect.width, gameRect.height);
  stageCtx.clip();
  orderedCards.forEach((entry) => {
    if (!entry || !entry.level || !entry.rect) {
      return;
    }
    const levelId = String(entry.level.id || "");
    const isUnlocked = isRuntimeLevelUnlocked(levelId);
    const isHovered = isUnlocked && levelId && runtimeFrontFlowState.hoveredLevelId === levelId;
    const isCompleted = completedLevelIdSet.has(levelId);
    const isFocused = Number(entry.index) === focusedIndex;
    const focusAmount = clamp(1 - Math.abs(Number(entry.distance) || 0) / 2.4, 0, 1);
    const cardAlpha = isUnlocked ? 0.58 + 0.42 * focusAmount : 0.34 + 0.14 * focusAmount;
    const rect = getPixelAlignedCanvasRect(entry.rect) || entry.rect;
    if (
      rect.x + rect.width < gameRect.x ||
      rect.x > gameRect.x + gameRect.width ||
      rect.y + rect.height < gameRect.y ||
      rect.y > gameRect.y + gameRect.height
    ) {
      return;
    }
    const cardImage = imageByLevelId[levelId] || null;
    const useCrispCardImage = shouldUseRuntimeLevelSelectionCrispCardImage(entry, carouselSettled);

    stageCtx.save();
    stageCtx.globalAlpha = cardAlpha;
    stageCtx.fillStyle = "#000";
    stageCtx.fillRect(rect.x, rect.y, rect.width, rect.height);
    if (cardImage) {
      if (isUnlocked) {
        // Draw uncropped and full-height for level selection cards.
        drawLevelPreviewImageAtRect(stageCtx, cardImage, rect, {
          highQualityResample: useCrispCardImage,
          colorTune: false,
          sharpen: useCrispCardImage,
        });
      } else {
        stageCtx.save();
        stageCtx.filter = "grayscale(1) saturate(0) brightness(0.52)";
        drawLevelPreviewImageAtRect(stageCtx, cardImage, rect, {
          highQualityResample: useCrispCardImage,
          colorTune: false,
          sharpen: useCrispCardImage,
        });
        stageCtx.restore();
      }
    } else {
      stageCtx.fillStyle = "rgba(18, 27, 34, 0.9)";
      stageCtx.fillRect(rect.x, rect.y, rect.width, rect.height);
    }
    if (!isUnlocked) {
      stageCtx.fillStyle = "rgba(8, 12, 16, 0.58)";
      stageCtx.fillRect(rect.x, rect.y, rect.width, rect.height);
    }
    stageCtx.strokeStyle = !isUnlocked
      ? "rgba(173, 184, 193, 0.38)"
      : isHovered
        ? "rgba(133, 255, 221, 0.98)"
        : isFocused
          ? "rgba(239, 248, 255, 0.9)"
          : isCompleted
          ? "rgba(255, 223, 138, 0.9)"
          : "rgba(239, 248, 255, 0.55)";
    stageCtx.lineWidth = isHovered ? 4 : isFocused ? 3 : 2;
    stageCtx.strokeRect(
      rect.x + stageCtx.lineWidth / 2,
      rect.y + stageCtx.lineWidth / 2,
      Math.max(1, rect.width - stageCtx.lineWidth),
      Math.max(1, rect.height - stageCtx.lineWidth)
    );
    stageCtx.restore();

    if (isUnlocked) {
      addLevelPreviewStageRectHitRegion("runtime-level-select-card", rect, { levelId, index: entry.index });
    }
  });
  stageCtx.restore();

  const viewMedalsButton = getRuntimeViewMedalsButtonCanvasRect(gameRect);
  if (viewMedalsButton && viewMedalsButton.canvasRect) {
    const rect = viewMedalsButton.canvasRect;
    stageCtx.save();
    if (viewMedalsButton.image) {
      drawLevelPreviewImageAtRect(stageCtx, viewMedalsButton.image, rect, {
        highQualityResample: true,
        colorTune: false,
        sharpen: true,
      });
    } else {
      stageCtx.fillStyle = "rgba(8, 12, 16, 0.58)";
      stageCtx.fillRect(rect.x, rect.y, rect.width, rect.height);
    }
    stageCtx.restore();
    addLevelPreviewStageRectHitRegion("runtime-level-select-view-medals-button", rect);
  }

  drawRuntimeFrontFlowMedalsOverlay(stageCtx, gameRect);
}

function renderRuntimeFrontFlowScreen() {
  if (!elements.levelPreviewStageCanvas || !levelPreviewStageCtx) {
    return;
  }
  elements.levelPreviewStageCanvas.classList.remove("hidden");
  const resolution = syncLevelPreviewStageCanvasResolution();
  if (!resolution) {
    return;
  }
  const { width, height } = resolution;
  clearLevelPreviewStageHitRegions();
  levelPreviewStageCtx.filter = "none";
  levelPreviewStageCtx.globalAlpha = 1;
  levelPreviewStageCtx.globalCompositeOperation = "source-over";
  levelPreviewStageCtx.shadowColor = "rgba(0, 0, 0, 0)";
  levelPreviewStageCtx.shadowBlur = 0;
  levelPreviewStageCtx.clearRect(0, 0, width, height);
  const gameRect = getLevelPreviewFittedGameRect(width, height);
  levelPreviewStageCtx.fillStyle = LEVEL_PREVIEW_BOXING_COLOR;
  levelPreviewStageCtx.fillRect(0, 0, width, height);
  if (runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_TITLE) {
    drawRuntimeFrontFlowTitleScreen(levelPreviewStageCtx, gameRect);
  } else {
    drawRuntimeFrontFlowLevelSelectScreen(levelPreviewStageCtx, gameRect);
  }
  drawLevelPreviewQuitWindowOverlay(levelPreviewStageCtx, gameRect);
  drawLevelPreviewStageCursorOverlay(levelPreviewStageCtx, gameRect);
}

function handleRuntimeFrontFlowClick(point) {
  if (!isRuntimeFrontFlowActive()) {
    return false;
  }
  const hit = findLevelPreviewStageHitRegion(point);
  if (runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_TITLE) {
    return true;
  }
  if (runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT) {
    if (isRuntimeMedalsOverlayVisible()) {
      if (!runtimeFrontFlowState.medalsOverlayClosing && isPointOverRuntimeViewMedalsButton(point)) {
        closeRuntimeMedalsOverlay();
        return true;
      }
      if (
        !runtimeFrontFlowState.medalsOverlayClosing &&
        (!hit || hit.type === "runtime-medals-backdrop" || hit.type === "runtime-medals-close")
      ) {
        closeRuntimeMedalsOverlay();
      }
      return true;
    }
    if (hit && hit.type === "runtime-level-select-view-medals-button") {
      openRuntimeMedalsOverlay({ restartAnimation: true });
      return true;
    }
    if (hit && hit.type === "runtime-level-select-card" && hit.data && hit.data.levelId) {
      const selectedLevelId = String(hit.data.levelId || "");
      if (isRuntimeLevelUnlocked(selectedLevelId)) {
        const runtimeLevels = getRuntimeFrontFlowLevels();
        const clickedIndexRaw = Number(hit.data.index);
        const clickedIndex = Number.isFinite(clickedIndexRaw)
          ? Math.round(clampRuntimeLevelSelectionCarouselIndex(clickedIndexRaw, runtimeLevels))
          : runtimeLevels.findIndex((level) => String(level && level.id ? level.id : "") === selectedLevelId);
        const focusedIndex = getRuntimeLevelSelectionCarouselFocusedIndex(runtimeLevels);
        const carouselSettled = isRuntimeLevelSelectionCarouselSettled(
          Number(runtimeFrontFlowState.levelSelectCarouselIndex) || 0
        );
        if (clickedIndex !== focusedIndex || !carouselSettled) {
          setRuntimeLevelSelectionCarouselTargetIndex(clickedIndex);
        } else {
          startRuntimeGameplayFromLevel(selectedLevelId);
        }
      }
    }
    return true;
  }
  return false;
}

function handleRuntimeFrontFlowPointerMove(point, cursorOverlayMoved) {
  if (!isRuntimeFrontFlowActive()) {
    return false;
  }
  const hit = findLevelPreviewStageHitRegion(point);
  let hoveredLevelId = "";
  let hoveredViewMedalsButton = false;
  let hoveredMedalsOverlayDismiss = false;
  if (runtimeFrontFlowState.phase === RUNTIME_FRONT_FLOW_PHASE_LEVEL_SELECT) {
    hoveredViewMedalsButton =
      !runtimeFrontFlowState.medalsOverlayClosing && isPointOverRuntimeViewMedalsButton(point);
    if (isRuntimeMedalsOverlayVisible() && !runtimeFrontFlowState.medalsOverlayClosing) {
      hoveredMedalsOverlayDismiss = Boolean(hit && hit.type === "runtime-medals-close");
    } else {
      hoveredLevelId =
        hit && hit.type === "runtime-level-select-card" && hit.data && hit.data.levelId
          ? String(hit.data.levelId || "")
          : "";
    }
  }

  const hoverChanged =
    runtimeFrontFlowState.hoveredLevelId !== hoveredLevelId ||
    runtimeFrontFlowState.hoveredViewMedalsButton !== hoveredViewMedalsButton;
  runtimeFrontFlowState.hoveredLevelId = hoveredLevelId;
  runtimeFrontFlowState.hoveredViewMedalsButton = hoveredViewMedalsButton;
  setLevelPreviewStageCursor(
    Boolean(hoveredLevelId) || hoveredViewMedalsButton || hoveredMedalsOverlayDismiss
      ? "pointer"
      : "default"
  );
  if (hoverChanged || (cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay())) {
    queueLevelPreviewStageCanvasRedraw();
  }
  return true;
}

function getLevelPreviewSettingsSliderValue() {
  return clamp(Number(levelPreviewSettingsSliderState.value) || 0, 0, 1);
}

function setLevelPreviewSettingsSliderValue(nextValue) {
  const normalized = clamp(Number(nextValue) || 0, 0, 1);
  if (Math.abs(normalized - getLevelPreviewSettingsSliderValue()) < 0.0005) {
    return false;
  }
  levelPreviewSettingsSliderState.value = normalized;
  syncLevelPreviewActiveSoundEffectVolumes();
  playLevelPreviewSettingsVolumeFeedbackSound();
  return true;
}

function updateLevelPreviewSettingsSliderValueFromHandleLeft(nextHandleLeftX) {
  const metrics = levelPreviewSettingsSliderState.renderMetrics;
  if (!metrics || !metrics.trackRect || !metrics.handleRect) {
    return false;
  }
  const trackRect = metrics.trackRect;
  const handleRect = metrics.handleRect;
  if (trackRect.width <= 0 || handleRect.width <= 0) {
    return false;
  }
  const nextCenterX = Number(nextHandleLeftX) + handleRect.width / 2;
  const nextNormalized = (nextCenterX - trackRect.x) / trackRect.width;
  return setLevelPreviewSettingsSliderValue(nextNormalized);
}

function beginLevelPreviewSettingsSliderDrag(pointerX, pointerOffsetX) {
  levelPreviewSettingsSliderState.dragging = true;
  levelPreviewSettingsSliderState.pointerOffsetX = Number(pointerOffsetX) || 0;
  levelPreviewSettingsSliderState.movedDuringDrag = false;
  setLevelPreviewStageCursor("grabbing");
  window.addEventListener("mousemove", handleLevelPreviewSettingsSliderDragMove);
  window.addEventListener("mouseup", handleLevelPreviewSettingsSliderDragEnd);
}

function handleLevelPreviewSettingsSliderDragMove(event) {
  if (
    !levelPreviewSettingsSliderState.dragging ||
    !elements.levelPreviewStageCanvas ||
    !elements.levelPreviewModal ||
    elements.levelPreviewModal.classList.contains("hidden") ||
    levelPreviewState.activeSection !== "settings"
  ) {
    return;
  }
  const cursorOverlayMoved = setLevelPreviewStageCursorOverlayPosition(
    getCanvasPoint(event, elements.levelPreviewStageCanvas),
    true
  );
  const point = getCanvasPoint(event, elements.levelPreviewStageCanvas);
  const nextHandleLeftX = point.x - levelPreviewSettingsSliderState.pointerOffsetX;
  const changed = updateLevelPreviewSettingsSliderValueFromHandleLeft(nextHandleLeftX);
  if (changed) {
    levelPreviewSettingsSliderState.movedDuringDrag = true;
  }
  if (changed || (cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay())) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function handleLevelPreviewSettingsSliderDragEnd() {
  if (!levelPreviewSettingsSliderState.dragging) {
    return;
  }
  const playFinalFeedback = Boolean(levelPreviewSettingsSliderState.movedDuringDrag);
  levelPreviewSettingsSliderState.dragging = false;
  levelPreviewSettingsSliderState.pointerOffsetX = 0;
  if (levelPreviewSettingsSliderState.movedDuringDrag) {
    levelPreviewSettingsSliderState.suppressClickUntil = Date.now() + 180;
  }
  levelPreviewSettingsSliderState.movedDuringDrag = false;
  if (playFinalFeedback) {
    playLevelPreviewSettingsVolumeFeedbackSound({ force: true });
  }
  window.removeEventListener("mousemove", handleLevelPreviewSettingsSliderDragMove);
  window.removeEventListener("mouseup", handleLevelPreviewSettingsSliderDragEnd);
  setLevelPreviewStageCursor("default");
  queueLevelPreviewStageCanvasRedraw();
}

function resetLevelPreviewSettingsSliderState() {
  handleLevelPreviewSettingsSliderDragEnd();
  levelPreviewSettingsSliderState.value = 1;
  levelPreviewSettingsSliderState.suppressClickUntil = 0;
  levelPreviewSettingsSliderState.lastSoundPreviewAt = 0;
  levelPreviewSettingsSliderState.renderMetrics = null;
  if (!IS_RUNTIME_MODE) {
    levelPreviewSettingsCheckboxState.checked = true;
  }
  levelPreviewSettingsCheckboxState.renderRect = null;
}

function drawLevelPreviewSettingsGuiAssets(stageCtx, backgroundRender) {
  if (!stageCtx || !backgroundRender || backgroundRender.status !== "ready" || !backgroundRender.drawnImageRect) {
    levelPreviewSettingsSliderState.renderMetrics = null;
    levelPreviewSettingsCheckboxState.renderRect = null;
    return;
  }
  const fillEntry = getSettingsGuiAssetImageBySlot("sliderFill");
  const fillImage = fillEntry && fillEntry.image ? getLevelPreviewStageImage(fillEntry.image) : null;
  const fillNaturalWidth = fillImage ? Math.max(1, fillImage.naturalWidth || fillImage.width || 1) : 0;
  const fillNaturalHeight = fillImage ? Math.max(1, fillImage.naturalHeight || fillImage.height || 1) : 0;
  const trackCanonicalWidth = Math.max(
    1,
    fillNaturalWidth > 0 ? fillNaturalWidth : SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_WIDTH
  );
  const trackCanonicalHeight = Math.max(
    1,
    fillNaturalHeight > 0 ? fillNaturalHeight : SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_HEIGHT
  );
  const fullTrackCanonicalRect = {
    x: SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_X,
    y: SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_Y,
    width: trackCanonicalWidth,
    height: trackCanonicalHeight,
  };
  const sliderValue = getLevelPreviewSettingsSliderValue();
  const visibleTrackCanonicalRect = {
    x: fullTrackCanonicalRect.x,
    y: fullTrackCanonicalRect.y,
    width: trackCanonicalWidth * sliderValue,
    height: trackCanonicalHeight,
  };
  const trackCanvasRect = mapSettingsPreviewCanonicalRectToCanvasRect(fullTrackCanonicalRect, backgroundRender.drawnImageRect);
  if (fillImage && fillNaturalWidth > 0 && fillNaturalHeight > 0) {
    const fillCanvasRect = mapSettingsPreviewCanonicalRectToCanvasRect(
      visibleTrackCanonicalRect,
      backgroundRender.drawnImageRect
    );
    if (
      fillCanvasRect &&
      fillCanvasRect.width > 0 &&
      fillCanvasRect.height > 0 &&
      trackCanvasRect &&
      trackCanvasRect.width > 0 &&
      trackCanvasRect.height > 0 &&
      sliderValue > 0
    ) {
      stageCtx.save();
      stageCtx.beginPath();
      stageCtx.rect(fillCanvasRect.x, fillCanvasRect.y, fillCanvasRect.width, fillCanvasRect.height);
      stageCtx.clip();
      drawLevelPreviewImageAtRect(stageCtx, fillImage, trackCanvasRect, {
        highQualityResample: true,
        colorTune: false,
        sharpen: true,
        pixelAlign: true,
      });
      stageCtx.restore();
    }
  }

  const handleEntry = getSettingsGuiAssetImageBySlot("sliderHandle");
  const handleImage = handleEntry && handleEntry.image ? getLevelPreviewStageImage(handleEntry.image) : null;
  const handleNaturalWidth = Math.max(
    1,
    handleImage
      ? Math.max(1, handleImage.naturalWidth || handleImage.width || 1)
      : SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_WIDTH
  );
  const handleNaturalHeight = Math.max(
    1,
    handleImage
      ? Math.max(1, handleImage.naturalHeight || handleImage.height || 1)
      : SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_HEIGHT
  );
  const handleCenterCanonicalX = SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_X + trackCanonicalWidth * sliderValue;
  const handleCanonicalRect = {
    x: handleCenterCanonicalX - handleNaturalWidth / 2,
    y: SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_Y + (trackCanonicalHeight - handleNaturalHeight) / 2,
    width: handleNaturalWidth,
    height: handleNaturalHeight,
  };
  const handleCanvasRect = mapSettingsPreviewCanonicalRectToCanvasRect(handleCanonicalRect, backgroundRender.drawnImageRect);
  if (
    !trackCanvasRect ||
    trackCanvasRect.width <= 0 ||
    trackCanvasRect.height <= 0 ||
    !handleCanvasRect ||
    handleCanvasRect.width <= 0 ||
    handleCanvasRect.height <= 0
  ) {
    levelPreviewSettingsSliderState.renderMetrics = null;
    return;
  }
  levelPreviewSettingsSliderState.renderMetrics = {
    trackRect: trackCanvasRect,
    handleRect: handleCanvasRect,
  };
  const sliderHitRect = {
    x: Math.min(trackCanvasRect.x, handleCanvasRect.x),
    y: Math.min(trackCanvasRect.y, handleCanvasRect.y),
    width: Math.max(trackCanvasRect.x + trackCanvasRect.width, handleCanvasRect.x + handleCanvasRect.width) -
      Math.min(trackCanvasRect.x, handleCanvasRect.x),
    height: Math.max(trackCanvasRect.y + trackCanvasRect.height, handleCanvasRect.y + handleCanvasRect.height) -
      Math.min(trackCanvasRect.y, handleCanvasRect.y),
  };
  addLevelPreviewStageRectHitRegion("settings-slider-track", sliderHitRect);
  addLevelPreviewStageRectHitRegion("settings-slider-handle", handleCanvasRect);
  if (handleImage) {
    drawLevelPreviewImageAtRect(stageCtx, handleImage, handleCanvasRect, {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
      pixelAlign: true,
    });
  } else {
    stageCtx.save();
    stageCtx.fillStyle = "rgba(239, 245, 252, 0.95)";
    stageCtx.strokeStyle = "rgba(22, 32, 41, 0.8)";
    stageCtx.lineWidth = Math.max(1, Math.min(handleCanvasRect.width, handleCanvasRect.height) * 0.08);
    stageCtx.beginPath();
    stageCtx.ellipse(
      handleCanvasRect.x + handleCanvasRect.width / 2,
      handleCanvasRect.y + handleCanvasRect.height / 2,
      handleCanvasRect.width / 2,
      handleCanvasRect.height / 2,
      0,
      0,
      Math.PI * 2
    );
    stageCtx.fill();
    stageCtx.stroke();
    stageCtx.restore();
  }

  const exitToDesktopCanonicalRect = {
    x: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_X,
    y: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_Y,
    width: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_WIDTH,
    height: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_HEIGHT,
  };
  const exitToDesktopCanvasRect = mapSettingsPreviewCanonicalRectToCanvasRect(
    exitToDesktopCanonicalRect,
    backgroundRender.drawnImageRect
  );
  if (exitToDesktopCanvasRect && exitToDesktopCanvasRect.width > 0 && exitToDesktopCanvasRect.height > 0) {
    addLevelPreviewStageRectHitRegion("settings-exit-to-desktop", exitToDesktopCanvasRect);
  }

  const checkmarkEntry = getSettingsGuiAssetImageBySlot("checkmark");
  const checkmarkImage = checkmarkEntry && checkmarkEntry.image ? getLevelPreviewStageImage(checkmarkEntry.image) : null;
  const checkmarkCanonicalRect = {
    x: SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_CANONICAL_X,
    y: SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_CANONICAL_Y,
    width: Math.max(
      1,
      checkmarkImage
        ? Math.max(1, checkmarkImage.naturalWidth || checkmarkImage.width || 1)
        : SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_FALLBACK_CANONICAL_WIDTH
    ),
    height: Math.max(
      1,
      checkmarkImage
        ? Math.max(1, checkmarkImage.naturalHeight || checkmarkImage.height || 1)
        : SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_FALLBACK_CANONICAL_HEIGHT
    ),
  };
  const checkmarkCanvasRect = mapSettingsPreviewCanonicalRectToCanvasRect(
    checkmarkCanonicalRect,
    backgroundRender.drawnImageRect
  );
  if (!checkmarkCanvasRect || checkmarkCanvasRect.width <= 0 || checkmarkCanvasRect.height <= 0) {
    levelPreviewSettingsCheckboxState.renderRect = null;
    return;
  }
  levelPreviewSettingsCheckboxState.renderRect = checkmarkCanvasRect;
  addLevelPreviewStageRectHitRegion("settings-fullscreen-checkbox", checkmarkCanvasRect);
  if (levelPreviewSettingsCheckboxState.checked) {
    if (checkmarkImage) {
      drawLevelPreviewImageAtRect(stageCtx, checkmarkImage, checkmarkCanvasRect, {
        highQualityResample: true,
        colorTune: false,
        sharpen: true,
        pixelAlign: true,
      });
    } else {
      stageCtx.save();
      stageCtx.strokeStyle = "#f5fbff";
      stageCtx.lineWidth = Math.max(1.5, Math.min(checkmarkCanvasRect.width, checkmarkCanvasRect.height) * 0.16);
      stageCtx.lineCap = "round";
      stageCtx.lineJoin = "round";
      stageCtx.beginPath();
      stageCtx.moveTo(
        checkmarkCanvasRect.x + checkmarkCanvasRect.width * 0.2,
        checkmarkCanvasRect.y + checkmarkCanvasRect.height * 0.56
      );
      stageCtx.lineTo(
        checkmarkCanvasRect.x + checkmarkCanvasRect.width * 0.42,
        checkmarkCanvasRect.y + checkmarkCanvasRect.height * 0.78
      );
      stageCtx.lineTo(
        checkmarkCanvasRect.x + checkmarkCanvasRect.width * 0.8,
        checkmarkCanvasRect.y + checkmarkCanvasRect.height * 0.24
      );
      stageCtx.stroke();
      stageCtx.restore();
    }
  }
}

function drawLevelPreviewStageSections(stageCtx, layout, options = {}) {
  if (!stageCtx || !layout) {
    return;
  }
  const interactive = options.interactive !== false;
  if (!interactive) {
    return;
  }
  const activeSection =
    typeof options.activeSection === "string" && options.activeSection.trim()
      ? options.activeSection.trim()
      : String(levelPreviewState.activeSection || "");
  const sectionsWithCustomTargetRects = getLevelPreviewInteractiveSectionIdsFromBackgroundTargetRects(
    options.backgroundTargetRects
  );
  const sections = Array.isArray(layout.sections) ? layout.sections : [];
  sections.forEach((section) => {
    if (!section || !section.rect) {
      return;
    }
    const sectionId = String(section.sectionId || "");
    if (!sectionId || sectionId === activeSection) {
      return;
    }
    if (sectionsWithCustomTargetRects.has(sectionId)) {
      return;
    }
    addLevelPreviewStageRectHitRegion("section-tab", section.rect, { sectionId });
  });
}

function getLevelPreviewHintsButtonFrameEntries() {
  return {
    idleEntry: getSettingsGuiAssetImageBySlot("hintsButtonIdle"),
    pressedEntry: getSettingsGuiAssetImageBySlot("hintsButtonPressed"),
  };
}

function getLevelPreviewHintsButtonRect(layout, options = {}) {
  if (!layout) {
    return null;
  }
  const canonicalWidthOverride = Number(options && options.canonicalWidth);
  const canonicalHeightOverride = Number(options && options.canonicalHeight);
  const canonicalWidth = Math.max(
    1,
    Number.isFinite(canonicalWidthOverride) ? canonicalWidthOverride : LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_WIDTH
  );
  const canonicalHeight = Math.max(
    1,
    Number.isFinite(canonicalHeightOverride) ? canonicalHeightOverride : LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_HEIGHT
  );
  const railRect = layout.railRect && typeof layout.railRect === "object" ? layout.railRect : null;
  const gameRect = {
    x: Number(railRect && railRect.x ? railRect.x : 0),
    y: Number(railRect && railRect.y ? railRect.y : 0),
    width: Math.max(1, Number(layout.width || (railRect && railRect.width) || 1)),
    height: Math.max(1, Number(layout.height || (railRect && railRect.height) || 1)),
  };
  const canonicalRect = {
    x: LEVEL_PREVIEW_GAME_NATIVE_WIDTH - canonicalWidth - LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_INSET_X,
    y: LEVEL_PREVIEW_GAME_NATIVE_HEIGHT - canonicalHeight - LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_INSET_Y,
    width: canonicalWidth,
    height: canonicalHeight,
  };
  const mappedRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, gameRect);
  if (mappedRect && mappedRect.width > 0 && mappedRect.height > 0) {
    return mappedRect;
  }
  const scale = Math.max(
    0.0001,
    Math.min(gameRect.width / LEVEL_PREVIEW_GAME_NATIVE_WIDTH, gameRect.height / LEVEL_PREVIEW_GAME_NATIVE_HEIGHT)
  );
  const width = Math.max(1, Math.round(canonicalWidth * scale));
  const height = Math.max(1, Math.round(canonicalHeight * scale));
  const insetX = Math.max(1, Math.round(LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_INSET_X * scale));
  const insetY = Math.max(1, Math.round(LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_INSET_Y * scale));
  return {
    x: clamp(gameRect.x + gameRect.width - width - insetX, gameRect.x, gameRect.x + gameRect.width - width),
    y: clamp(gameRect.y + gameRect.height - height - insetY, gameRect.y, gameRect.y + gameRect.height - height),
    width,
    height,
  };
}

function getLevelPreviewHintsButtonBitmapImage(options = {}) {
  const { idleEntry, pressedEntry } = getLevelPreviewHintsButtonFrameEntries();
  const preferPressed = Boolean(options && options.preferPressed);
  const preferredEntry = preferPressed ? pressedEntry : idleEntry;
  const fallbackEntry = preferPressed ? idleEntry : pressedEntry;
  const candidateSources = [
    ...getGuiImageFrameSourcesByProgressPreference(preferredEntry, 0),
    ...getGuiImageFrameSourcesByProgressPreference(fallbackEntry, 0),
  ];
  const seenSources = new Set();
  for (const source of candidateSources) {
    const normalizedSource = String(source || "").trim();
    if (!normalizedSource || seenSources.has(normalizedSource)) {
      continue;
    }
    seenSources.add(normalizedSource);
    const bitmapImage = getOrLoadAnswerSheetImageSource(normalizedSource);
    if (!bitmapImage) {
      getOrLoadAnswerSheetImageSource(normalizedSource, queueLevelPreviewStageCanvasRedraw);
    }
    if (bitmapImage && bitmapImage.naturalWidth > 0 && bitmapImage.naturalHeight > 0) {
      return bitmapImage;
    }
  }
  return null;
}

function drawLevelPreviewHintsButton(stageCtx, layout, options = {}) {
  if (!stageCtx || !layout) {
    return;
  }
  const level = options && Object.prototype.hasOwnProperty.call(options, "level")
    ? options.level
    : getLevelPreviewLevel();
  const hintImages = getLevelPreviewHintImages(level);
  if (!hintImages.length) {
    levelPreviewState.hintsButtonPressed = false;
    return;
  }
  const activeSection =
    typeof options.activeSection === "string" && options.activeSection.trim()
      ? options.activeSection.trim()
      : String(levelPreviewState.activeSection || "");
  if (activeSection !== "evidence" && activeSection !== "answers") {
    return;
  }
  const hintsBitmap = getLevelPreviewHintsButtonBitmapImage({
    preferPressed: Boolean(levelPreviewState.hintOverlayOpen || levelPreviewState.hintsButtonPressed),
  });
  const hintsRect = getLevelPreviewHintsButtonRect(layout, {
    canonicalWidth: hintsBitmap ? hintsBitmap.naturalWidth : LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_WIDTH,
    canonicalHeight: hintsBitmap ? hintsBitmap.naturalHeight : LEVEL_PREVIEW_HINTS_BUTTON_CANONICAL_HEIGHT,
  });
  if (!hintsRect || hintsRect.width <= 0 || hintsRect.height <= 0) {
    return;
  }
  addLevelPreviewStageRectHitRegion("hints-button", hintsRect);
  if (hintsBitmap) {
    drawLevelPreviewImageAtRect(stageCtx, hintsBitmap, hintsRect, {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
      pixelAlign: true,
    });
    return;
  }
  stageCtx.save();
  stageCtx.fillStyle = "rgba(12, 16, 20, 0.9)";
  stageCtx.strokeStyle = "rgba(223, 232, 238, 0.94)";
  stageCtx.lineWidth = 1.6;
  stageCtx.shadowColor = "rgba(0, 0, 0, 0.45)";
  stageCtx.shadowBlur = 6;
  stageCtx.shadowOffsetX = 0;
  stageCtx.shadowOffsetY = 1;
  stageCtx.fillRect(hintsRect.x, hintsRect.y, hintsRect.width, hintsRect.height);
  stageCtx.strokeRect(hintsRect.x, hintsRect.y, hintsRect.width, hintsRect.height);
  stageCtx.shadowColor = "rgba(0, 0, 0, 0)";
  stageCtx.shadowBlur = 0;
  stageCtx.shadowOffsetX = 0;
  stageCtx.shadowOffsetY = 0;
  stageCtx.font = `${Math.max(14, Math.round(hintsRect.height * 0.18))}px VT323`;
  stageCtx.textAlign = "center";
  stageCtx.textBaseline = "middle";
  stageCtx.fillStyle = "#f4fbff";
  stageCtx.fillText("Hints", hintsRect.x + hintsRect.width / 2, hintsRect.y + hintsRect.height / 2 + 0.5);
  stageCtx.restore();
}

function getLevelPreviewNewHintButtonBitmapImage(options = {}) {
  const idleEntry = getSettingsGuiAssetImageBySlot("checkAnswersFillIdleFrames");
  const pressedEntry = getSettingsGuiAssetImageBySlot("checkAnswersFillPressedFrames");
  const preferPressed = Boolean(options && options.preferPressed);
  const progress = clamp(Number(options && options.progress) || 0, 0, 1);
  const preferredEntry = preferPressed ? pressedEntry : idleEntry;
  const fallbackEntry = preferPressed ? idleEntry : pressedEntry;
  const preferredProgressSource = getGuiImageFrameSourceAtProgress(preferredEntry, progress);
  const fallbackProgressSource = getGuiImageFrameSourceAtProgress(fallbackEntry, progress);
  const candidateSources = [
    preferredProgressSource,
    ...getGuiImageFrameSourcesByProgressPreference(preferredEntry, progress),
    fallbackProgressSource,
    ...getGuiImageFrameSourcesByProgressPreference(fallbackEntry, progress),
  ];
  const seenSources = new Set();
  for (const source of candidateSources) {
    const normalizedSource = String(source || "").trim();
    if (!normalizedSource || seenSources.has(normalizedSource)) {
      continue;
    }
    seenSources.add(normalizedSource);
    const bitmapImage = getOrLoadAnswerSheetImageSource(normalizedSource);
    if (!bitmapImage) {
      getOrLoadAnswerSheetImageSource(normalizedSource, queueLevelPreviewStageCanvasRedraw);
    }
    if (bitmapImage && bitmapImage.naturalWidth > 0 && bitmapImage.naturalHeight > 0) {
      return bitmapImage;
    }
  }
  return null;
}

function drawLevelPreviewHintOverlay(stageCtx, layout, level = getLevelPreviewLevel()) {
  if (!stageCtx || !layout || !levelPreviewState.hintOverlayOpen) {
    return;
  }
  let hintImages = getLevelPreviewHintImages(level);
  if (!hintImages.length) {
    closeLevelPreviewHintOverlay({ resetIndex: true });
    return;
  }
  let hintImageIndex = getLevelPreviewHintImageIndex(hintImages);
  levelPreviewState.hintImageIndex = hintImageIndex;
  let hasUnlockedHint = hintImageIndex >= 0;
  let activeHintImage = hasUnlockedHint ? hintImages[hintImageIndex] || null : null;
  if (hasUnlockedHint && (!activeHintImage || !activeHintImage.image)) {
    closeLevelPreviewHintOverlay({ resetIndex: true });
    return;
  }

  const railRect = layout.railRect && typeof layout.railRect === "object" ? layout.railRect : null;
  const gameRect = {
    x: Number(railRect && railRect.x ? railRect.x : 0),
    y: Number(railRect && railRect.y ? railRect.y : 0),
    width: Math.max(1, Number(layout.width || (railRect && railRect.width) || 1)),
    height: Math.max(1, Number(layout.height || (railRect && railRect.height) || 1)),
  };
  drawLevelPreviewQuitWindowBackdrop(stageCtx, gameRect);
  addLevelPreviewStageRectHitRegion("hint-overlay-backdrop", gameRect);

  let canAdvanceHint = hasUnlockedHint ? hintImageIndex < hintImages.length - 1 : hintImages.length > 0;
  let buttonProgress = canAdvanceHint ? getLevelPreviewHintNextButtonVisualProgress() : 0;
  if (!canAdvanceHint) {
    stopLevelPreviewHintNextButtonHold();
    stopLevelPreviewHintNextButtonReleaseReverse();
    levelPreviewState.hintNextButtonPressed = false;
    buttonProgress = 0;
  }
  if (levelPreviewState.hintNextHoldActive && buttonProgress >= 1) {
    if (canAdvanceHint) {
      const advanced = showNextLevelPreviewHintImage(level);
      stopLevelPreviewHintNextButtonHold();
      stopLevelPreviewHintNextButtonReleaseReverse();
      levelPreviewState.hintNextButtonPressed = false;
      buttonProgress = 0;
      if (advanced) {
        hintImages = getLevelPreviewHintImages(level);
        hintImageIndex = getLevelPreviewHintImageIndex(hintImages);
        levelPreviewState.hintImageIndex = hintImageIndex;
        hasUnlockedHint = hintImageIndex >= 0;
        activeHintImage = hasUnlockedHint ? hintImages[hintImageIndex] || null : null;
        if (hasUnlockedHint && (!activeHintImage || !activeHintImage.image)) {
          closeLevelPreviewHintOverlay({ resetIndex: true });
          return;
        }
        canAdvanceHint = hasUnlockedHint ? hintImageIndex < hintImages.length - 1 : hintImages.length > 0;
        if (!canAdvanceHint) {
          stopLevelPreviewHintNextButtonHold();
          stopLevelPreviewHintNextButtonReleaseReverse();
        }
        queueLevelPreviewStageCanvasRedraw();
      }
    } else {
      stopLevelPreviewHintNextButtonHold();
      stopLevelPreviewHintNextButtonReleaseReverse();
      levelPreviewState.hintNextButtonPressed = false;
      buttonProgress = 0;
    }
  }

  let hintCanonicalRect = null;
  stageCtx.save();
  if (activeHintImage && activeHintImage.image) {
    const hintBitmap = getOrLoadAnswerSheetImageSource(activeHintImage.image, queueLevelPreviewStageCanvasRedraw);
    if (!hintBitmap || hintBitmap.naturalWidth <= 0 || hintBitmap.naturalHeight <= 0) {
      stageCtx.restore();
      return;
    }
    const hintCanonicalWidth = Math.max(1, Number(hintBitmap.naturalWidth || hintBitmap.width || 1));
    const hintCanonicalHeight = Math.max(1, Number(hintBitmap.naturalHeight || hintBitmap.height || 1));
    hintCanonicalRect = {
      x: clamp(
        (LEVEL_PREVIEW_GAME_NATIVE_WIDTH - hintCanonicalWidth) / 2,
        0,
        Math.max(0, LEVEL_PREVIEW_GAME_NATIVE_WIDTH - hintCanonicalWidth)
      ),
      y: clamp(
        (LEVEL_PREVIEW_GAME_NATIVE_HEIGHT - hintCanonicalHeight) / 2,
        0,
        Math.max(0, LEVEL_PREVIEW_GAME_NATIVE_HEIGHT - hintCanonicalHeight)
      ),
      width: hintCanonicalWidth,
      height: hintCanonicalHeight,
    };
    const drawnHintRect = mapLevelPreviewCanonicalRectToCanvasRect(hintCanonicalRect, gameRect);
    if (!drawnHintRect || drawnHintRect.width <= 0 || drawnHintRect.height <= 0) {
      stageCtx.restore();
      return;
    }

    drawLevelPreviewImageAtRect(stageCtx, hintBitmap, drawnHintRect, {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
      pixelAlign: true,
    });
    addLevelPreviewStageRectHitRegion("hint-overlay-image", drawnHintRect);

    const closeButtonCanonicalDimensions = getLevelPreviewCloseButtonCanonicalDimensions();
    const closeButtonFallbackSize = clamp(
      Math.round(Math.min(drawnHintRect.width, drawnHintRect.height) * 0.06),
      24,
      54
    );
    const closeRect = getLevelPreviewCloseButtonRect(drawnHintRect, {
      canonicalAnchorRect: hintCanonicalRect,
      gameRect,
      canonicalWidth: closeButtonCanonicalDimensions.width,
      canonicalHeight: closeButtonCanonicalDimensions.height,
      fallbackWidthPx: closeButtonFallbackSize,
      fallbackHeightPx: closeButtonFallbackSize,
    });
    if (closeRect && closeRect.width > 0 && closeRect.height > 0) {
      stageCtx.save();
      drawLevelPreviewCanvasCloseButton(stageCtx, closeRect);
      stageCtx.restore();
      addLevelPreviewStageRectHitRegion("hint-overlay-close", closeRect);
    }
  }

  if (canAdvanceHint) {
    const nextHintBitmap = getLevelPreviewNewHintButtonBitmapImage({
      preferPressed: Boolean(levelPreviewState.hintNextButtonPressed),
      progress: buttonProgress,
    });
    const nextButtonCanonicalWidth = Math.max(
      1,
      nextHintBitmap && nextHintBitmap.naturalWidth > 0
        ? Number(nextHintBitmap.naturalWidth || nextHintBitmap.width || 1)
        : ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_WIDTH
    );
    const nextButtonCanonicalHeight = Math.max(
      1,
      nextHintBitmap && nextHintBitmap.naturalHeight > 0
        ? Number(nextHintBitmap.naturalHeight || nextHintBitmap.height || 1)
        : ANSWER_SHEET_RESULTS_BUTTON_CANONICAL_HEIGHT
    );
    const nextButtonCanonicalRect =
      hintCanonicalRect && activeHintImage
        ? {
            x: hintCanonicalRect.x + hintCanonicalRect.width - nextButtonCanonicalWidth * 0.5,
            y: hintCanonicalRect.y + hintCanonicalRect.height - nextButtonCanonicalHeight * 0.5,
            width: nextButtonCanonicalWidth,
            height: nextButtonCanonicalHeight,
          }
        : {
            x: (LEVEL_PREVIEW_GAME_NATIVE_WIDTH - nextButtonCanonicalWidth) / 2,
            y: (LEVEL_PREVIEW_GAME_NATIVE_HEIGHT - nextButtonCanonicalHeight) / 2,
            width: nextButtonCanonicalWidth,
            height: nextButtonCanonicalHeight,
          };
    const nextButtonRect = mapLevelPreviewCanonicalRectToCanvasRect(nextButtonCanonicalRect, gameRect);
    if (nextButtonRect && nextButtonRect.width > 0 && nextButtonRect.height > 0) {
      addLevelPreviewStageRectHitRegion("hint-next-button", nextButtonRect, {
        canAdvanceHint: true,
      });

      stageCtx.save();
      if (nextHintBitmap && nextHintBitmap.naturalWidth > 0 && nextHintBitmap.naturalHeight > 0) {
        drawLevelPreviewImageAtRect(stageCtx, nextHintBitmap, nextButtonRect, {
          highQualityResample: true,
          colorTune: false,
          sharpen: true,
          pixelAlign: true,
        });
      } else {
        stageCtx.fillStyle = "rgba(12, 16, 20, 0.82)";
        stageCtx.fillRect(nextButtonRect.x, nextButtonRect.y, nextButtonRect.width, nextButtonRect.height);
        if (buttonProgress > 0) {
          stageCtx.fillStyle = "rgba(105, 255, 215, 0.42)";
          stageCtx.fillRect(
            nextButtonRect.x,
            nextButtonRect.y,
            nextButtonRect.width * clamp(buttonProgress, 0, 1),
            nextButtonRect.height
          );
        }
        stageCtx.font = `${Math.max(14, Math.round(nextButtonRect.height * 0.19))}px VT323`;
        stageCtx.textAlign = "center";
        stageCtx.textBaseline = "middle";
        stageCtx.fillStyle = "#f4fbff";
        stageCtx.fillText(
          hasUnlockedHint ? "New Hint" : "Get Hint",
          nextButtonRect.x + nextButtonRect.width / 2,
          nextButtonRect.y + nextButtonRect.height / 2 + 0.5
        );
      }
      stageCtx.restore();
    }
  }
  stageCtx.restore();
  if (
    canAdvanceHint &&
    (levelPreviewState.hintNextHoldActive || levelPreviewState.hintNextReleaseReverseActive)
  ) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function getPixelAlignedCanvasRect(rect) {
  if (!rect) {
    return null;
  }
  return {
    x: Math.round(Number(rect.x) || 0),
    y: Math.round(Number(rect.y) || 0),
    width: Math.max(1, Math.round(Number(rect.width) || 1)),
    height: Math.max(1, Math.round(Number(rect.height) || 1)),
  };
}

function getLevelPreviewFrontFlowImageId(image) {
  if (!image || typeof image !== "object") {
    return 0;
  }
  const existingId = levelPreviewFrontFlowImageIds.get(image);
  if (existingId) {
    return existingId;
  }
  const nextId = levelPreviewFrontFlowNextImageId;
  levelPreviewFrontFlowNextImageId += 1;
  levelPreviewFrontFlowImageIds.set(image, nextId);
  return nextId;
}

function isLevelPreviewMutableBitmapSource(source) {
  if (!source || typeof source !== "object") {
    return false;
  }
  if (typeof HTMLCanvasElement !== "undefined" && source instanceof HTMLCanvasElement) {
    return true;
  }
  if (typeof OffscreenCanvas !== "undefined" && source instanceof OffscreenCanvas) {
    return true;
  }
  if (typeof HTMLVideoElement !== "undefined" && source instanceof HTMLVideoElement) {
    return true;
  }
  return false;
}

function applyLevelPreviewFrontFlowColorGrade(canvas) {
  if (!LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_ENABLED) {
    return;
  }
  if (!canvas || !Number.isFinite(Number(canvas.width)) || !Number.isFinite(Number(canvas.height))) {
    return;
  }
  const width = Math.max(1, Math.round(Number(canvas.width) || 1));
  const height = Math.max(1, Math.round(Number(canvas.height) || 1));
  const gradeCtx = canvas.getContext("2d", { willReadFrequently: true });
  if (!gradeCtx) {
    return;
  }
  let imageData = null;
  try {
    imageData = gradeCtx.getImageData(0, 0, width, height);
  } catch (_error) {
    return;
  }
  if (!imageData || !imageData.data) {
    return;
  }
  const data = imageData.data;
  const blackPoint = clamp(Number(LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_BLACK_POINT) || 0, 0, 0.2);
  const gamma = Math.max(0.5, Number(LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_GAMMA) || 1);
  const saturation = Math.max(0, Number(LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_SATURATION) || 1);
  const contrast = Math.max(0, Number(LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_CONTRAST) || 1);
  const gain = Math.max(0, Number(LEVEL_PREVIEW_FRONT_FLOW_COLOR_GRADE_GAIN) || 1);
  const rangeDenominator = Math.max(0.0001, 1 - blackPoint);
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (!alpha) {
      continue;
    }
    let r = data[i] / 255;
    let g = data[i + 1] / 255;
    let b = data[i + 2] / 255;

    // Recover washed-out blacks before other grading operations.
    r = clamp((r - blackPoint) / rangeDenominator, 0, 1);
    g = clamp((g - blackPoint) / rangeDenominator, 0, 1);
    b = clamp((b - blackPoint) / rangeDenominator, 0, 1);

    r = Math.pow(r, gamma);
    g = Math.pow(g, gamma);
    b = Math.pow(b, gamma);

    const luma = r * 0.2126 + g * 0.7152 + b * 0.0722;
    r = luma + (r - luma) * saturation;
    g = luma + (g - luma) * saturation;
    b = luma + (b - luma) * saturation;

    r = (r - 0.5) * contrast + 0.5;
    g = (g - 0.5) * contrast + 0.5;
    b = (b - 0.5) * contrast + 0.5;

    r = clamp(r * gain, 0, 1);
    g = clamp(g * gain, 0, 1);
    b = clamp(b * gain, 0, 1);

    data[i] = Math.round(r * 255);
    data[i + 1] = Math.round(g * 255);
    data[i + 2] = Math.round(b * 255);
  }
  gradeCtx.putImageData(imageData, 0, 0);
}

function applyLevelPreviewFrontFlowSharpen(canvas, amount = LEVEL_PREVIEW_FRONT_FLOW_SHARPEN_AMOUNT) {
  if (!canvas || !Number.isFinite(Number(canvas.width)) || !Number.isFinite(Number(canvas.height))) {
    return;
  }
  const width = Math.max(1, Math.round(Number(canvas.width) || 1));
  const height = Math.max(1, Math.round(Number(canvas.height) || 1));
  if (width < 3 || height < 3) {
    return;
  }
  const sharpenAmount = clamp(Number(amount) || 0, 0, 1.5);
  if (sharpenAmount <= 0) {
    return;
  }
  const sharpenCtx = canvas.getContext("2d", { willReadFrequently: true });
  if (!sharpenCtx) {
    return;
  }
  let imageData = null;
  try {
    imageData = sharpenCtx.getImageData(0, 0, width, height);
  } catch (_error) {
    return;
  }
  if (!imageData || !imageData.data) {
    return;
  }
  const source = imageData.data;
  const output = new Uint8ClampedArray(source);
  const rowStride = width * 4;
  for (let y = 1; y < height - 1; y += 1) {
    const rowOffset = y * rowStride;
    const rowAboveOffset = rowOffset - rowStride;
    const rowBelowOffset = rowOffset + rowStride;
    for (let x = 1; x < width - 1; x += 1) {
      const pixelOffset = rowOffset + x * 4;
      const pixelOffsetWest = pixelOffset - 4;
      const pixelOffsetEast = pixelOffset + 4;
      const pixelOffsetNorth = rowAboveOffset + x * 4;
      const pixelOffsetSouth = rowBelowOffset + x * 4;
      for (let channel = 0; channel < 3; channel += 1) {
        const center = source[pixelOffset + channel];
        const north = source[pixelOffsetNorth + channel];
        const south = source[pixelOffsetSouth + channel];
        const west = source[pixelOffsetWest + channel];
        const east = source[pixelOffsetEast + channel];
        const blurred = (north + south + west + east) * 0.25;
        output[pixelOffset + channel] = clamp(
          Math.round(center + (center - blurred) * sharpenAmount),
          0,
          255
        );
      }
      output[pixelOffset + 3] = source[pixelOffset + 3];
    }
  }
  imageData.data.set(output);
  sharpenCtx.putImageData(imageData, 0, 0);
}

function getLevelPreviewFrontFlowBitmap(image, targetWidthPx, targetHeightPx, options = {}) {
  if (!image) {
    return null;
  }
  const sourceWidthRaw = Number(image.naturalWidth || image.videoWidth || image.width || 0);
  const sourceHeightRaw = Number(image.naturalHeight || image.videoHeight || image.height || 0);
  if (!Number.isFinite(sourceWidthRaw) || !Number.isFinite(sourceHeightRaw) || sourceWidthRaw <= 0 || sourceHeightRaw <= 0) {
    return null;
  }
  const sourceWidth = Math.max(1, Math.round(sourceWidthRaw));
  const sourceHeight = Math.max(1, Math.round(sourceHeightRaw));
  const mutableSource = isLevelPreviewMutableBitmapSource(image);
  const targetWidth = Math.max(1, Math.round(Number(targetWidthPx) || 1));
  const targetHeight = Math.max(1, Math.round(Number(targetHeightPx) || 1));
  const applyColorTune =
    LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_ENABLED &&
    Boolean(options && options.colorTune !== false);
  const applySharpen =
    LEVEL_PREVIEW_FRONT_FLOW_SHARPEN_ENABLED &&
    Boolean(options && options.sharpen !== false);
  if (targetWidth === sourceWidth && targetHeight === sourceHeight && !applyColorTune && !applySharpen) {
    return image;
  }

  let cacheKey = "";
  if (!mutableSource) {
    const imageId = getLevelPreviewFrontFlowImageId(image);
    if (!imageId) {
      return image;
    }
    cacheKey =
      `${imageId}:${targetWidth}x${targetHeight}:` +
      `${applyColorTune ? "tone" : "raw"}:${applySharpen ? "sharp" : "soft"}`;
    if (levelPreviewFrontFlowBitmapCache.has(cacheKey)) {
      const cachedCanvas = levelPreviewFrontFlowBitmapCache.get(cacheKey);
      levelPreviewFrontFlowBitmapCache.delete(cacheKey);
      levelPreviewFrontFlowBitmapCache.set(cacheKey, cachedCanvas);
      return cachedCanvas;
    }
  }

  let workingSource = image;
  let workingWidth = sourceWidth;
  let workingHeight = sourceHeight;

  // Downscale in multiple passes to keep edges cleaner than one-shot minification.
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
  if (applyColorTune) {
    finalCtx.filter = `contrast(${LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_CONTRAST}) ` +
      `saturate(${LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_SATURATION}) ` +
      `brightness(${LEVEL_PREVIEW_FRONT_FLOW_COLOR_TUNE_BRIGHTNESS})`;
  }
  finalCtx.drawImage(workingSource, 0, 0, workingWidth, workingHeight, 0, 0, targetWidth, targetHeight);
  if (applyColorTune) {
    finalCtx.filter = "none";
  }
  if (applyColorTune) {
    applyLevelPreviewFrontFlowColorGrade(finalCanvas);
  }
  if (applySharpen) {
    applyLevelPreviewFrontFlowSharpen(finalCanvas);
  }

  if (!mutableSource && cacheKey) {
    levelPreviewFrontFlowBitmapCache.set(cacheKey, finalCanvas);
    while (levelPreviewFrontFlowBitmapCache.size > LEVEL_PREVIEW_FRONT_FLOW_BITMAP_CACHE_MAX) {
      const oldestKey = levelPreviewFrontFlowBitmapCache.keys().next().value;
      if (!oldestKey) {
        break;
      }
      levelPreviewFrontFlowBitmapCache.delete(oldestKey);
    }
  }
  return finalCanvas;
}

function drawLevelPreviewImageAtRect(stageCtx, image, rect, options = {}) {
  if (!stageCtx || !image || !rect) {
    return null;
  }
  const hasOptionsObject = Boolean(options && typeof options === "object");
  const useHighQualityResample = hasOptionsObject
    ? options.highQualityResample !== false
    : LEVEL_PREVIEW_IMAGE_RESAMPLE_DEFAULT;
  const applyColorTune = hasOptionsObject
    ? options.colorTune === true
    : LEVEL_PREVIEW_IMAGE_RESAMPLE_COLOR_TUNE_DEFAULT;
  const applySharpen = hasOptionsObject
    ? options.sharpen !== false
    : LEVEL_PREVIEW_IMAGE_RESAMPLE_SHARPEN_DEFAULT;
  const normalizedRect = {
    x: Number(rect.x) || 0,
    y: Number(rect.y) || 0,
    width: Math.max(1, Number(rect.width) || 1),
    height: Math.max(1, Number(rect.height) || 1),
  };
  const drawRect = options && options.pixelAlign ? getPixelAlignedCanvasRect(normalizedRect) : normalizedRect;
  let drawSource = image;
  if (useHighQualityResample) {
    const resampled = getLevelPreviewFrontFlowBitmap(image, drawRect.width, drawRect.height, {
      colorTune: applyColorTune,
      sharpen: applySharpen,
    });
    if (resampled) {
      drawSource = resampled;
    }
  }
  stageCtx.save();
  if (useHighQualityResample && drawSource !== image) {
    stageCtx.imageSmoothingEnabled = false;
  } else {
    stageCtx.imageSmoothingEnabled = true;
    stageCtx.imageSmoothingQuality = "high";
  }
  stageCtx.drawImage(drawSource, drawRect.x, drawRect.y, drawRect.width, drawRect.height);
  stageCtx.restore();
  return drawRect;
}

function drawLevelPreviewContainedImage(stageCtx, image, rect, options = {}) {
  if (!stageCtx || !image || !image.naturalWidth || !image.naturalHeight || !rect) {
    return null;
  }
  const matteColor =
    options && typeof options.matteColor === "string" ? options.matteColor.trim() : "";
  const fitModeRaw =
    options && typeof options.fitMode === "string" ? options.fitMode.trim().toLowerCase() : "contain";
  const fitMode = fitModeRaw === "cover" ? "cover" : "contain";
  const clipToRect = Boolean(options && options.clipToRect);
  const alignXRaw =
    options && typeof options.alignX === "string" ? options.alignX.trim().toLowerCase() : "center";
  const alignYRaw =
    options && typeof options.alignY === "string" ? options.alignY.trim().toLowerCase() : "center";
  const alignX = alignXRaw === "left" || alignXRaw === "right" ? alignXRaw : "center";
  const alignY = alignYRaw === "top" || alignYRaw === "bottom" ? alignYRaw : "center";
  if (matteColor) {
    stageCtx.save();
    stageCtx.fillStyle = matteColor;
    stageCtx.fillRect(rect.x, rect.y, rect.width, rect.height);
    stageCtx.restore();
  }
  const scale =
    fitMode === "cover"
      ? Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight)
      : Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
  const drawWidth = Math.max(1, image.naturalWidth * scale);
  const drawHeight = Math.max(1, image.naturalHeight * scale);
  const drawX =
    alignX === "left"
      ? rect.x
      : alignX === "right"
        ? rect.x + rect.width - drawWidth
        : rect.x + (rect.width - drawWidth) / 2;
  const drawY =
    alignY === "top"
      ? rect.y
      : alignY === "bottom"
        ? rect.y + rect.height - drawHeight
        : rect.y + (rect.height - drawHeight) / 2;
  const drawRect =
    options && options.pixelAlign
      ? getPixelAlignedCanvasRect({ x: drawX, y: drawY, width: drawWidth, height: drawHeight })
      : { x: drawX, y: drawY, width: drawWidth, height: drawHeight };
  if (clipToRect) {
    stageCtx.save();
    stageCtx.beginPath();
    stageCtx.rect(rect.x, rect.y, rect.width, rect.height);
    stageCtx.clip();
  }
  drawLevelPreviewImageAtRect(stageCtx, image, drawRect, {
    highQualityResample: options ? options.highQualityResample !== false : LEVEL_PREVIEW_IMAGE_RESAMPLE_DEFAULT,
    colorTune: options ? options.colorTune === true : LEVEL_PREVIEW_IMAGE_RESAMPLE_COLOR_TUNE_DEFAULT,
    sharpen: options ? options.sharpen !== false : LEVEL_PREVIEW_IMAGE_RESAMPLE_SHARPEN_DEFAULT,
  });
  if (clipToRect) {
    stageCtx.restore();
  }
  return drawRect;
}

function getLevelPreviewQuitWindowImageEntry(targetState = state) {
  return getSettingsGuiAssetImageBySlot(GUI_QUIT_WINDOW_SLOT_KEY, targetState);
}

function isPointInsideCanvasRect(point, rect) {
  if (
    !point ||
    !rect ||
    !Number.isFinite(Number(point.x)) ||
    !Number.isFinite(Number(point.y)) ||
    !Number.isFinite(Number(rect.x)) ||
    !Number.isFinite(Number(rect.y)) ||
    !Number.isFinite(Number(rect.width)) ||
    !Number.isFinite(Number(rect.height))
  ) {
    return false;
  }
  return (
    Number(point.x) >= Number(rect.x) &&
    Number(point.x) <= Number(rect.x) + Number(rect.width) &&
    Number(point.y) >= Number(rect.y) &&
    Number(point.y) <= Number(rect.y) + Number(rect.height)
  );
}

function getLevelPreviewQuitWindowRenderMetrics(gameRect, targetState = state) {
  if (!gameRect) {
    return null;
  }
  const quitWindowEntry = getLevelPreviewQuitWindowImageEntry(targetState);
  const quitWindowImage =
    quitWindowEntry && quitWindowEntry.image ? getLevelPreviewStageImage(quitWindowEntry.image) : null;
  if (!quitWindowImage || !(quitWindowImage.naturalWidth > 0) || !(quitWindowImage.naturalHeight > 0)) {
    return null;
  }

  // Draw at native file resolution in canonical game coordinates.
  const canonicalImageRect = {
    x: (LEVEL_PREVIEW_GAME_NATIVE_WIDTH - quitWindowImage.naturalWidth) / 2,
    y: (LEVEL_PREVIEW_GAME_NATIVE_HEIGHT - quitWindowImage.naturalHeight) / 2,
    width: quitWindowImage.naturalWidth,
    height: quitWindowImage.naturalHeight,
  };
  const imageRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalImageRect, gameRect);
  if (!imageRect || imageRect.width <= 0 || imageRect.height <= 0) {
    return null;
  }

  const mapLocalButtonRect = (buttonRect) =>
    mapLevelPreviewCanonicalRectToCanvasRect(
      {
        x: canonicalImageRect.x + buttonRect.x,
        y: canonicalImageRect.y + buttonRect.y,
        width: buttonRect.width,
        height: buttonRect.height,
      },
      gameRect
    );

  const yesRect = mapLocalButtonRect(LEVEL_PREVIEW_QUIT_WINDOW_YES_BUTTON_RECT);
  const noRect = mapLocalButtonRect(LEVEL_PREVIEW_QUIT_WINDOW_NO_BUTTON_RECT);
  return {
    image: quitWindowImage,
    imageRect,
    yesRect,
    noRect,
  };
}

function getLevelPreviewQuitWindowActionAtCanvasPoint(point) {
  if (!point || !elements.levelPreviewStageCanvas) {
    return "";
  }
  const stageCanvas = elements.levelPreviewStageCanvas;
  const canvasWidth = IS_RUNTIME_MODE
    ? Number(stageCanvas.width) || Number(stageCanvas.clientWidth) || 0
    : Number(stageCanvas.clientWidth) || 0;
  const canvasHeight = IS_RUNTIME_MODE
    ? Number(stageCanvas.height) || Number(stageCanvas.clientHeight) || 0
    : Number(stageCanvas.clientHeight) || 0;
  if (canvasWidth <= 0 || canvasHeight <= 0) {
    return "";
  }
  const gameRect = getLevelPreviewFittedGameRect(canvasWidth, canvasHeight);
  if (!gameRect) {
    return "";
  }
  const metrics = getLevelPreviewQuitWindowRenderMetrics(gameRect);
  if (!metrics) {
    return "";
  }
  if (isPointInsideCanvasRect(point, metrics.yesRect)) {
    return "yes";
  }
  if (isPointInsideCanvasRect(point, metrics.noRect)) {
    return "no";
  }
  return "";
}

function syncLevelPreviewQuitWindowHoverCursorFromOverlayPosition() {
  if (!levelPreviewState.quitWindowOpen) {
    return false;
  }
  const cursorX = Number(levelPreviewStageCursorOverlayState.x);
  const cursorY = Number(levelPreviewStageCursorOverlayState.y);
  const hasCursorPoint =
    Boolean(levelPreviewStageCursorOverlayState.visible) &&
    Number.isFinite(cursorX) &&
    Number.isFinite(cursorY);
  const quitAction = hasCursorPoint
    ? getLevelPreviewQuitWindowActionAtCanvasPoint({ x: cursorX, y: cursorY })
    : "";
  setLevelPreviewStageCursor(quitAction ? "pointer" : "default");
  return Boolean(quitAction);
}

function getLevelPreviewQuitWindowBackdropBuffer(width, height) {
  const safeWidth = Math.max(1, Math.round(Number(width) || 1));
  const safeHeight = Math.max(1, Math.round(Number(height) || 1));
  if (!levelPreviewQuitWindowBackdropCanvas) {
    levelPreviewQuitWindowBackdropCanvas = document.createElement("canvas");
  }
  if (
    levelPreviewQuitWindowBackdropCanvas.width !== safeWidth ||
    levelPreviewQuitWindowBackdropCanvas.height !== safeHeight
  ) {
    levelPreviewQuitWindowBackdropCanvas.width = safeWidth;
    levelPreviewQuitWindowBackdropCanvas.height = safeHeight;
  }
  if (!levelPreviewQuitWindowBackdropCtx) {
    levelPreviewQuitWindowBackdropCtx = levelPreviewQuitWindowBackdropCanvas.getContext("2d");
  }
  if (!levelPreviewQuitWindowBackdropCtx) {
    return null;
  }
  return {
    canvas: levelPreviewQuitWindowBackdropCanvas,
    ctx: levelPreviewQuitWindowBackdropCtx,
    width: safeWidth,
    height: safeHeight,
  };
}

function drawLevelPreviewQuitWindowBackdrop(stageCtx, gameRect) {
  if (!stageCtx || !gameRect) {
    return;
  }
  const drawX = Number(gameRect.x) || 0;
  const drawY = Number(gameRect.y) || 0;
  const drawWidth = Math.max(1, Math.round(Number(gameRect.width) || 1));
  const drawHeight = Math.max(1, Math.round(Number(gameRect.height) || 1));
  let blurApplied = false;
  const sourceCanvas = stageCtx.canvas;
  if (sourceCanvas && typeof stageCtx.filter === "string") {
    const transform = typeof stageCtx.getTransform === "function" ? stageCtx.getTransform() : null;
    const transformScaleX =
      transform && Number.isFinite(transform.a) && transform.a !== 0 ? Math.abs(transform.a) : 0;
    const transformScaleY =
      transform && Number.isFinite(transform.d) && transform.d !== 0 ? Math.abs(transform.d) : 0;
    const fallbackScaleX =
      sourceCanvas && sourceCanvas.clientWidth > 0 ? sourceCanvas.width / sourceCanvas.clientWidth : 1;
    const fallbackScaleY =
      sourceCanvas && sourceCanvas.clientHeight > 0 ? sourceCanvas.height / sourceCanvas.clientHeight : 1;
    const sourceScaleX = transformScaleX > 0 ? transformScaleX : Math.max(0.0001, Number(fallbackScaleX) || 1);
    const sourceScaleY = transformScaleY > 0 ? transformScaleY : Math.max(0.0001, Number(fallbackScaleY) || 1);
    const sourceX = Math.round(drawX * sourceScaleX);
    const sourceY = Math.round(drawY * sourceScaleY);
    const sourceWidth = Math.max(1, Math.round(drawWidth * sourceScaleX));
    const sourceHeight = Math.max(1, Math.round(drawHeight * sourceScaleY));
    const buffer = getLevelPreviewQuitWindowBackdropBuffer(sourceWidth, sourceHeight);
    if (buffer) {
      try {
        buffer.ctx.clearRect(0, 0, buffer.width, buffer.height);
        buffer.ctx.drawImage(
          sourceCanvas,
          sourceX,
          sourceY,
          sourceWidth,
          sourceHeight,
          0,
          0,
          buffer.width,
          buffer.height
        );
        stageCtx.save();
        stageCtx.filter = `blur(${LEVEL_PREVIEW_QUIT_WINDOW_BACKDROP_BLUR_PX}px)`;
        stageCtx.drawImage(
          buffer.canvas,
          0,
          0,
          buffer.width,
          buffer.height,
          drawX,
          drawY,
          drawWidth,
          drawHeight
        );
        stageCtx.restore();
        blurApplied = true;
      } catch (error) {
        blurApplied = false;
      }
    }
  }
  stageCtx.save();
  stageCtx.fillStyle = blurApplied
    ? `rgba(0, 0, 0, ${LEVEL_PREVIEW_QUIT_WINDOW_BACKDROP_DARKEN_ALPHA})`
    : "rgba(0, 0, 0, 0.5)";
  stageCtx.fillRect(drawX, drawY, drawWidth, drawHeight);
  stageCtx.restore();
}

function drawLevelPreviewQuitWindowOverlay(stageCtx, gameRect) {
  if (!stageCtx || !gameRect || !levelPreviewState.quitWindowOpen) {
    return;
  }
  const metrics = getLevelPreviewQuitWindowRenderMetrics(gameRect);
  if (!metrics) {
    return;
  }
  drawLevelPreviewQuitWindowBackdrop(stageCtx, gameRect);
  drawLevelPreviewImageAtRect(
    stageCtx,
    metrics.image,
    {
      x: Number(metrics.imageRect.x || 0),
      y: Number(metrics.imageRect.y || 0),
      width: Math.max(1, Number(metrics.imageRect.width || 1)),
      height: Math.max(1, Number(metrics.imageRect.height || 1)),
    },
    {
      highQualityResample: true,
      colorTune: false,
      sharpen: true,
      pixelAlign: true,
    }
  );
  syncLevelPreviewQuitWindowHoverCursorFromOverlayPosition();
}

function getLevelPreviewCloseButtonRect(anchorRect, options = {}) {
  if (!anchorRect) {
    return null;
  }
  const canonicalAnchorRect =
    options && options.canonicalAnchorRect && typeof options.canonicalAnchorRect === "object"
      ? options.canonicalAnchorRect
      : null;
  const gameRect = options && options.gameRect ? options.gameRect : null;
  const canonicalWidthRaw = Number(options && options.canonicalWidth);
  const canonicalHeightRaw = Number(options && options.canonicalHeight);
  const canonicalWidth = Math.max(
    1,
    Number.isFinite(canonicalWidthRaw) ? canonicalWidthRaw : LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_SIZE
  );
  const canonicalHeight = Math.max(
    1,
    Number.isFinite(canonicalHeightRaw) ? canonicalHeightRaw : canonicalWidth
  );
  if (canonicalAnchorRect && gameRect) {
    const canonicalRect = {
      x:
        Number(canonicalAnchorRect.x || 0) +
        Math.max(1, Number(canonicalAnchorRect.width) || 1) -
        canonicalWidth -
        LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_X,
      y: Number(canonicalAnchorRect.y || 0) + LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_Y,
      width: canonicalWidth,
      height: canonicalHeight,
    };
    const mappedRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, gameRect);
    if (mappedRect && mappedRect.width > 0 && mappedRect.height > 0) {
      return mappedRect;
    }
  }

  const fallbackWidthRaw = Number(options && options.fallbackWidthPx);
  const fallbackHeightRaw = Number(options && options.fallbackHeightPx);
  const fallbackInsetXRaw = Number(options && options.fallbackInsetX);
  const fallbackInsetYRaw = Number(options && options.fallbackInsetY);
  const safeWidth = Math.max(
    1,
    Number.isFinite(fallbackWidthRaw) ? fallbackWidthRaw : canonicalWidth
  );
  const safeHeight = Math.max(
    1,
    Number.isFinite(fallbackHeightRaw) ? fallbackHeightRaw : canonicalHeight
  );
  const insetX = Number.isFinite(fallbackInsetXRaw) ? fallbackInsetXRaw : LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_X;
  const insetY = Number.isFinite(fallbackInsetYRaw) ? fallbackInsetYRaw : LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_Y;
  return {
    x: Number(anchorRect.x || 0) + Math.max(1, Number(anchorRect.width) || 1) - safeWidth - insetX,
    y: Number(anchorRect.y || 0) + insetY,
    width: safeWidth,
    height: safeHeight,
  };
}

function getLevelPreviewCloseButtonBitmapImage() {
  const closeButtonEntry = getSettingsGuiAssetImageBySlot("closeButton");
  return closeButtonEntry && closeButtonEntry.image ? getLevelPreviewStageImage(closeButtonEntry.image) : null;
}

function getLevelPreviewCloseButtonCanonicalDimensions() {
  const closeButtonImage = getLevelPreviewCloseButtonBitmapImage();
  if (closeButtonImage && closeButtonImage.naturalWidth > 0 && closeButtonImage.naturalHeight > 0) {
    return {
      width: closeButtonImage.naturalWidth,
      height: closeButtonImage.naturalHeight,
    };
  }
  return {
    width: LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_SIZE,
    height: LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_SIZE,
  };
}

function drawLevelPreviewCanvasCloseButton(stageCtx, rect) {
  const closeButtonImage = getLevelPreviewCloseButtonBitmapImage();
  if (closeButtonImage) {
    drawLevelPreviewContainedImage(stageCtx, closeButtonImage, rect, { clipToRect: true });
    return;
  }
  stageCtx.save();
  stageCtx.beginPath();
  stageCtx.fillStyle = "#b3261e";
  stageCtx.strokeStyle = "#ffffff";
  stageCtx.lineWidth = Math.max(2, rect.width * 0.06);
  stageCtx.arc(rect.x + rect.width / 2, rect.y + rect.height / 2, rect.width / 2, 0, Math.PI * 2);
  stageCtx.fill();
  stageCtx.stroke();
  stageCtx.font = `${Math.max(16, rect.width * 0.65)}px VT323`;
  stageCtx.textAlign = "center";
  stageCtx.textBaseline = "middle";
  stageCtx.fillStyle = "#ffffff";
  stageCtx.fillText("x", rect.x + rect.width / 2, rect.y + rect.height / 2 + 1);
  stageCtx.restore();
}

function getLevelPreviewStageImage(source) {
  const normalizedSource = String(source || "");
  if (!normalizedSource) {
    return null;
  }
  const readyImage = getOrLoadAnswerSheetImageSource(normalizedSource);
  if (readyImage && readyImage.naturalWidth) {
    return readyImage;
  }
  getOrLoadAnswerSheetImageSource(normalizedSource, () => {
    queueLevelPreviewStageCanvasRedraw();
  });
  return null;
}

function drawLevelPreviewEvidenceGrid(stageCtx, contentRect, evidenceEntries, gameRect = null) {
  const canonicalPanelRect = {
    x: EVIDENCE_PREVIEW_MEDIA_CANONICAL_X,
    y: EVIDENCE_PREVIEW_MEDIA_CANONICAL_Y,
    width: EVIDENCE_PREVIEW_MEDIA_CANONICAL_WIDTH,
    height: EVIDENCE_PREVIEW_MEDIA_CANONICAL_HEIGHT,
  };
  const mappedCanonicalPanelRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalPanelRect, gameRect);
  const hasMappedCanonicalPanelRect =
    mappedCanonicalPanelRect &&
    mappedCanonicalPanelRect.width > 1 &&
    mappedCanonicalPanelRect.height > 1;
  const outerPadding = clamp(Math.min(contentRect.width, contentRect.height) * 0.02, 8, 24);
  const fallbackPanelRect = {
    x: contentRect.x + outerPadding,
    y: contentRect.y + outerPadding,
    width: Math.max(1, contentRect.width - outerPadding * 2),
    height: Math.max(1, contentRect.height - outerPadding * 2),
  };
  const panelRect = hasMappedCanonicalPanelRect ? mappedCanonicalPanelRect : fallbackPanelRect;
  const useCanonicalLayout = Boolean(hasMappedCanonicalPanelRect && gameRect);
  const layoutPanelRect = useCanonicalLayout ? canonicalPanelRect : panelRect;
  const mapLayoutRectToCanvas = (layoutRect) => {
    if (!layoutRect) {
      return null;
    }
    if (!useCanonicalLayout) {
      return layoutRect;
    }
    return mapLevelPreviewCanonicalRectToCanvasRect(layoutRect, gameRect);
  };

  if (!evidenceEntries.length) {
    drawLevelPreviewCanvasMessageInRect(stageCtx, contentRect, "No evidence photos in this level yet.");
    return;
  }

  const columns =
    evidenceEntries.length === 6
      ? LEVEL_PREVIEW_SIX_EVIDENCE_COLUMNS
      : evidenceEntries.length >= 5
        ? LEVEL_PREVIEW_EVIDENCE_COLUMNS
        : evidenceEntries.length === 2
          ? 1
          : evidenceEntries.length >= 3
            ? 2
            : 1;
  const useNinePhotoSpacing = columns === LEVEL_PREVIEW_EVIDENCE_COLUMNS && evidenceEntries.length <= 9;
  const rows = useNinePhotoSpacing ? 3 : Math.max(1, Math.ceil(evidenceEntries.length / columns));
  const gridPaddingX = useCanonicalLayout ? 0 : clamp(layoutPanelRect.width * 0.012, 4, 18);
  const gridPaddingY = useCanonicalLayout ? 0 : clamp(layoutPanelRect.height * 0.012, 4, 18);
  const gridRectLayout = {
    x: layoutPanelRect.x + gridPaddingX,
    y: layoutPanelRect.y + gridPaddingY,
    width: Math.max(1, layoutPanelRect.width - gridPaddingX * 2),
    height: Math.max(1, layoutPanelRect.height - gridPaddingY * 2),
  };
  const gapX = useCanonicalLayout ? Math.max(1, gridRectLayout.width * 0.008) : clamp(gridRectLayout.width * 0.008, 2, 14);
  const gapY = useCanonicalLayout ? Math.max(1, gridRectLayout.height * 0.008) : clamp(gridRectLayout.height * 0.008, 2, 14);
  const cellWidth = Math.max(useCanonicalLayout ? 1 : 24, (gridRectLayout.width - gapX * (columns - 1)) / columns);
  const cellHeight = Math.max(useCanonicalLayout ? 1 : 24, (gridRectLayout.height - gapY * (rows - 1)) / rows);

  evidenceEntries.forEach((entry, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    const cellX = gridRectLayout.x + col * (cellWidth + gapX);
    const cellY = gridRectLayout.y + row * (cellHeight + gapY);
    const label = String(entry.name || `Evidence ${index + 1}`);
    const image = getLevelPreviewStageImage(entry.sourceImage);
    const imageAspect =
      image && image.naturalWidth > 0 && image.naturalHeight > 0
        ? image.naturalWidth / image.naturalHeight
        : 16 / 9;
    const clampedAspect = clamp(imageAspect, 0.8, 2.4);
    const baseInset = useCanonicalLayout ? 1 : clamp(Math.min(cellWidth, cellHeight) * 0.012, 1, 4);
    const sideBorder = useCanonicalLayout ? Math.max(1, cellHeight * 0.018) : clamp(cellHeight * 0.018, 6, 12);
    const topBorder = sideBorder;
    const nameHeight = useCanonicalLayout ? Math.max(1, cellHeight * 0.11) : clamp(cellHeight * 0.11, 24, 42);
    const preferredImageDrawHeight = Math.max(1, cellHeight - topBorder - nameHeight - baseInset);
    const maxImageDrawWidth = Math.max(1, cellWidth - sideBorder * 2);
    let imageDrawWidth = preferredImageDrawHeight * clampedAspect;
    let imageDrawHeight = preferredImageDrawHeight;
    if (imageDrawWidth > maxImageDrawWidth) {
      imageDrawWidth = maxImageDrawWidth;
      imageDrawHeight = Math.max(1, imageDrawWidth / clampedAspect);
    }
    const targetButtonWidth = Math.max(1, imageDrawWidth + sideBorder * 2);
    const targetButtonHeight = Math.max(1, imageDrawHeight + topBorder + nameHeight + baseInset);
    const buttonX = cellX + (cellWidth - targetButtonWidth) / 2;
    const buttonY = cellY + (cellHeight - targetButtonHeight) / 2;
    const nameSize = Math.max(9, nameHeight * 0.78);
    const nameLift = Math.max(0, nameHeight * 0.08);
    const imageRectLayout = {
      x: buttonX + sideBorder,
      y: buttonY + topBorder,
      width: Math.max(1, imageDrawWidth),
      height: imageDrawHeight,
    };
    const buttonRectLayout = {
      x: buttonX,
      y: buttonY,
      width: targetButtonWidth,
      height: targetButtonHeight,
    };
    const labelRectLayout = {
      x: buttonRectLayout.x,
      y: buttonRectLayout.y + buttonRectLayout.height - nameHeight,
      width: buttonRectLayout.width,
      height: nameHeight,
    };
    const imageRect = mapLayoutRectToCanvas(imageRectLayout);
    const buttonRect = mapLayoutRectToCanvas(buttonRectLayout);
    const labelRect = mapLayoutRectToCanvas(labelRectLayout);
    const isActive = entry.id === levelPreviewState.evidenceId;
    const isHovered = entry.id === levelPreviewStageHoveredThumbEvidenceId;
    const hoverScale = isHovered ? LEVEL_PREVIEW_EVIDENCE_THUMB_HOVER_SCALE : 1;
    let interactiveButtonRect = buttonRect;

    stageCtx.save();
    if (buttonRect && hoverScale !== 1) {
      const centerX = buttonRect.x + buttonRect.width / 2;
      const centerY = buttonRect.y + buttonRect.height / 2;
      const scaledWidth = Math.max(1, buttonRect.width * hoverScale);
      const scaledHeight = Math.max(1, buttonRect.height * hoverScale);
      interactiveButtonRect = {
        x: centerX - scaledWidth / 2,
        y: centerY - scaledHeight / 2,
        width: scaledWidth,
        height: scaledHeight,
      };
      stageCtx.translate(centerX, centerY);
      stageCtx.scale(hoverScale, hoverScale);
      stageCtx.translate(-centerX, -centerY);
    }
    // Keep card backing fully opaque so stacked thumbnails render with the same black base.
    if (buttonRect) {
      stageCtx.fillStyle = "#000000";
      stageCtx.fillRect(buttonRect.x, buttonRect.y, buttonRect.width, buttonRect.height);
    }
    stageCtx.globalAlpha = isActive ? 1 : 0.82;
    if (imageRect && imageRect.width > 2 && imageRect.height > 2) {
      if (image) {
        drawLevelPreviewContainedImage(stageCtx, image, imageRect);
      } else {
        stageCtx.fillStyle = "rgba(8, 13, 14, 0.95)";
        stageCtx.fillRect(imageRect.x, imageRect.y, imageRect.width, imageRect.height);
      }
    }
    if (labelRect && labelRect.width > 0 && labelRect.height > 0) {
      const labelBitmap = getLevelPreviewGlowTextBitmap(
        label,
        labelRectLayout.width,
        labelRectLayout.height,
        nameSize,
        { centerYOffset: -nameLift }
      );
      if (labelBitmap) {
        stageCtx.drawImage(labelBitmap, labelRect.x, labelRect.y, labelRect.width, labelRect.height);
      } else if (buttonRect) {
        drawLevelPreviewCanvasGlowText(
          stageCtx,
          label,
          buttonRect.x + buttonRect.width / 2,
          buttonRect.y + buttonRect.height - nameHeight / 2 - nameLift,
          nameSize
        );
      }
    }
    stageCtx.restore();
    if (interactiveButtonRect) {
      addLevelPreviewStageRectHitRegion("thumb", interactiveButtonRect, { evidenceId: entry.id });
    }
  });
}

function getLevelPreviewInventoryItemsForHotspot(hotspot, maxItems = LEVEL_PREVIEW_INVENTORY_SLOT_COUNT) {
  if (!hotspot || !Array.isArray(hotspot.inventoryItems)) {
    return [];
  }
  const normalizedMax = Math.max(1, Math.floor(Number(maxItems) || LEVEL_PREVIEW_INVENTORY_SLOT_COUNT));
  return hotspot.inventoryItems.filter((item) => Boolean(item && item.image)).slice(0, normalizedMax);
}

function resetLevelPreviewInventoryOverlayAnimation() {
  levelPreviewInventoryOverlayAnimation.hotspotId = null;
  levelPreviewInventoryOverlayAnimation.startedAtMs = 0;
}

function resetLevelPreviewInventoryInterfaceOpenAnimation() {
  levelPreviewInventoryInterfaceOpenAnimation.hotspotId = null;
  levelPreviewInventoryInterfaceOpenAnimation.itemId = null;
  levelPreviewInventoryInterfaceOpenAnimation.interfaceImageId = null;
  levelPreviewInventoryInterfaceOpenAnimation.startedAtMs = 0;
  levelPreviewInventoryInterfaceOpenAnimation.originX = 0;
  levelPreviewInventoryInterfaceOpenAnimation.originY = 0;
}

function startLevelPreviewInventoryInterfaceOpenAnimation(
  hotspotId,
  itemId,
  interfaceImageId,
  originPoint = null
) {
  const normalizedHotspotId = String(hotspotId || "");
  const normalizedItemId = String(itemId || "");
  const normalizedInterfaceImageId = String(interfaceImageId || "");
  if (!normalizedHotspotId || !normalizedItemId || !normalizedInterfaceImageId) {
    resetLevelPreviewInventoryInterfaceOpenAnimation();
    return;
  }
  const originX = Number(originPoint && originPoint.x);
  const originY = Number(originPoint && originPoint.y);
  levelPreviewInventoryInterfaceOpenAnimation.hotspotId = normalizedHotspotId;
  levelPreviewInventoryInterfaceOpenAnimation.itemId = normalizedItemId;
  levelPreviewInventoryInterfaceOpenAnimation.interfaceImageId = normalizedInterfaceImageId;
  levelPreviewInventoryInterfaceOpenAnimation.startedAtMs = performance.now();
  levelPreviewInventoryInterfaceOpenAnimation.originX = Number.isFinite(originX) ? originX : 0;
  levelPreviewInventoryInterfaceOpenAnimation.originY = Number.isFinite(originY) ? originY : 0;
}

function resetLevelPreviewEvidenceViewerOpenAnimation() {
  levelPreviewEvidenceViewerOpenAnimation.evidenceId = null;
  levelPreviewEvidenceViewerOpenAnimation.startedAtMs = 0;
  levelPreviewEvidenceViewerOpenAnimation.originX = 0;
  levelPreviewEvidenceViewerOpenAnimation.originY = 0;
}

function startLevelPreviewEvidenceViewerOpenAnimation(evidenceId, originPoint = null) {
  const normalizedEvidenceId = String(evidenceId || "");
  if (!normalizedEvidenceId) {
    resetLevelPreviewEvidenceViewerOpenAnimation();
    return;
  }
  const originX = Number(originPoint && originPoint.x);
  const originY = Number(originPoint && originPoint.y);
  levelPreviewEvidenceViewerOpenAnimation.evidenceId = normalizedEvidenceId;
  levelPreviewEvidenceViewerOpenAnimation.startedAtMs = performance.now();
  levelPreviewEvidenceViewerOpenAnimation.originX = Number.isFinite(originX) ? originX : 0;
  levelPreviewEvidenceViewerOpenAnimation.originY = Number.isFinite(originY) ? originY : 0;
}

function easeOutBack(value, overshoot = LEVEL_PREVIEW_INVENTORY_OVERLAY_BACK_OVERSHOOT) {
  const t = clamp(Number(value) || 0, 0, 1);
  const c1 = Number.isFinite(Number(overshoot)) ? Number(overshoot) : LEVEL_PREVIEW_INVENTORY_OVERLAY_BACK_OVERSHOOT;
  const c3 = c1 + 1;
  const shifted = t - 1;
  return 1 + c3 * shifted * shifted * shifted + c1 * shifted * shifted;
}

function getLevelPreviewInventoryAnimatedSurfaceRect(finalRect, hotspot, originPoint = null) {
  if (!finalRect || !hotspot) {
    return finalRect;
  }
  const hotspotType = normalizeHotspotType(hotspot.type);
  if (hotspotType !== HOTSPOT_TYPE_INVENTORY && hotspotType !== HOTSPOT_TYPE_CLOSEUP) {
    return finalRect;
  }
  const animation = levelPreviewInventoryOverlayAnimation;
  if (!animation || animation.hotspotId !== hotspot.id || !(animation.startedAtMs > 0)) {
    return finalRect;
  }

  const durationMs = Math.max(1, Number(LEVEL_PREVIEW_INVENTORY_OVERLAY_OPEN_DURATION_MS) || 1);
  const elapsedMs = Math.max(0, performance.now() - Number(animation.startedAtMs || 0));
  const progress = clamp(elapsedMs / durationMs, 0, 1);
  const settlePortion = clamp(Number(LEVEL_PREVIEW_INVENTORY_OVERLAY_POSITION_SETTLE_PORTION) || 0.72, 0.2, 1);
  const positionProgress = clamp(progress / settlePortion, 0, 1);
  const positionEase = 1 - Math.pow(1 - positionProgress, 3);
  const scaleEase = easeOutBack(progress);
  const animatedScale =
    LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE +
    (1 - LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE) * scaleEase;

  const finalCenterX = Number(finalRect.x || 0) + Number(finalRect.width || 0) / 2;
  const finalCenterY = Number(finalRect.y || 0) + Number(finalRect.height || 0) / 2;
  const originX = Number.isFinite(Number(originPoint && originPoint.x)) ? Number(originPoint.x) : finalCenterX;
  const originY = Number.isFinite(Number(originPoint && originPoint.y)) ? Number(originPoint.y) : finalCenterY;
  const centerX = originX + (finalCenterX - originX) * positionEase;
  const centerY = originY + (finalCenterY - originY) * positionEase;
  const width = Math.max(1, Number(finalRect.width || 1) * animatedScale);
  const height = Math.max(1, Number(finalRect.height || 1) * animatedScale);

  if (progress < 1) {
    queueLevelPreviewStageCanvasRedraw();
  } else if (animation.hotspotId === hotspot.id) {
    resetLevelPreviewInventoryOverlayAnimation();
  }

  return {
    x: centerX - width / 2,
    y: centerY - height / 2,
    width,
    height,
  };
}

function getLevelPreviewInventoryInterfaceAnimatedRect(
  finalRect,
  hotspot,
  selectedInventoryItem,
  activeInventoryInterface
) {
  if (!finalRect || !hotspot || !selectedInventoryItem || !activeInventoryInterface) {
    return { rect: finalRect, isAnimating: false };
  }
  const expectedHotspotId = String(hotspot.id || "");
  const expectedItemId = String(selectedInventoryItem.id || "");
  const expectedInterfaceImageId = String(activeInventoryInterface.id || "");
  if (!expectedHotspotId || !expectedItemId || !expectedInterfaceImageId) {
    return { rect: finalRect, isAnimating: false };
  }
  const animation = levelPreviewInventoryInterfaceOpenAnimation;
  if (
    !animation ||
    animation.hotspotId !== expectedHotspotId ||
    animation.itemId !== expectedItemId ||
    animation.interfaceImageId !== expectedInterfaceImageId ||
    !(animation.startedAtMs > 0)
  ) {
    return { rect: finalRect, isAnimating: false };
  }

  const durationMs = Math.max(1, Number(LEVEL_PREVIEW_INVENTORY_OVERLAY_OPEN_DURATION_MS) || 1);
  const elapsedMs = Math.max(0, performance.now() - Number(animation.startedAtMs || 0));
  const progress = clamp(elapsedMs / durationMs, 0, 1);
  const settlePortion = clamp(
    Number(LEVEL_PREVIEW_INVENTORY_OVERLAY_POSITION_SETTLE_PORTION) || 0.72,
    0.2,
    1
  );
  const positionProgress = clamp(progress / settlePortion, 0, 1);
  const positionEase = 1 - Math.pow(1 - positionProgress, 3);
  const scaleEase = easeOutBack(progress);
  const animatedScale =
    LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE +
    (1 - LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE) * scaleEase;

  const finalCenterX = Number(finalRect.x || 0) + Number(finalRect.width || 0) / 2;
  const finalCenterY = Number(finalRect.y || 0) + Number(finalRect.height || 0) / 2;
  const originX = Number.isFinite(Number(animation.originX)) ? Number(animation.originX) : finalCenterX;
  const originY = Number.isFinite(Number(animation.originY)) ? Number(animation.originY) : finalCenterY;
  const centerX = originX + (finalCenterX - originX) * positionEase;
  const centerY = originY + (finalCenterY - originY) * positionEase;
  const width = Math.max(1, Number(finalRect.width || 1) * animatedScale);
  const height = Math.max(1, Number(finalRect.height || 1) * animatedScale);

  if (progress < 1) {
    queueLevelPreviewStageCanvasRedraw();
  } else if (
    animation.hotspotId === expectedHotspotId &&
    animation.itemId === expectedItemId &&
    animation.interfaceImageId === expectedInterfaceImageId
  ) {
    resetLevelPreviewInventoryInterfaceOpenAnimation();
  }

  return {
    rect: {
      x: centerX - width / 2,
      y: centerY - height / 2,
      width,
      height,
    },
    isAnimating: progress < 1,
  };
}

function getLevelPreviewEvidenceViewerAnimatedRect(finalRect, selectedEvidence) {
  if (!finalRect || !selectedEvidence || !selectedEvidence.id) {
    return { rect: finalRect, isAnimating: false };
  }
  const animation = levelPreviewEvidenceViewerOpenAnimation;
  if (!animation || animation.evidenceId !== selectedEvidence.id || !(animation.startedAtMs > 0)) {
    return { rect: finalRect, isAnimating: false };
  }

  const durationMs = Math.max(1, Number(LEVEL_PREVIEW_INVENTORY_OVERLAY_OPEN_DURATION_MS) || 1);
  const elapsedMs = Math.max(0, performance.now() - Number(animation.startedAtMs || 0));
  const progress = clamp(elapsedMs / durationMs, 0, 1);
  const settlePortion = clamp(Number(LEVEL_PREVIEW_INVENTORY_OVERLAY_POSITION_SETTLE_PORTION) || 0.72, 0.2, 1);
  const positionProgress = clamp(progress / settlePortion, 0, 1);
  const positionEase = 1 - Math.pow(1 - positionProgress, 3);
  const scaleEase = 1 - Math.pow(1 - progress, 3);
  const animatedScale =
    LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE +
    (1 - LEVEL_PREVIEW_INVENTORY_OVERLAY_START_SCALE) * scaleEase;

  const finalCenterX = Number(finalRect.x || 0) + Number(finalRect.width || 0) / 2;
  const finalCenterY = Number(finalRect.y || 0) + Number(finalRect.height || 0) / 2;
  const originX = Number.isFinite(Number(animation.originX)) ? Number(animation.originX) : finalCenterX;
  const originY = Number.isFinite(Number(animation.originY)) ? Number(animation.originY) : finalCenterY;
  const centerX = originX + (finalCenterX - originX) * positionEase;
  const centerY = originY + (finalCenterY - originY) * positionEase;
  const width = Math.max(1, Number(finalRect.width || 1) * animatedScale);
  const height = Math.max(1, Number(finalRect.height || 1) * animatedScale);

  if (progress < 1) {
    queueLevelPreviewStageCanvasRedraw();
  } else if (animation.evidenceId === selectedEvidence.id) {
    resetLevelPreviewEvidenceViewerOpenAnimation();
  }

  return {
    rect: {
      x: centerX - width / 2,
      y: centerY - height / 2,
      width,
      height,
    },
    isAnimating: progress < 1,
  };
}

function getLevelPreviewInventoryCanonicalSurfaceRect() {
  return {
    x: INVENTORY_PREVIEW_SURFACE_CANONICAL_X,
    y: INVENTORY_PREVIEW_SURFACE_CANONICAL_Y,
    width: INVENTORY_PREVIEW_SURFACE_CANONICAL_WIDTH,
    height: INVENTORY_PREVIEW_SURFACE_CANONICAL_HEIGHT,
  };
}

function getLevelPreviewInventoryLargeViewCanonicalRect(image) {
  if (!image) {
    return null;
  }
  const naturalWidth = Math.max(1, Number(image.naturalWidth) || Number(image.width) || 1);
  const naturalHeight = Math.max(1, Number(image.naturalHeight) || Number(image.height) || 1);
  const canonicalSurfaceRect = getLevelPreviewInventoryCanonicalSurfaceRect();
  const surfaceWidth = Math.max(1, Number(canonicalSurfaceRect.width) || 1);
  const surfaceHeight = Math.max(1, Number(canonicalSurfaceRect.height) || 1);
  return {
    x: Number(canonicalSurfaceRect.x || 0) + (surfaceWidth - naturalWidth) / 2,
    y: Number(canonicalSurfaceRect.y || 0) + (surfaceHeight - naturalHeight) / 2,
    width: naturalWidth,
    height: naturalHeight,
  };
}

function getLevelPreviewInventoryLargeViewTargetRect(image, gameRect = null, fallbackRect = null) {
  const canonicalRect = getLevelPreviewInventoryLargeViewCanonicalRect(image);
  if (canonicalRect && gameRect) {
    const mappedRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, gameRect);
    if (mappedRect && mappedRect.width > 0 && mappedRect.height > 0) {
      return mappedRect;
    }
  }
  return fallbackRect;
}

function getLevelPreviewInventorySurfaceRect(paneRect, gameRect = null) {
  const canonicalSurfaceRect = getLevelPreviewInventoryCanonicalSurfaceRect();
  const mappedCanonicalRect = gameRect
    ? mapLevelPreviewCanonicalRectToCanvasRect(canonicalSurfaceRect, gameRect)
    : null;
  if (mappedCanonicalRect && mappedCanonicalRect.width > 0 && mappedCanonicalRect.height > 0) {
    return mappedCanonicalRect;
  }
  return {
    x: Number(paneRect && paneRect.x ? paneRect.x : 0),
    y: Number(paneRect && paneRect.y ? paneRect.y : 0),
    width: Math.max(1, Number(paneRect && paneRect.width ? paneRect.width : 1)),
    height: Math.max(1, Number(paneRect && paneRect.height ? paneRect.height : 1)),
  };
}

function getLevelPreviewInventoryCanonicalSlotRects(slotCount = LEVEL_PREVIEW_INVENTORY_SLOT_COUNT) {
  const surfaceRect = getLevelPreviewInventoryCanonicalSurfaceRect();
  const normalizedCount = Math.max(1, Math.floor(Number(slotCount) || LEVEL_PREVIEW_INVENTORY_SLOT_COUNT));
  const safeWidth = Math.max(1, Number(surfaceRect.width) || 1);
  const safeHeight = Math.max(1, Number(surfaceRect.height) || 1);
  const horizontalPadding = clamp(Math.round(safeWidth * 0.062), 20, Math.round(safeWidth * 0.17));
  let gap = clamp(Math.round(safeWidth * 0.04), 22, 90);
  const widthWithoutPadding = Math.max(1, safeWidth - horizontalPadding * 2);
  const widthForSlots = Math.max(1, widthWithoutPadding - gap * (normalizedCount - 1));
  let slotSize = Math.max(1, widthForSlots / normalizedCount);
  const maxSlotByHeight = Math.max(1, safeHeight * 0.26);
  if (slotSize > maxSlotByHeight) {
    slotSize = maxSlotByHeight;
    const rowWidthAtMaxHeight = slotSize * normalizedCount;
    if (normalizedCount > 1) {
      gap = Math.max(4, (widthWithoutPadding - rowWidthAtMaxHeight) / (normalizedCount - 1));
    } else {
      gap = 0;
    }
  }

  const rowWidth = slotSize * normalizedCount + gap * (normalizedCount - 1);
  const startX = Number(surfaceRect.x || 0) + (safeWidth - rowWidth) / 2;
  const slotY = Number(surfaceRect.y || 0) + (safeHeight - slotSize) / 2;

  const slots = [];
  for (let index = 0; index < normalizedCount; index += 1) {
    slots.push({
      x: startX + index * (slotSize + gap),
      y: slotY,
      width: slotSize,
      height: slotSize,
    });
  }
  return slots;
}

function mapInventoryCanonicalRectToDrawnSurfaceRect(canonicalRect, drawnSurfaceRect) {
  if (!canonicalRect || !drawnSurfaceRect) {
    return null;
  }
  const canonicalSurfaceRect = getLevelPreviewInventoryCanonicalSurfaceRect();
  const canonicalWidth = Math.max(1, Number(canonicalSurfaceRect.width) || 1);
  const canonicalHeight = Math.max(1, Number(canonicalSurfaceRect.height) || 1);
  const normalizedX = (Number(canonicalRect.x) - Number(canonicalSurfaceRect.x || 0)) / canonicalWidth;
  const normalizedY = (Number(canonicalRect.y) - Number(canonicalSurfaceRect.y || 0)) / canonicalHeight;
  const normalizedWidth = (Number(canonicalRect.width) || 0) / canonicalWidth;
  const normalizedHeight = (Number(canonicalRect.height) || 0) / canonicalHeight;
  return {
    x: Number(drawnSurfaceRect.x || 0) + normalizedX * Number(drawnSurfaceRect.width || 0),
    y: Number(drawnSurfaceRect.y || 0) + normalizedY * Number(drawnSurfaceRect.height || 0),
    width: Math.max(1, normalizedWidth * Number(drawnSurfaceRect.width || 0)),
    height: Math.max(1, normalizedHeight * Number(drawnSurfaceRect.height || 0)),
  };
}

function getLevelPreviewInventorySlotRects(drawnSurfaceRect, slotCount = LEVEL_PREVIEW_INVENTORY_SLOT_COUNT) {
  if (!drawnSurfaceRect) {
    return [];
  }
  return getLevelPreviewInventoryCanonicalSlotRects(slotCount)
    .map((canonicalRect) => mapInventoryCanonicalRectToDrawnSurfaceRect(canonicalRect, drawnSurfaceRect))
    .filter((mappedRect) => mappedRect && mappedRect.width > 0 && mappedRect.height > 0);
}

function drawLevelPreviewInventoryHotspotOverlay(stageCtx, paneRect, hotspot, gameRect = null, options = {}) {
  if (!stageCtx || !paneRect || !hotspot) {
    return;
  }
  const baseSurfaceRect = getLevelPreviewInventorySurfaceRect(paneRect, gameRect);
  const animationOriginPoint = options && options.originPoint ? options.originPoint : null;
  const surfaceRect = getLevelPreviewInventoryAnimatedSurfaceRect(
    baseSurfaceRect,
    hotspot,
    animationOriginPoint
  );
  const inventoryBackground = getGuiBackgroundImageBySection("inventory");
  const inventoryBackgroundImage =
    inventoryBackground && inventoryBackground.image ? getLevelPreviewStageImage(inventoryBackground.image) : null;
  let drawnInventoryRect = null;

  stageCtx.save();
  if (inventoryBackgroundImage) {
    drawnInventoryRect = drawLevelPreviewContainedImage(stageCtx, inventoryBackgroundImage, surfaceRect, {
      highQualityResample: false,
      colorTune: false,
      sharpen: false,
    });
  } else {
    stageCtx.fillStyle = "rgba(7, 12, 14, 0.96)";
    stageCtx.fillRect(surfaceRect.x, surfaceRect.y, surfaceRect.width, surfaceRect.height);
    const hintText = inventoryBackground
      ? "Loading inventory background..."
      : "Set GUI Images > Inventory background to preview inventory.";
    drawLevelPreviewCanvasGlowText(
      stageCtx,
      hintText,
      surfaceRect.x + surfaceRect.width / 2,
      surfaceRect.y + Math.max(20, surfaceRect.height * 0.2),
      clamp(Math.round(Math.min(surfaceRect.width, surfaceRect.height) * 0.034), 12, 30),
      { align: "center", baseline: "middle" }
    );
  }

  const slotAnchorRect =
    drawnInventoryRect && drawnInventoryRect.width > 0 && drawnInventoryRect.height > 0
      ? drawnInventoryRect
      : surfaceRect;
  const inventoryPanelRect = {
    x: Number(slotAnchorRect.x || 0),
    y: Number(slotAnchorRect.y || 0),
    width: Math.max(1, Number(slotAnchorRect.width || 1)),
    height: Math.max(1, Number(slotAnchorRect.height || 1)),
  };
  let interfacePanelRect = null;
  const slotRects = getLevelPreviewInventorySlotRects(slotAnchorRect, LEVEL_PREVIEW_INVENTORY_SLOT_COUNT);
  const inventoryItems = getLevelPreviewInventoryItemsForHotspot(hotspot, LEVEL_PREVIEW_INVENTORY_SLOT_COUNT);
  const selectedInventoryItem = getLevelPreviewDialogSelectedInventoryItem(hotspot);
  const selectedInterfaceImages = getLevelPreviewDialogInventoryInterfaceImages(
    hotspot,
    selectedInventoryItem
  );
  const activeInterfaceImageId = String(levelPreviewState.dialogInventoryInterfaceImageId || "");
  const activeInventoryInterface =
    selectedInterfaceImages.find((entry) => entry && entry.id === activeInterfaceImageId) ||
    (selectedInterfaceImages.length ? selectedInterfaceImages[0] : null);
  const showSelectedInventoryLargeView = Boolean(
    selectedInventoryItem &&
      selectedInventoryItem.image &&
      selectedInventoryItem.allowLargeView &&
      !activeInventoryInterface
  );
  const interactiveHitRegions = [];
  const inventoryItemParticleTimeMs = performance.now();
  let hasInteractiveInventoryItemParticles = false;
  let hasInteractiveInterfaceTabParticles = false;

  if (activeInventoryInterface && activeInventoryInterface.image) {
    const interfaceImage = getLevelPreviewStageImage(activeInventoryInterface.image);
    if (interfaceImage) {
      const interfaceImageWidth =
        Math.max(1, Number(interfaceImage.naturalWidth) || Number(interfaceImage.width) || 1);
      const interfaceImageHeight =
        Math.max(1, Number(interfaceImage.naturalHeight) || Number(interfaceImage.height) || 1);
      const interfaceRectLerp = clamp(
        Number(LEVEL_PREVIEW_INVENTORY_INTERFACE_LERP_TO_SURFACE) || 0.36,
        0,
        1
      );
      const interfaceDisplayRect = {
        x: slotAnchorRect.x + (surfaceRect.x - slotAnchorRect.x) * interfaceRectLerp,
        y: slotAnchorRect.y + (surfaceRect.y - slotAnchorRect.y) * interfaceRectLerp,
        width: Math.max(
          1,
          slotAnchorRect.width + (surfaceRect.width - slotAnchorRect.width) * interfaceRectLerp
        ),
        height: Math.max(
          1,
          slotAnchorRect.height + (surfaceRect.height - slotAnchorRect.height) * interfaceRectLerp
        ),
      };
      const interfaceOpenAnimation = getLevelPreviewInventoryInterfaceAnimatedRect(
        interfaceDisplayRect,
        hotspot,
        selectedInventoryItem,
        activeInventoryInterface
      );
      const animatedInterfaceDisplayRect = interfaceOpenAnimation.rect || interfaceDisplayRect;
      const useCrispInterfaceBlit = !interfaceOpenAnimation.isAnimating;
      const drawnInterfaceRect = drawLevelPreviewContainedImage(
        stageCtx,
        interfaceImage,
        animatedInterfaceDisplayRect,
        {
          clipToRect: true,
          highQualityResample: useCrispInterfaceBlit,
          colorTune: false,
          sharpen: useCrispInterfaceBlit,
        }
      );
      const effectiveInterfaceRect =
        drawnInterfaceRect && drawnInterfaceRect.width > 0 && drawnInterfaceRect.height > 0
          ? drawnInterfaceRect
          : animatedInterfaceDisplayRect;
      interfacePanelRect = {
        x: effectiveInterfaceRect.x,
        y: effectiveInterfaceRect.y,
        width: effectiveInterfaceRect.width,
        height: effectiveInterfaceRect.height,
      };
      if (drawnInterfaceRect) {
        const scaleX = drawnInterfaceRect.width / interfaceImageWidth;
        const scaleY = drawnInterfaceRect.height / interfaceImageHeight;
        selectedInterfaceImages.forEach((interfaceEntry) => {
          if (!interfaceEntry || !interfaceEntry.id) {
            return;
          }
          const triggerRect = clampInterfaceTriggerRectToImageBounds(
            interfaceEntry.triggerRect,
            interfaceImageWidth,
            interfaceImageHeight
          );
          if (!triggerRect) {
            return;
          }
          const rawHitRect = {
            x: drawnInterfaceRect.x + triggerRect.x * scaleX,
            y: drawnInterfaceRect.y + triggerRect.y * scaleY,
            width: triggerRect.width * scaleX,
            height: triggerRect.height * scaleY,
          };
          const clippedLeft = Math.max(animatedInterfaceDisplayRect.x, rawHitRect.x);
          const clippedTop = Math.max(animatedInterfaceDisplayRect.y, rawHitRect.y);
          const clippedRight = Math.min(
            animatedInterfaceDisplayRect.x + animatedInterfaceDisplayRect.width,
            rawHitRect.x + rawHitRect.width
          );
          const clippedBottom = Math.min(
            animatedInterfaceDisplayRect.y + animatedInterfaceDisplayRect.height,
            rawHitRect.y + rawHitRect.height
          );
          if (clippedRight <= clippedLeft || clippedBottom <= clippedTop) {
            return;
          }
          const triggerHitRect = {
            x: clippedLeft,
            y: clippedTop,
            width: clippedRight - clippedLeft,
            height: clippedBottom - clippedTop,
          };
          const particleCircle = {
            cx: triggerHitRect.x + triggerHitRect.width / 2,
            cy: triggerHitRect.y + triggerHitRect.height / 2,
            radius: clamp(Math.min(triggerHitRect.width, triggerHitRect.height) * 0.48, 10, 108),
          };
          const isTabHovered =
            levelPreviewStageHoveredInventoryInterfaceTabId &&
            String(interfaceEntry.id) === levelPreviewStageHoveredInventoryInterfaceTabId;
          drawLevelPreviewHotspotParticleField(
            stageCtx,
            particleCircle,
            `inventory-interface-tab-${hotspot.id}-${interfaceEntry.id}`,
            {
              isHovered: Boolean(isTabHovered),
              timeMs: inventoryItemParticleTimeMs,
            }
          );
          hasInteractiveInterfaceTabParticles = true;
          interactiveHitRegions.push({
            type: "dialog-interface-trigger",
            rect: triggerHitRect,
            data: { interfaceImageId: interfaceEntry.id },
          });
        });
      }
    } else {
      drawLevelPreviewCanvasGlowText(
        stageCtx,
        "Loading computer use image...",
        slotAnchorRect.x + slotAnchorRect.width / 2,
        slotAnchorRect.y + slotAnchorRect.height / 2,
        clamp(Math.round(Math.min(slotAnchorRect.width, slotAnchorRect.height) * 0.04), 12, 30),
        { align: "center", baseline: "middle" }
      );
    }
  } else if (showSelectedInventoryLargeView) {
    const selectedItemImage = getLevelPreviewStageImage(selectedInventoryItem.image);
    if (selectedItemImage) {
      const interfaceRectLerp = clamp(
        Number(LEVEL_PREVIEW_INVENTORY_INTERFACE_LERP_TO_SURFACE) || 0.36,
        0,
        1
      );
      const interfaceDisplayRect = {
        x: slotAnchorRect.x + (surfaceRect.x - slotAnchorRect.x) * interfaceRectLerp,
        y: slotAnchorRect.y + (surfaceRect.y - slotAnchorRect.y) * interfaceRectLerp,
        width: Math.max(
          1,
          slotAnchorRect.width + (surfaceRect.width - slotAnchorRect.width) * interfaceRectLerp
        ),
        height: Math.max(
          1,
          slotAnchorRect.height + (surfaceRect.height - slotAnchorRect.height) * interfaceRectLerp
        ),
      };
      const largeViewTargetRect = getLevelPreviewInventoryLargeViewTargetRect(
        selectedItemImage,
        gameRect,
        interfaceDisplayRect
      );
      const largeViewAnimation = getLevelPreviewInventoryInterfaceAnimatedRect(
        largeViewTargetRect,
        hotspot,
        selectedInventoryItem,
        { id: LEVEL_PREVIEW_INVENTORY_LARGE_VIEW_ANIMATION_ID }
      );
      const effectiveLargeViewRect = largeViewAnimation.rect || largeViewTargetRect;
      const useCrispLargeViewBlit = !largeViewAnimation.isAnimating;
      drawLevelPreviewImageAtRect(
        stageCtx,
        selectedItemImage,
        {
          x: Number(effectiveLargeViewRect.x || 0),
          y: Number(effectiveLargeViewRect.y || 0),
          width: Math.max(1, Number(effectiveLargeViewRect.width || 1)),
          height: Math.max(1, Number(effectiveLargeViewRect.height || 1)),
        },
        {
          highQualityResample: useCrispLargeViewBlit,
          colorTune: false,
          sharpen: useCrispLargeViewBlit,
          pixelAlign: true,
        }
      );
      interfacePanelRect = {
        x: effectiveLargeViewRect.x,
        y: effectiveLargeViewRect.y,
        width: effectiveLargeViewRect.width,
        height: effectiveLargeViewRect.height,
      };
    } else {
      drawLevelPreviewCanvasGlowText(
        stageCtx,
        "Loading inventory item...",
        slotAnchorRect.x + slotAnchorRect.width / 2,
        slotAnchorRect.y + slotAnchorRect.height / 2,
        clamp(Math.round(Math.min(slotAnchorRect.width, slotAnchorRect.height) * 0.04), 12, 30),
        { align: "center", baseline: "middle" }
      );
    }
  } else {
    const inventoryItemScale = 1.56;
    slotRects.forEach((slotRect, slotIndex) => {
      const item = inventoryItems[slotIndex];
      if (!item || !item.image) {
        return;
      }
      const itemImage = getLevelPreviewStageImage(item.image);
      if (!itemImage) {
        return;
      }
      const naturalWidth = Math.max(1, Number(itemImage.naturalWidth) || Number(itemImage.width) || 1);
      const naturalHeight = Math.max(1, Number(itemImage.naturalHeight) || Number(itemImage.height) || 1);
      const aspectRatio = naturalWidth / naturalHeight;
      // Prevent wide items from visually dominating while preserving aspect ratio.
      const wideItemCompensation =
        aspectRatio > 1 ? clamp(Math.pow(1 / aspectRatio, 0.32), 0.72, 1) : 1;
      const normalizedScale = inventoryItemScale * wideItemCompensation;
      const scaledWidth = Math.max(1, slotRect.width * normalizedScale);
      const scaledHeight = Math.max(1, slotRect.height * normalizedScale);
      const itemRect = {
        x: slotRect.x + (slotRect.width - scaledWidth) / 2,
        y: slotRect.y + (slotRect.height - scaledHeight) / 2,
        width: scaledWidth,
        height: scaledHeight,
      };
      drawLevelPreviewContainedImage(stageCtx, itemImage, itemRect, {
        clipToRect: true,
        highQualityResample: false,
        colorTune: false,
        sharpen: false,
      });
      const interfaceImages = item.isComputerInterface
        ? getAssignedInterfaceImagesByIds(item.computerInterfaceImageIds)
        : [];
      const canOpenLargeView = Boolean(item.allowLargeView);
      if (!interfaceImages.length && !canOpenLargeView) {
        return;
      }
      const particleCircle = {
        cx: itemRect.x + itemRect.width / 2,
        cy: itemRect.y + itemRect.height / 2,
        radius: Math.max(12, Math.min(itemRect.width, itemRect.height) * 0.54),
      };
      const particleSeedId = item.id ? `inventory-item-${item.id}` : `inventory-slot-${slotIndex}`;
      const isItemHovered =
        levelPreviewStageHoveredInventoryItemId &&
        item.id &&
        String(item.id) === levelPreviewStageHoveredInventoryItemId;
      drawLevelPreviewHotspotParticleField(stageCtx, particleCircle, particleSeedId, {
        isHovered: Boolean(isItemHovered),
        timeMs: inventoryItemParticleTimeMs,
      });
      hasInteractiveInventoryItemParticles = true;
      interactiveHitRegions.push({
        type: "inventory-item",
        rect: itemRect,
        data: {
          itemId: item.id || "",
          isComputerInterface: Boolean(item.isComputerInterface),
          allowLargeView: canOpenLargeView,
        },
      });
    });
  }

  const closeButtonCanonicalDimensions = getLevelPreviewCloseButtonCanonicalDimensions();
  const closeSizeRect = gameRect
    ? mapLevelPreviewCanonicalRectToCanvasRect(
        {
          x: 0,
          y: 0,
          width: closeButtonCanonicalDimensions.width,
          height: closeButtonCanonicalDimensions.height,
        },
        gameRect
      )
    : null;
  const closeInsetRect = gameRect
    ? mapLevelPreviewCanonicalRectToCanvasRect(
        {
          x: 0,
          y: 0,
          width: LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_X,
          height: LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_Y,
        },
        gameRect
      )
    : null;
  const closeInsetX =
    closeInsetRect && closeInsetRect.width > 0
      ? closeInsetRect.width
      : LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_X;
  const closeInsetY =
    closeInsetRect && closeInsetRect.height > 0
      ? closeInsetRect.height
      : LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_Y;
  const fallbackCloseWidth =
    closeSizeRect && closeSizeRect.width > 0
      ? closeSizeRect.width
      : clamp(Math.round(Math.min(surfaceRect.width, surfaceRect.height) * 0.06), 28, 44);
  const fallbackCloseHeight =
    closeSizeRect && closeSizeRect.height > 0
      ? closeSizeRect.height
      : clamp(Math.round(Math.min(surfaceRect.width, surfaceRect.height) * 0.06), 28, 44);
  const closeAnchorRect =
    slotAnchorRect && slotAnchorRect.width > 0 && slotAnchorRect.height > 0
      ? slotAnchorRect
      : surfaceRect;
  const closeRect = {
    x: closeAnchorRect.x + Math.max(1, Number(closeAnchorRect.width) || 1) - fallbackCloseWidth - closeInsetX,
    y: closeAnchorRect.y + closeInsetY,
    width: fallbackCloseWidth,
    height: fallbackCloseHeight,
  };
  drawLevelPreviewCanvasCloseButton(stageCtx, closeRect);
  stageCtx.restore();

  addLevelPreviewStageRectHitRegion("dialog-body", inventoryPanelRect);
  if (interfacePanelRect) {
    addLevelPreviewStageRectHitRegion("dialog-body", interfacePanelRect);
  }
  addLevelPreviewStageRectHitRegion("inventory-panel", inventoryPanelRect);
  if (interfacePanelRect) {
    addLevelPreviewStageRectHitRegion("inventory-interface-panel", interfacePanelRect);
  }
  if (hasInteractiveInventoryItemParticles || hasInteractiveInterfaceTabParticles) {
    queueLevelPreviewStageCanvasRedraw();
  }
  interactiveHitRegions.forEach((region) => {
    if (!region || !region.rect) {
      return;
    }
    addLevelPreviewStageRectHitRegion(region.type, region.rect, region.data || null);
  });
  addLevelPreviewStageRectHitRegion("dialog-close", closeRect);
}

function drawLevelPreviewHotspotDialogOverlay(stageCtx, paneRect, hotspot, gameRect = null, options = {}) {
  if (!hotspot) {
    return;
  }
  const hotspotType = normalizeHotspotType(hotspot.type);
  if (hotspotType === HOTSPOT_TYPE_INVENTORY) {
    drawLevelPreviewInventoryHotspotOverlay(stageCtx, paneRect, hotspot, gameRect, options);
    return;
  }
  const payload = getLevelPreviewHotspotDialogPayload(hotspot);
  const overlayRect = {
    x: paneRect.x,
    y: paneRect.y,
    width: paneRect.width,
    height: paneRect.height,
  };
  const canonicalPaneRect =
    gameRect && hotspotType === HOTSPOT_TYPE_CLOSEUP
      ? {
          x: EVIDENCE_PREVIEW_MEDIA_CANONICAL_X,
          y: EVIDENCE_PREVIEW_MEDIA_CANONICAL_Y,
          width: EVIDENCE_PREVIEW_MEDIA_CANONICAL_WIDTH,
          height: EVIDENCE_PREVIEW_MEDIA_CANONICAL_HEIGHT,
        }
      : null;
  const mappedCanonicalPaneRect =
    canonicalPaneRect && gameRect ? mapLevelPreviewCanonicalRectToCanvasRect(canonicalPaneRect, gameRect) : null;
  const useCanonicalLayout = Boolean(
    canonicalPaneRect &&
      gameRect &&
      mappedCanonicalPaneRect &&
      mappedCanonicalPaneRect.width > 1 &&
      mappedCanonicalPaneRect.height > 1
  );
  const layoutPaneRect = useCanonicalLayout ? canonicalPaneRect : paneRect;
  const mapLayoutRectToCanvas = (layoutRect) => {
    if (!layoutRect) {
      return null;
    }
    if (!useCanonicalLayout) {
      return layoutRect;
    }
    return mapLevelPreviewCanonicalRectToCanvasRect(layoutRect, gameRect);
  };
  const contentPadding = clamp(Math.round(Math.min(layoutPaneRect.width, layoutPaneRect.height) * 0.02), 10, 28);
  const safePaneRect = {
    x: layoutPaneRect.x + contentPadding,
    y: layoutPaneRect.y + contentPadding,
    width: Math.max(1, layoutPaneRect.width - contentPadding * 2),
    height: Math.max(1, layoutPaneRect.height - contentPadding * 2),
  };
  const anchorRectInput =
    options && options.anchorRect && typeof options.anchorRect === "object" ? options.anchorRect : null;
  const layoutAnchorRect =
    useCanonicalLayout && anchorRectInput
      ? mapLevelPreviewCanvasRectToCanonicalRect(anchorRectInput, gameRect)
      : anchorRectInput;
  const anchorX = Number(layoutAnchorRect ? layoutAnchorRect.x : NaN);
  const anchorY = Number(layoutAnchorRect ? layoutAnchorRect.y : NaN);
  const anchorWidth = Number(layoutAnchorRect ? layoutAnchorRect.width : NaN);
  const anchorHeight = Number(layoutAnchorRect ? layoutAnchorRect.height : NaN);
  const fallbackAnchorHeight = safePaneRect.height * 0.58;
  const safeAnchorWidth = Number.isFinite(anchorWidth) && anchorWidth > 0 ? anchorWidth : safePaneRect.width;
  const safeAnchorHeight = Number.isFinite(anchorHeight) && anchorHeight > 0 ? anchorHeight : fallbackAnchorHeight;
  const safeAnchorLeft = Number.isFinite(anchorX) ? anchorX : safePaneRect.x + (safePaneRect.width - safeAnchorWidth) / 2;
  const safeAnchorTop = Number.isFinite(anchorY) ? anchorY : safePaneRect.y + safePaneRect.height - fallbackAnchorHeight;
  const anchorCenterX = safeAnchorLeft + safeAnchorWidth / 2;
  const anchorCenterY = safeAnchorTop + safeAnchorHeight / 2;
  const preferredWidth = Math.round(safeAnchorWidth * 0.92);
  const preferredHeight = Math.round(safeAnchorHeight * 0.92);
  const dialogWidth = Math.max(1, Math.min(safePaneRect.width, Math.max(180, preferredWidth)));
  const dialogHeight = Math.max(1, Math.min(safePaneRect.height, Math.max(120, preferredHeight)));
  const dialogRect = {
    x: clamp(anchorCenterX - dialogWidth / 2, safePaneRect.x, safePaneRect.x + safePaneRect.width - dialogWidth),
    y: clamp(anchorCenterY - dialogHeight / 2, safePaneRect.y, safePaneRect.y + safePaneRect.height - dialogHeight),
    width: dialogWidth,
    height: dialogHeight,
  };
  const animationOriginPoint = options && options.originPoint ? options.originPoint : null;
  const layoutAnimationOriginPoint =
    useCanonicalLayout && animationOriginPoint
      ? mapLevelPreviewCanvasPointToCanonicalPoint(animationOriginPoint, gameRect)
      : animationOriginPoint;
  const animatedDialogRect =
    hotspotType === HOTSPOT_TYPE_CLOSEUP
      ? getLevelPreviewInventoryAnimatedSurfaceRect(dialogRect, hotspot, layoutAnimationOriginPoint)
      : dialogRect;
  const mappedDialogRect = mapLayoutRectToCanvas(animatedDialogRect);
  const closeButtonCanonicalDimensions = getLevelPreviewCloseButtonCanonicalDimensions();
  const canonicalSizeRect = gameRect
    ? mapLevelPreviewCanonicalRectToCanvasRect(
        {
          x: 0,
          y: 0,
          width: closeButtonCanonicalDimensions.width,
          height: closeButtonCanonicalDimensions.height,
        },
        gameRect
      )
    : null;
  const canonicalInsetRect = gameRect
    ? mapLevelPreviewCanonicalRectToCanvasRect(
        {
          x: 0,
          y: 0,
          width: LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_X,
          height: LEVEL_PREVIEW_CLOSE_BUTTON_CANONICAL_INSET_Y,
        },
        gameRect
      )
    : null;
  const dialogImageRect = mappedDialogRect || {
    x: paneRect.x,
    y: paneRect.y,
    width: paneRect.width,
    height: paneRect.height,
  };

  stageCtx.save();
  const image = getLevelPreviewStageImage(payload.image);
  let drawnDialogImageRect = null;
  if (image && dialogImageRect.width > 6 && dialogImageRect.height > 6) {
    drawnDialogImageRect = drawLevelPreviewContainedImage(stageCtx, image, dialogImageRect, {
      highQualityResample: false,
      colorTune: false,
      sharpen: false,
    });
  } else if (payload.image) {
    drawLevelPreviewCanvasGlowText(
      stageCtx,
      "Loading hotspot preview...",
      dialogImageRect.x + dialogImageRect.width / 2,
      dialogImageRect.y + dialogImageRect.height / 2,
      clamp(Math.round(Math.min(dialogImageRect.width, dialogImageRect.height) * 0.12), 12, 30)
    );
  }
  const closeAnchorRect =
    drawnDialogImageRect && drawnDialogImageRect.width > 0 && drawnDialogImageRect.height > 0
      ? drawnDialogImageRect
      : dialogImageRect;
  const closeSize =
    canonicalSizeRect && canonicalSizeRect.width > 0
      ? canonicalSizeRect.width
      : clamp(Math.round(Math.min(closeAnchorRect.width, closeAnchorRect.height) * 0.2), 20, 42);
  const closeHeight =
    canonicalSizeRect && canonicalSizeRect.height > 0
      ? canonicalSizeRect.height
      : closeSize;
  const closeRect = getLevelPreviewCloseButtonRect(closeAnchorRect, {
    canonicalWidth: closeButtonCanonicalDimensions.width,
    canonicalHeight: closeButtonCanonicalDimensions.height,
    fallbackWidthPx: closeSize,
    fallbackHeightPx: closeHeight,
    fallbackInsetX: canonicalInsetRect ? canonicalInsetRect.width : null,
    fallbackInsetY: canonicalInsetRect ? canonicalInsetRect.height : null,
  });
  drawLevelPreviewCanvasCloseButton(stageCtx, closeRect);
  stageCtx.restore();

  addLevelPreviewStageRectHitRegion("dialog-backdrop", overlayRect);
  addLevelPreviewStageRectHitRegion("dialog-body", closeAnchorRect);
  addLevelPreviewStageRectHitRegion("dialog-close", closeRect);
}

function getLevelPreviewHotspotParticleSeed(hotspotId) {
  const source = String(hotspotId || "hotspot");
  let hash = 2166136261;
  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function getLevelPreviewHotspotParticleUnit(seed, index, channel = 0) {
  let value =
    (seed ^ Math.imul(index + 1, 2246822519) ^ Math.imul(channel + 1, 3266489917)) >>> 0;
  value ^= value >>> 15;
  value = Math.imul(value, 2246822519);
  value ^= value >>> 13;
  value = Math.imul(value, 3266489917);
  value ^= value >>> 16;
  return (value >>> 0) / 4294967295;
}

function drawLevelPreviewHotspotParticleField(stageCtx, circleRegion, hotspotId, options = {}) {
  if (!stageCtx || !circleRegion) {
    return;
  }
  const cx = Number(circleRegion.cx);
  const cy = Number(circleRegion.cy);
  const radius = Number(circleRegion.radius);
  if (!Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(radius) || radius <= 0) {
    return;
  }
  const isHovered = Boolean(options.isHovered);
  const timeMs = Number(options.timeMs);
  const animationTime = Number.isFinite(timeMs) ? timeMs * 0.001 : performance.now() * 0.001;
  const particleCount = Math.max(
    12,
    Math.round(
      LEVEL_PREVIEW_HOTSPOT_PARTICLE_BASE_COUNT +
        radius * LEVEL_PREVIEW_HOTSPOT_PARTICLE_PER_RADIUS +
        (isHovered ? LEVEL_PREVIEW_HOTSPOT_PARTICLE_HOVER_BONUS : 0)
    )
  );
  const seed = getLevelPreviewHotspotParticleSeed(hotspotId);

  stageCtx.save();
  stageCtx.beginPath();
  stageCtx.arc(cx, cy, radius, 0, Math.PI * 2);
  stageCtx.clip();

  const glowGradient = stageCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  glowGradient.addColorStop(0, isHovered ? "rgba(144, 255, 238, 0.26)" : "rgba(133, 245, 228, 0.18)");
  glowGradient.addColorStop(0.72, isHovered ? "rgba(28, 136, 148, 0.14)" : "rgba(26, 112, 122, 0.1)");
  glowGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  stageCtx.fillStyle = glowGradient;
  stageCtx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  stageCtx.globalCompositeOperation = "lighter";
  for (let index = 0; index < particleCount; index += 1) {
    const angleUnit = getLevelPreviewHotspotParticleUnit(seed, index, 0);
    const distanceUnit = getLevelPreviewHotspotParticleUnit(seed, index, 1);
    const speedUnit = getLevelPreviewHotspotParticleUnit(seed, index, 2);
    const wobbleUnit = getLevelPreviewHotspotParticleUnit(seed, index, 3);
    const sizeUnit = getLevelPreviewHotspotParticleUnit(seed, index, 4);
    const alphaUnit = getLevelPreviewHotspotParticleUnit(seed, index, 5);
    const colorUnit = getLevelPreviewHotspotParticleUnit(seed, index, 6);
    const pulsePhaseUnit = getLevelPreviewHotspotParticleUnit(seed, index, 7);
    const pulseSpeedUnit = getLevelPreviewHotspotParticleUnit(seed, index, 8);
    const baseAngle = angleUnit * Math.PI * 2;
    const baseDistance = Math.sqrt(distanceUnit) * radius * 0.9;
    const orbitDirection = angleUnit > 0.5 ? 1 : -1;
    const orbitSpeed = (0.12 + speedUnit * 0.42) * orbitDirection;
    const orbitAngle = baseAngle + animationTime * orbitSpeed;
    const wobbleRadius = radius * (0.03 + wobbleUnit * 0.1) * (isHovered ? 1.25 : 1);
    const wobbleAngle = animationTime * (0.42 + wobbleUnit * 0.62) + angleUnit * Math.PI * 2;
    const particleRadius = clamp(
      radius * (0.02 + sizeUnit * 0.05),
      LEVEL_PREVIEW_HOTSPOT_PARTICLE_MIN_SIZE,
      LEVEL_PREVIEW_HOTSPOT_PARTICLE_MAX_SIZE
    );
    const rawOffsetX = Math.cos(orbitAngle) * baseDistance + Math.cos(wobbleAngle) * wobbleRadius;
    const rawOffsetY = Math.sin(orbitAngle) * baseDistance + Math.sin(wobbleAngle * 1.17) * wobbleRadius;
    const rawOffsetDistance = Math.hypot(rawOffsetX, rawOffsetY);
    const maxOffsetDistance = Math.max(
      0,
      radius - particleRadius - LEVEL_PREVIEW_HOTSPOT_PARTICLE_EDGE_PADDING
    );
    const offsetScale =
      rawOffsetDistance > maxOffsetDistance && rawOffsetDistance > 0
        ? maxOffsetDistance / rawOffsetDistance
        : 1;
    const px = cx + rawOffsetX * offsetScale;
    const py = cy + rawOffsetY * offsetScale;
    const pulsePhase = pulsePhaseUnit * Math.PI * 2;
    const pulseSpeed = 0.65 + pulseSpeedUnit * 1.05;
    const pulse = (Math.sin(animationTime * pulseSpeed + pulsePhase) + 1) * 0.5;
    const maxVisibleAlpha = isHovered ? 0.42 : 0.32;
    const alpha = maxVisibleAlpha * (0.55 + alphaUnit * 0.25) * pulse;
    if (alpha < 0.02) {
      continue;
    }
    const red = Math.round(55 + colorUnit * 45);
    const green = Math.round(182 + colorUnit * 63);
    const blue = Math.round(168 + (1 - colorUnit) * 72);
    stageCtx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    stageCtx.beginPath();
    stageCtx.arc(px, py, particleRadius, 0, Math.PI * 2);
    stageCtx.fill();
  }
  stageCtx.globalCompositeOperation = "source-over";
  stageCtx.restore();
}

function drawLevelPreviewEvidenceViewer(stageCtx, contentRect, selectedEvidence, gameRect = null, options = {}) {
  const canonicalMediaRect = {
    x: EVIDENCE_PREVIEW_MEDIA_CANONICAL_X,
    y: EVIDENCE_PREVIEW_MEDIA_CANONICAL_Y,
    width: EVIDENCE_PREVIEW_MEDIA_CANONICAL_WIDTH,
    height: EVIDENCE_PREVIEW_MEDIA_CANONICAL_HEIGHT,
  };
  const mappedCanonicalMediaRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalMediaRect, gameRect);
  const hasMappedCanonicalMediaRect =
    mappedCanonicalMediaRect &&
    mappedCanonicalMediaRect.width > 1 &&
    mappedCanonicalMediaRect.height > 1;
  const outerPadding = clamp(Math.round(Math.min(contentRect.width, contentRect.height) * 0.016), 8, 24);
  const fallbackFrameRect = {
    x: contentRect.x + outerPadding,
    y: contentRect.y + outerPadding,
    width: Math.max(1, contentRect.width - outerPadding * 2),
    height: Math.max(1, contentRect.height - outerPadding * 2),
  };
  const frameInnerPadding = clamp(Math.round(Math.min(contentRect.width, contentRect.height) * 0.012), 8, 20);
  const fallbackMediaRect = {
    x: fallbackFrameRect.x + frameInnerPadding,
    y: fallbackFrameRect.y + frameInnerPadding,
    width: Math.max(1, fallbackFrameRect.width - frameInnerPadding * 2),
    height: Math.max(1, fallbackFrameRect.height - frameInnerPadding * 2),
  };
  const mediaRect = hasMappedCanonicalMediaRect ? mappedCanonicalMediaRect : fallbackMediaRect;
  const viewerOpenAnimation = getLevelPreviewEvidenceViewerAnimatedRect(mediaRect, selectedEvidence);
  const activeMediaRect = viewerOpenAnimation.rect || mediaRect;
  const closeButtonCanonicalDimensions = getLevelPreviewCloseButtonCanonicalDimensions();
  const closeSize = clamp(Math.round(Math.min(activeMediaRect.width, activeMediaRect.height) * 0.05), 30, 42);
  const closeRect = getLevelPreviewCloseButtonRect(activeMediaRect, {
    canonicalAnchorRect: viewerOpenAnimation.isAnimating ? null : canonicalMediaRect,
    gameRect: viewerOpenAnimation.isAnimating ? null : gameRect,
    canonicalWidth: closeButtonCanonicalDimensions.width,
    canonicalHeight: closeButtonCanonicalDimensions.height,
    fallbackWidthPx: closeSize,
    fallbackHeightPx: closeSize,
  });
  const showCloseButton = options && options.showCloseButton !== false;
  const evidenceImage = getLevelPreviewStageImage(selectedEvidence ? selectedEvidence.sourceImage : "");
  const evidenceLabelRaw =
    selectedEvidence && typeof selectedEvidence.name === "string" ? selectedEvidence.name.trim() : "";
  const evidenceLabel = evidenceLabelRaw || "Evidence";
  const evidenceSourceWidth =
    Number(selectedEvidence && selectedEvidence.width) > 0
      ? Number(selectedEvidence.width)
      : evidenceImage && Number(evidenceImage.naturalWidth) > 0
        ? Number(evidenceImage.naturalWidth)
        : 1;
  const evidenceSourceHeight =
    Number(selectedEvidence && selectedEvidence.height) > 0
      ? Number(selectedEvidence.height)
      : evidenceImage && Number(evidenceImage.naturalHeight) > 0
        ? Number(evidenceImage.naturalHeight)
        : 1;
  const evidenceAspect = evidenceSourceHeight > 0 ? evidenceSourceWidth / evidenceSourceHeight : 16 / 9;
  const clampedAspect = clamp(evidenceAspect, 0.8, 2.4);
  const canonicalViewerWidth = Math.max(1, Math.round(Number(canonicalMediaRect.width) || 1));
  const canonicalViewerHeight = Math.max(1, Math.round(Number(canonicalMediaRect.height) || 1));
  const canonicalBaseInset = 1;
  const canonicalSideBorder = Math.max(1, canonicalViewerHeight * 0.018);
  const canonicalTopBorder = canonicalSideBorder;
  const canonicalNameHeight = Math.max(1, canonicalViewerHeight * 0.08);
  const canonicalPreferredImageHeight = Math.max(
    1,
    canonicalViewerHeight - canonicalTopBorder - canonicalNameHeight - canonicalBaseInset
  );
  const canonicalMaxImageWidth = Math.max(1, canonicalViewerWidth - canonicalSideBorder * 2);
  let canonicalImageWidth = canonicalPreferredImageHeight * clampedAspect;
  let canonicalImageHeight = canonicalPreferredImageHeight;
  if (canonicalImageWidth > canonicalMaxImageWidth) {
    canonicalImageWidth = canonicalMaxImageWidth;
    canonicalImageHeight = Math.max(1, canonicalImageWidth / clampedAspect);
  }
  const canonicalButtonWidth = Math.max(1, canonicalImageWidth + canonicalSideBorder * 2);
  const canonicalButtonHeight = Math.max(
    1,
    canonicalImageHeight + canonicalTopBorder + canonicalNameHeight + canonicalBaseInset
  );
  const canonicalButtonRect = {
    x: (canonicalViewerWidth - canonicalButtonWidth) / 2,
    y: (canonicalViewerHeight - canonicalButtonHeight) / 2,
    width: canonicalButtonWidth,
    height: canonicalButtonHeight,
  };
  const canonicalImageDisplayRect = {
    x: canonicalButtonRect.x + canonicalSideBorder,
    y: canonicalButtonRect.y + canonicalTopBorder,
    width: Math.max(1, canonicalImageWidth),
    height: Math.max(1, canonicalImageHeight),
  };
  const canonicalCaptionRect = {
    x: canonicalButtonRect.x,
    y: canonicalButtonRect.y + canonicalButtonRect.height - canonicalNameHeight,
    width: canonicalButtonRect.width,
    height: canonicalNameHeight,
  };
  const viewerScaleX = activeMediaRect.width / canonicalViewerWidth;
  const viewerScaleY = activeMediaRect.height / canonicalViewerHeight;
  const mapCanonicalViewerRectToStage = (rect) => {
    if (!rect) {
      return null;
    }
    return {
      x: activeMediaRect.x + Number(rect.x || 0) * viewerScaleX,
      y: activeMediaRect.y + Number(rect.y || 0) * viewerScaleY,
      width: Math.max(1, Number(rect.width || 1) * viewerScaleX),
      height: Math.max(1, Number(rect.height || 1) * viewerScaleY),
    };
  };
  const viewerBackingRect = mapCanonicalViewerRectToStage(canonicalButtonRect);
  const viewerImageDisplayRect = mapCanonicalViewerRectToStage(canonicalImageDisplayRect);
  const captionRect = mapCanonicalViewerRectToStage(canonicalCaptionRect);
  const captionBitmapWidth = Math.max(1, canonicalCaptionRect.width);
  const captionBitmapHeight = Math.max(1, canonicalCaptionRect.height);
  const maxCaptionFontByHeight = Math.max(9, Math.round(captionBitmapHeight * 0.8));
  const maxCaptionFontByWidth = Math.max(
    9,
    Math.floor((captionBitmapWidth * 0.92) / Math.max(1, evidenceLabel.length * 0.56))
  );
  const captionFontSize = Math.max(9, Math.min(maxCaptionFontByHeight, maxCaptionFontByWidth));
  const drawEvidenceCaptionDirectly = () => {
    if (!captionRect || captionRect.width <= 1 || captionRect.height <= 1) {
      return;
    }
    const labelBitmap = getLevelPreviewGlowTextBitmap(
      evidenceLabel,
      captionBitmapWidth,
      captionBitmapHeight,
      captionFontSize
    );
    if (labelBitmap) {
      stageCtx.drawImage(labelBitmap, captionRect.x, captionRect.y, captionRect.width, captionRect.height);
    } else {
      drawLevelPreviewCanvasGlowText(
        stageCtx,
        evidenceLabel,
        captionRect.x + captionRect.width / 2,
        captionRect.y + captionRect.height / 2,
        captionFontSize
      );
    }
  };
  const viewerLayerCtx = getLevelPreviewEvidenceViewerLayerContext(canonicalViewerWidth, canonicalViewerHeight);
  const viewerLayerCanvas = levelPreviewEvidenceViewerLayerCanvas;
  const canUseViewerLayer = Boolean(viewerLayerCtx && viewerLayerCanvas);
  let imageRectCanonical = null;
  let imageRect = null;
  if (canUseViewerLayer) {
    viewerLayerCtx.clearRect(0, 0, canonicalViewerWidth, canonicalViewerHeight);
    viewerLayerCtx.fillStyle = "#000000";
    viewerLayerCtx.fillRect(
      canonicalButtonRect.x,
      canonicalButtonRect.y,
      canonicalButtonRect.width,
      canonicalButtonRect.height
    );
    if (evidenceImage) {
      imageRectCanonical = drawLevelPreviewContainedImage(viewerLayerCtx, evidenceImage, canonicalImageDisplayRect, {
        fitMode: "contain",
        clipToRect: true,
      });
    }
    if (canonicalCaptionRect && canonicalCaptionRect.width > 1 && canonicalCaptionRect.height > 1) {
      const labelBitmap = getLevelPreviewGlowTextBitmap(
        evidenceLabel,
        captionBitmapWidth,
        captionBitmapHeight,
        captionFontSize
      );
      if (labelBitmap) {
        viewerLayerCtx.drawImage(
          labelBitmap,
          canonicalCaptionRect.x,
          canonicalCaptionRect.y,
          canonicalCaptionRect.width,
          canonicalCaptionRect.height
        );
      } else {
        drawLevelPreviewCanvasGlowText(
          viewerLayerCtx,
          evidenceLabel,
          canonicalCaptionRect.x + canonicalCaptionRect.width / 2,
          canonicalCaptionRect.y + canonicalCaptionRect.height / 2,
          captionFontSize
        );
      }
    }
    stageCtx.save();
    stageCtx.beginPath();
    stageCtx.rect(activeMediaRect.x, activeMediaRect.y, activeMediaRect.width, activeMediaRect.height);
    stageCtx.clip();
    drawLevelPreviewImageAtRect(stageCtx, viewerLayerCanvas, activeMediaRect, {
      highQualityResample: false,
      colorTune: false,
      sharpen: true,
      pixelAlign: true,
    });
    stageCtx.restore();
    if (imageRectCanonical) {
      imageRect = mapCanonicalViewerRectToStage(imageRectCanonical);
    }
  } else {
    if (viewerBackingRect) {
      stageCtx.fillStyle = "#000000";
      stageCtx.fillRect(
        viewerBackingRect.x,
        viewerBackingRect.y,
        viewerBackingRect.width,
        viewerBackingRect.height
      );
    }
    imageRect = evidenceImage
      ? drawLevelPreviewContainedImage(stageCtx, evidenceImage, viewerImageDisplayRect, {
          fitMode: "contain",
          clipToRect: true,
        })
      : null;
    drawEvidenceCaptionDirectly();
  }

  if (!evidenceImage || !imageRect) {
    drawLevelPreviewCanvasGlowText(
      stageCtx,
      "Loading evidence image...",
      viewerImageDisplayRect.x + viewerImageDisplayRect.width / 2,
      viewerImageDisplayRect.y + viewerImageDisplayRect.height / 2,
      clamp(Math.round(Math.min(viewerImageDisplayRect.width, viewerImageDisplayRect.height) * 0.04), 12, 34)
    );
    if (!canUseViewerLayer) {
      drawEvidenceCaptionDirectly();
    }
    if (showCloseButton && !viewerOpenAnimation.isAnimating) {
      stageCtx.save();
      drawLevelPreviewCanvasCloseButton(stageCtx, closeRect);
      stageCtx.restore();
      addLevelPreviewStageRectHitRegion("viewer-close", closeRect);
    }
    return;
  }

  const evidenceWidth = Number(selectedEvidence.width) > 0 ? Number(selectedEvidence.width) : evidenceImage.naturalWidth || 1;
  const evidenceHeight = Number(selectedEvidence.height) > 0 ? Number(selectedEvidence.height) : evidenceImage.naturalHeight || 1;
  const scaleX = imageRect.width / evidenceWidth;
  const scaleY = imageRect.height / evidenceHeight;
  const hotspotScale = Math.min(scaleX, scaleY);
  const hotspots = Array.isArray(selectedEvidence.hotspots) ? selectedEvidence.hotspots.filter((entry) => Boolean(entry)) : [];
  const dialogHotspot = levelPreviewState.dialogHotspotId
    ? hotspots.find((entry) => entry && entry.id === levelPreviewState.dialogHotspotId) || null
    : null;
  const isHotspotOverlayOpen = Boolean(levelPreviewState.dialogHotspotId);
  if (isHotspotOverlayOpen) {
    addLevelPreviewStageRectHitRegion("scene-image", imageRect);
  }
  if (isHotspotOverlayOpen && levelPreviewStageHoveredHotspotId) {
    levelPreviewStageHoveredHotspotId = "";
  }
  const hotspotParticleTimeMs = performance.now();
  stageCtx.save();
  stageCtx.beginPath();
  stageCtx.rect(
    viewerImageDisplayRect.x,
    viewerImageDisplayRect.y,
    viewerImageDisplayRect.width,
    viewerImageDisplayRect.height
  );
  stageCtx.clip();
  if (!isHotspotOverlayOpen && !viewerOpenAnimation.isAnimating) {
    hotspots.forEach((hotspot) => {
      const cx = Number(hotspot.x);
      const cy = Number(hotspot.y);
      const radius = Number(hotspot.radius);
      if (!Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(radius) || radius <= 0) {
        return;
      }
      const canvasCx = imageRect.x + cx * scaleX;
      const canvasCy = imageRect.y + cy * scaleY;
      const canvasRadius = Math.max(6, radius * hotspotScale);
      const circleRegion = { cx: canvasCx, cy: canvasCy, radius: canvasRadius };
      if (!doesLevelPreviewStageCircleIntersectRect(circleRegion, viewerImageDisplayRect)) {
        return;
      }
      const isHovered = levelPreviewStageHoveredHotspotId && hotspot.id === levelPreviewStageHoveredHotspotId;
      drawLevelPreviewHotspotParticleField(stageCtx, circleRegion, hotspot.id, {
        isHovered,
        timeMs: hotspotParticleTimeMs,
      });
      addLevelPreviewStageCircleHitRegion("hotspot", circleRegion, { hotspotId: hotspot.id });
    });
  }
  stageCtx.restore();

  if (hotspots.length && !levelPreviewState.dialogHotspotId) {
    queueLevelPreviewStageCanvasRedraw();
  }

  if (showCloseButton && !viewerOpenAnimation.isAnimating) {
    stageCtx.save();
    drawLevelPreviewCanvasCloseButton(stageCtx, closeRect);
    stageCtx.restore();
    addLevelPreviewStageRectHitRegion("viewer-close", closeRect);
  }

  if (levelPreviewState.dialogHotspotId) {
    if (dialogHotspot) {
      const overlayOriginPoint = {
        x: imageRect.x + Number(dialogHotspot.x || 0) * scaleX,
        y: imageRect.y + Number(dialogHotspot.y || 0) * scaleY,
      };
      drawLevelPreviewHotspotDialogOverlay(stageCtx, contentRect, dialogHotspot, gameRect, {
        originPoint: overlayOriginPoint,
        anchorRect: imageRect,
      });
    } else {
      levelPreviewState.dialogHotspotId = null;
      resetLevelPreviewDialogInventorySelection();
    }
  }
}

function renderLevelPreviewEvidenceStage(level, evidenceEntries, selectedEvidence) {
  if (!elements.levelPreviewStageCanvas || !levelPreviewStageCtx) {
    return;
  }
  elements.levelPreviewStageCanvas.classList.remove("hidden");
  const resolution = syncLevelPreviewStageCanvasResolution();
  if (!resolution) {
    return;
  }
  const { width, height } = resolution;
  clearLevelPreviewStageHitRegions();
  levelPreviewStageCtx.clearRect(0, 0, width, height);
  const gameRect = getLevelPreviewFittedGameRect(width, height);
  levelPreviewStageCtx.fillStyle = LEVEL_PREVIEW_BOXING_COLOR;
  levelPreviewStageCtx.fillRect(0, 0, width, height);
  const backgroundRender = drawLevelPreviewBackgroundForSection(levelPreviewStageCtx, gameRect, "evidence");
  if (backgroundRender.status !== "ready") {
    levelPreviewStageCtx.fillStyle = "#000";
    levelPreviewStageCtx.fillRect(gameRect.x, gameRect.y, gameRect.width, gameRect.height);
  }
  const layout = getLevelPreviewStageLayout(gameRect.width, gameRect.height, gameRect.x, gameRect.y, {
    backgroundTargetRects: backgroundRender.targetRects,
  });
  drawLevelPreviewStageSections(levelPreviewStageCtx, layout, {
    activeSection: levelPreviewState.activeSection,
    interactive: true,
    backgroundTargetRects: backgroundRender.targetRects,
  });
  addLevelPreviewBackgroundTargetHitRegions(backgroundRender.targetRects);

  if (!Array.isArray(evidenceEntries) || !evidenceEntries.length) {
    levelPreviewState.isViewerOpen = false;
    resetLevelPreviewEvidenceViewerOpenAnimation();
    levelPreviewState.dialogHotspotId = null;
    resetLevelPreviewDialogInventorySelection();
    levelPreviewStageHoveredHotspotId = "";
    levelPreviewStageHoveredThumbEvidenceId = "";
    levelPreviewStageHoveredInventoryItemId = "";
    drawLevelPreviewCanvasMessageInRect(levelPreviewStageCtx, layout.contentRect, "No evidence photos in this level yet.");
    drawLevelPreviewHintsButton(levelPreviewStageCtx, layout, { activeSection: levelPreviewState.activeSection });
    drawLevelPreviewHintOverlay(levelPreviewStageCtx, layout, level);
    drawLevelPreviewQuitWindowOverlay(levelPreviewStageCtx, gameRect);
    drawLevelPreviewStageCursorOverlay(levelPreviewStageCtx, gameRect);
    return;
  }

  const singleEvidenceOnly = evidenceEntries.length === 1;
  if (singleEvidenceOnly) {
    const loneEvidence = evidenceEntries[0];
    if (loneEvidence && loneEvidence.id) {
      levelPreviewState.evidenceId = loneEvidence.id;
    }
    levelPreviewState.isViewerOpen = true;
  }

  if ((!selectedEvidence || !selectedEvidence.sourceImage) && !singleEvidenceOnly) {
    levelPreviewState.isViewerOpen = false;
    resetLevelPreviewEvidenceViewerOpenAnimation();
  }
  if (!levelPreviewState.isViewerOpen) {
    resetLevelPreviewEvidenceViewerOpenAnimation();
    levelPreviewState.dialogHotspotId = null;
    resetLevelPreviewDialogInventorySelection();
    levelPreviewStageHoveredHotspotId = "";
    levelPreviewStageHoveredInventoryItemId = "";
    drawLevelPreviewEvidenceGrid(
      levelPreviewStageCtx,
      layout.contentRect,
      evidenceEntries,
      gameRect
    );
    drawLevelPreviewHintsButton(levelPreviewStageCtx, layout, { activeSection: levelPreviewState.activeSection });
    drawLevelPreviewHintOverlay(levelPreviewStageCtx, layout, level);
    drawLevelPreviewQuitWindowOverlay(levelPreviewStageCtx, gameRect);
    drawLevelPreviewStageCursorOverlay(levelPreviewStageCtx, gameRect);
    return;
  }

  drawLevelPreviewEvidenceViewer(
    levelPreviewStageCtx,
    layout.contentRect,
    selectedEvidence,
    gameRect,
    { showCloseButton: !singleEvidenceOnly }
  );
  drawLevelPreviewHintsButton(levelPreviewStageCtx, layout, { activeSection: levelPreviewState.activeSection });
  drawLevelPreviewHintOverlay(levelPreviewStageCtx, layout, level);
  drawLevelPreviewQuitWindowOverlay(levelPreviewStageCtx, gameRect);
  drawLevelPreviewStageCursorOverlay(levelPreviewStageCtx, gameRect);
}

function renderLevelPreviewSettingsStage() {
  if (!elements.levelPreviewStageCanvas || !levelPreviewStageCtx) {
    return;
  }
  elements.levelPreviewStageCanvas.classList.remove("hidden");
  const resolution = syncLevelPreviewStageCanvasResolution();
  if (!resolution) {
    return;
  }
  const { width, height } = resolution;
  clearLevelPreviewStageHitRegions();
  levelPreviewStageCtx.clearRect(0, 0, width, height);
  const gameRect = getLevelPreviewFittedGameRect(width, height);
  levelPreviewStageCtx.fillStyle = LEVEL_PREVIEW_BOXING_COLOR;
  levelPreviewStageCtx.fillRect(0, 0, width, height);
  const backgroundRender = drawLevelPreviewBackgroundForSection(levelPreviewStageCtx, gameRect, "settings");
  if (backgroundRender.status !== "ready") {
    levelPreviewStageCtx.fillStyle = "#000";
    levelPreviewStageCtx.fillRect(gameRect.x, gameRect.y, gameRect.width, gameRect.height);
  }
  const layout = getLevelPreviewStageLayout(gameRect.width, gameRect.height, gameRect.x, gameRect.y, {
    backgroundTargetRects: backgroundRender.targetRects,
  });
  drawLevelPreviewStageSections(levelPreviewStageCtx, layout, {
    activeSection: "settings",
    interactive: true,
    backgroundTargetRects: backgroundRender.targetRects,
  });
  addLevelPreviewBackgroundTargetHitRegions(backgroundRender.targetRects);
  drawLevelPreviewSettingsGuiAssets(levelPreviewStageCtx, backgroundRender);
  if (backgroundRender.status === "missing") {
    drawLevelPreviewCanvasMessageInRect(
      levelPreviewStageCtx,
      layout.contentRect,
      "No GUI background image is flagged yet."
    );
    drawLevelPreviewQuitWindowOverlay(levelPreviewStageCtx, gameRect);
    drawLevelPreviewStageCursorOverlay(levelPreviewStageCtx, gameRect);
    return;
  }
  drawLevelPreviewQuitWindowOverlay(levelPreviewStageCtx, gameRect);
  drawLevelPreviewStageCursorOverlay(levelPreviewStageCtx, gameRect);
}

function handleLevelPreviewStageCanvasClick(event) {
  if (
    !elements.levelPreviewModal ||
    elements.levelPreviewModal.classList.contains("hidden") ||
    !elements.levelPreviewStageCanvas ||
    elements.levelPreviewStageCanvas.classList.contains("hidden")
  ) {
    return;
  }
  if (Date.now() < levelPreviewSettingsSliderState.suppressClickUntil) {
    return;
  }
  const point = getCanvasPoint(event, elements.levelPreviewStageCanvas);
  if (isRuntimeAnswerSheetCompletionHoldUiLockActive()) {
    if (tryHandleRuntimeAnswerSheetCompletionHoldInput(event)) {
      return;
    }
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
    if (typeof event.stopPropagation === "function") {
      event.stopPropagation();
    }
    return;
  }
  if (levelPreviewState.quitWindowOpen) {
    const quitAction = getLevelPreviewQuitWindowActionAtCanvasPoint(point);
    if (quitAction === "yes") {
      void requestRuntimeQuitToDesktop();
      return;
    }
    if (quitAction === "no") {
      closeLevelPreviewQuitWindow();
    }
    return;
  }
  if (handleRuntimeFrontFlowClick(point)) {
    return;
  }
  let hit = findLevelPreviewStageHitRegion(point);
  if (!hit) {
    const hoveredSectionTabSectionId = getLevelPreviewSectionTabHoverSectionId(point);
    if (hoveredSectionTabSectionId) {
      hit = {
        type: "section-tab",
        data: { sectionId: hoveredSectionTabSectionId },
      };
    }
  }
  if (!hit) {
    return;
  }
  if (levelPreviewState.hintOverlayOpen) {
    if (levelPreviewState.suppressHintOverlayClick) {
      levelPreviewState.suppressHintOverlayClick = false;
      return;
    }
    if (hit.type === "hint-next-button") {
      levelPreviewState.hintNextButtonPressed = false;
      return;
    }
    if (hit.type === "hint-overlay-close") {
      closeLevelPreviewHintOverlay();
      renderLevelPreviewModal();
      return;
    }
    if (String(hit.type || "").startsWith("hint-overlay")) {
      const underlyingHit = findLevelPreviewStageHitRegionExcludingTypes(point, [
        "hint-overlay-backdrop",
        "hint-overlay-image",
        "hint-overlay-close",
        "hint-next-button",
      ]);
      if (underlyingHit && underlyingHit.type === "background-target") {
        closeLevelPreviewHintOverlay();
        hit = underlyingHit;
      } else {
        if (hit.type === "hint-overlay-backdrop") {
          closeLevelPreviewHintOverlay();
          renderLevelPreviewModal();
        }
        return;
      }
    }
  }
  if (hit.type === "hints-button") {
    setLevelPreviewHintsButtonPressed(false);
    const opened = openLevelPreviewHintOverlay(getLevelPreviewLevel());
    if (!opened) {
      window.alert("No hint images assigned to this level yet.");
      return;
    }
    renderLevelPreviewModal();
    return;
  }
  if (hit.type === "section-tab" && hit.data && hit.data.sectionId) {
    const targetSection = String(hit.data.sectionId || "");
    if (LEVEL_PREVIEW_STAGE_SECTION_ORDER.includes(targetSection) && targetSection !== levelPreviewState.activeSection) {
      levelPreviewState.activeSection = targetSection;
      if (targetSection === "answers") {
        preloadLevelPreviewAnswerSheetAssets(getLevelPreviewLevel());
      }
      levelPreviewState.isViewerOpen = false;
      levelPreviewState.dialogHotspotId = null;
      resetLevelPreviewDialogInventorySelection();
      levelPreviewStageHoveredHotspotId = "";
      levelPreviewStageHoveredThumbEvidenceId = "";
      levelPreviewStageHoveredInventoryItemId = "";
      levelPreviewStageHoveredInventoryInterfaceTabId = "";
      if (IS_RUNTIME_MODE && targetSection === "settings") {
        void syncRuntimeFullscreenCheckboxFromHost();
      }
      renderLevelPreviewModal();
    }
    return;
  }
  if (levelPreviewState.dialogHotspotId && hit.type === "scene-image") {
    const nonSceneHit = findLevelPreviewStageHitRegionExcludingTypes(point, ["scene-image"]);
    if (nonSceneHit && nonSceneHit.type === "background-target") {
      hit = nonSceneHit;
    }
  }
  if (levelPreviewState.dialogHotspotId && hit.type !== "hints-button" && !isLevelPreviewDialogOverlayHitType(hit.type)) {
    const backgroundTargetHit = findLevelPreviewStageHitRegionByType(point, "background-target");
    if (backgroundTargetHit) {
      hit = backgroundTargetHit;
    }
  }
  if (hit.type === "background-target" && hit.data && hit.data.imageId) {
    const nextImageId = String(hit.data.imageId || "");
    if (!nextImageId) {
      return;
    }
    const backgroundEntries = getLevelPreviewBackgroundEntries();
    const targetEntry = backgroundEntries.find((entry) => entry && entry.id === nextImageId);
    if (!targetEntry) {
      return;
    }
    const inferredSection = inferLevelPreviewSectionFromBackgroundEntry(targetEntry);
    const targetSection = LEVEL_PREVIEW_STAGE_SECTION_ORDER.includes(inferredSection)
      ? inferredSection
      : levelPreviewState.activeSection;
    const stateMap = ensureLevelPreviewBackgroundImageStateMap();
    const previousSectionImageId = targetSection ? String(stateMap[targetSection] || "") : "";
    if (targetSection) {
      stateMap[targetSection] = targetEntry.id;
    }
    const didSectionImageChange = targetSection ? String(stateMap[targetSection] || "") !== previousSectionImageId : false;
    if (targetSection && targetSection === levelPreviewState.activeSection) {
      if (targetSection === "evidence") {
        closeLevelPreviewViewer();
        return;
      }
      if (didSectionImageChange) {
        renderLevelPreviewModal();
      }
      return;
    }
    if (targetSection && targetSection !== levelPreviewState.activeSection) {
      levelPreviewState.activeSection = targetSection;
      if (targetSection === "answers") {
        preloadLevelPreviewAnswerSheetAssets(getLevelPreviewLevel());
      }
      if (IS_RUNTIME_MODE && targetSection === "settings") {
        void syncRuntimeFullscreenCheckboxFromHost();
      }
    }
    levelPreviewState.isViewerOpen = false;
    levelPreviewState.dialogHotspotId = null;
    resetLevelPreviewDialogInventorySelection();
    levelPreviewStageHoveredHotspotId = "";
    levelPreviewStageHoveredThumbEvidenceId = "";
    levelPreviewStageHoveredInventoryItemId = "";
    renderLevelPreviewModal();
    return;
  }
  if (levelPreviewState.activeSection === "settings" && hit.type === "settings-fullscreen-checkbox") {
    levelPreviewSettingsCheckboxState.checked = !levelPreviewSettingsCheckboxState.checked;
    playLevelPreviewSoundEffect(levelPreviewSettingsCheckboxState.checked ? "checkboxClick" : "checkboxUncheck");
    if (IS_RUNTIME_MODE) {
      void applyRuntimeFullscreenCheckboxState(levelPreviewSettingsCheckboxState.checked);
    }
    renderLevelPreviewModal();
    return;
  }
  if (levelPreviewState.activeSection === "settings" && hit.type === "settings-exit-to-desktop") {
    openLevelPreviewQuitWindow({ forceRender: true });
    return;
  }
  if (levelPreviewState.activeSection !== "evidence") {
    return;
  }
  if (hit.type === "thumb" && hit.data && hit.data.evidenceId) {
    levelPreviewState.evidenceId = hit.data.evidenceId;
    levelPreviewState.isViewerOpen = true;
    levelPreviewState.dialogHotspotId = null;
    resetLevelPreviewDialogInventorySelection();
    levelPreviewStageHoveredThumbEvidenceId = "";
    levelPreviewStageHoveredInventoryItemId = "";
    startLevelPreviewEvidenceViewerOpenAnimation(levelPreviewState.evidenceId, {
      x: Number(hit.x || 0) + Number(hit.width || 0) / 2,
      y: Number(hit.y || 0) + Number(hit.height || 0) / 2,
    });
    renderLevelPreviewModal();
    return;
  }
  if (hit.type === "viewer-close") {
    closeLevelPreviewViewer();
    return;
  }
  if (hit.type === "inventory-panel") {
    const hotspot = getLevelPreviewDialogHotspot();
    if (!hotspot || normalizeHotspotType(hotspot.type) !== HOTSPOT_TYPE_INVENTORY) {
      return;
    }
    const isInventoryInterfaceOpen = Boolean(
      levelPreviewState.dialogInventoryItemId || levelPreviewState.dialogInventoryInterfaceImageId
    );
    if (!isInventoryInterfaceOpen) {
      return;
    }
    resetLevelPreviewDialogInventorySelection();
    renderLevelPreviewModal();
    return;
  }
  if (hit.type === "inventory-interface-panel") {
    return;
  }
  if (hit.type === "inventory-item" && hit.data && hit.data.itemId) {
    const hotspot = getLevelPreviewDialogHotspot();
    if (!hotspot || normalizeHotspotType(hotspot.type) !== HOTSPOT_TYPE_INVENTORY) {
      return;
    }
    const itemId = String(hit.data.itemId || "");
    if (!itemId) {
      return;
    }
    const item =
      Array.isArray(hotspot.inventoryItems)
        ? hotspot.inventoryItems.find((entry) => entry && entry.id === itemId)
        : null;
    if (!item) {
      return;
    }
    const interfaceImages = item.isComputerInterface
      ? getAssignedInterfaceImagesByIds(item.computerInterfaceImageIds)
      : [];
    if (interfaceImages.length) {
      preloadLevelPreviewInterfaceImagesByIds(item.computerInterfaceImageIds);
      startLevelPreviewInventoryInterfaceOpenAnimation(
        hotspot.id,
        item.id,
        interfaceImages[0].id,
        {
          x: Number(hit.x || 0) + Number(hit.width || 0) / 2,
          y: Number(hit.y || 0) + Number(hit.height || 0) / 2,
        }
      );
      levelPreviewState.dialogInventoryItemId = item.id;
      levelPreviewState.dialogInventoryInterfaceImageId = interfaceImages[0].id;
      renderLevelPreviewModal();
      return;
    }

    if (!item.allowLargeView) {
      return;
    }
    startLevelPreviewInventoryInterfaceOpenAnimation(
      hotspot.id,
      item.id,
      LEVEL_PREVIEW_INVENTORY_LARGE_VIEW_ANIMATION_ID,
      {
        x: Number(hit.x || 0) + Number(hit.width || 0) / 2,
        y: Number(hit.y || 0) + Number(hit.height || 0) / 2,
      }
    );
    levelPreviewState.dialogInventoryItemId = item.id;
    levelPreviewState.dialogInventoryInterfaceImageId = null;
    renderLevelPreviewModal();
    return;
  }
  if (hit.type === "dialog-interface-trigger" && hit.data && hit.data.interfaceImageId) {
    const hotspot = getLevelPreviewDialogHotspot();
    if (!hotspot || normalizeHotspotType(hotspot.type) !== HOTSPOT_TYPE_INVENTORY) {
      return;
    }
    const nextInterfaceImageId = String(hit.data.interfaceImageId || "");
    if (!nextInterfaceImageId || levelPreviewState.dialogInventoryInterfaceImageId === nextInterfaceImageId) {
      return;
    }
    resetLevelPreviewInventoryInterfaceOpenAnimation();
    levelPreviewState.dialogInventoryInterfaceImageId = nextInterfaceImageId;
    renderLevelPreviewModal();
    return;
  }
  if (levelPreviewState.dialogHotspotId && hit.type === "scene-image") {
    closeLevelPreviewHotspotOverlay();
    renderLevelPreviewModal();
    return;
  }
  if (hit.type === "hotspot" && hit.data && hit.data.hotspotId) {
    const level = getLevelPreviewLevel();
    const evidence = getLevelPreviewEvidence(level);
    if (!evidence || !Array.isArray(evidence.hotspots)) {
      return;
    }
    const hotspot = evidence.hotspots.find((entry) => entry && entry.id === hit.data.hotspotId);
    if (!hotspot) {
      return;
    }
    openLevelPreviewHotspotOverlay(hotspot);
    renderLevelPreviewModal();
    return;
  }
  if (hit.type === "dialog-close" || hit.type === "dialog-backdrop") {
    closeLevelPreviewHotspotOverlay();
    renderLevelPreviewModal();
  }
}

function isLevelPreviewAnswerSheetInteractiveHover(point) {
  if (
    !point ||
    isRuntimeAnswerSheetCompletionHoldUiLockActive() ||
    levelPreviewState.activeSection !== "answers" ||
    !answerSheetEditor.previewOnly ||
    !answerSheetEditor.testMode
  ) {
    return false;
  }
  const level = getAnswerSheetEditorLevel();
  const answerSheet = level ? getAnswerSheetForLevel(level) : null;
  const viewport = answerSheetEditor.viewport;
  if (
    !answerSheet ||
    !viewport ||
    !Number.isFinite(Number(viewport.drawX)) ||
    !Number.isFinite(Number(viewport.drawY)) ||
    !Number.isFinite(Number(viewport.drawWidth)) ||
    !Number.isFinite(Number(viewport.drawHeight)) ||
    !Number.isFinite(Number(viewport.scale)) ||
    Number(viewport.scale) <= 0
  ) {
    return false;
  }
  if (
    point.x < viewport.drawX ||
    point.x > viewport.drawX + viewport.drawWidth ||
    point.y < viewport.drawY ||
    point.y > viewport.drawY + viewport.drawHeight
  ) {
    return false;
  }
  const imagePoint = {
    x: clamp((point.x - viewport.drawX) / viewport.scale, 0, viewport.imageWidth),
    y: clamp((point.y - viewport.drawY) / viewport.scale, 0, viewport.imageHeight),
  };
  if (findAnswerSheetTestTokenAtImagePoint(answerSheet, imagePoint)) {
    return true;
  }
  return Boolean(findAnswerSheetTestCheckboxAtImagePoint(answerSheet, imagePoint));
}

function isLevelPreviewSettingsInteractiveHover(point) {
  if (!point || levelPreviewState.activeSection !== "settings") {
    return false;
  }
  const pointInRect = (rect, padding = 0) => {
    if (
      !rect ||
      !Number.isFinite(Number(rect.x)) ||
      !Number.isFinite(Number(rect.y)) ||
      !Number.isFinite(Number(rect.width)) ||
      !Number.isFinite(Number(rect.height))
    ) {
      return false;
    }
    const pad = Math.max(0, Number(padding) || 0);
    return (
      point.x >= Number(rect.x) - pad &&
      point.x <= Number(rect.x) + Number(rect.width) + pad &&
      point.y >= Number(rect.y) - pad &&
      point.y <= Number(rect.y) + Number(rect.height) + pad
    );
  };
  const metrics = levelPreviewSettingsSliderState.renderMetrics;
  if (metrics && (pointInRect(metrics.trackRect, 4) || pointInRect(metrics.handleRect, 4))) {
    return true;
  }
  if (pointInRect(levelPreviewSettingsCheckboxState.renderRect, 4)) {
    return true;
  }
  const stageCanvas = elements.levelPreviewStageCanvas;
  if (!stageCanvas) {
    return false;
  }
  const canvasRect = stageCanvas.getBoundingClientRect();
  const canvasWidth = Number(canvasRect.width) || 0;
  const canvasHeight = Number(canvasRect.height) || 0;
  if (canvasWidth <= 0 || canvasHeight <= 0) {
    return false;
  }
  const gameRect = getLevelPreviewFittedGameRect(canvasWidth, canvasHeight);
  if (!gameRect) {
    return false;
  }
  const sliderValue = getLevelPreviewSettingsSliderValue();
  const trackCanonicalRect = {
    x: SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_X,
    y: SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_Y,
    width: SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_WIDTH,
    height: SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_HEIGHT,
  };
  const handleCenterCanonicalX =
    SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_X +
    SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_WIDTH * sliderValue;
  const handleCanonicalRect = {
    x: handleCenterCanonicalX - SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_WIDTH / 2,
    y:
      SETTINGS_PREVIEW_VOLUME_SLIDER_FILL_CANONICAL_Y +
      (SETTINGS_PREVIEW_VOLUME_SLIDER_FALLBACK_CANONICAL_HEIGHT -
        SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_HEIGHT) /
        2,
    width: SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_WIDTH,
    height: SETTINGS_PREVIEW_VOLUME_SLIDER_HANDLE_FALLBACK_CANONICAL_HEIGHT,
  };
  const checkboxCanonicalRect = {
    x: SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_CANONICAL_X,
    y: SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_CANONICAL_Y,
    width: SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_FALLBACK_CANONICAL_WIDTH,
    height: SETTINGS_PREVIEW_FULLSCREEN_CHECKBOX_FALLBACK_CANONICAL_HEIGHT,
  };
  const exitToDesktopCanonicalRect = {
    x: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_X,
    y: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_Y,
    width: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_WIDTH,
    height: SETTINGS_PREVIEW_EXIT_TO_DESKTOP_CANONICAL_HEIGHT,
  };
  const fallbackTrackRect = mapLevelPreviewCanonicalRectToCanvasRect(trackCanonicalRect, gameRect);
  const fallbackHandleRect = mapLevelPreviewCanonicalRectToCanvasRect(handleCanonicalRect, gameRect);
  const fallbackCheckboxRect = mapLevelPreviewCanonicalRectToCanvasRect(checkboxCanonicalRect, gameRect);
  const fallbackExitToDesktopRect = mapLevelPreviewCanonicalRectToCanvasRect(exitToDesktopCanonicalRect, gameRect);
  if (
    pointInRect(fallbackTrackRect, 6) ||
    pointInRect(fallbackHandleRect, 6) ||
    pointInRect(fallbackCheckboxRect, 6) ||
    pointInRect(fallbackExitToDesktopRect, 6)
  ) {
    return true;
  }
  return false;
}

function getLevelPreviewSectionTabHoverSectionId(point) {
  if (!point || !elements.levelPreviewStageCanvas) {
    return "";
  }
  const sectionTabHit = findLevelPreviewStageHitRegionByType(point, "section-tab");
  if (sectionTabHit && sectionTabHit.data && sectionTabHit.data.sectionId) {
    const sectionId = String(sectionTabHit.data.sectionId || "");
    if (sectionId && sectionId !== levelPreviewState.activeSection) {
      return sectionId;
    }
  }
  const backgroundTargetHit = findLevelPreviewStageHitRegionByType(point, "background-target");
  if (backgroundTargetHit && backgroundTargetHit.data && backgroundTargetHit.data.imageId) {
    const sectionId = getLevelPreviewSectionIdForBackgroundImageId(backgroundTargetHit.data.imageId);
    if (sectionId && sectionId !== levelPreviewState.activeSection) {
      return sectionId;
    }
  }
  const hasExplicitSectionSwitchHitRegions = levelPreviewStageHitRegions.some((region) => {
    if (!region || !region.type) {
      return false;
    }
    if (region.type === "section-tab" && region.data && region.data.sectionId) {
      const sectionId = String(region.data.sectionId || "");
      return Boolean(sectionId && sectionId !== levelPreviewState.activeSection);
    }
    if (region.type === "background-target" && region.data && region.data.imageId) {
      const sectionId = getLevelPreviewSectionIdForBackgroundImageId(region.data.imageId);
      return Boolean(sectionId && sectionId !== levelPreviewState.activeSection);
    }
    return false;
  });
  if (hasExplicitSectionSwitchHitRegions) {
    return "";
  }
  const stageCanvas = elements.levelPreviewStageCanvas;
  const canvasRect = stageCanvas.getBoundingClientRect();
  const canvasWidth = Number(canvasRect.width) || 0;
  const canvasHeight = Number(canvasRect.height) || 0;
  if (canvasWidth <= 0 || canvasHeight <= 0) {
    return "";
  }
  const gameRect = getLevelPreviewFittedGameRect(canvasWidth, canvasHeight);
  if (!gameRect) {
    return "";
  }
  for (const sectionId of LEVEL_PREVIEW_STAGE_SECTION_ORDER) {
    if (!sectionId || sectionId === levelPreviewState.activeSection) {
      continue;
    }
    const canonicalRect = getDefaultGuiBackgroundTriggerRectForSection(
      sectionId,
      LEVEL_PREVIEW_GAME_NATIVE_WIDTH,
      LEVEL_PREVIEW_GAME_NATIVE_HEIGHT
    );
    const canvasTargetRect = mapLevelPreviewCanonicalRectToCanvasRect(canonicalRect, gameRect);
    if (
      canvasTargetRect &&
      point.x >= Number(canvasTargetRect.x) &&
      point.x <= Number(canvasTargetRect.x) + Number(canvasTargetRect.width) &&
      point.y >= Number(canvasTargetRect.y) &&
      point.y <= Number(canvasTargetRect.y) + Number(canvasTargetRect.height)
    ) {
      return sectionId;
    }
  }
  return "";
}

function handleLevelPreviewStageCanvasMouseMove(event) {
  if (
    !elements.levelPreviewModal ||
    elements.levelPreviewModal.classList.contains("hidden") ||
    !elements.levelPreviewStageCanvas ||
    elements.levelPreviewStageCanvas.classList.contains("hidden")
  ) {
    return;
  }
  if (levelPreviewState.quitWindowOpen) {
    const point = getCanvasPoint(event, elements.levelPreviewStageCanvas);
    const quitAction = getLevelPreviewQuitWindowActionAtCanvasPoint(point);
    const cursorOverlayMoved = setLevelPreviewStageCursorOverlayPosition(point, true);
    setLevelPreviewStageCursor(quitAction ? "pointer" : "default");
    if (cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay()) {
      queueLevelPreviewStageCanvasRedraw();
    }
    return;
  }
  const point = getCanvasPoint(event, elements.levelPreviewStageCanvas);
  if (isRuntimeAnswerSheetCompletionHoldUiLockActive()) {
    const cursorOverlayChanged = setLevelPreviewStageCursorOverlayPosition(null, false);
    setLevelPreviewStageCursor("default");
    let needsRedraw = cursorOverlayChanged;
    if (levelPreviewState.hintsButtonPressed) {
      levelPreviewState.hintsButtonPressed = false;
      needsRedraw = true;
    }
    if (levelPreviewState.hintNextButtonPressed) {
      levelPreviewState.hintNextButtonPressed = false;
      needsRedraw = true;
    }
    if (stopLevelPreviewHintNextButtonHold()) {
      needsRedraw = true;
    }
    if (stopLevelPreviewHintNextButtonReleaseReverse()) {
      needsRedraw = true;
    }
    if (
      levelPreviewStageHoveredHotspotId ||
      levelPreviewStageHoveredThumbEvidenceId ||
      levelPreviewStageHoveredInventoryItemId ||
      levelPreviewStageHoveredInventoryInterfaceTabId
    ) {
      levelPreviewStageHoveredHotspotId = "";
      levelPreviewStageHoveredThumbEvidenceId = "";
      levelPreviewStageHoveredInventoryItemId = "";
      levelPreviewStageHoveredInventoryInterfaceTabId = "";
      needsRedraw = true;
    }
    if (needsRedraw) {
      queueLevelPreviewStageCanvasRedraw();
    }
    return;
  }
  const cursorOverlayMoved = setLevelPreviewStageCursorOverlayPosition(point, true);
  if (handleRuntimeFrontFlowPointerMove(point, cursorOverlayMoved)) {
    return;
  }
  const answerSheetTokenDragging =
    levelPreviewState.activeSection === "answers" &&
    answerSheetEditor.previewOnly &&
    answerSheetEditor.testMode &&
    answerSheetEditor.testState &&
    typeof answerSheetEditor.testState === "object" &&
    Boolean(String(answerSheetEditor.testState.draggingTokenId || ""));
  if (answerSheetTokenDragging) {
    setLevelPreviewStageCursor("grabbing");
    if (cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay()) {
      queueLevelPreviewStageCanvasRedraw();
    }
    return;
  }
  if (levelPreviewSettingsSliderState.dragging) {
    setLevelPreviewStageCursor("grabbing");
    if (cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay()) {
      queueLevelPreviewStageCanvasRedraw();
    }
    return;
  }
  let hit = findLevelPreviewStageHitRegion(point);
  if (
    !levelPreviewState.hintOverlayOpen &&
    levelPreviewState.dialogHotspotId &&
    hit &&
    hit.type !== "hints-button" &&
    !isLevelPreviewDialogOverlayHitType(hit.type)
  ) {
    const backgroundTargetHit = findLevelPreviewStageHitRegionByType(point, "background-target");
    if (backgroundTargetHit) {
      hit = backgroundTargetHit;
    }
  }
  if (levelPreviewState.hintOverlayOpen) {
    let hintHoldStateChanged = false;
    const isHintNextButtonHit = Boolean(hit && hit.type === "hint-next-button");
    const canAdvanceHint =
      isHintNextButtonHit &&
      (hit.data && Object.prototype.hasOwnProperty.call(hit.data, "canAdvanceHint")
        ? Boolean(hit.data.canAdvanceHint)
        : true);
    if (!canAdvanceHint && levelPreviewState.hintNextHoldActive) {
      const currentProgress = getLevelPreviewHintNextButtonVisualProgress();
      if (startLevelPreviewHintNextButtonReleaseReverse(currentProgress)) {
        hintHoldStateChanged = true;
      }
      if (levelPreviewState.hintNextButtonPressed) {
        levelPreviewState.hintNextButtonPressed = false;
        hintHoldStateChanged = true;
      }
    }
    const overlayPointer = Boolean(
      (hit && hit.type === "hint-next-button") ||
      (hit && hit.type === "hint-overlay-close")
    );
    setLevelPreviewStageCursor(overlayPointer ? "pointer" : "default");
    let needsRedraw = (cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay()) || hintHoldStateChanged;
    if (
      levelPreviewStageHoveredHotspotId ||
      levelPreviewStageHoveredThumbEvidenceId ||
      levelPreviewStageHoveredInventoryItemId ||
      levelPreviewStageHoveredInventoryInterfaceTabId
    ) {
      levelPreviewStageHoveredHotspotId = "";
      levelPreviewStageHoveredThumbEvidenceId = "";
      levelPreviewStageHoveredInventoryItemId = "";
      levelPreviewStageHoveredInventoryInterfaceTabId = "";
      needsRedraw = true;
    }
    if (needsRedraw) {
      queueLevelPreviewStageCanvasRedraw();
    }
    return;
  }
  const answerSheetInteractiveHover = isLevelPreviewAnswerSheetInteractiveHover(point);
  const settingsInteractiveHover = isLevelPreviewSettingsInteractiveHover(point);
  const hoveredSectionTabSectionId = getLevelPreviewSectionTabHoverSectionId(point);
  const shouldUsePointerCursor =
    Boolean(hit && LEVEL_PREVIEW_STAGE_POINTER_HIT_TYPES.has(hit.type)) ||
    answerSheetInteractiveHover ||
    settingsInteractiveHover ||
    Boolean(hoveredSectionTabSectionId);
  setLevelPreviewStageCursor(shouldUsePointerCursor ? "pointer" : "default");

  const hoveredHotspotId =
    levelPreviewState.activeSection === "evidence" && hit && hit.type === "hotspot" && hit.data
      ? String(hit.data.hotspotId || "")
      : "";
  const hoveredThumbEvidenceId =
    levelPreviewState.activeSection === "evidence" &&
    !levelPreviewState.isViewerOpen &&
    hit &&
    hit.type === "thumb" &&
    hit.data
      ? String(hit.data.evidenceId || "")
      : "";
  const hoveredInventoryItemId =
    levelPreviewState.activeSection === "evidence" && hit && hit.type === "inventory-item" && hit.data
      ? String(hit.data.itemId || "")
      : "";
  const hoveredInventoryInterfaceTabId =
    levelPreviewState.activeSection === "evidence" && hit && hit.type === "dialog-interface-trigger" && hit.data
      ? String(hit.data.interfaceImageId || "")
      : "";
  let needsRedraw = cursorOverlayMoved && shouldDrawLevelPreviewStageCursorOverlay();
  if (hoveredThumbEvidenceId !== levelPreviewStageHoveredThumbEvidenceId) {
    levelPreviewStageHoveredThumbEvidenceId = hoveredThumbEvidenceId;
    needsRedraw = true;
  }
  if (hoveredHotspotId !== levelPreviewStageHoveredHotspotId) {
    levelPreviewStageHoveredHotspotId = hoveredHotspotId;
    needsRedraw = true;
  }
  if (hoveredInventoryItemId !== levelPreviewStageHoveredInventoryItemId) {
    levelPreviewStageHoveredInventoryItemId = hoveredInventoryItemId;
    needsRedraw = true;
  }
  if (hoveredInventoryInterfaceTabId !== levelPreviewStageHoveredInventoryInterfaceTabId) {
    levelPreviewStageHoveredInventoryInterfaceTabId = hoveredInventoryInterfaceTabId;
    needsRedraw = true;
  }
  if (needsRedraw) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function handleLevelPreviewStageCanvasMouseLeave() {
  if (!elements.levelPreviewStageCanvas) {
    return;
  }
  let hintNextButtonReleased = false;
  if (levelPreviewState.hintNextHoldActive) {
    const currentProgress = getLevelPreviewHintNextButtonVisualProgress();
    if (startLevelPreviewHintNextButtonReleaseReverse(currentProgress)) {
      hintNextButtonReleased = true;
    } else if (stopLevelPreviewHintNextButtonHold()) {
      hintNextButtonReleased = true;
    }
  } else if (stopLevelPreviewHintNextButtonHold()) {
    hintNextButtonReleased = true;
  }
  if (levelPreviewState.hintNextButtonPressed) {
    levelPreviewState.hintNextButtonPressed = false;
    hintNextButtonReleased = true;
  }
  setLevelPreviewHintsButtonPressed(false);
  const cursorOverlayChanged = setLevelPreviewStageCursorOverlayPosition(null, false);
  if (!levelPreviewSettingsSliderState.dragging) {
    setLevelPreviewStageCursor("default");
  }
  let needsRedraw = cursorOverlayChanged || hintNextButtonReleased;
  if (
    isRuntimeFrontFlowActive() &&
    (runtimeFrontFlowState.hoveredLevelId || runtimeFrontFlowState.hoveredViewMedalsButton)
  ) {
    runtimeFrontFlowState.hoveredLevelId = "";
    runtimeFrontFlowState.hoveredViewMedalsButton = false;
    needsRedraw = true;
  }
  if (
    levelPreviewStageHoveredHotspotId ||
    levelPreviewStageHoveredThumbEvidenceId ||
    levelPreviewStageHoveredInventoryItemId ||
    levelPreviewStageHoveredInventoryInterfaceTabId
  ) {
    levelPreviewStageHoveredHotspotId = "";
    levelPreviewStageHoveredThumbEvidenceId = "";
    levelPreviewStageHoveredInventoryItemId = "";
    levelPreviewStageHoveredInventoryInterfaceTabId = "";
    needsRedraw = true;
  }
  if (needsRedraw) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function setLevelPreviewHintsButtonPressed(pressed, options = {}) {
  const nextPressed = Boolean(pressed);
  if (Boolean(levelPreviewState.hintsButtonPressed) === nextPressed) {
    return false;
  }
  levelPreviewState.hintsButtonPressed = nextPressed;
  if (options && options.redraw === false) {
    return true;
  }
  queueLevelPreviewStageCanvasRedraw();
  return true;
}

function handleLevelPreviewStageCanvasMouseDown(event) {
  if (
    !elements.levelPreviewModal ||
    elements.levelPreviewModal.classList.contains("hidden") ||
    !elements.levelPreviewStageCanvas ||
    elements.levelPreviewStageCanvas.classList.contains("hidden")
  ) {
    return;
  }
  if (event.button !== 0) {
    return;
  }
  if (tryHandleRuntimeTitleScreenAdvanceInput(event)) {
    return;
  }
  if (levelPreviewState.quitWindowOpen) {
    event.preventDefault();
    return;
  }
  if (isRuntimeFrontFlowActive()) {
    return;
  }
  const point = getCanvasPoint(event, elements.levelPreviewStageCanvas);
  if (isRuntimeAnswerSheetCompletionHoldUiLockActive()) {
    if (tryHandleRuntimeAnswerSheetCompletionHoldInput(event)) {
      return;
    }
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
    if (typeof event.stopPropagation === "function") {
      event.stopPropagation();
    }
    return;
  }
  const hit = findLevelPreviewStageHitRegion(point);
  if (levelPreviewState.hintOverlayOpen) {
    levelPreviewState.suppressHintOverlayClick = false;
    setLevelPreviewHintsButtonPressed(false);
    const canAdvanceHint =
      hit &&
      hit.type === "hint-next-button" &&
      (hit.data && Object.prototype.hasOwnProperty.call(hit.data, "canAdvanceHint")
        ? Boolean(hit.data.canAdvanceHint)
        : true);
    const nextPressed = Boolean(canAdvanceHint);
    stopLevelPreviewHintNextButtonHold();
    if (levelPreviewState.hintNextButtonPressed !== nextPressed) {
      levelPreviewState.hintNextButtonPressed = nextPressed;
      queueLevelPreviewStageCanvasRedraw();
    }
    if (nextPressed) {
      levelPreviewState.suppressHintOverlayClick = true;
      startLevelPreviewHintNextButtonHold();
      queueLevelPreviewStageCanvasRedraw();
    }
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
    if (typeof event.stopPropagation === "function") {
      event.stopPropagation();
    }
    return;
  }
  if (hit && hit.type === "hints-button") {
    setLevelPreviewHintsButtonPressed(true);
    event.preventDefault();
    return;
  }
  if (levelPreviewState.hintNextButtonPressed) {
    levelPreviewState.hintNextButtonPressed = false;
    queueLevelPreviewStageCanvasRedraw();
  }
  setLevelPreviewHintsButtonPressed(false);
  if (levelPreviewState.activeSection !== "settings") {
    return;
  }
  if (!hit || (hit.type !== "settings-slider-handle" && hit.type !== "settings-slider-track")) {
    return;
  }
  const metrics = levelPreviewSettingsSliderState.renderMetrics;
  if (!metrics || !metrics.handleRect || !metrics.trackRect) {
    return;
  }
  if (hit.type === "settings-slider-track" && metrics.trackRect.width > 0) {
    const changed = setLevelPreviewSettingsSliderValue((point.x - metrics.trackRect.x) / metrics.trackRect.width);
    if (changed) {
      queueLevelPreviewStageCanvasRedraw();
    }
  }
  const nextPointerOffsetX =
    hit.type === "settings-slider-handle" ? point.x - metrics.handleRect.x : metrics.handleRect.width / 2;
  beginLevelPreviewSettingsSliderDrag(point.x, nextPointerOffsetX);
  event.preventDefault();
}

function handleLevelPreviewStageCanvasMouseUp(event) {
  if (!event || event.button !== 0) {
    return;
  }
  if (isRuntimeAnswerSheetCompletionHoldUiLockActive()) {
    if (tryHandleRuntimeAnswerSheetCompletionHoldInput(event)) {
      return;
    }
    event.preventDefault();
    return;
  }
  if (levelPreviewState.quitWindowOpen) {
    return;
  }
  if (isRuntimeFrontFlowActive()) {
    return;
  }
  let needsRedraw = false;
  if (levelPreviewState.hintOverlayOpen && levelPreviewState.hintNextHoldActive) {
    const hintHoldProgress = getLevelPreviewHintNextButtonHoldProgress();
    if (hintHoldProgress >= 1) {
      const advanced = showNextLevelPreviewHintImage(getLevelPreviewLevel());
      stopLevelPreviewHintNextButtonHold();
      stopLevelPreviewHintNextButtonReleaseReverse();
      if (advanced) {
        needsRedraw = true;
      }
    } else if (startLevelPreviewHintNextButtonReleaseReverse(hintHoldProgress)) {
      needsRedraw = true;
    }
  }
  if (stopLevelPreviewHintNextButtonHold()) {
    needsRedraw = true;
  }
  if (levelPreviewState.hintNextButtonPressed) {
    levelPreviewState.hintNextButtonPressed = false;
    needsRedraw = true;
  }
  if (needsRedraw) {
    queueLevelPreviewStageCanvasRedraw();
  }
  setLevelPreviewHintsButtonPressed(false);
}

function handleLevelPreviewStageCanvasWheel(event) {
  if (
    !elements.levelPreviewModal ||
    elements.levelPreviewModal.classList.contains("hidden") ||
    !elements.levelPreviewStageCanvas ||
    elements.levelPreviewStageCanvas.classList.contains("hidden")
  ) {
    return;
  }
  tryHandleRuntimeLevelSelectCarouselWheel(event);
}

function queueLevelPreviewAnswerSheetLayoutUpdate() {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  if (levelPreviewState.activeSection !== "answers") {
    return;
  }
  queueAnswerSheetCanvasRedraw();
}

function initializeLevelPreviewThumbLayoutObserver() {
  if (!elements.levelPreviewModal) {
    return;
  }
  const card = elements.levelPreviewModal.querySelector(".level-preview-card");
  if (!card || typeof ResizeObserver !== "function") {
    return;
  }
  if (levelPreviewLayoutObserver) {
    levelPreviewLayoutObserver.disconnect();
  }
  levelPreviewLayoutObserver = new ResizeObserver(() => {
    if (IS_RUNTIME_MODE) {
      return;
    }
    queueLevelPreviewStageCanvasRedraw();
    queueLevelPreviewAnswerSheetLayoutUpdate();
  });
  levelPreviewLayoutObserver.observe(card);
  window.addEventListener("resize", () => {
    if (!elements.levelPreviewModal.classList.contains("hidden")) {
      if (IS_RUNTIME_MODE) {
        return;
      }
      queueLevelPreviewStageCanvasRedraw();
      queueLevelPreviewAnswerSheetLayoutUpdate();
    }
  });
}

function openLevelPreviewModal() {
  closeHotspotEditorModal();
  closeDialogModal();
  closeComputerInterfaceRectModal();
  closeGuiBackgroundRectModal();
  if (!elements.answerSheetEditorModal.classList.contains("hidden")) {
    closeAnswerSheetEditorModal();
  }
  const level = getSelectedLevel();
  if (!level) {
    window.alert("Select a level to preview.");
    return;
  }
  if (!IS_RUNTIME_MODE) {
    setRuntimeFrontFlowPhase(RUNTIME_FRONT_FLOW_PHASE_GAME);
  }
  const evidence = Array.isArray(level.evidence) ? level.evidence : [];
  const hasSelectedEvidence = evidence.some((entry) => entry && entry.id === state.selectedEvidenceId);
  const fallbackEvidence = evidence.find((entry) => Boolean(entry));
  levelPreviewState.levelId = level.id;
  levelPreviewState.evidenceId = hasSelectedEvidence
    ? state.selectedEvidenceId
    : fallbackEvidence
      ? fallbackEvidence.id
      : null;
  levelPreviewState.isViewerOpen = false;
  levelPreviewState.hintsButtonPressed = false;
  levelPreviewState.hintOverlayOpen = false;
  levelPreviewState.hintImageIndex = -1;
  levelPreviewState.hintNextButtonPressed = false;
  levelPreviewState.hintNextHoldActive = false;
  levelPreviewState.hintNextHoldStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseActive = false;
  levelPreviewState.hintNextReleaseReverseStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseStartProgress = 0;
  levelPreviewState.suppressHintOverlayClick = false;
  resetLevelPreviewEvidenceViewerOpenAnimation();
  levelPreviewState.activeSection = "evidence";
  levelPreviewState.dialogHotspotId = null;
  resetLevelPreviewDialogInventorySelection();
  levelPreviewState.backgroundImageIdsBySection = {
    evidence: null,
    answers: null,
    settings: null,
  };
  levelPreviewState.quitWindowOpen = false;
  levelPreviewState.answerSheetTestStateLevelId = null;
  levelPreviewState.answerSheetTestState = null;
  levelPreviewStageHoveredHotspotId = "";
  levelPreviewStageHoveredThumbEvidenceId = "";
  levelPreviewStageHoveredInventoryItemId = "";
  resetLevelPreviewStageCursorOverlayState();
  resetLevelPreviewSettingsSliderState();
  clearLevelPreviewStageHitRegions();
  elements.levelPreviewModal.classList.remove("hidden");
  preloadLevelPreviewAnswerSheetAssets(level);
  preloadLevelPreviewEvidenceAssets(level);
  preloadLevelPreviewBackgroundAssets();
  preloadLevelPreviewHintAssets(level);
  if (IS_RUNTIME_MODE) {
    const previewCard = elements.levelPreviewModal.querySelector(".level-preview-card");
    if (previewCard) {
      previewCard.style.left = "";
      previewCard.style.top = "";
      previewCard.style.width = "";
      previewCard.style.height = "";
      previewCard.style.minWidth = "";
      previewCard.style.minHeight = "";
    }
  } else {
    if (elements.levelPreviewSizeSelect && LEVEL_PREVIEW_SIZE_PRESET_MAP.has(elements.levelPreviewSizeSelect.value)) {
      applyLevelPreviewDialogSizePreset(elements.levelPreviewSizeSelect.value);
    }
    centerLevelPreviewCard();
  }
  renderLevelPreviewModal();
  queueLevelPreviewStageCanvasRedraw();
  if (IS_RUNTIME_MODE) {
    void syncRuntimeFullscreenCheckboxFromHost();
  }
}

function closeLevelPreviewModal() {
  endLevelPreviewDialogDrag();
  resetLevelPreviewSettingsSliderState();
  stopLevelPreviewSoundEffects();
  if (levelPreviewStageCanvasRafId) {
    window.cancelAnimationFrame(levelPreviewStageCanvasRafId);
    levelPreviewStageCanvasRafId = null;
  }
  elements.levelPreviewModal.classList.add("hidden");
  setRuntimeFrontFlowPhase(RUNTIME_FRONT_FLOW_PHASE_GAME);
  levelPreviewState.levelId = null;
  levelPreviewState.evidenceId = null;
  levelPreviewState.isViewerOpen = false;
  levelPreviewState.hintsButtonPressed = false;
  levelPreviewState.hintOverlayOpen = false;
  levelPreviewState.hintImageIndex = -1;
  levelPreviewState.hintNextButtonPressed = false;
  levelPreviewState.hintNextHoldActive = false;
  levelPreviewState.hintNextHoldStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseActive = false;
  levelPreviewState.hintNextReleaseReverseStartedAtMs = 0;
  levelPreviewState.hintNextReleaseReverseStartProgress = 0;
  levelPreviewState.suppressHintOverlayClick = false;
  resetLevelPreviewEvidenceViewerOpenAnimation();
  levelPreviewState.activeSection = "evidence";
  levelPreviewState.dialogHotspotId = null;
  resetLevelPreviewDialogInventorySelection();
  levelPreviewState.backgroundImageIdsBySection = {
    evidence: null,
    answers: null,
    settings: null,
  };
  levelPreviewState.quitWindowOpen = false;
  levelPreviewState.answerSheetTestStateLevelId = null;
  levelPreviewState.answerSheetTestState = null;
  closeLevelPreviewHotspotOverlay();
  endLevelPreviewAnswerSheetSession({ preserveTestState: false });
  if (elements.levelPreviewStageCanvas) {
    elements.levelPreviewStageCanvas.classList.add("hidden");
  }
  resetLevelPreviewStageCursorOverlayState();
  levelPreviewStageHoveredHotspotId = "";
  levelPreviewStageHoveredThumbEvidenceId = "";
  levelPreviewStageHoveredInventoryItemId = "";
  clearLevelPreviewStageHitRegions();
  setActiveAnswerSheetCanvasTarget(answerSheetEditorCanvas);
}

function handleLevelPreviewSizePresetChange() {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  if (!elements.levelPreviewSizeSelect) {
    return;
  }
  applyLevelPreviewDialogSizePreset(elements.levelPreviewSizeSelect.value);
}

function closeLevelPreviewViewer() {
  levelPreviewState.isViewerOpen = false;
  resetLevelPreviewEvidenceViewerOpenAnimation();
  levelPreviewStageHoveredThumbEvidenceId = "";
  closeLevelPreviewHotspotOverlay();
  renderLevelPreviewModal();
}

function openLevelPreviewQuitWindow(options = {}) {
  if (!elements.levelPreviewModal || elements.levelPreviewModal.classList.contains("hidden")) {
    return false;
  }
  const alreadyOpen = Boolean(levelPreviewState.quitWindowOpen);
  levelPreviewState.quitWindowOpen = true;
  if (levelPreviewState.hintOverlayOpen) {
    closeLevelPreviewHintOverlay();
  }
  if (levelPreviewState.hintNextButtonPressed) {
    levelPreviewState.hintNextButtonPressed = false;
  }
  stopLevelPreviewHintNextButtonHold();
  stopLevelPreviewHintNextButtonReleaseReverse();
  setLevelPreviewHintsButtonPressed(false, { redraw: false });
  if (levelPreviewSettingsSliderState.dragging) {
    handleLevelPreviewSettingsSliderDragEnd();
  }
  levelPreviewStageHoveredHotspotId = "";
  levelPreviewStageHoveredThumbEvidenceId = "";
  levelPreviewStageHoveredInventoryItemId = "";
  levelPreviewStageHoveredInventoryInterfaceTabId = "";
  setLevelPreviewStageCursor("default");
  const forceRender = Boolean(options && options.forceRender);
  if (forceRender || !alreadyOpen) {
    renderLevelPreviewModal();
  }
  syncLevelPreviewQuitWindowHoverCursorFromOverlayPosition();
  return true;
}

function closeLevelPreviewQuitWindow(options = {}) {
  if (!levelPreviewState.quitWindowOpen) {
    return false;
  }
  levelPreviewState.quitWindowOpen = false;
  const shouldRender = !options || options.render !== false;
  if (
    shouldRender &&
    elements.levelPreviewModal &&
    !elements.levelPreviewModal.classList.contains("hidden")
  ) {
    renderLevelPreviewModal();
  }
  return true;
}

function isAnswerSheetCanvasActive() {
  if (answerSheetEditor.previewOnly) {
    return (
      !elements.levelPreviewModal.classList.contains("hidden") &&
      levelPreviewState.activeSection === "answers" &&
      elements.levelPreviewStageCanvas &&
      !elements.levelPreviewStageCanvas.classList.contains("hidden")
    );
  }
  return !elements.answerSheetEditorModal.classList.contains("hidden");
}

function isLevelPreviewQuitWindowBlockingAnswerSheetInput() {
  return (
    answerSheetEditor.previewOnly &&
    levelPreviewState.activeSection === "answers" &&
    Boolean(levelPreviewState.quitWindowOpen)
  );
}

function mountLevelPreviewAnswerSheetCanvasShell() {
  if (!elements.levelPreviewStageCanvas) {
    return false;
  }
  setActiveAnswerSheetCanvasTarget(elements.levelPreviewStageCanvas);
  elements.levelPreviewStageCanvas.classList.remove("hidden");
  return true;
}

function restoreAnswerSheetCanvasShellHome() {
  if (elements.levelPreviewStageCanvas) {
    elements.levelPreviewStageCanvas.classList.add("hidden");
  }
  if (answerSheetCanvasShell && answerSheetCanvasShellHomeParent && answerSheetCanvasShell.parentElement !== answerSheetCanvasShellHomeParent) {
    answerSheetCanvasShellHomeParent.appendChild(answerSheetCanvasShell);
  }
  setActiveAnswerSheetCanvasTarget(answerSheetEditorCanvas);
}

function preloadLevelPreviewAnswerSheetAssets(level) {
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  if (!answerSheet) {
    return;
  }
  const placedImages = Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages : [];
  placedImages.forEach((placedImage) => {
    if (!placedImage || !placedImage.image) {
      return;
    }
    getOrLoadAnswerSheetImageSource(placedImage.image);
  });
}

function preloadLevelPreviewEvidenceAssets(level = getLevelPreviewLevel()) {
  const evidenceEntries = Array.isArray(level && level.evidence) ? level.evidence : [];
  evidenceEntries.forEach((entry) => {
    if (!entry || !entry.sourceImage) {
      return;
    }
    getOrLoadAnswerSheetImageSource(entry.sourceImage, queueLevelPreviewStageCanvasRedraw);
  });
}

function preloadLevelPreviewBackgroundAssets() {
  const entries = getLevelPreviewBackgroundEntries();
  entries.forEach((entry) => {
    if (!entry || !entry.image) {
      return;
    }
    getOrLoadAnswerSheetImageSource(entry.image);
  });
}

function preloadLevelPreviewHintAssets(level = getLevelPreviewLevel()) {
  const hintImages = getLevelPreviewHintImages(level);
  hintImages.forEach((entry) => {
    if (!entry || !entry.image) {
      return;
    }
    getOrLoadAnswerSheetImageSource(entry.image);
  });
  const buttonEntries = [
    getSettingsGuiAssetImageBySlot("checkAnswersFillIdleFrames"),
    getSettingsGuiAssetImageBySlot("checkAnswersFillPressedFrames"),
  ];
  buttonEntries.forEach((entry) => {
    getGuiImageFrameSources(entry).forEach((source) => {
      if (!source) {
        return;
      }
      getOrLoadAnswerSheetImageSource(source);
    });
  });
}

function beginLevelPreviewAnswerSheetSession(level) {
  if (!level) {
    return;
  }
  const answerSheet = getAnswerSheetForLevel(level);
  const sheetDimensions = getAnswerSheetSheetDimensions(answerSheet);
  answerSheet.width = sheetDimensions.width;
  answerSheet.height = sheetDimensions.height;

  answerSheetEditor.levelId = level.id;
  answerSheetEditor.viewport = null;
  answerSheetEditor.previewOnly = true;
  answerSheetEditor.drawMode = ANSWER_SHEET_DRAW_MODE_NONE;
  answerSheetEditor.draftRect = null;
  answerSheetEditor.drawing = false;
  answerSheetEditor.panning = false;
  answerSheetEditor.resizing = false;
  answerSheetEditor.moving = false;
  answerSheetEditor.startX = 0;
  answerSheetEditor.startY = 0;
  answerSheetEditor.panStartX = 0;
  answerSheetEditor.panStartY = 0;
  answerSheetEditor.panOriginX = 0;
  answerSheetEditor.panOriginY = 0;
  answerSheetEditor.panX = 0;
  answerSheetEditor.panY = 0;
  answerSheetEditor.zoom = 1;
  answerSheetEditor.resizeTargetType = null;
  answerSheetEditor.resizeTargetId = null;
  answerSheetEditor.resizeCorner = null;
  answerSheetEditor.resizeStartRect = null;
  answerSheetEditor.resizeDirty = false;
  answerSheetEditor.moveStartX = 0;
  answerSheetEditor.moveStartY = 0;
  answerSheetEditor.moveStartRects = null;
  answerSheetEditor.moveDirty = false;
  answerSheetEditor.moveStartItemType = null;
  answerSheetEditor.moveStartItemId = "";
  answerSheetEditor.groupSelecting = false;
  answerSheetEditor.groupSelectStartX = 0;
  answerSheetEditor.groupSelectStartY = 0;
  answerSheetEditor.groupSelectAppend = false;
  answerSheetEditor.groupSelectRect = null;
  answerSheetEditor.selectedSlotIds = [];
  answerSheetEditor.selectedTokenIds = [];
  answerSheetEditor.selectedCheckboxIds = [];
  answerSheetEditor.selectedLabelIds = [];
  answerSheetEditor.selectedGroupBoxIds = [];
  answerSheetEditor.selectedPlacedImageIds = [];
  answerSheetEditor.selectGroupMode = false;
  answerSheetEditor.hoveredGroupId = "";
  answerSheetEditor.selectedGroupId = "";
  answerSheetEditor.hoveredCheckboxGroupId = "";
  answerSheetEditor.selectedCheckboxGroupId = "";
  answerSheetEditor.showAnswerPairsMode = false;
  answerSheetEditor.hoveredAnswerPairSlotId = "";
  answerSheetEditor.testMode = true;
  const cachedTestStateLevelId = String(levelPreviewState.answerSheetTestStateLevelId || "");
  const canRestoreCachedTestState =
    cachedTestStateLevelId === level.id &&
    levelPreviewState.answerSheetTestState &&
    typeof levelPreviewState.answerSheetTestState === "object";
  const runtimeSavedTestState = !canRestoreCachedTestState ? getRuntimeSavedAnswerSheetTestStateForLevel(level) : null;
  if (canRestoreCachedTestState) {
    answerSheetEditor.testState = levelPreviewState.answerSheetTestState;
    syncAnswerSheetTestState(answerSheet);
  } else if (runtimeSavedTestState) {
    answerSheetEditor.testState = runtimeSavedTestState;
    syncAnswerSheetTestState(answerSheet);
  } else {
    answerSheetEditor.testState = createAnswerSheetEditorTestState();
    resetAnswerSheetTestState(answerSheet);
  }
  if (answerSheetEditor.testState && typeof answerSheetEditor.testState === "object") {
    answerSheetEditor.testState.showResults = false;
    answerSheetEditor.testState.runtimeCompletionHoldActive = false;
    answerSheetEditor.testState.runtimeCompletionHoldStartedAtMs = 0;
    answerSheetEditor.testState.resultsButtonRect = null;
    stopAnswerSheetTestResultsButtonHold(answerSheetEditor.testState);
    stopAnswerSheetTestResultsButtonReleaseReverse(answerSheetEditor.testState);
  }
  if (IS_RUNTIME_MODE) {
    persistRuntimeAnswerSheetProgressForLevel(level.id, answerSheet, answerSheetEditor.testState);
    if (isAnswerSheetTestFullyCorrect(answerSheet, answerSheetEditor.testState)) {
      markRuntimeLevelCompleted(level.id);
    }
  }
  levelPreviewState.answerSheetTestStateLevelId = level.id;
  levelPreviewState.answerSheetTestState = answerSheetEditor.testState;
  answerSheetEditor.editingTokenType = ANSWER_SHEET_DRAW_MODE_TOKEN;
  answerSheetEditor.editingTokenId = "";
  answerSheetEditor.editingTokenOriginalText = "";
  answerSheetEditor.suppressInlineTokenBlur = false;
  if (answerSheetEditor.inlineTokenInput) {
    hideAnswerSheetInlineTokenInput();
  }

  resetAnswerSheetView();
}

function endLevelPreviewAnswerSheetSession(options = {}) {
  if (!answerSheetEditor.previewOnly) {
    return;
  }
  const preserveTestState = options.preserveTestState !== false;
  const stopSoundEffects = options.stopSoundEffects !== false;
  const activePreviewLevelId = String(answerSheetEditor.levelId || "");
  if (preserveTestState && activePreviewLevelId && answerSheetEditor.testState && typeof answerSheetEditor.testState === "object") {
    levelPreviewState.answerSheetTestStateLevelId = activePreviewLevelId;
    levelPreviewState.answerSheetTestState = answerSheetEditor.testState;
  } else {
    levelPreviewState.answerSheetTestStateLevelId = null;
    levelPreviewState.answerSheetTestState = null;
  }
  if (stopSoundEffects) {
    stopLevelPreviewSoundEffects();
  }
  answerSheetEditor.previewOnly = false;
  answerSheetEditor.testMode = false;
  answerSheetEditor.viewport = null;
  answerSheetEditor.levelId = null;
  answerSheetEditor.testState = createAnswerSheetEditorTestState();
  if (answerSheetEditor.inlineTokenInput) {
    hideAnswerSheetInlineTokenInput();
  }
  restoreAnswerSheetCanvasShellHome();
}

function renderLevelPreviewAnswerSheet(level) {
  const canvasAvailable = mountLevelPreviewAnswerSheetCanvasShell();
  if (!canvasAvailable) {
    return;
  }
  const previewAlreadyRunning = answerSheetEditor.previewOnly && answerSheetEditor.levelId === level.id;
  if (!previewAlreadyRunning) {
    beginLevelPreviewAnswerSheetSession(level);
    return;
  }
  drawAnswerSheetCanvas();
}

function renderLevelPreviewModal() {
  if (elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  if (isRuntimeFrontFlowActive()) {
    endLevelPreviewAnswerSheetSession({ preserveTestState: true, stopSoundEffects: false });
    levelPreviewState.hintOverlayOpen = false;
    levelPreviewState.hintsButtonPressed = false;
    levelPreviewState.hintImageIndex = -1;
    levelPreviewState.hintNextButtonPressed = false;
    levelPreviewState.hintNextHoldActive = false;
    levelPreviewState.hintNextHoldStartedAtMs = 0;
    levelPreviewState.hintNextReleaseReverseActive = false;
    levelPreviewState.hintNextReleaseReverseStartedAtMs = 0;
    levelPreviewState.hintNextReleaseReverseStartProgress = 0;
    levelPreviewState.suppressHintOverlayClick = false;
    levelPreviewState.dialogHotspotId = null;
    resetLevelPreviewDialogInventorySelection();
    resetLevelPreviewEvidenceViewerOpenAnimation();
    levelPreviewState.isViewerOpen = false;
    renderRuntimeFrontFlowScreen();
    return;
  }
  const level = getLevelPreviewLevel();
  if (!level) {
    closeLevelPreviewModal();
    return;
  }

  const allEvidence = Array.isArray(level.evidence) ? level.evidence.filter((entry) => Boolean(entry)) : [];
  if (levelPreviewState.evidenceId && !allEvidence.some((entry) => entry.id === levelPreviewState.evidenceId)) {
    levelPreviewState.evidenceId = allEvidence.length ? allEvidence[0].id : null;
  }
  if (!levelPreviewState.evidenceId && allEvidence.length) {
    levelPreviewState.evidenceId = allEvidence[0].id;
  }
  const selectedEvidence = getLevelPreviewEvidence(level);
  const totalHotspots = allEvidence.reduce(
    (sum, entry) => sum + (Array.isArray(entry.hotspots) ? entry.hotspots.length : 0),
    0
  );
  elements.levelPreviewSummary.textContent =
    `${level.name || "Untitled Level"} - ` +
    `${allEvidence.length} evidence photo(s), ${totalHotspots} hotspot(s)`;

  const showEvidenceSection = levelPreviewState.activeSection === "evidence";
  const showAnswersSection = levelPreviewState.activeSection === "answers";
  if (!showEvidenceSection && !showAnswersSection) {
    closeLevelPreviewHintOverlay();
  }
  if (levelPreviewState.activeSection !== "settings") {
    handleLevelPreviewSettingsSliderDragEnd();
    levelPreviewSettingsSliderState.renderMetrics = null;
  }
  if (showAnswersSection) {
    renderLevelPreviewAnswerSheet(level);
    return;
  }

  endLevelPreviewAnswerSheetSession({ preserveTestState: true });

  if (!showEvidenceSection) {
    levelPreviewState.isViewerOpen = false;
    resetLevelPreviewEvidenceViewerOpenAnimation();
    closeLevelPreviewHotspotOverlay();
    levelPreviewStageHoveredHotspotId = "";
    levelPreviewStageHoveredThumbEvidenceId = "";
    levelPreviewStageHoveredInventoryItemId = "";
    renderLevelPreviewSettingsStage();
    return;
  }

  renderLevelPreviewEvidenceStage(level, allEvidence, selectedEvidence);
}

function closeLevelPreviewHotspotOverlay() {
  levelPreviewState.dialogHotspotId = null;
  resetLevelPreviewDialogInventorySelection();
  resetLevelPreviewInventoryOverlayAnimation();
  levelPreviewStageHoveredHotspotId = "";
  levelPreviewStageHoveredInventoryItemId = "";
  if (levelPreviewState.activeSection === "evidence") {
    setLevelPreviewStageCursor("default");
  }
  if (
    elements.levelPreviewModal &&
    !elements.levelPreviewModal.classList.contains("hidden") &&
    levelPreviewState.activeSection === "evidence"
  ) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function getLevelPreviewHotspotDialogPayload(hotspot) {
  const type = normalizeHotspotType(hotspot ? hotspot.type : HOTSPOT_TYPE_CLOSEUP);
  const typeLabel = HOTSPOT_TYPE_LABELS[type] || "Hotspot";
  if (!hotspot) {
    return { image: "", message: `${typeLabel} hotspot.` };
  }
  if (type === HOTSPOT_TYPE_CLOSEUP) {
    const background = getActiveBackgroundForHotspot(hotspot);
    return {
      image: background.image || "",
      message: background.fileName ? `${typeLabel}: ${background.fileName}` : `${typeLabel} hotspot.`,
    };
  }
  if (type === HOTSPOT_TYPE_INVENTORY) {
    const items = Array.isArray(hotspot.inventoryItems) ? hotspot.inventoryItems.filter((item) => Boolean(item && item.image)) : [];
    const firstItem = items.length ? items[0] : null;
    return {
      image: firstItem ? firstItem.image : "",
      message: firstItem ? `${typeLabel}: ${firstItem.fileName || "Inventory item"}` : `${typeLabel} hotspot has no inventory items.`,
    };
  }
  const interfaces = getAssignedInterfaceImagesByIds(hotspot.computerInterfaceImageIds);
  const firstInterface = interfaces.length ? interfaces[0] : null;
  return {
    image: firstInterface ? firstInterface.image : "",
    message: firstInterface ? `${typeLabel}: ${firstInterface.fileName || "Computer interface"}` : `${typeLabel} hotspot has no interface image.`,
  };
}

function openLevelPreviewHotspotOverlay(hotspot) {
  if (!hotspot || !hotspot.id) {
    return;
  }
  levelPreviewState.dialogHotspotId = hotspot.id;
  resetLevelPreviewDialogInventorySelection();
  const hotspotType = normalizeHotspotType(hotspot.type);
  if (hotspotType === HOTSPOT_TYPE_INVENTORY || hotspotType === HOTSPOT_TYPE_CLOSEUP) {
    levelPreviewInventoryOverlayAnimation.hotspotId = hotspot.id;
    levelPreviewInventoryOverlayAnimation.startedAtMs = performance.now();
  } else {
    resetLevelPreviewInventoryOverlayAnimation();
  }
  if (hotspotType === HOTSPOT_TYPE_INVENTORY) {
    if (Array.isArray(hotspot.inventoryItems)) {
      hotspot.inventoryItems.forEach((item) => {
        if (!item || !item.isComputerInterface) {
          return;
        }
        preloadLevelPreviewInterfaceImagesByIds(item.computerInterfaceImageIds);
      });
    }
  } else if (hotspotType === HOTSPOT_TYPE_COMPUTER) {
    preloadLevelPreviewInterfaceImagesByIds(hotspot.computerInterfaceImageIds);
  }
  levelPreviewStageHoveredHotspotId = "";
  levelPreviewStageHoveredInventoryItemId = "";
  if (levelPreviewState.activeSection === "evidence") {
    setLevelPreviewStageCursor("default");
  }
  if (
    elements.levelPreviewModal &&
    !elements.levelPreviewModal.classList.contains("hidden") &&
    levelPreviewState.activeSection === "evidence"
  ) {
    queueLevelPreviewStageCanvasRedraw();
  }
}

function getImageForEvidence(evidence) {
  const cached = imageCache.get(evidence.id);
  if (cached) {
    return cached;
  }
  const image = new Image();
  image.onload = () => {
    drawCanvas();
  };
  image.src = evidence.sourceImage;
  imageCache.set(evidence.id, image);
  return image;
}

function getDialogModalHotspot() {
  if (!dialogModalState.hotspotId) {
    return null;
  }
  const level = getSelectedLevel();
  if (!level || !Array.isArray(level.evidence)) {
    return null;
  }
  const evidence =
    level.evidence.find((entry) => entry && entry.id === dialogModalState.evidenceId) ||
    getSelectedEvidence();
  if (!evidence || !Array.isArray(evidence.hotspots)) {
    return null;
  }
  return evidence.hotspots.find((entry) => entry.id === dialogModalState.hotspotId) || null;
}

function getDialogModalSelectedInventoryItem(hotspot) {
  if (!hotspot || !Array.isArray(hotspot.inventoryItems) || !dialogModalState.inventoryItemId) {
    return null;
  }
  return hotspot.inventoryItems.find((item) => item && item.id === dialogModalState.inventoryItemId) || null;
}

function getDialogModalActiveInterfaceImages(hotspot) {
  if (!hotspot) {
    return [];
  }
  const hotspotType = normalizeHotspotType(hotspot.type);
  if (hotspotType === HOTSPOT_TYPE_COMPUTER) {
    return getAssignedInterfaceImagesByIds(hotspot.computerInterfaceImageIds);
  }
  if (hotspotType !== HOTSPOT_TYPE_INVENTORY) {
    return [];
  }
  const selectedItem = getDialogModalSelectedInventoryItem(hotspot);
  if (!selectedItem || !selectedItem.isComputerInterface) {
    return [];
  }
  return getAssignedInterfaceImagesByIds(selectedItem.computerInterfaceImageIds);
}

function renderDialogModalInventoryItems(hotspot) {
  const items = Array.isArray(hotspot.inventoryItems) ? hotspot.inventoryItems : [];
  if (!items.length) {
    elements.dialogModalInventoryList.innerHTML = '<p class="list-empty">No inventory items assigned yet.</p>';
    return;
  }
  elements.dialogModalInventoryList.innerHTML = items
    .map((item, index) => {
      if (!item || !item.image) {
        return "";
      }
      const label = item.fileName || `Inventory Item ${index + 1}`;
      const isComputerItem = Boolean(item.isComputerInterface);
      const isSelected = dialogModalState.inventoryItemId === item.id;
      const selectedClass = isSelected ? " active" : "";
      const badgeMarkup = isComputerItem
        ? '<span class="dialog-modal-inventory-item-badge">Computer Use</span>'
        : '<span class="dialog-modal-inventory-item-badge muted">Inventory Item</span>';
      return (
        `<button type="button" class="dialog-modal-inventory-item${selectedClass}" data-preview-inventory-item-id="${escapeHtml(
          item.id
        )}" data-preview-computer-item="${isComputerItem ? "true" : "false"}">` +
        `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(label)}">` +
        '<span class="dialog-modal-inventory-item-main">' +
        `<span class="dialog-modal-inventory-item-name">${escapeHtml(label)}</span>` +
        `${badgeMarkup}` +
        "</span>" +
        "</button>"
      );
    })
    .join("");
}

function previewInventoryItemInDialog(hotspot, item) {
  if (!hotspot || !item) {
    return;
  }
  dialogModalState.inventoryItemId = item.id;
  renderDialogModalInventoryItems(hotspot);

  const interfaceImages = item.isComputerInterface ? getAssignedInterfaceImagesByIds(item.computerInterfaceImageIds) : [];
  const hasTriggerRects = interfaceImages.some((entry) => Boolean(normalizeInterfaceTriggerRect(entry.triggerRect)));
  if (interfaceImages.length) {
    const firstInterface = interfaceImages[0];
    dialogModalState.computerImageId = firstInterface.id;
    elements.dialogModalImage.src = firstInterface.image;
    elements.dialogModalImage.style.display = "block";
    elements.dialogModalImage.style.cursor = hasTriggerRects ? "pointer" : "";
    elements.dialogModalMessage.textContent = "";
    elements.dialogModalMessage.style.display = "none";
    return;
  }

  dialogModalState.computerImageId = null;
  if (!item.allowLargeView) {
    elements.dialogModalImage.src = "";
    elements.dialogModalImage.style.display = "none";
    elements.dialogModalImage.style.cursor = "";
    elements.dialogModalMessage.style.display = "block";
    if (item.isComputerInterface) {
      elements.dialogModalMessage.textContent = `${item.fileName || "Inventory item"} has no computer use images assigned yet.`;
      return;
    }
    elements.dialogModalMessage.textContent = `${item.fileName || "Inventory item"} is not set to allow larger view.`;
    return;
  }
  elements.dialogModalImage.src = item.image;
  elements.dialogModalImage.style.display = "block";
  elements.dialogModalImage.style.cursor = "";
  elements.dialogModalMessage.style.display = "block";
  if (item.isComputerInterface) {
    elements.dialogModalMessage.textContent = `${item.fileName || "Inventory item"} has no computer use images assigned yet.`;
    return;
  }
  elements.dialogModalMessage.textContent = `${item.fileName || "Inventory item"} selected.`;
}

function openDialogModal(hotspot, options = {}) {
  if (elements.levelPreviewModal && !elements.levelPreviewModal.classList.contains("hidden")) {
    return;
  }
  const activeBackground = getActiveBackgroundForHotspot(hotspot);
  const type = activeBackground.type;
  const typeLabel = HOTSPOT_TYPE_LABELS[type];
  const inventoryCount = Array.isArray(hotspot.inventoryItems) ? hotspot.inventoryItems.length : 0;
  const computerInterfaceItemCount = Array.isArray(hotspot.inventoryItems)
    ? hotspot.inventoryItems.filter((item) => Boolean(item.isComputerInterface)).length
    : 0;
  const computerInterfaceImageCount = Array.isArray(hotspot.inventoryItems)
    ? hotspot.inventoryItems.reduce((sum, item) => {
        const count = Array.isArray(item.computerInterfaceImageIds) ? item.computerInterfaceImageIds.length : 0;
        return sum + count;
      }, 0)
    : 0;
  const inventoryComputerMessage =
    `${inventoryCount} inventory item image(s) assigned.` +
    ` ${computerInterfaceItemCount} computer interface item(s).` +
    ` ${computerInterfaceImageCount} computer interface image(s).`;
  const computerInterfaces = getAssignedInterfaceImagesByIds(hotspot.computerInterfaceImageIds);
  const computerTriggerRectCount = computerInterfaces.filter((entry) =>
    Boolean(normalizeInterfaceTriggerRect(entry.triggerRect))
  ).length;

  dialogModalState.hotspotId = hotspot.id;
  dialogModalState.evidenceId = options && options.evidenceId ? String(options.evidenceId) : state.selectedEvidenceId;
  dialogModalState.computerImageId = null;
  dialogModalState.inventoryItemId = null;
  elements.dialogModal.classList.remove("hidden");
  elements.dialogModalImage.style.cursor = "";
  elements.dialogModalInventoryPanel.hidden = true;
  elements.dialogModalInventoryHint.textContent = "";
  elements.dialogModalInventoryList.innerHTML = "";
  elements.dialogModalMessage.style.display = "block";

  if (type === HOTSPOT_TYPE_INVENTORY) {
    elements.dialogModalInventoryPanel.hidden = false;
    renderDialogModalInventoryItems(hotspot);
    elements.dialogModalImage.src = "";
    elements.dialogModalImage.style.display = "none";
    elements.dialogModalImage.style.cursor = "";
    elements.dialogModalInventoryHint.textContent =
      "Select an inventory item. Computer use items preview their computer use image; items with Allow larger view enabled can open a larger item image.";
    if (inventoryCount > 0) {
      elements.dialogModalMessage.textContent = inventoryComputerMessage;
    } else {
      elements.dialogModalMessage.textContent = `${typeLabel} hotspot with no inventory items assigned yet.`;
    }
    return;
  }

  if (type === HOTSPOT_TYPE_COMPUTER) {
    const firstComputerHotspotInterface = computerInterfaces.length ? computerInterfaces[0] : null;
    if (firstComputerHotspotInterface) {
      dialogModalState.computerImageId = firstComputerHotspotInterface.id;
      elements.dialogModalImage.src = firstComputerHotspotInterface.image;
      elements.dialogModalImage.style.display = "block";
      if (computerTriggerRectCount > 0) {
        elements.dialogModalImage.style.cursor = "pointer";
      }
      elements.dialogModalMessage.textContent = "";
      elements.dialogModalMessage.style.display = "none";
    } else {
      elements.dialogModalImage.src = "";
      elements.dialogModalImage.style.display = "none";
      elements.dialogModalMessage.style.display = "block";
      elements.dialogModalMessage.textContent = `${typeLabel} hotspot with no computer interface images assigned yet.`;
    }
    return;
  }

  const previewImage = activeBackground.image;
  const previewImageFileName = activeBackground.fileName;
  if (previewImage) {
    elements.dialogModalImage.src = previewImage;
    elements.dialogModalImage.style.display = "block";
    const baseMessage = previewImageFileName
      ? `${typeLabel}: ${previewImageFileName}`
      : `${typeLabel}: background image assigned.`;
    elements.dialogModalMessage.textContent = baseMessage;
  } else {
    elements.dialogModalImage.src = "";
    elements.dialogModalImage.style.display = "none";
    elements.dialogModalMessage.textContent = `${typeLabel} hotspot has no background image yet.`;
  }
}

function handleDialogModalInventoryListClick(event) {
  if (elements.dialogModal.classList.contains("hidden")) {
    return;
  }
  const itemButton = event.target.closest("button[data-preview-inventory-item-id]");
  if (!itemButton) {
    return;
  }
  const hotspot = getDialogModalHotspot();
  if (!hotspot || normalizeHotspotType(hotspot.type) !== HOTSPOT_TYPE_INVENTORY || !Array.isArray(hotspot.inventoryItems)) {
    return;
  }
  const itemId = String(itemButton.dataset.previewInventoryItemId || "");
  if (!itemId) {
    return;
  }
  const item = hotspot.inventoryItems.find((entry) => entry && entry.id === itemId);
  if (!item) {
    return;
  }
  previewInventoryItemInDialog(hotspot, item);
}

function handleDialogModalImageClick(event) {
  if (elements.dialogModal.classList.contains("hidden")) {
    return;
  }
  const hotspot = getDialogModalHotspot();
  if (!hotspot) {
    return;
  }
  const computerInterfaces = getDialogModalActiveInterfaceImages(hotspot);
  if (!computerInterfaces.length) {
    return;
  }
  const bounds = elements.dialogModalImage.getBoundingClientRect();
  if (!bounds.width || !bounds.height) {
    return;
  }
  const naturalWidth = elements.dialogModalImage.naturalWidth || bounds.width;
  const naturalHeight = elements.dialogModalImage.naturalHeight || bounds.height;
  const x = ((event.clientX - bounds.left) / bounds.width) * naturalWidth;
  const y = ((event.clientY - bounds.top) / bounds.height) * naturalHeight;
  const matchingInterface = computerInterfaces.find((entry) => {
    const rect = normalizeInterfaceTriggerRect(entry.triggerRect);
    return rect && x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
  });
  if (!matchingInterface) {
    return;
  }

  dialogModalState.computerImageId = matchingInterface.id;
  elements.dialogModalImage.src = matchingInterface.image;
  elements.dialogModalMessage.textContent = "";
  elements.dialogModalMessage.style.display = "none";
}

function closeDialogModal() {
  elements.dialogModal.classList.add("hidden");
  elements.dialogModalImage.style.cursor = "";
  elements.dialogModalInventoryPanel.hidden = true;
  elements.dialogModalInventoryHint.textContent = "";
  elements.dialogModalInventoryList.innerHTML = "";
  dialogModalState.hotspotId = null;
  dialogModalState.evidenceId = null;
  dialogModalState.computerImageId = null;
  dialogModalState.inventoryItemId = null;
}

function createLevel(number) {
  return {
    id: createId("level"),
    name: `Level ${number}`,
    includeInDemo: false,
    evidence: [],
    answerSheet: createEmptyAnswerSheet(),
    hintImages: [],
    levelSelectionImage: "",
    levelSelectionImageFileName: "",
  };
}

function defaultRadiusForEvidence(evidence) {
  const minEdge = Math.max(1, Math.min(evidence.width || 1, evidence.height || 1));
  return clamp(Math.round(minEdge * DEFAULT_RADIUS_FACTOR), MIN_RADIUS, MAX_RADIUS);
}

function cleanName(rawName, fallback) {
  const trimmed = String(rawName || "").trim();
  return trimmed ? trimmed : fallback;
}

function normalizeGameIconSelection(parsed) {
  const fallback = { fileName: "", dataUrl: "" };
  if (!parsed || typeof parsed !== "object") {
    return fallback;
  }
  const legacyIcon = parsed.gameIcon && typeof parsed.gameIcon === "object" ? parsed.gameIcon : null;
  const rawFileName =
    typeof parsed.gameIconFileName === "string"
      ? parsed.gameIconFileName
      : legacyIcon && typeof legacyIcon.fileName === "string"
        ? legacyIcon.fileName
        : "";
  const rawDataUrl =
    typeof parsed.gameIconDataUrl === "string"
      ? parsed.gameIconDataUrl
      : legacyIcon && typeof legacyIcon.dataUrl === "string"
        ? legacyIcon.dataUrl
        : "";
  const dataUrl = normalizeGameIconDataUrl(rawDataUrl);
  if (!dataUrl) {
    return fallback;
  }
  return {
    fileName: normalizeGameIconFileName(rawFileName),
    dataUrl,
  };
}

function normalizeGameIconFileName(fileName) {
  const trimmed = String(fileName || "").trim();
  const fallback = "game-icon.ico";
  const sanitized = trimmed
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!sanitized) {
    return fallback;
  }
  if (/\.ico$/i.test(sanitized)) {
    return sanitized;
  }
  const baseName = removeFileExtension(sanitized) || "game-icon";
  return `${baseName}.ico`;
}

function normalizeGameIconDataUrl(rawValue) {
  const value = typeof rawValue === "string" ? rawValue.trim() : "";
  if (!value) {
    return "";
  }
  if (!/^data:[^,]+;base64,[a-z0-9+/=\s]+$/i.test(value)) {
    return "";
  }
  return value;
}

function createId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${prefix}_${window.crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function removeFileExtension(fileName) {
  return fileName.replace(/\.[^.]+$/, "");
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File read failed."));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File read failed."));
    reader.readAsText(file);
  });
}

function getImageDimensions(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      resolve({
        width: image.naturalWidth || image.width,
        height: image.naturalHeight || image.height,
      });
    };
    image.onerror = () => reject(new Error("Could not decode image."));
    image.src = source;
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeRuntimeConfig(rawConfig) {
  const fallback = {
    enabled: false,
    startLevelId: "",
    startEvidenceId: "",
    previewSize: RUNTIME_DEFAULT_PREVIEW_SIZE,
  };
  if (!rawConfig || typeof rawConfig !== "object") {
    return fallback;
  }
  const previewSize =
    typeof rawConfig.previewSize === "string" && rawConfig.previewSize.trim()
      ? rawConfig.previewSize.trim()
      : RUNTIME_DEFAULT_PREVIEW_SIZE;
  return {
    enabled: Boolean(rawConfig.enabled),
    startLevelId: typeof rawConfig.startLevelId === "string" ? rawConfig.startLevelId : "",
    startEvidenceId: typeof rawConfig.startEvidenceId === "string" ? rawConfig.startEvidenceId : "",
    previewSize,
  };
}

function getRuntimePublishedState() {
  if (!IS_RUNTIME_MODE) {
    return null;
  }
  const payload = window.__DGE_PUBLISHED_STATE__;
  if (!payload || typeof payload !== "object") {
    return null;
  }
  return payload;
}

function getRuntimeHostBridge() {
  const bridge = window.deductionRuntimeHost;
  if (!bridge || typeof bridge !== "object") {
    return null;
  }
  return bridge;
}

async function syncRuntimeFullscreenCheckboxFromHost() {
  if (!IS_RUNTIME_MODE) {
    return;
  }
  const host = getRuntimeHostBridge();
  if (!host || typeof host.getFullscreen !== "function") {
    return;
  }
  try {
    const result = await host.getFullscreen();
    let fullscreen = levelPreviewSettingsCheckboxState.checked;
    if (typeof result === "boolean") {
      fullscreen = result;
    } else if (result && typeof result === "object" && typeof result.fullscreen === "boolean") {
      fullscreen = result.fullscreen;
    }
    levelPreviewSettingsCheckboxState.checked = Boolean(fullscreen);
    if (elements.levelPreviewModal && !elements.levelPreviewModal.classList.contains("hidden")) {
      queueLevelPreviewStageCanvasRedraw();
    }
  } catch (error) {
    console.warn("Could not read runtime fullscreen state:", error);
  }
}

async function applyRuntimeFullscreenCheckboxState(isChecked) {
  if (!IS_RUNTIME_MODE) {
    return;
  }
  const host = getRuntimeHostBridge();
  if (!host || typeof host.setFullscreen !== "function") {
    return;
  }
  try {
    const result = await host.setFullscreen(Boolean(isChecked));
    if (result && typeof result === "object" && typeof result.fullscreen === "boolean") {
      const nextChecked = Boolean(result.fullscreen);
      if (nextChecked !== levelPreviewSettingsCheckboxState.checked) {
        levelPreviewSettingsCheckboxState.checked = nextChecked;
        if (elements.levelPreviewModal && !elements.levelPreviewModal.classList.contains("hidden")) {
          queueLevelPreviewStageCanvasRedraw();
        }
      }
    }
  } catch (error) {
    console.warn("Could not update runtime fullscreen state:", error);
  }
}

async function requestRuntimeQuitToDesktop() {
  if (!IS_RUNTIME_MODE || runtimeQuitRequestInFlight) {
    return;
  }
  runtimeQuitRequestInFlight = true;
  try {
    const host = getRuntimeHostBridge();
    if (host && typeof host.quitToDesktop === "function") {
      await host.quitToDesktop();
      return;
    }
  } catch (error) {
    console.warn("Could not quit runtime via host bridge:", error);
  } finally {
    runtimeQuitRequestInFlight = false;
  }
  try {
    window.close();
  } catch (_error) {
    // No-op fallback in non-Electron runtimes.
  }
}

function getEditorHostBridge() {
  const bridge = window.deductionEditorHost;
  if (!bridge || typeof bridge !== "object") {
    return null;
  }
  return bridge;
}

function canPublishGameBuild() {
  const host = getEditorHostBridge();
  return Boolean(host && typeof host.publishGame === "function");
}

function renderEditorStateToText() {
  const level = getSelectedLevel();
  const evidence = getSelectedEvidence();
  const hotspot = getSelectedHotspot();
  const answerSheet = level ? getAnswerSheetForLevel(level) : createEmptyAnswerSheet();
  const background = hotspot ? getActiveBackgroundForHotspot(hotspot) : { image: "", fileName: "", type: null };
  const settingsGuiAssets = getSettingsGuiAssets();
  const guiBackgroundSlots = getGuiBackgroundSlots();
  const settingsSliderFill = getSettingsGuiAssetImageBySlot("sliderFill");
  const settingsSliderHandle = getSettingsGuiAssetImageBySlot("sliderHandle");
  const settingsCheckmark = getSettingsGuiAssetImageBySlot("checkmark");
  const settingsCloseButton = getSettingsGuiAssetImageBySlot("closeButton");
  const settingsMedals = getSettingsGuiAssetImageBySlot(GUI_MEDAL_CABINET_SLOT_KEY);
  const settingsDemoMedals = getSettingsGuiAssetImageBySlot(GUI_DEMO_MEDAL_CABINET_SLOT_KEY);
  const payload = {
    mode: state.previewMode ? "preview" : "edit",
    coordinateSystem: {
      origin: "top-left of evidence image",
      xAxis: "increases to the right",
      yAxis: "increases downward",
      units: "pixels relative to the evidence image's native resolution",
    },
    totals: {
      levels: state.levels.length,
      demoLevels: state.levels.filter(isLevelIncludedInDemo).length,
      evidenceInSelectedLevel: level ? level.evidence.length : 0,
      hotspotsInSelectedEvidence: evidence ? evidence.hotspots.length : 0,
      answerSlotsInSelectedLevel: answerSheet.slots.length,
      answerTokensInSelectedLevel: answerSheet.tokens.length,
      answerCheckboxesInSelectedLevel: Array.isArray(answerSheet.checkboxes) ? answerSheet.checkboxes.length : 0,
      answerLabelsInSelectedLevel: answerSheet.labels.length,
      answerGroupBoxesInSelectedLevel: Array.isArray(answerSheet.groupBoxes) ? answerSheet.groupBoxes.length : 0,
      answerImageOverlaysInSelectedLevel: Array.isArray(answerSheet.placedImages) ? answerSheet.placedImages.length : 0,
      answerGroupsInSelectedLevel: answerSheet.groups.length,
      answerCheckboxGroupsInSelectedLevel: Array.isArray(answerSheet.checkboxGroups) ? answerSheet.checkboxGroups.length : 0,
      hintImagesInSelectedLevel: level ? getLevelHintImages(level).length : 0,
    },
    runtime: {
      enabled: IS_RUNTIME_MODE,
      frontFlowPhase: runtimeFrontFlowState.phase,
      levelSelectCheatUnlockAllLevels: isRuntimeLevelSelectCheatActive(),
      levelSelectCarouselIndex: Number(runtimeFrontFlowState.levelSelectCarouselIndex) || 0,
      levelSelectCarouselTargetIndex: Number(runtimeFrontFlowState.levelSelectCarouselTargetIndex) || 0,
      selectableLevelIds: getRuntimeFrontFlowLevels()
        .filter((runtimeLevel) => isRuntimeLevelUnlocked(String(runtimeLevel && runtimeLevel.id ? runtimeLevel.id : "")))
        .map((runtimeLevel) => String(runtimeLevel.id || "")),
      persistedUnlockedLevelIds: normalizeInterfaceImageIdArray(runtimePlayerProgress.unlockedLevelIds),
    },
    selection: {
      levelId: state.selectedLevelId,
      levelName: level ? level.name : null,
      levelIncludedInDemo: Boolean(level && isLevelIncludedInDemo(level)),
      levelHasAnswerSheetGroupMask: Boolean(answerSheet.groupMaskImage),
      answerSheetGroupMaskFileName: answerSheet.groupMaskFileName || null,
      evidenceId: state.selectedEvidenceId,
      evidenceName: evidence ? evidence.name : null,
      hotspotId: state.selectedHotspotId,
      hotspotType: hotspot ? normalizeHotspotType(hotspot.type) : null,
      hotspotHasBackgroundImage: Boolean(background.image),
      inventoryItemsOnHotspot:
        hotspot && Array.isArray(hotspot.inventoryItems) ? hotspot.inventoryItems.length : 0,
      computerInterfaceItemsOnHotspot:
        hotspot && Array.isArray(hotspot.inventoryItems)
          ? hotspot.inventoryItems.filter((item) => Boolean(item.isComputerInterface)).length
          : 0,
      computerInterfaceImagesOnHotspot:
        hotspot && Array.isArray(hotspot.inventoryItems)
          ? hotspot.inventoryItems.reduce((sum, item) => {
              const count = Array.isArray(item.computerInterfaceImageIds) ? item.computerInterfaceImageIds.length : 0;
              return sum + count;
            }, 0)
          : 0,
      inventoryImageLibraryCount: Array.isArray(state.inventoryImageLibrary) ? state.inventoryImageLibrary.length : 0,
      guiImageLibraryCount: Array.isArray(state.guiImageLibrary) ? state.guiImageLibrary.length : 0,
      guiBackgroundImageLibraryCount: Array.isArray(state.guiImageLibrary)
        ? state.guiImageLibrary.filter((entry) => Boolean(entry && entry.isBackground)).length
        : 0,
      guiBackgroundImageRectCount: Array.isArray(state.guiImageLibrary)
        ? state.guiImageLibrary.filter((entry) => Boolean(entry && entry.isBackground && normalizeInterfaceTriggerRect(entry.triggerRect))).length
        : 0,
      settingsGuiAssetSlotsAssigned: SETTINGS_GUI_ASSET_SLOT_ORDER.filter((slotKey) => Boolean(settingsGuiAssets[slotKey])).length,
      settingsGuiAssetSliderFillId: settingsGuiAssets.sliderFill || null,
      settingsGuiAssetSliderFillFileName: settingsSliderFill ? settingsSliderFill.fileName || null : null,
      settingsGuiAssetSliderHandleId: settingsGuiAssets.sliderHandle || null,
      settingsGuiAssetSliderHandleFileName: settingsSliderHandle ? settingsSliderHandle.fileName || null : null,
      settingsGuiAssetCheckmarkId: settingsGuiAssets.checkmark || null,
      settingsGuiAssetCheckmarkFileName: settingsCheckmark ? settingsCheckmark.fileName || null : null,
      settingsGuiAssetCloseButtonId: settingsGuiAssets.closeButton || null,
      settingsGuiAssetCloseButtonFileName: settingsCloseButton ? settingsCloseButton.fileName || null : null,
      settingsGuiAssetMedalsId: settingsGuiAssets[GUI_MEDAL_CABINET_SLOT_KEY] || null,
      settingsGuiAssetMedalsFileName: settingsMedals ? settingsMedals.fileName || null : null,
      settingsGuiAssetDemoMedalsId: settingsGuiAssets[GUI_DEMO_MEDAL_CABINET_SLOT_KEY] || null,
      settingsGuiAssetDemoMedalsFileName: settingsDemoMedals ? settingsDemoMedals.fileName || null : null,
      guiBackgroundTitleId: guiBackgroundSlots.title || null,
      guiBackgroundSettingsId: guiBackgroundSlots.settings || null,
      guiBackgroundEvidenceId: guiBackgroundSlots.evidence || null,
      guiBackgroundAnswersId: guiBackgroundSlots.answers || null,
      guiBackgroundInventoryId: guiBackgroundSlots.inventory || null,
      soundEffectSlotsAssigned: SOUND_EFFECT_SLOT_DEFINITIONS.filter((definition) => {
        const slotEntry = getSoundEffectSlotEntry(definition.key);
        return Boolean(slotEntry && slotEntry.audio);
      }).length,
      tokenPickupSoundFileName: (() => {
        const slotEntry = getSoundEffectSlotEntry("tokenPickup");
        return slotEntry && slotEntry.audio ? slotEntry.fileName || null : null;
      })(),
      tokenSlotPlacementSoundFileName: (() => {
        const slotEntry = getSoundEffectSlotEntry("tokenSlotPlace");
        return slotEntry && slotEntry.audio ? slotEntry.fileName || null : null;
      })(),
      checkboxClickSoundFileName: (() => {
        const slotEntry = getSoundEffectSlotEntry("checkboxClick");
        return slotEntry && slotEntry.audio ? slotEntry.fileName || null : null;
      })(),
      checkboxUncheckSoundFileName: (() => {
        const slotEntry = getSoundEffectSlotEntry("checkboxUncheck");
        return slotEntry && slotEntry.audio ? slotEntry.fileName || null : null;
      })(),
      newHintRevealSoundFileName: (() => {
        const slotEntry = getSoundEffectSlotEntry("newHintReveal");
        return slotEntry && slotEntry.audio ? slotEntry.fileName || null : null;
      })(),
      answerSheetAllCorrectSoundFileName: (() => {
        const slotEntry = getSoundEffectSlotEntry("answerSheetAllCorrect");
        return slotEntry && slotEntry.audio ? slotEntry.fileName || null : null;
      })(),
      interfaceImageLibraryCount: Array.isArray(state.interfaceImageLibrary) ? state.interfaceImageLibrary.length : 0,
      computerHotspotInterfaceImagesOnHotspot:
        hotspot && Array.isArray(hotspot.computerInterfaceImageIds) ? hotspot.computerInterfaceImageIds.length : 0,
      computerHotspotInterfaceRectsOnHotspot:
        hotspot
          ? getAssignedInterfaceImagesByIds(hotspot.computerInterfaceImageIds).filter((entry) =>
              Boolean(normalizeInterfaceTriggerRect(entry.triggerRect))
            ).length
          : 0,
    },
  };
  return JSON.stringify(payload);
}

window.render_game_to_text = renderEditorStateToText;
window.get_editor_state_snapshot = () => buildStateSnapshot();
window.advanceTime = () => {
  drawCanvas();
  drawAnswerSheetCanvas();
  return renderEditorStateToText();
};

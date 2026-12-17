'use strict';

const copy = {
  uk: {
    loading: 'Завантаження',
    setupTitle: 'Підключення до Wi-Fi',
    setupLead: 'Оберіть мережу та передайте пароль. Fire Tester збереже її для наступних підключень.',
    setupSection: 'Мережа та пароль',
    network: 'Мережа Wi-Fi',
    choose: 'Оберіть мережу',
    noNetworks: 'Мережі не знайдено',
    saved: 'ЗБЕРЕЖЕНО',
    photo: 'ЗРОБИТИ ФОТО QR ДЛЯ ПІДКЛЮЧЕННЯ',
    image: 'ОБРАТИ ЗОБРАЖЕННЯ QR ДЛЯ ПІДКЛЮЧЕННЯ',
    reading: 'Зчитування QR…',
    readingPreparing: 'Підготовка зображення…',
    readingScanning: 'Пошук QR-коду…',
    readingValidating: 'Перевірка мережі…',
    ready: 'Мережу та пароль отримано.',
    unsupported: 'Цей браузер не підтримує зчитування QR.',
    invalid: 'QR-код мережі не розпізнано.',
    password: 'Пароль мережі',
    enter: 'Введіть пароль',
    reuse: 'Залиште порожнім, щоб використати збережений пароль',
    range: 'Від 8 до 63 символів.',
    already: 'Пароль уже збережено.',
    connect: 'ЗБЕРЕГТИ Й ПІДКЛЮЧИТИ',
    connecting: 'ПІДКЛЮЧЕННЯ…',
    selectNetwork: 'Спочатку оберіть мережу.',
    savedTitle: 'Wi-Fi збережено',
    savedText: 'Fire Tester підключається до мережі. Можна повернутися до пристрою.',
    updateTitle: 'Оновлення прошивки',
    updateLead: 'Додайте BIN-файл Fire Tester. Його можна обрати кнопкою або перетягнути у цю сторінку.',
    updateSection: 'Файл прошивки',
    androidNotice: 'На Android відкрийте локальну сторінку 192.168.4.1 у звичайному браузері.',
    copyAddress: 'Натисніть, щоб скопіювати адресу',
    copied: 'Адресу 192.168.4.1 скопійовано',
    dropTitle: 'Перетягніть BIN-файл сюди',
    dropHelp: 'або оберіть його на комп’ютері чи телефоні',
    chooseBin: 'ДОДАТИ ФАЙЛ',
    selectedTitle: 'ПРОШИВКУ ЗАВАНТАЖЕНО',
    selectedHelp: 'Файл готовий до встановлення',
    reselectBin: 'ПЕРЕОБРАТИ',
    noFile: 'Файл не обрано',
    invalidBin: 'Потрібен файл прошивки у форматі .bin.',
    install: 'ВСТАНОВИТИ ОНОВЛЕННЯ',
    preparing: 'Підготовка…',
    uploading: 'Завантаження…',
    done: 'Оновлення встановлено',
    doneText: 'Екран пристрою вимкнено. Fire Tester перезавантажується.',
    lost: 'З’єднання втрачено. Перевірте, чи Fire Tester перезавантажився.',
    failed: 'Помилка оновлення',
    loadFailed: 'Не вдалося завантажити сторінку Fire Tester. Перепідключіться до його Wi-Fi та відкрийте 192.168.4.1.',
    releaseFile: 'Відпустіть BIN-файл',
    releaseHelp: 'Fire Tester перевірить файл перед встановленням',
    notFirmware: 'Файл не є прошивкою ESP32. Оберіть файл прошивки Fire Tester.',
    wrongDevice: 'Цей файл прошивки призначений для іншого пристрою. Оберіть прошивку Fire Tester.',
    readFailed: 'Не вдалося прочитати файл. Оберіть його ще раз.',
    olderVersion: 'Версія у файлі ({file}) старіша за встановлену ({installed}).',
    sameVersion: 'Ця версія ({file}) вже встановлена.',
    unknownVersion: 'Версію у файлі не вдалося визначити.'
  },
  en: {
    loading: 'Loading',
    setupTitle: 'Connect to Wi-Fi',
    setupLead: 'Choose a network and provide its password. Fire Tester will remember it for later.',
    setupSection: 'Network and password',
    network: 'Wi-Fi network',
    choose: 'Select a network',
    noNetworks: 'No networks found',
    saved: 'SAVED',
    photo: 'TAKE WI-FI QR PHOTO',
    image: 'CHOOSE WI-FI QR IMAGE',
    reading: 'Reading QR…',
    readingPreparing: 'Preparing image…',
    readingScanning: 'Scanning QR code…',
    readingValidating: 'Checking network…',
    ready: 'Network and password loaded.',
    unsupported: 'This browser cannot read QR codes.',
    invalid: 'The Wi-Fi QR code was not recognized.',
    password: 'Network password',
    enter: 'Enter password',
    reuse: 'Leave empty to use the saved password',
    range: '8 to 63 characters.',
    already: 'Password already saved.',
    connect: 'SAVE AND CONNECT',
    connecting: 'CONNECTING…',
    selectNetwork: 'Select a network first.',
    savedTitle: 'Wi-Fi saved',
    savedText: 'Fire Tester is connecting to the network. You can return to the device.',
    updateTitle: 'Firmware update',
    updateLead: 'Add a Fire Tester BIN file. Choose it below or drag it onto this page.',
    updateSection: 'Firmware file',
    androidNotice: 'On Android, open the local 192.168.4.1 page in your regular browser.',
    copyAddress: 'Press to copy the address',
    copied: '192.168.4.1 copied',
    dropTitle: 'Drop a BIN file here',
    dropHelp: 'or choose it from your computer or phone',
    chooseBin: 'ADD FILE',
    selectedTitle: 'FIRMWARE LOADED',
    selectedHelp: 'The file is ready to install',
    reselectBin: 'CHOOSE AGAIN',
    noFile: 'No file selected',
    invalidBin: 'Select a firmware file in .bin format.',
    install: 'INSTALL UPDATE',
    preparing: 'Preparing…',
    uploading: 'Uploading…',
    done: 'Update installed',
    doneText: 'The device screen is off. Fire Tester is restarting.',
    lost: 'Connection lost. Check whether Fire Tester restarted.',
    failed: 'Update failed',
    loadFailed: 'The Fire Tester page could not be loaded. Reconnect to its Wi-Fi and open 192.168.4.1.',
    releaseFile: 'Release the BIN file',
    releaseHelp: 'Fire Tester will validate it before installation',
    notFirmware: 'This file is not ESP32 firmware. Select a Fire Tester firmware file.',
    wrongDevice: 'This firmware file is for a different device. Select Fire Tester firmware.',
    readFailed: 'The file could not be read. Select it again.',
    olderVersion: 'The file version ({file}) is older than the installed one ({installed}).',
    sameVersion: 'This version ({file}) is already installed.',
    unknownVersion: 'The firmware version in this file could not be determined.'
  }
};

let portalState = null;
let lang = 'en';
let text = copy.en;
let selectedFirmware = null;
let firmwareSelection = 0;
let dragDepth = 0;
let toastTimer = 0;
const byId = id => document.getElementById(id);
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

function showToast(message, isError = false) {
  const toast = byId('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.className = `toast${isError ? ' error' : ''}`;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}

async function fetchPortalState() {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);
    try {
      const response = await fetch(`/api/portal?t=${Date.now()}`, {
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      await new Promise(resolve => setTimeout(resolve, 350 + attempt * 300));
    } finally {
      clearTimeout(timeout);
    }
  }
  throw lastError;
}

async function boot() {
  try {
    portalState = await fetchPortalState();
    lang = portalState.language === 'uk' ? 'uk' : 'en';
    text = copy[lang];
    document.documentElement.lang = lang;
    byId('version').textContent = portalState.version;
    byId('drag-title').textContent = text.releaseFile;
    byId('drag-subtitle').textContent = text.releaseHelp;
    portalState.provisioning ? renderSetup() : renderUpdate();
  } catch (error) {
    const useUk = (navigator.language || '').toLowerCase().startsWith('uk');
    const requestedMode = new URLSearchParams(location.search).get('mode');
    lang = useUk ? 'uk' : 'en';
    text = copy[lang];
    document.documentElement.lang = lang;
    portalState = {
      provisioning: requestedMode === 'setup',
      language: lang,
      version: '--',
      networks: []
    };
    byId('version').textContent = portalState.version;
    byId('drag-title').textContent = text.releaseFile;
    byId('drag-subtitle').textContent = text.releaseHelp;
    portalState.provisioning ? renderSetup() : renderUpdate();
    showToast(text.loadFailed, true);
  }
}

function setPage(title, lead, section) {
  byId('title').textContent = title;
  byId('lead').textContent = lead;
  byId('section-label').textContent = section;
}

function renderSetup() {
  setPage(text.setupTitle, text.setupLead, text.setupSection);
  const networks = Array.isArray(portalState.networks) ? portalState.networks : [];
  const options = networks.map(network => `
    <button type="button" class="option" role="option"
      data-value="${escapeHtml(network.ssid)}"
      data-saved="${network.saved ? '1' : '0'}"
      data-secured="${network.secured ? '1' : '0'}"
      aria-selected="${network.selected ? 'true' : 'false'}">
      <span>${escapeHtml(network.ssid)}</span>
      ${network.saved ? `<span class="saved-note">${text.saved}</span>` : ''}
    </button>`).join('');

  byId('content').innerHTML = `
    <form id="wifi-form" novalidate>
      <label class="field-label" id="network-label">${text.network}</label>
      <input id="ssid" name="ssid" type="hidden">
      <input id="qr-source" name="qr" type="hidden" value="0">
      <div class="selectbox" id="network-picker">
        <button class="select-trigger" id="network-trigger" type="button"
          aria-haspopup="listbox" aria-expanded="false"
          aria-labelledby="network-label selected-label">
          <span class="selected-label" id="selected-label">${networks.length ? text.choose : text.noNetworks}</span>
          <span class="chevron" aria-hidden="true"></span>
        </button>
        <div class="options" id="network-options" role="listbox" hidden>${options}</div>
      </div>

      <div class="qr-actions">
        <button class="action-label" id="qr-photo-button" type="button">${text.photo}</button>
        <button class="action-label" id="qr-image-button" type="button">${text.image}</button>
      </div>
      <input id="qr-photo" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" hidden>
      <input id="qr-image" type="file" accept="image/*" tabindex="-1" aria-hidden="true" hidden>
      <div class="qr-progress" id="qr-progress" hidden aria-live="polite">
        <div class="qr-progress-row"><span id="qr-progress-label">${text.reading}</span><strong id="qr-progress-value">0%</strong></div>
        <div class="track" role="progressbar" id="qr-progress-track" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="qr-progress-bar" id="qr-progress-bar"></div></div>
      </div>

      <label class="field-label" for="password">${text.password}</label>
      <input id="password" type="text" name="password" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="63" placeholder="${text.enter}">
      <div class="help" id="password-help">${text.range}</div>
      <button class="primary" id="connect" type="submit">${text.connect}</button>
    </form>`;

  wireNetworkPicker();
  const qrPhoto = byId('qr-photo');
  const qrImage = byId('qr-image');
  byId('qr-photo-button').addEventListener('click', () => qrPhoto.click());
  byId('qr-image-button').addEventListener('click', () => qrImage.click());
  qrPhoto.addEventListener('change', event => scanQrFile(event.target, true));
  qrImage.addEventListener('change', event => scanQrFile(event.target, false));
  byId('wifi-form').addEventListener('submit', submitCredentials);
  applyReturnedQrPayload();
}

function wireNetworkPicker() {
  const picker = byId('network-picker');
  const trigger = byId('network-trigger');
  const list = byId('network-options');
  const label = byId('selected-label');
  const ssid = byId('ssid');
  const password = byId('password');
  const help = byId('password-help');
  const options = [...list.querySelectorAll('.option')];

  const open = value => {
    if (!options.length) return;
    list.hidden = !value;
    trigger.setAttribute('aria-expanded', value ? 'true' : 'false');
    if (value) {
      const selected = options.find(option => option.getAttribute('aria-selected') === 'true') || options[0];
      requestAnimationFrame(() => selected.focus({ preventScroll: true }));
    }
  };

  const syncPassword = option => {
    const saved = option && option.dataset.saved === '1';
    const secured = !option || option.dataset.secured === '1';
    password.disabled = !secured;
    password.required = secured && !saved;
    password.placeholder = saved ? text.reuse : text.enter;
    help.textContent = !secured ? '' : saved ? text.already : text.range;
    help.className = saved ? 'help saved' : 'help';
  };

  window.chooseNetwork = (option, returnFocus = true) => {
    if (!option) return;
    if (returnFocus) {
      const qrSource = byId('qr-source');
      if (qrSource) qrSource.value = '0';
    }
    options.forEach(item => item.setAttribute('aria-selected', item === option ? 'true' : 'false'));
    ssid.value = option.dataset.value;
    label.textContent = option.dataset.value;
    syncPassword(option);
    open(false);
    if (returnFocus) trigger.focus();
  };

  const move = step => {
    if (!options.length) return;
    const focused = options.indexOf(document.activeElement);
    const selected = options.findIndex(option => option.getAttribute('aria-selected') === 'true');
    const base = focused >= 0 ? focused : Math.max(0, selected);
    const next = options[(base + step + options.length) % options.length];
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  };

  trigger.addEventListener('click', () => open(list.hidden));
  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      open(true);
      move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Escape') open(false);
  });
  options.forEach(option => {
    option.addEventListener('click', () => window.chooseNetwork(option));
    option.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        move(event.key === 'ArrowDown' ? 1 : -1);
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        window.chooseNetwork(option);
      } else if (event.key === 'Escape' || event.key === 'Tab') {
        open(false);
        if (event.key === 'Escape') trigger.focus();
      }
    });
  });
  document.addEventListener('pointerdown', event => {
    if (!picker.contains(event.target)) open(false);
  });

  window.chooseNetwork(options.find(option => option.getAttribute('aria-selected') === 'true') || options[0], false);
}

async function submitCredentials(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = byId('connect');
  const ssid = byId('ssid').value;
  if (!ssid) {
    showToast(text.selectNetwork, true);
    byId('network-trigger').focus();
    return;
  }

  button.disabled = true;
  button.textContent = text.connecting;
  try {
    const response = await fetch('/credentials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: new URLSearchParams(new FormData(form))
    });
    if (!response.ok) throw new Error(await response.text());
    setPage(text.savedTitle, text.savedText, '');
    byId('content').innerHTML = '<div class="result" style="display:block"><div class="result-mark">✓</div></div>';
  } catch (error) {
    button.disabled = false;
    button.textContent = text.connect;
    showToast(error.message || text.failed, true);
  }
}

function parseWifiQr(raw) {
  const source = typeof raw === 'string' ? raw.replace(/^\uFEFF/, '').trim() : '';
  if (!/^WIFI:/i.test(source)) return null;
  const fields = [];
  let value = '';
  let escaped = false;
  for (const character of source.slice(5)) {
    if (escaped) { value += character; escaped = false; }
    else if (character === '\\') escaped = true;
    else if (character === ';') { fields.push(value); value = ''; }
    else value += character;
  }
  if (escaped) value += '\\';
  if (value) fields.push(value);
  const result = { ssid: '', password: '', type: '' };
  for (const field of fields) {
    const split = field.indexOf(':');
    if (split < 0) continue;
    const key = field.slice(0, split).toUpperCase();
    const fieldValue = field.slice(split + 1);
    if (key === 'S') result.ssid = fieldValue;
    else if (key === 'P') result.password = fieldValue;
    else if (key === 'T') result.type = fieldValue;
  }
  return result.ssid ? result : null;
}

function setQrRecognitionProgress(percent, label = text.reading, visible = true, state = '') {
  const progress = byId('qr-progress');
  const bar = byId('qr-progress-bar');
  const value = byId('qr-progress-value');
  const status = byId('qr-progress-label');
  const track = byId('qr-progress-track');
  if (!progress || !bar || !value || !status || !track) return;
  const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
  progress.hidden = !visible;
  progress.className = `qr-progress${state ? ` ${state}` : ''}`;
  bar.style.transform = `scaleX(${safePercent / 100})`;
  value.textContent = `${safePercent}%`;
  status.textContent = label;
  track.setAttribute('aria-valuenow', String(safePercent));
  track.setAttribute('aria-valuetext', `${label} ${safePercent}%`);
}

function applyWifiCredentials(wifi) {
  const ssid = byId('ssid');
  const selectedLabel = byId('selected-label');
  const password = byId('password');
  const passwordHelp = byId('password-help');
  if (!ssid || !selectedLabel || !password || !passwordHelp) return false;

  const options = [...document.querySelectorAll('.option')];
  const match = options.find(option => option.dataset.value === wifi.ssid);
  const unsecured = /^(nopass|open|none)$/i.test(wifi.type || '');

  if (match && typeof window.chooseNetwork === 'function') {
    window.chooseNetwork(match, false);
  } else {
    ssid.value = wifi.ssid;
    selectedLabel.textContent = wifi.ssid;
    options.forEach(option => option.setAttribute('aria-selected', 'false'));
    password.disabled = unsecured;
    password.placeholder = unsecured ? '' : text.enter;
    passwordHelp.textContent = unsecured ? '' : text.range;
    passwordHelp.className = 'help';
  }

  if (wifi.password && password.disabled) password.disabled = false;
  password.value = wifi.password || '';
  // A locally decoded QR may describe a network that is not in the current
  // scan. Keep that source marker so the device stores it for later retry.
  const qrSource = byId('qr-source');
  if (qrSource) qrSource.value = '1';
  const canReuseSavedPassword = Boolean(match && match.dataset.saved === '1' && !wifi.password);
  password.required = !password.disabled && !canReuseSavedPassword;
  setQrRecognitionProgress(100, text.ready, true, 'success');
  showToast(text.ready);
  return true;
}

function applyReturnedQrPayload() {
  if (!location.hash.startsWith('#wifi=')) return;
  let raw = '';
  try {
    raw = decodeURIComponent(location.hash.slice(6));
  } catch (error) {
    raw = '';
  }
  history.replaceState(null, '', `${location.pathname}${location.search}`);
  const wifi = parseWifiQr(raw);
  if (!wifi || !applyWifiCredentials(wifi)) {
    setQrRecognitionProgress(100, text.invalid, true, 'error');
  }
}

let qrLoader;
function loadJsQr() {
  if (typeof window.jsQR === 'function') return Promise.resolve();
  if (!qrLoader) qrLoader = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    // Keep the decoder on Fire Tester's SPIFFS.  A new URL per portal build
    // prevents captive-browser cache failures from being mistaken for an
    // unsupported QR implementation after returning from the gallery.
    script.src = '/qr.js?v=17';
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.onload = () => {
      if (typeof window.jsQR === 'function') resolve();
      else {
        qrLoader = null;
        reject(new Error('unsupported'));
      }
    };
    script.onerror = () => {
      qrLoader = null;
      reject(new Error('unsupported'));
    };
    document.head.appendChild(script);
  });
  return qrLoader;
}

function createLocalBarcodeDetector() {
  if (!('BarcodeDetector' in window)) return null;
  try {
    return new window.BarcodeDetector({ formats: ['qr_code'] });
  } catch (error) {
    return null;
  }
}

// QR work is CPU-heavy on an offline captive page. Yielding after every
// reported checkpoint gives the browser a real paint opportunity, so the
// progress bar reflects the work instead of staying at 8% until completion.
function yieldQrProgressFrame() {
  return new Promise(resolve => {
    requestAnimationFrame(() => setTimeout(resolve, 0));
  });
}

async function loadQrImageSource(file) {
  if (typeof window.createImageBitmap === 'function') {
    let bitmap;
    try {
      bitmap = await window.createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch (error) {
      bitmap = await window.createImageBitmap(file);
    }
    return {
      source: bitmap,
      width: bitmap.width,
      height: bitmap.height,
      close: () => { if (bitmap.close) bitmap.close(); }
    };
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve({
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      close: () => URL.revokeObjectURL(url)
    });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('format'));
    };
    image.src = url;
  });
}

function decodeExpandedDottedQr(pixels, threshold, radii) {
  // Android Wi-Fi sharing cards can draw every QR module as a separated dot.
  // jsQR is tuned for solid square modules, so rebuild a connected binary
  // image with a scale-aware square dilation before locating the QR grid.
  const { data, width, height } = pixels;
  const pixelCount = width * height;
  const dark = new Uint8Array(pixelCount);
  const expandable = new Uint8Array(pixelCount);
  const horizontal = new Uint8Array(pixelCount);
  const componentQueue = new Int32Array(pixelCount);
  const output = new Uint8ClampedArray(data.length);

  for (let pixel = 0, offset = 0; pixel < pixelCount; ++pixel, offset += 4) {
    const luminance = (data[offset] * 77 + data[offset + 1] * 150 +
      data[offset + 2] * 29) >> 8;
    dark[pixel] = luminance <= threshold ? 1 : 0;
  }

  // Keep the large continuous finder rings and the centre logo untouched.
  // Expanding those shapes changes the 1:1:3:1:1 finder ratio and was the
  // reason the previous fallback still rejected otherwise valid phone QR
  // cards. Only disconnected, module-sized components are expanded.
  const maxComponentSpan = Math.max(12, Math.round(Math.min(width, height) / 22));
  for (let start = 0; start < pixelCount; ++start) {
    if (dark[start] !== 1) continue;
    let head = 0;
    let tail = 0;
    let minX = start % width;
    let maxX = minX;
    let minY = Math.floor(start / width);
    let maxY = minY;
    componentQueue[tail++] = start;
    dark[start] = 2;
    while (head < tail) {
      const pixel = componentQueue[head++];
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
      const left = pixel - 1;
      const right = pixel + 1;
      const up = pixel - width;
      const down = pixel + width;
      if (x > 0 && dark[left] === 1) { dark[left] = 2; componentQueue[tail++] = left; }
      if (x + 1 < width && dark[right] === 1) { dark[right] = 2; componentQueue[tail++] = right; }
      if (y > 0 && dark[up] === 1) { dark[up] = 2; componentQueue[tail++] = up; }
      if (y + 1 < height && dark[down] === 1) { dark[down] = 2; componentQueue[tail++] = down; }
    }
    if (maxX - minX + 1 <= maxComponentSpan && maxY - minY + 1 <= maxComponentSpan) {
      for (let index = 0; index < tail; ++index) expandable[componentQueue[index]] = 1;
    }
  }

  for (const radius of radii) {
    output.fill(255);
    // Separable sliding-window dilation is O(width * height), unlike the old
    // per-pixel radius loop. That keeps the larger, useful radii responsive on
    // full-resolution phone photos.
    for (let y = 0; y < height; ++y) {
      const row = y * width;
      let darkCount = 0;
      for (let x = 0; x <= radius && x < width; ++x) darkCount += expandable[row + x];
      for (let x = 0; x < width; ++x) {
        horizontal[row + x] = darkCount > 0 ? 1 : 0;
        const removeX = x - radius;
        const addX = x + radius + 1;
        if (removeX >= 0) darkCount -= expandable[row + removeX];
        if (addX < width) darkCount += expandable[row + addX];
      }
    }

    for (let x = 0; x < width; ++x) {
      let darkCount = 0;
      for (let y = 0; y <= radius && y < height; ++y) darkCount += horizontal[y * width + x];
      for (let y = 0; y < height; ++y) {
        const pixel = y * width + x;
        if (dark[pixel] !== 0 || darkCount > 0) {
          const offset = pixel * 4;
          output[offset] = 0;
          output[offset + 1] = 0;
          output[offset + 2] = 0;
        }
        const removeY = y - radius;
        const addY = y + radius + 1;
        if (removeY >= 0) darkCount -= horizontal[removeY * width + x];
        if (addY < height) darkCount += horizontal[addY * width + x];
      }
    }
    const code = window.jsQR(output, width, height, { inversionAttempts: 'attemptBoth' });
    if (code) return code;
  }
  return null;
}

async function decodeQrImage(file, onProgress = null, fromCamera = false) {
  const report = (percent, label) => {
    if (typeof onProgress === 'function') onProgress(percent, label);
  };
  const checkpoint = async (percent, label) => {
    report(percent, label);
    await yieldQrProgressFrame();
  };
  await checkpoint(8, text.readingPreparing);
  const image = await loadQrImageSource(file);
  try {
    // Gallery screenshots can contain two QR codes, while camera photos often
    // include paper texture and a branded centre logo.  Keep the source sharp,
    // inspect both QR-bearing regions and retry a high-contrast local copy.
    const square = Math.min(image.width, image.height);
    const candidates = [
      { x: 0, y: 0, width: image.width, height: image.height },
      { x: 0, y: 0, width: image.width, height: Math.max(1, Math.round(image.height * 0.62)) },
      { x: 0, y: Math.max(0, Math.round(image.height * 0.38)), width: image.width, height: Math.max(1, Math.round(image.height * 0.62)) },
      { x: Math.max(0, Math.round((image.width - square) / 2)), y: 0,
        width: square, height: square },
      { x: Math.max(0, Math.round((image.width - square) / 2)),
        y: Math.max(0, Math.round((image.height - square) / 2)),
        width: square, height: square },
      { x: Math.max(0, Math.round((image.width - square) / 2)),
        y: Math.max(0, image.height - square), width: square, height: square }
    ];
    // A shared-Wi-Fi photo often contains two codes on one tall sheet.  The
    // broad candidates above preserve context; these tighter square windows
    // give jsQR clean quiet zones around each individual dotted code.
    for (const sideRatio of [0.86, 0.72]) {
      const focusedSide = Math.max(96, Math.round(square * sideRatio));
      const focusedX = Math.max(0, Math.round((image.width - focusedSide) / 2));
      const verticalRoom = Math.max(0, image.height - focusedSide);
      for (const fraction of [0, 0.25, 0.5, 0.75, 1]) {
        candidates.push({
          x: focusedX,
          y: Math.round(verticalRoom * fraction),
          width: focusedSide,
          height: focusedSide
        });
      }
    }
    if (fromCamera) {
      // Fresh camera photographs often have a much wider quiet area or a
      // rotation not exposed by Android's file picker. Add bounded crops for
      // those photos instead of asking the user to save and reselect them.
      const cameraSide = Math.max(128, Math.round(square * 0.72));
      const verticalRoom = Math.max(0, image.height - cameraSide);
      const cameraX = Math.max(0, Math.round((image.width - cameraSide) * 0.5));
      for (const yFraction of [0, 0.5, 1]) {
        candidates.push({
          x: cameraX,
          y: Math.round(verticalRoom * yFraction),
          width: cameraSide,
          height: cameraSide
        });
      }
      const centre = {
        x: Math.max(0, Math.round((image.width - square) / 2)),
        y: Math.max(0, Math.round((image.height - square) / 2)),
        width: square,
        height: square
      };
      candidates.push({ ...centre, rotation: 90 }, { ...centre, rotation: 270 });
    }
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('unsupported');
    context.imageSmoothingEnabled = false;

    const detector = createLocalBarcodeDetector();
    const tryDetector = async () => {
      if (!detector) return '';
      try {
        const codes = await detector.detect(canvas);
        const wifiCode = codes.find(code => parseWifiQr(code.rawValue));
        return wifiCode ? wifiCode.rawValue : '';
      } catch (error) { return ''; }
    };

    // Android's native detector recognises rounded Wi-Fi sharing codes more
    // reliably than a canvas decoder on some devices.  It still receives the
    // selected image only in the phone and returns the raw Wi-Fi payload here.
    if (detector) {
      await checkpoint(16, text.readingScanning);
      try {
        const codes = await detector.detect(image.source);
        const wifiCode = codes.find(code => parseWifiQr(code.rawValue));
        if (wifiCode) return wifiCode.rawValue;
      } catch (error) { /* Canvas candidates below remain the universal path. */ }
    }

    await loadJsQr();
    if (typeof window.jsQR !== 'function') throw new Error('unsupported');
    for (let candidateIndex = 0; candidateIndex < candidates.length; ++candidateIndex) {
      const candidate = candidates[candidateIndex];
      await checkpoint(18 + Math.round(candidateIndex * 72 / candidates.length),
        text.readingScanning);
      const scale = Math.min(1, 1600 / Math.max(candidate.width, candidate.height));
      const drawWidth = Math.max(1, Math.round(candidate.width * scale));
      const drawHeight = Math.max(1, Math.round(candidate.height * scale));
      const rotation = candidate.rotation || 0;
      const turn = rotation === 90 || rotation === 270;
      canvas.width = turn ? drawHeight : drawWidth;
      canvas.height = turn ? drawWidth : drawHeight;
      // Updating canvas dimensions resets this state.
      context.imageSmoothingEnabled = false;
      if (rotation) {
        context.save();
        context.translate(canvas.width * 0.5, canvas.height * 0.5);
        context.rotate(rotation * Math.PI / 180);
        context.drawImage(image.source,
          candidate.x, candidate.y, candidate.width, candidate.height,
          -drawWidth * 0.5, -drawHeight * 0.5, drawWidth, drawHeight);
        context.restore();
      } else {
        context.drawImage(image.source,
          candidate.x, candidate.y, candidate.width, candidate.height,
          0, 0, drawWidth, drawHeight);
      }
      const nativeCode = await tryDetector();
      if (nativeCode) return nativeCode;
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const code = window.jsQR(pixels.data, pixels.width, pixels.height,
        { inversionAttempts: 'attemptBoth' });
      if (code) return code.data;

      // The fallback is intentionally local.  It improves black dotted QR
      // modules photographed on a grey/white sheet without sending pixels to
      // any service.  jsQR still receives RGBA and applies its own geometry.
      const contrast = new Uint8ClampedArray(pixels.data);
      let low = 255;
      let high = 0;
      for (let index = 0; index < contrast.length; index += 4) {
        const luminance = (contrast[index] * 77 + contrast[index + 1] * 150 +
          contrast[index + 2] * 29) >> 8;
        low = Math.min(low, luminance);
        high = Math.max(high, luminance);
      }
      // Printed dot QR codes and photographed screens can need a different
      // threshold.  These three local passes cover both pale paper and dark
      // display backgrounds without changing the original image.
      for (const ratio of [0.36, 0.50, 0.64]) {
        const threshold = low + (high - low) * ratio;
        contrast.set(pixels.data);
        for (let index = 0; index < contrast.length; index += 4) {
          const luminance = (contrast[index] * 77 + contrast[index + 1] * 150 +
            contrast[index + 2] * 29) >> 8;
          const bit = luminance <= threshold ? 0 : 255;
          contrast[index] = bit;
          contrast[index + 1] = bit;
          contrast[index + 2] = bit;
          contrast[index + 3] = 255;
        }
        const highContrastCode = window.jsQR(contrast, pixels.width, pixels.height,
          { inversionAttempts: 'attemptBoth' });
        if (highContrastCode) return highContrastCode.data;
        if (pixels.width * pixels.height <= 2_560_000 && ratio === 0.50) {
          const baseRadius = Math.max(2, Math.min(7,
            Math.round(Math.min(pixels.width, pixels.height) / 260)));
          const radii = [...new Set([
            Math.max(2, baseRadius - 2),
            baseRadius,
            Math.min(9, baseRadius + 2)
          ])];
          const dottedCode = decodeExpandedDottedQr(pixels, threshold, radii);
          if (dottedCode) return dottedCode.data;
        }
      }
    }
    throw new Error('format');
  } finally {
    image.close();
  }
}

async function scanQrFile(input, fromCamera = false) {
  const file = input.files && input.files[0];
  if (!file) return;
  setQrRecognitionProgress(2, text.readingPreparing);
  await yieldQrProgressFrame();
  try {
    const raw = await decodeQrImage(file, (percent, label) => {
      setQrRecognitionProgress(percent, label);
    }, fromCamera);
    setQrRecognitionProgress(96, text.readingValidating);
    const wifi = parseWifiQr(raw);
    if (!wifi) throw new Error('format');
    applyWifiCredentials(wifi);
    setQrRecognitionProgress(100, text.ready, true, 'success');
  } catch (error) {
    const message = error.message === 'unsupported' ? text.unsupported : text.invalid;
    setQrRecognitionProgress(100, message, true, 'error');
  } finally {
    input.value = '';
  }
}

function renderUpdate() {
  setPage(text.updateTitle, text.updateLead, text.updateSection);
  byId('content').innerHTML = `
    <div id="form-view">
      <button class="local-address" id="local-address" type="button"
        title="${text.copyAddress}">
        <span>${text.androidNotice}</span>
        <strong>192.168.4.1</strong>
      </button>
      <input class="hidden-file" id="firmware" type="file" accept=".bin,application/octet-stream">
      <div class="drop-zone" id="drop-zone" role="button" tabindex="0" aria-describedby="drop-help">
        <span class="file-mark" aria-hidden="true">BIN</span>
        <strong id="drop-title">${text.dropTitle}</strong>
        <p id="drop-help">${text.dropHelp}</p>
        <span class="action-label pick-action" id="pick-action">${text.chooseBin}</span>
      </div>
      <div class="filename" id="filename">${text.noFile}</div>
      <button class="primary" id="update" type="button" disabled>${text.install}</button>
      <div class="progress" id="progress">
        <div class="track"><div class="bar" id="bar"></div></div>
        <div class="progress-row"><span id="upload-state">${text.preparing}</span><strong id="percent">0%</strong></div>
      </div>
    </div>
    <div class="result" id="result">
      <div class="result-mark">✓</div>
      <h3>${text.done}</h3>
      <p>${text.doneText}</p>
    </div>`;

  const input = byId('firmware');
  const dropZone = byId('drop-zone');
  byId('local-address').addEventListener('click', copyLocalAddress);
  input.addEventListener('change', () => selectFirmware(input.files && input.files[0]));
  dropZone.addEventListener('click', () => input.click());
  dropZone.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      input.click();
    }
  });
  byId('update').addEventListener('click', uploadFirmware);
  wireFirmwareDragAndDrop();
}

async function copyLocalAddress() {
  const address = '192.168.4.1';
  try {
    await navigator.clipboard.writeText(address);
  } catch (error) {
    const field = document.createElement('textarea');
    field.value = address;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
  }
  showToast(text.copied);
}

function isBinFile(file) {
  return file && /\.bin$/i.test(file.name || '');
}

// Layout of the first bytes of an ESP32 application image. Mirrors
// src/Back/Update/FirmwareImageIdentity.h; the device repeats this check on
// the first upload chunk, so the page is only an early, friendlier refusal.
const FIRMWARE_IMAGE = {
  magic: 0xE9,
  chipIdOffset: 12,
  chipIdEsp32S3: 9,
  appDescOffset: 32,
  appDescMagic: 0xABCD5432,
  productDescOffset: 32 + 256,
  productTagSize: 16,
  productVersionSize: 32,
  productTagPrefix: 'TIRAS-',
  fireProductTag: 'TIRAS-FIRE-HW1'
};
FIRMWARE_IMAGE.requiredBytes = FIRMWARE_IMAGE.productDescOffset +
  FIRMWARE_IMAGE.productTagSize + FIRMWARE_IMAGE.productVersionSize;

function readCString(bytes, offset, size) {
  let out = '';
  for (let i = offset; i < offset + size && i < bytes.length && bytes[i] !== 0; i += 1) {
    out += String.fromCharCode(bytes[i]);
  }
  return out;
}

// Returns { ok, reason, version }. The stock app descriptor names only the
// Arduino lib builder for every TIRAS product, so the chip id rejects Smoke
// (ESP32-C3) and the Fire product descriptor carries the real version. Fire
// images built before that descriptor existed are accepted without a version.
function inspectFirmwareHeader(bytes) {
  const layout = FIRMWARE_IMAGE;
  if (!bytes || bytes.length < layout.requiredBytes) return { ok: false, reason: 'tooShort' };
  if (bytes[0] !== layout.magic) return { ok: false, reason: 'badMagic' };
  const chip = bytes[layout.chipIdOffset] | (bytes[layout.chipIdOffset + 1] << 8);
  if (chip !== layout.chipIdEsp32S3) return { ok: false, reason: 'wrongChip' };
  const d = layout.appDescOffset;
  const descMagic = (bytes[d] | (bytes[d + 1] << 8) | (bytes[d + 2] << 16) | (bytes[d + 3] << 24)) >>> 0;
  if (descMagic !== layout.appDescMagic) return { ok: false, reason: 'noAppDesc' };
  const tag = readCString(bytes, layout.productDescOffset, layout.productTagSize);
  if (!tag.startsWith(layout.productTagPrefix)) return { ok: true, reason: 'legacy', version: null };
  if (tag !== layout.fireProductTag) return { ok: false, reason: 'wrongProduct' };
  const version = readCString(bytes,
    layout.productDescOffset + layout.productTagSize, layout.productVersionSize);
  return { ok: true, reason: 'fire', version: version || null };
}

// Images built before the product descriptor still carry their version as a
// plain C string (TIRAS_FIRMWARE_VERSION, e.g. "0.1.594b"). Like the Smoke
// page, read it from the content, never the file name: take NUL-delimited
// strings shaped like a Fire version (0.x.NNN, optional "b"). Other version
// strings in the image (the 0.1.2 demo, the Twin 1.1.x, ESP-IDF 4.4.7) do not
// match. Returns the version only when exactly one candidate is found.
function findLegacyFireVersion(bytes) {
  const found = new Set();
  const pattern = /\0(0\.\d{1,3}\.\d{3,5}b?)\0/g;
  const chunk = 1 << 20;
  // Chunks overlap by 16 bytes so a string on a boundary is still seen.
  for (let start = 0; start < bytes.length; start += chunk) {
    const end = Math.min(bytes.length, start + chunk + 16);
    let textChunk = '';
    for (let i = start; i < end; i += 1) textChunk += String.fromCharCode(bytes[i]);
    let match;
    while ((match = pattern.exec(textChunk)) !== null) {
      found.add(match[1]);
      pattern.lastIndex = match.index + 1;
    }
    pattern.lastIndex = 0;
  }
  return found.size === 1 ? found.values().next().value : null;
}

// Compares "major.minor.patch" prefixes; suffixes such as "b" are ignored.
// Returns -1, 0, 1, or null when either side is not a version.
function compareFirmwareVersions(a, b) {
  const parse = value => {
    const match = /(\d+)\.(\d+)\.(\d+)/.exec(String(value || ''));
    return match ? match.slice(1).map(Number) : null;
  };
  const left = parse(a);
  const right = parse(b);
  if (!left || !right) return null;
  for (let i = 0; i < 3; i += 1) {
    if (left[i] !== right[i]) return left[i] < right[i] ? -1 : 1;
  }
  return 0;
}

// Returns the warning text for this file, or '' when none applies.
function firmwareVersionNotice(fileVersion, installedVersion, strings) {
  if (!fileVersion) return strings.unknownVersion;
  const order = compareFirmwareVersions(fileVersion, installedVersion);
  const fill = template => template
    .replace('{file}', fileVersion).replace('{installed}', installedVersion);
  if (order === -1) return fill(strings.olderVersion);
  if (order === 0) return fill(strings.sameVersion);
  return '';
}

function headerRejectionText(reason, strings) {
  return reason === 'wrongChip' || reason === 'wrongProduct'
    ? strings.wrongDevice : strings.notFirmware;
}

function readFileHead(file, length) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file.slice(0, length));
  });
}

async function fetchInstalledVersion() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    const response = await fetch(`/version?t=${Date.now()}`, {
      cache: 'no-store', signal: controller.signal
    });
    clearTimeout(timeout);
    if (response.ok) return (await response.text()).trim();
  } catch (error) {
    // Fall back to the version the portal state already reported.
  }
  return portalState && portalState.version;
}

function rejectFirmware(message) {
  const button = byId('update');
  const filename = byId('filename');
  selectedFirmware = null;
  button.disabled = true;
  byId('drop-zone').classList.remove('has-file');
  byId('drop-title').textContent = text.dropTitle;
  byId('drop-help').textContent = text.dropHelp;
  byId('pick-action').textContent = text.chooseBin;
  filename.textContent = text.noFile;
  filename.className = 'filename error';
  showToast(message, true);
}

async function selectFirmware(file) {
  const selection = ++firmwareSelection;
  const button = byId('update');
  const filename = byId('filename');
  const dropZone = byId('drop-zone');
  const dropTitle = byId('drop-title');
  const dropHelp = byId('drop-help');
  const pickAction = byId('pick-action');
  if (!isBinFile(file)) {
    rejectFirmware(text.invalidBin);
    return;
  }
  // Keep the button disabled while the header is read, so an unchecked file
  // cannot be sent.
  selectedFirmware = null;
  button.disabled = true;
  let header;
  try {
    header = inspectFirmwareHeader(await readFileHead(file, FIRMWARE_IMAGE.requiredBytes));
  } catch (error) {
    if (selection === firmwareSelection) rejectFirmware(text.readFailed);
    return;
  }
  if (selection !== firmwareSelection) return;
  if (!header.ok) {
    rejectFirmware(headerRejectionText(header.reason, text));
    return;
  }
  if (header.reason === 'legacy') {
    try {
      header.version = findLegacyFireVersion(await readFileHead(file, file.size));
    } catch (error) {
      header.version = null;
    }
    if (selection !== firmwareSelection) return;
  }
  const installed = await fetchInstalledVersion();
  if (selection !== firmwareSelection) return;
  const notice = firmwareVersionNotice(header.version, installed, text);
  selectedFirmware = file;
  dropZone.classList.add('has-file');
  dropTitle.textContent = text.selectedTitle;
  dropHelp.textContent = `${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB`;
  pickAction.textContent = text.reselectBin;
  filename.textContent = notice || text.selectedHelp;
  filename.className = notice ? 'filename warning' : 'filename success';
  button.disabled = false;
}

// After the last byte is sent the device may finish, reply and restart before
// the reply reaches the phone. A device that still answers /version did not
// restart into new firmware, so the lost reply is a real failure; silence for
// every probe means it is rebooting into the image it just verified.
async function deviceStillAnswers(fetchVersion, wait, attempts = 3, timeoutMs = 2500, gapMs = 1500) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (attempt > 0) await wait(gapMs);
    try {
      if (await fetchVersion(timeoutMs)) return true;
    } catch (error) {
      // No answer for this probe.
    }
  }
  return false;
}

async function lostReplyOutcome(allBytesSent, probe) {
  if (!allBytesSent) return 'lost';
  return (await probe()) ? 'lost' : 'installed';
}

function probeVersionOnce(timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(`/version?t=${Date.now()}`, { cache: 'no-store', signal: controller.signal })
    .then(response => response.ok)
    .finally(() => clearTimeout(timeout));
}

function wireFirmwareDragAndDrop() {
  const overlay = byId('drag-overlay');
  const dropZone = byId('drop-zone');
  const containsFiles = event => Array.from(event.dataTransfer?.types || []).includes('Files');
  const show = () => {
    overlay.classList.add('is-visible');
    overlay.setAttribute('aria-hidden', 'false');
    dropZone.classList.add('is-dragging');
  };
  const hide = () => {
    overlay.classList.remove('is-visible');
    overlay.setAttribute('aria-hidden', 'true');
    dropZone.classList.remove('is-dragging');
  };

  document.addEventListener('dragenter', event => {
    if (!containsFiles(event)) return;
    event.preventDefault();
    dragDepth += 1;
    show();
  });
  document.addEventListener('dragover', event => {
    if (!containsFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  });
  document.addEventListener('dragleave', event => {
    if (dragDepth === 0) return;
    event.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) hide();
  });
  document.addEventListener('drop', event => {
    if (!containsFiles(event)) return;
    event.preventDefault();
    dragDepth = 0;
    hide();
    selectFirmware(event.dataTransfer.files && event.dataTransfer.files[0]);
  });
  window.addEventListener('blur', () => { dragDepth = 0; hide(); });
}

function uploadFirmware() {
  const file = selectedFirmware;
  const button = byId('update');
  const progress = byId('progress');
  const bar = byId('bar');
  const percent = byId('percent');
  const status = byId('upload-state');
  if (!isBinFile(file)) {
    showToast(text.invalidBin, true);
    return;
  }

  button.disabled = true;
  progress.style.display = 'block';
  status.textContent = text.uploading;
  status.className = '';
  const data = new FormData();
  data.append('firmware', file);
  const request = new XMLHttpRequest();
  request.open('POST', `/update?size=${file.size}&lang=${lang}`);
  request.timeout = 180000;
  let allBytesSent = false;
  let settled = false;
  request.upload.onload = () => { allBytesSent = true; };
  request.upload.onprogress = event => {
    if (!event.lengthComputable) return;
    const value = Math.min(99, Math.round(event.loaded / event.total * 100));
    bar.style.width = `${value}%`;
    percent.textContent = `${value}%`;
  };
  request.onload = () => {
    if (request.status === 0 || (request.status >= 200 && request.status < 300 &&
        !request.responseText)) {
      replyLost();
      return;
    }
    if (request.status < 200 || request.status >= 300) {
      fail(request.responseText);
      return;
    }
    succeed();
  };
  request.onerror = replyLost;
  request.ontimeout = replyLost;
  request.send(data);

  function succeed() {
    if (settled) return;
    settled = true;
    bar.style.width = '100%';
    percent.textContent = '100%';
    byId('form-view').style.display = 'none';
    byId('result').style.display = 'block';
  }

  async function replyLost() {
    if (settled) return;
    const outcome = await lostReplyOutcome(allBytesSent,
      () => deviceStillAnswers(probeVersionOnce, ms => new Promise(r => setTimeout(r, ms))));
    if (outcome !== 'installed') {
      fail(text.lost);
      return;
    }
    // Silence after every byte was sent: the existing success view applies.
    succeed();
  }

  function fail(message) {
    if (settled) return;
    settled = true;
    button.disabled = false;
    status.textContent = message || text.failed;
    status.className = 'error';
  }
}

boot();

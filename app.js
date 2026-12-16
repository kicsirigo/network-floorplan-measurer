const PDF_WORKER_URL = './vendor/pdf.worker.min.mjs';
if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER_URL;
}

const i18n = {
        en: {
            themeDark: "Dark", themeLight: "Light",
            titleMenu: "Menu", titleTheme: "Toggle Theme", titleLayers: "Toggle Cable/Device Visibility", titleGrid: "Toggle Snap to Grid",
            titleZoomIn: "Zoom In", titleZoomOut: "Zoom Out", titleZoomReset: "Reset View", titleClose: "Close",
            titleOpen: "Open Floorplan or .plan (O)", titleFile: "File & Storage",
            titleSelect: "Select, Move & Resize (V)", titleScale: "Calibrate Scale (S)", titleSetScale: "Confirm Scale",
            titleMeasure: "Draw Cables (M)", titleNewCable: "Start New Cable (N / Enter)",
            titleWireway: "Draw Wire-way (W)", titleNewWireway: "Start New Wire-way (Q / Enter)",
            titleWall: "Draw RF / Occlusion Wall (L)",
            titleConnect: "Connect Device Ports (C)", titleDelete: "Delete Elements (E)",
            titleUndo: "Undo (Ctrl+Z)", titleRedo: "Redo (Ctrl+Y)",
            btnOpen: "Open", btnFile: "File", btnLayers: "Layers", btnGrid: "Grid", btnRedo: "Redo",
            layerData: "Data Cables", layerPower: "Power Cables", layerWireways: "Wire-ways",
            layerWalls: "RF Walls", layerCctv: "Camera FOV", layerWifi: "Wi-Fi Heatmap", layerLabels: "Cable Labels & Notes", layerDarkFloorplan: "Dark Blueprint Mode",
            swDeviceName: "Name:", swDeviceNamePh: "Device name", swPorts: "Ports:",
            swPreset: "Model:", swPresetCustom: "Custom", swPrice: "Price ($):",
            swSource: "Spec", swSourceTitle: "Open official specification / datasheet",
            btnRequestDevice: "Request", titleRequestDevice: "Missing device? Request on GitHub",
            reqDevTitle: "Request Missing Device", reqDevDesc: "Fill in the device details below to open a pre-filled GitHub Issue request.",
            reqDevType: "Category", reqDevName: "Device name", reqDevNamePh: "e.g. TP-Link EAP670 / MikroTik wAP ac",
            reqDevCountry: "Country / Region", reqDevCountryPh: "e.g. Hungary / EU / Global",
            reqDevEnv: "Environment", reqDevUrl: "Spec URL (optional)", reqDevUrlPh: "https://...",
            reqDevSubmit: "Open GitHub Issue", reqDevNameRequired: "Please enter a device name.", reqDevOpened: "GitHub Issue draft opened",
            swPoeBudget: "PoE Budget (W):", swPoeDraw: "PoE Draw (W):",
            swFovAngle: "FOV (deg):", swFovRot: "Dir (deg):", swFovRange: "Range (m):", swRackCap: "Rack U:",
            swEditorPlaceholder: "Click a port to configure it.",
            swPortTitle: "Port {0}",
            swPortLabel: "Port label", swPortLabelPh: "e.g. PC-01",
            swVlan: "VLAN", swMode: "Mode",
            swModeAccess: "Access", swModeTrunk: "Trunk", swModeUplink: "Uplink",
            swConnectedTo: "Connected to", swConnPh: "e.g. PP-1 port 3",
            swNotes: "Notes", swNotesPh: "optional notes",
            swClearPort: "Clear Port", swSaveClose: "Save & Close",
            swRackInfo: "This is a rack cabinet. In Select mode (V), drag any edge or corner of the rack on the map to resize it.",
            swWifiRadius: "Wi-Fi (m):",
            btnScale: "Scale", btnSetScale: "Confirm", btnSelect: "Select", btnMeasure: "Cables", btnWireway: "Wire-way",
            btnNewCable: "New", btnNewWireway: "New", btnConnect: "Connect", btnDelete: "Delete", selectPort: "Select Port", btnUndo: "Undo", btnClear: "Clear All", btnExport: "Export PDF", btnExportPlan: "Save .plan",
            btnBom: "BOM / CSV", btnCableLabels: "Cable Labels", titleCableLabels: "Show cable length labels on floorplan",
            btnWifiCoverage: "Wi-Fi Coverage", titleWifiCoverage: "Show AP Wi-Fi coverage radius",
            btnInfo: "Privacy & Info", btnShortcuts: "Shortcuts (?)", shortcutsTitle: "Keyboard Shortcuts",
            emptyTitle: "Drop a floorplan to start", emptySub: "PNG, JPEG, WebP, PDF, DXF, or .plan workspace", emptyBtn: "Open File (O)", dropHint: "Drop file to load floorplan",
            btnCancel: "Cancel", btnOk: "OK",
            toastSavedPlan: "Workspace saved (.plan)", toastExportPdf: "PDF report exported", toastExportCsv: "CSV exported", toastExportLabels: "Cable labels PDF exported", toastScaleSet: "Scale calibrated", toastCleared: "Canvas cleared", toastWiped: "Saved data wiped",
            copperLimitWarn: "Warning: one or more copper cable runs exceed the 90 m permanent link limit!",
            titlePdfPrev: "Previous Page", titlePdfNext: "Next Page",
            btnAutosave: "Auto-save", titleAutosave: "Toggle Auto-save to Browser Storage",
            btnWipeStorage: "Wipe Saved", titleWipeStorage: "Wipe saved browser data and reset floorplan",
            confirmWipeStorage: "Remove the floorplan and all saved data from browser storage?",
            sideTitle: "Devices",
            devRouter: "Router", devSwitch: "Switch", devPatch: "Patch Panel", devAp: "Access Point", devCamera: "IP Camera", devPc: "PC", devRack: "Rack Cabinet", devNote: "Text Label / Note",
            promptNote: "Enter label text:",
            bomTitle: "Bill of Materials & Patch Schedule", bomSlackPct: "Slack (%):", bomDropM: "Vertical drop / end (m):",
            bomUncalibrated: "Scale is not calibrated yet — cable lengths will appear after calibration.",
            bomExportCsv: "Export BOM CSV", bomExportPortsCsv: "Export Patch CSV", bomExportLabelsPdf: "Cable Labels PDF",
            bomSecCables: "Cables Summary", bomSecDevices: "Devices Summary", bomSecPoe: "PoE Power Budget", bomSecPorts: "Port Patch Schedule",
            bomColType: "Type", bomColRuns: "Runs", bomColNet: "Net (m)", bomColTotal: "+Drops & Slack (m)", bomColCost: "Est. ($)",
            bomColCount: "Count", bomColNames: "Names",
            bomColSource: "Switch / Source", bomColUsed: "Used (W)", bomColBudget: "Budget (W)", bomColStatus: "Status",
            bomColDevice: "Device", bomColPort: "Port", bomColLabel: "Label", bomColVlan: "VLAN", bomColMode: "Mode", bomColConn: "Connected to", bomColNotes: "Notes",
            bomEmpty: "No items recorded yet.", bomGrandTotal: "Total",
            alertDxfErr: "Failed to parse DXF file or no supported 2D entities found.",
            infoTitle: "Privacy & Info",
            infoLocal: "This application runs 100% client-side in your browser. Floorplans, cables, devices, and .plan files are never uploaded to any server. No cookies, analytics, or third-party trackers are used.",
            infoStorage: "When Auto-save is enabled, workspace data is stored locally in your browser (localStorage). You can toggle Auto-save off or erase all stored data at any time via File > Wipe Saved.",
            infoHosting: "Static page delivery via GitHub Pages may log visitor IP addresses for operational security under GitHub's Privacy Statement.",
            infoDisclaimer: "Cable length calculations are estimates for planning purposes. Always verify measurements on site and include appropriate installation slack before purchasing materials.",
            statScaleInvalid: "Invalid value. Try again!",
            promptMeter: "How many meters is this line in reality? (e.g. 12.34)",
            confirmClear: "Are you sure you want to clear all data (cables & devices)?",
            alertNoImgPlan: "This plan file does not contain a floorplan image. Please upload the corresponding floorplan image (PDF or Image) now.",
            alertJsonErr: "Error loading JSON data",
            alertFileTooLarge: "File is too large (max 20 MB).",
            alertUnsupportedFile: "Unsupported file type. Use PNG, JPEG, WebP, GIF, BMP, PDF, or .plan/.json.",
            alertInvalidImg: "Invalid or disallowed floorplan image source in plan file.",
            alertImgLoadErr: "Failed to load the floorplan image. The file may be corrupted or unsupported.",
            alertPdfErr: "Failed to render PDF floorplan.",
            alertPdfFileProto: "PDF loading requires opening the app via a local HTTP server (e.g. python3 -m http.server) instead of file://.",
            textActive: "Active (#{0})", textTotal: "Total",
            ctxRename: "Rename", ctxDelete: "Delete Device", ctxDeletePoint: "Delete Point",
            promptRename: "Enter a new name for this device:"
        },
        hu: {
            themeDark: "Sötét", themeLight: "Világos",
            titleMenu: "Menü", titleTheme: "Téma váltása", titleLayers: "Rétegek elrejtése/mutatása", titleGrid: "Rácshoz illesztés",
            titleZoomIn: "Nagyítás", titleZoomOut: "Kicsinyítés", titleZoomReset: "Nézet visszaállítása", titleClose: "Bezárás",
            titleOpen: "Alaprajz vagy .plan megnyitása (O)", titleFile: "Fájl és tároló",
            titleSelect: "Kijelölés, mozgatás és átméretezés (V)", titleScale: "Méretarány kalibrálása (S)", titleSetScale: "Méretarány véglegesítése",
            titleMeasure: "Kábelek rajzolása (M)", titleNewCable: "Új kábel indítása (N / Enter)",
            titleWireway: "Nyomvonal rajzolása (W)", titleNewWireway: "Új nyomvonal indítása (Q / Enter)",
            titleWall: "RF / Takarófal rajzolása (L)",
            titleConnect: "Eszközportok összekötése (C)", titleDelete: "Elemek törlése (E)",
            titleUndo: "Visszavonás (Ctrl+Z)", titleRedo: "Újra (Ctrl+Y)",
            btnOpen: "Megnyitás", btnFile: "Fájl", btnLayers: "Rétegek", btnGrid: "Rács", btnRedo: "Újra",
            layerData: "Adatkábelek", layerPower: "Erősáramú kábelek", layerWireways: "Nyomvonalak",
            layerWalls: "RF Falak", layerCctv: "Kamera látószög", layerWifi: "Wi-Fi hőtérkép", layerLabels: "Címkék és jegyzetek", layerDarkFloorplan: "Sötét alaprajz mód",
            swDeviceName: "Név:", swDeviceNamePh: "Eszköz neve", swPorts: "Portok:",
            swPreset: "Modell:", swPresetCustom: "Egyéni", swPrice: "Ár ($):",
            swSource: "Forrás", swSourceTitle: "Hivatalos specifikáció / adatlap megnyitása",
            btnRequestDevice: "Igénylés", titleRequestDevice: "Hiányzik egy eszköz? Kérd GitHub Issue-ban",
            reqDevTitle: "Hiányzó eszköz igénylése", reqDevDesc: "Add meg az eszköz adatait egy előre kitöltött GitHub Issue megnyitásához.",
            reqDevType: "Kategória", reqDevName: "Eszköz neve", reqDevNamePh: "pl. TP-Link EAP670 / MikroTik wAP ac",
            reqDevCountry: "Ország / Régió", reqDevCountryPh: "pl. Magyarország / EU / Globális",
            reqDevEnv: "Környezet", reqDevUrl: "Adatlap URL (opcionális)", reqDevUrlPh: "https://...",
            reqDevSubmit: "GitHub Issue megnyitása", reqDevNameRequired: "Kérlek add meg az eszköz nevét.", reqDevOpened: "GitHub Issue piszkozat megnyitva",
            swPoeBudget: "PoE keret (W):", swPoeDraw: "PoE fogy. (W):",
            swFovAngle: "Szög (fok):", swFovRot: "Irány (fok):", swFovRange: "Táv (m):", swRackCap: "Rack U:",
            swEditorPlaceholder: "Kattints egy portra a konfiguráláshoz.",
            swPortTitle: "Port {0}",
            swPortLabel: "Port címke", swPortLabelPh: "pl. PC-01",
            swVlan: "VLAN", swMode: "Mód",
            swModeAccess: "Access", swModeTrunk: "Trunk", swModeUplink: "Uplink",
            swConnectedTo: "Csatlakoztatva", swConnPh: "pl. PP-1 port 3",
            swNotes: "Megjegyzés", swNotesPh: "opcionális megjegyzés",
            swClearPort: "Port törlése", swSaveClose: "Mentés és bezárás",
            swRackInfo: "Ez egy rack szekrény. Kijelölés módban (V) húzd a szekrény bármelyik szélét vagy sarkát az átméretezéshez.",
            swWifiRadius: "Wi-Fi (m):",
            btnScale: "Méretarány", btnSetScale: "Véglegesítés", btnSelect: "Kijelölés", btnMeasure: "Kábelek", btnWireway: "Nyomvonal",
            btnNewCable: "Új", btnNewWireway: "Új", btnConnect: "Összekötés", btnDelete: "Törlés", selectPort: "Válassz Portot", btnUndo: "Vissza", btnClear: "Minden törlése", btnExport: "PDF Export", btnExportPlan: "Mentés .plan",
            btnBom: "Anyagjegyzék / CSV", btnCableLabels: "Kábel feliratok", titleCableLabels: "Kábelhossz címkék megjelenítése az alaprajzon",
            btnWifiCoverage: "Wi-Fi lefedettség", titleWifiCoverage: "AP Wi-Fi lefedettségi sugár megjelenítése",
            btnInfo: "Adatvédelem és infó", btnShortcuts: "Gyorsbillentyűk (?)", shortcutsTitle: "Gyorsbillentyűk",
            emptyTitle: "Húzz ide egy alaprajzot", emptySub: "PNG, JPEG, WebP, PDF, DXF vagy .plan fájl", emptyBtn: "Fájl megnyitása (O)", dropHint: "Engedd el a fájlt a betöltéshez",
            btnCancel: "Mégse", btnOk: "OK",
            toastSavedPlan: "Munkaterület mentve (.plan)", toastExportPdf: "PDF riport elkészült", toastExportCsv: "CSV exportálva", toastExportLabels: "Kábelcímkék PDF elkészült", toastScaleSet: "Méretarány beállítva", toastCleared: "Vászon törölve", toastWiped: "Mentett adatok törölve",
            copperLimitWarn: "Figyelem: egy vagy több rézkábel hossza meghaladja a 90 m-es permanent link határt!",
            titlePdfPrev: "Előző oldal", titlePdfNext: "Következő oldal",
            btnAutosave: "Automatikus mentés", titleAutosave: "Automatikus böngésző-mentés be/ki",
            btnWipeStorage: "Mentés törlése", titleWipeStorage: "Böngészőben tárolt adatok és alaprajz teljes törlése",
            confirmWipeStorage: "Törlöd az alaprajzot és az összes böngészőben tárolt adatot?",
            sideTitle: "Eszközök",
            devRouter: "Router", devSwitch: "Switch", devPatch: "Patch panel", devAp: "Access Point", devCamera: "IP Kamera", devPc: "PC", devRack: "Rack szekrény", devNote: "Szöveges címke / Jegyzet",
            promptNote: "Add meg a címke szövegét:",
            bomTitle: "Anyagjegyzék és Port-táblázat", bomSlackPct: "Ráhagyás (%):", bomDropM: "Függőleges leállás / vég (m):",
            bomUncalibrated: "A méretarány még nincs kalibrálva — a kábelhosszak kalibrálás után jelennek meg.",
            bomExportCsv: "Anyagjegyzék CSV", bomExportPortsCsv: "Port-táblázat CSV", bomExportLabelsPdf: "Kábelcímkék PDF",
            bomSecCables: "Kábelek összesítése", bomSecDevices: "Eszközök összesítése", bomSecPoe: "PoE teljesítmény-keret", bomSecPorts: "Port-bekötési táblázat",
            bomColType: "Típus", bomColRuns: "Szál", bomColNet: "Nettó (m)", bomColTotal: "+Leállás & Ráhagyás (m)", bomColCost: "Becsült ($)",
            bomColCount: "Db", bomColNames: "Nevek",
            bomColSource: "Switch / Forrás", bomColUsed: "Terhelés (W)", bomColBudget: "Keret (W)", bomColStatus: "Állapot",
            bomColDevice: "Eszköz", bomColPort: "Port", bomColLabel: "Címke", bomColVlan: "VLAN", bomColMode: "Mód", bomColConn: "Csatlakozás", bomColNotes: "Megjegyzés",
            bomEmpty: "Még nincs rögzített elem.", bomGrandTotal: "Összesen",
            alertDxfErr: "Nem sikerült a DXF feldolgozása, vagy nem található támogatott 2D elem.",
            infoTitle: "Adatvédelem és információ",
            infoLocal: "Az alkalmazás 100%-ban a böngésződben (kliensoldalon) fut. Az alaprajzok, kábelek, eszközök és .plan fájlok soha nem kerülnek feltöltésre szerverre. Nem használunk sütiket, analitikát vagy követőkódokat.",
            infoStorage: "Bekapcsolt Automatikus mentés esetén a munkaterület csak a saját böngésződben (localStorage) tárolódik. Ez bármikor kikapcsolható, az adatok pedig törölhetők a Fájl > Mentés törlése menüponttal.",
            infoHosting: "A statikus oldal kiszolgálását a GitHub Pages végzi, amely biztonsági okokból naplózhatja a látogatók IP-címét a GitHub adatvédelmi szabályzata alapján.",
            infoDisclaimer: "A számított kábelhosszak tervezési becslések. Kivitelezés és anyagrendelés előtt mindig ellenőrizd a helyszíni méreteket és számolj megfelelő ráhagyással.",
            statScaleInvalid: "Érvénytelen érték. Próbáld újra!",
            promptMeter: "Hány méter ez a szakasz a valóságban? (Pl. 12.34)",
            confirmClear: "Biztosan törölsz minden kábelt és eszközt?",
            alertNoImgPlan: "Ez a tervfájl nem tartalmaz alaprajz képet. Kérlek töltsd fel a hozzá tartozó alaprajzot (PDF vagy kép).",
            alertJsonErr: "Hiba a JSON adat betöltésekor",
            alertFileTooLarge: "A fájl túl nagy (max. 20 MB).",
            alertUnsupportedFile: "Nem támogatott fájltípus. Használj PNG, JPEG, WebP, GIF, BMP, PDF vagy .plan/.json fájlt.",
            alertInvalidImg: "Érvénytelen vagy nem engedélyezett alaprajz képforrás a tervfájlban.",
            alertImgLoadErr: "Nem sikerült betölteni az alaprajz képet. A fájl sérült vagy nem támogatott.",
            alertPdfErr: "Nem sikerült megjeleníteni a PDF alaprajzot.",
            alertPdfFileProto: "A PDF betöltéséhez nyisd meg az alkalmazást helyi HTTP szerverről (pl. python3 -m http.server), ne közvetlenül file://-ról.",
            textActive: "Aktuális (#{0})", textTotal: "Összesen",
            ctxRename: "Átnevezés", ctxDelete: "Eszköz Törlése", ctxDeletePoint: "Pont Törlése",
            promptRename: "Add meg az eszköz új nevét:"
        }
    };

    let lang = 'en';
    let theme = 'light';
    function t(key, arg1 = "") {
        const val = i18n[lang][key];
        return val !== undefined ? val.replace("{0}", arg1) : key;
    }

    const MAX_FILE_BYTES = 20 * 1024 * 1024;
    const MAX_PORT_COUNT = 128;
    const MAX_DEVICES = 1000;
    const MAX_CABLES = 2000;
    const MAX_WIREWAYS = 1000;
    const MAX_WALLS = 1000;
    const MAX_POINTS_PER_PATH = 2000;
    const MAX_PDF_CANVAS_DIM = 4096;
    const VALID_DEVICE_TYPES = new Set(['router', 'switch', 'patch', 'ap', 'camera', 'pc', 'rack', 'note']);
    const ENGINE = window.MeasurerEngine;
    const VALID_PORT_MODES = new Set(['access', 'trunk', 'uplink']);
    const ALLOWED_IMAGE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp']);
    const ALLOWED_IMAGE_EXTS = /\.(png|jpe?g|webp|gif|bmp)$/i;
    const SAFE_IMAGE_DATA_URL = /^data:image\/(png|jpeg|jpg|webp|gif|bmp);base64,[A-Za-z0-9+/=\s]+$/i;
    const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

    function genId() {
        return (window.crypto && typeof window.crypto.randomUUID === 'function')
            ? window.crypto.randomUUID()
            : Math.random().toString(36).slice(2, 11);
    }

    function isSafeRasterDataUrl(src) {
        return typeof src === 'string' && src.length <= 25 * 1024 * 1024 && SAFE_IMAGE_DATA_URL.test(src);
    }

    function clampPortCount(val, fallback) {
        const n = parseInt(val, 10);
        if (!Number.isFinite(n) || n < 1) return fallback;
        return Math.min(MAX_PORT_COUNT, n);
    }

    function sanitizePoint(p) {
        if (!p || typeof p !== 'object') return null;
        const x = Number(p.x), y = Number(p.y);
        return (Number.isFinite(x) && Number.isFinite(y)) ? { x, y } : null;
    }

    function sanitizePoints(arr) {
        if (!Array.isArray(arr)) return [];
        const out = [];
        const limit = Math.min(arr.length, MAX_POINTS_PER_PATH);
        for (let i = 0; i < limit; i++) {
            const pt = sanitizePoint(arr[i]);
            if (pt) out.push(pt);
        }
        return out;
    }

    function sanitizePorts(rawPorts) {
        const clean = Object.create(null);
        if (!rawPorts || typeof rawPorts !== 'object' || Array.isArray(rawPorts)) return {};
        const keys = Object.keys(rawPorts);
        const hasZeroIndexed = Object.hasOwn(rawPorts, '0') && rawPorts['0'] !== undefined;
        for (const k of keys) {
            if (FORBIDDEN_KEYS.has(k)) continue;
            const rawNum = parseInt(k, 10);
            if (!Number.isFinite(rawNum)) continue;
            const portNum = hasZeroIndexed ? rawNum + 1 : rawNum;
            if (portNum < 1 || portNum > MAX_PORT_COUNT) continue;
            const src = rawPorts[k];
            if (!src || typeof src !== 'object') continue;
            const entry = {};
            if (typeof src.label === 'string' && src.label.trim()) entry.label = src.label.trim().slice(0, 128);
            const vlan = parseInt(src.vlan, 10);
            if (Number.isFinite(vlan) && vlan >= 1 && vlan <= 4094) entry.vlan = vlan;
            if (typeof src.mode === 'string' && VALID_PORT_MODES.has(src.mode)) entry.mode = src.mode;
            if (typeof src.conn === 'string' && src.conn.trim()) entry.conn = src.conn.trim().slice(0, 128);
            if (typeof src.notes === 'string' && src.notes.trim()) entry.notes = src.notes.trim().slice(0, 256);
            if (Object.keys(entry).length > 0) clean[portNum] = entry;
        }
        return Object.assign({}, clean);
    }

    function sanitizeDevice(d) {
        if (!d || typeof d !== 'object') return null;
        const x = Number(d.x), y = Number(d.y);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
        let type = typeof d.type === 'string' ? d.type : 'pc';
        if (type === 'patchpanel') type = 'patch';
        if (!VALID_DEVICE_TYPES.has(type)) type = 'pc';
        const clean = {
            id: (typeof d.id === 'string' && d.id.trim() && !FORBIDDEN_KEYS.has(d.id.trim())) ? d.id.trim().slice(0, 64) : genId(),
            type,
            x,
            y,
            name: (typeof d.name === 'string' && d.name.trim()) ? d.name.trim().slice(0, 128) : null
        };
        if (d.portCount !== undefined) {
            clean.portCount = clampPortCount(d.portCount, getDefaultPortCount(type));
        }
        if (d.ports && typeof d.ports === 'object') {
            clean.ports = sanitizePorts(d.ports);
        }
        if (type === 'rack') {
            const w = Number(d.width), h = Number(d.height);
            if (Number.isFinite(w)) clean.width = Math.max(30, Math.min(2000, w));
            if (Number.isFinite(h)) clean.height = Math.max(30, Math.min(2000, h));
            const capU = parseInt(d.rackCapacityU, 10);
            if ([12, 24, 42].includes(capU)) clean.rackCapacityU = capU;
        }
        if (type === 'ap' && d.wifiRadius !== undefined) {
            const wr = Number(d.wifiRadius);
            if (Number.isFinite(wr)) clean.wifiRadius = Math.max(1, Math.min(100, wr));
        }
        if (type === 'camera') {
            const fa = Number(d.fovAngle), fr = Number(d.fovRotation), fd = Number(d.fovRangeM);
            if (Number.isFinite(fa)) clean.fovAngle = Math.max(15, Math.min(360, fa));
            if (Number.isFinite(fr)) clean.fovRotation = ((fr % 360) + 360) % 360;
            if (Number.isFinite(fd)) clean.fovRangeM = Math.max(2, Math.min(100, fd));
        }
        if (typeof d.presetId === 'string' && d.presetId.trim()) clean.presetId = d.presetId.trim().slice(0, 48);
        const price = Number(d.unitPrice);
        if (Number.isFinite(price) && price >= 0 && price <= 999999) clean.unitPrice = price;
        const poeB = Number(d.poeBudgetW);
        if (Number.isFinite(poeB) && poeB >= 0 && poeB <= 5000) clean.poeBudgetW = poeB;
        const poeD = Number(d.poeDrawW);
        if (Number.isFinite(poeD) && poeD >= 0 && poeD <= 200) clean.poeDrawW = poeD;
        const ru = parseInt(d.rackUnits, 10);
        if (Number.isFinite(ru) && ru >= 1 && ru <= 12) clean.rackUnits = ru;
        return clean;
    }

    function sanitizeWall(w) {
        if (!w || typeof w !== 'object') return null;
        const x1 = Number(w.x1), y1 = Number(w.y1), x2 = Number(w.x2), y2 = Number(w.y2);
        if (![x1, y1, x2, y2].every(Number.isFinite)) return null;
        const mat = (typeof w.material === 'string' && Object.hasOwn(ENGINE.WALL_MATERIALS, w.material)) ? w.material : 'brick';
        return {
            id: (typeof w.id === 'string' && w.id.trim()) ? w.id.trim().slice(0, 64) : genId(),
            x1, y1, x2, y2, material: mat
        };
    }

    function sanitizeCable(c) {
        if (Array.isArray(c)) {
            return { type: 'default', points: sanitizePoints(c) };
        }
        if (!c || typeof c !== 'object') return null;
        const type = (typeof c.type === 'string' && c.type.trim() && !FORBIDDEN_KEYS.has(c.type))
            ? c.type.trim().slice(0, 32)
            : 'default';
        const clean = { type, points: sanitizePoints(c.points) };
        if (typeof c.code === 'string' && c.code.trim()) clean.code = c.code.trim().slice(0, 24);
        if (typeof c.fromDev === 'string' && typeof c.toDev === 'string') {
            clean.fromDev = c.fromDev.slice(0, 64);
            clean.toDev = c.toDev.slice(0, 64);
            const fp = parseInt(c.fromPort, 10), tp = parseInt(c.toPort, 10);
            if (Number.isFinite(fp) && fp >= 1 && fp <= MAX_PORT_COUNT) clean.fromPort = fp;
            if (Number.isFinite(tp) && tp >= 1 && tp <= MAX_PORT_COUNT) clean.toPort = tp;
        }
        return clean;
    }

    const ICON_MOON = '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>';
    const ICON_SUN = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    const ICON_EYE = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
    const ICON_EYE_OFF = '<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';

    const btnOpen = document.getElementById('btn-open');
    const btnFileMenu = document.getElementById('btn-file-menu');
    const fileDropdown = document.getElementById('file-dropdown');
    const toolbarMain = document.getElementById('toolbar-main');
    const contextStrip = document.getElementById('context-strip');
    const btnScale = document.getElementById('btn-scale'), btnSetScale = document.getElementById('btn-set-scale');
    const btnSelect = document.getElementById('btn-select');
    const btnMeasure = document.getElementById('btn-measure'), btnNewCable = document.getElementById('btn-new-cable'), btnConnect = document.getElementById('btn-connect'), btnDelete = document.getElementById('btn-delete'), selectCableType = document.getElementById('cable-type-select');
    const btnWireway = document.getElementById('btn-wireway'), btnNewWireway = document.getElementById('btn-new-wireway');
    const btnWall = document.getElementById('btn-wall'), selectWallMaterial = document.getElementById('wall-material-select');
    const CABLE_TYPES = Object.assign(Object.create(null), { 'default': { color: '#f5bde6', name: 'Default' }, 'cat5e': { color: '#8aadf4', name: 'Cat5e' }, 'cat6': { color: '#a6da95', name: 'Cat6' }, 'cat6a': { color: '#c6a0f6', name: 'Cat6a' }, 'fiber': { color: '#f5a97f', name: 'Fiber' }, 'power': { color: '#ed8796', name: 'Power' } });
    const btnUndo = document.getElementById('btn-undo'), btnRedo = document.getElementById('btn-redo'), btnClear = document.getElementById('btn-clear');
    const btnExport = document.getElementById('btn-export'), btnExportPlan = document.getElementById('btn-export-plan');
    const btnBomModal = document.getElementById('btn-bom-modal'), btnInfoModal = document.getElementById('btn-info-modal'), btnShortcutsModal = document.getElementById('btn-shortcuts-modal');
    const emptyState = document.getElementById('empty-state'), dropOverlay = document.getElementById('drop-overlay'), toastContainer = document.getElementById('toast-container');
    const btnZoomReset = document.getElementById('btn-zoom-reset');
    const COPPER_CABLE_TYPES = new Set(['cat5e', 'cat6', 'cat6a']);
    const btnToggleLabels = document.getElementById('btn-toggle-labels'), btnToggleWifi = document.getElementById('btn-toggle-wifi');
    const pdfPageControls = document.getElementById('pdf-page-controls'), pdfPageLabel = document.getElementById('pdf-page-label');
    const btnPdfPrev = document.getElementById('btn-pdf-prev'), btnPdfNext = document.getElementById('btn-pdf-next');
    const btnLayers = document.getElementById('btn-toggle-layers'), layersDropdown = document.getElementById('layers-dropdown'), btnGrid = document.getElementById('btn-snap-grid');
    const measurements = document.getElementById('measurements'), canvasContainer = document.getElementById('canvas-container');
    const canvas = document.getElementById('canvas'), ctx = canvas.getContext('2d');
    const contextMenu = document.getElementById('context-menu');

    const deviceColors = Object.assign(Object.create(null), { router: '#c6a0f6', switch: '#8bd5ca', patch: '#f5bde6', ap: '#eed49f', camera: '#e64553', pc: '#8caaee', rack: '#7c7f93', note: '#df8e1d' });
    const deviceShortnames = Object.assign(Object.create(null), { router: 'RT', switch: 'SW', patch: 'PP', ap: 'AP', camera: 'CAM', pc: 'PC', rack: 'RACK', note: 'NOTE' });

    const STORAGE_KEY = 'measurer_workspace';
    const STORAGE_IMG_KEY = 'measurer_workspace_img';
    const DRAG_THRESHOLD_PX = 4;
    let img = new Image();
    let mode = 'none', connectState = { devA: null, portA: null, points: [] }, scalePoints = [], cables = [{ type: 'cat6', points: [] }], devices = [], walls = [], actionHistory = [], redoHistory = [];
    let wallStartPt = null;
    const MAX_HISTORY = 100;
    let pendingDragSnapshot = null;
    let modalOpenSnapshot = null;
    let modalDirty = false;
    let autoSaveEnabled = true;
    let autoSaveTimer = null;
    let redrawRafId = null;
    let cachedCanvasBg = '#ccd0da';
    let lastMeasurementsKey = null;
    let heatmapCache = { key: '', canvas: null };
    let wireways = [{ points: [] }];
    let activeCableIndex = 0, activeWirewayIndex = 0, pixelsPerMeter = null;
    let showLayers = true, snapToGrid = false;
    let layers = { data: true, power: true, wireways: true, walls: true, cctv: true, wifi: false, labels: true, darkFloorplan: true };
    let showCableLabels = true, showWifiCoverage = false;
    let bomSlackPct = 10, bomDropMeters = 2;
    let cablePrices = Object.assign(Object.create(null), ENGINE.DEFAULT_CABLE_PRICES);
    let currentPdfBuffer = null, pdfNumPages = 0, pdfCurrentPage = 1;
    let gridOffsetX = 0, gridOffsetY = 0;

    let cameraX = 0, cameraY = 0, zoom = 1, isPanning = false, panStartX = 0, panStartY = 0;
    let isPanningGrid = false, gridPanStartX = 0, gridPanStartY = 0;
    let isSpacePressed = false, isShiftPressed = false;
    let downClientX = 0, downClientY = 0;
    let draggedPoint = null, activePlaceDevice = null, activeContextMenuTarget = null, hasDragged = false;
    let dragOffsetX = 0, dragOffsetY = 0;
    let lastPinchDistance = null;
    let lastPinchCenter = null;
    let selectedDeviceIds = new Set(), selectionBox = null, selectionStartPos = null, selectedDeviceOrigPositions = Object.create(null), wStartPos = null;
    let pendingPlanData = null;
    let lastMouseWorldPos = null;
    let canvasCssW = 0, canvasCssH = 0, canvasDpr = 1;

    function cloneData(obj) {
        return typeof structuredClone === 'function' ? structuredClone(obj) : JSON.parse(JSON.stringify(obj));
    }

    function scheduleRedraw() {
        if (redrawRafId !== null) return;
        redrawRafId = requestAnimationFrame(() => {
            redrawRafId = null;
            redraw();
        });
    }

    function ensureCableCodes() {
        let maxNum = 0;
        cables.forEach(c => {
            if (typeof c.code === 'string') {
                const m = /^C-(\d+)$/.exec(c.code);
                if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
            }
        });
        cables.forEach(c => {
            const hasRoute = ('fromDev' in c) || (c.points && c.points.length >= 2);
            if (hasRoute && !c.code) {
                maxNum++;
                c.code = 'C-' + String(maxNum).padStart(3, '0');
            }
        });
    }

    function syncLayerCheckboxes() {
        showCableLabels = !!layers.labels;
        showWifiCoverage = !!layers.wifi;
        btnToggleLabels.classList.toggle('active', showCableLabels);
        btnToggleLabels.setAttribute('aria-checked', showCableLabels ? 'true' : 'false');
        btnToggleWifi.classList.toggle('active', showWifiCoverage);
        btnToggleWifi.setAttribute('aria-checked', showWifiCoverage ? 'true' : 'false');
        document.querySelectorAll('.layer-toggle').forEach(btn => {
            const key = btn.dataset.layer;
            const on = !!layers[key];
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-checked', on ? 'true' : 'false');
        });
    }

    // --- UNDO / REDO SNAPSHOT HELPERS ---
    function captureStateSnapshot() {
        return cloneData({
            scalePoints,
            cables,
            devices,
            wireways,
            walls,
            pixelsPerMeter,
            activeCableIndex,
            activeWirewayIndex
        });
    }

    function updateUndoButton() {
        btnUndo.disabled = actionHistory.length === 0;
        btnRedo.disabled = redoHistory.length === 0;
    }

    function showToast(msg, variant = 'info') {
        if (!toastContainer) return;
        const el = document.createElement('div');
        el.className = 'toast' + (variant === 'success' ? ' toast-success' : (variant === 'error' ? ' toast-error' : ''));
        el.textContent = msg;
        toastContainer.appendChild(el);
        setTimeout(() => el.remove(), 2800);
    }

    const dialogOverlay = document.getElementById('dialog-modal-overlay');
    const dialogTitle = document.getElementById('dialog-modal-title');
    const dialogMsg = document.getElementById('dialog-modal-msg');
    const dialogInput = document.getElementById('dialog-modal-input');
    const dialogBtnOk = document.getElementById('dialog-btn-ok');
    const dialogBtnCancel = document.getElementById('dialog-btn-cancel');
    const dialogBtnClose = document.getElementById('dialog-modal-close');
    let activeDialogResolve = null;
    let lastFocusedBeforeDialog = null;

    function closeCustomDialog(result) {
        if (!activeDialogResolve) return;
        const resolve = activeDialogResolve;
        activeDialogResolve = null;
        dialogOverlay.classList.remove('open');
        if (lastFocusedBeforeDialog && typeof lastFocusedBeforeDialog.focus === 'function') lastFocusedBeforeDialog.focus();
        lastFocusedBeforeDialog = null;
        resolve(result);
    }

    function openCustomDialog({ mode: dlgMode, title, message, defaultValue = '' }) {
        return new Promise(resolve => {
            if (activeDialogResolve) closeCustomDialog(null);
            lastFocusedBeforeDialog = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            activeDialogResolve = resolve;
            dialogTitle.textContent = title || '';
            dialogMsg.textContent = message || '';
            if (dlgMode === 'prompt') {
                dialogInput.value = defaultValue;
                dialogInput.classList.remove('hidden');
            } else {
                dialogInput.classList.add('hidden');
            }
            dialogOverlay.classList.add('open');
            if (dlgMode === 'prompt') {
                dialogInput.focus();
                dialogInput.select();
            } else {
                dialogBtnOk.focus();
            }
        });
    }

    function showPrompt(message, defaultValue = '') {
        return openCustomDialog({ mode: 'prompt', title: 'Measurer', message, defaultValue });
    }

    function showConfirm(message) {
        return openCustomDialog({ mode: 'confirm', title: 'Measurer', message }).then(v => v === true);
    }

    dialogBtnOk.addEventListener('click', () => {
        if (!activeDialogResolve) return;
        const isPrompt = !dialogInput.classList.contains('hidden');
        closeCustomDialog(isPrompt ? dialogInput.value : true);
    });
    dialogBtnCancel.addEventListener('click', () => closeCustomDialog(null));
    dialogBtnClose.addEventListener('click', () => closeCustomDialog(null));
    dialogOverlay.addEventListener('click', e => { if (e.target === dialogOverlay) closeCustomDialog(null); });
    dialogInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); dialogBtnOk.click(); }
    });

    document.getElementById('btn-empty-open').addEventListener('click', () => {
        const up = document.getElementById('upload');
        if (up) up.click();
    });

    function setWorkspaceEnabled(enabled) {
        if (emptyState) emptyState.classList.toggle('hidden', !!enabled);
        btnSelect.disabled = !enabled;
        btnScale.disabled = !enabled;
        btnMeasure.disabled = !enabled;
        btnNewCable.disabled = !enabled;
        btnWireway.disabled = !enabled;
        btnNewWireway.disabled = !enabled;
        btnWall.disabled = !enabled;
        selectWallMaterial.disabled = !enabled;
        btnConnect.disabled = !enabled;
        btnDelete.disabled = !enabled;
        selectCableType.disabled = !enabled;
        btnClear.disabled = !enabled;
        btnExport.disabled = !enabled;
        btnExportPlan.disabled = !enabled;
        btnBomModal.disabled = !enabled;
        btnLayers.disabled = !enabled;
        btnGrid.disabled = !enabled;
    }

    function updateContextualUI() {
        const hasImg = !!img.src;
        const showSetScale = hasImg && (mode === 'scale' || (scalePoints.length === 2 && pixelsPerMeter === null));
        btnSetScale.classList.toggle('hidden', !showSetScale);
        btnSetScale.disabled = !(scalePoints.length === 2 && pixelsPerMeter === null);

        const showCableType = hasImg && (mode === 'measure' || mode === 'connect');
        const showNewCable = hasImg && mode === 'measure';
        const showNewWireway = hasImg && mode === 'wireway';
        const showWallMat = hasImg && mode === 'wall';

        selectCableType.classList.toggle('hidden', !showCableType);
        btnNewCable.classList.toggle('hidden', !showNewCable);
        btnNewWireway.classList.toggle('hidden', !showNewWireway);
        selectWallMaterial.classList.toggle('hidden', !showWallMat);
        contextStrip.classList.toggle('hidden', !(showCableType || showNewCable || showNewWireway || showWallMat));
    }

    function pushUndoSnapshot(snapshot) {
        const snap = snapshot || captureStateSnapshot();
        actionHistory.push(snap);
        if (actionHistory.length > MAX_HISTORY) {
            actionHistory.shift();
        }
        redoHistory = [];
        updateUndoButton();
    }

    function restoreStateSnapshot(snap) {
        scalePoints = cloneData(snap.scalePoints || []);
        cables = cloneData(snap.cables || [{ type: selectCableType.value || 'cat6', points: [] }]);
        if (cables.length === 0) cables.push({ type: selectCableType.value || 'cat6', points: [] });
        devices = cloneData(snap.devices || []);
        wireways = cloneData(snap.wireways || [{ points: [] }]);
        if (wireways.length === 0) wireways.push({ points: [] });
        walls = cloneData(snap.walls || []);
        wallStartPt = null;
        pixelsPerMeter = snap.pixelsPerMeter ?? null;
        activeCableIndex = Math.max(0, Math.min(snap.activeCableIndex ?? (cables.length - 1), cables.length - 1));
        activeWirewayIndex = Math.max(0, Math.min(snap.activeWirewayIndex ?? (wireways.length - 1), wireways.length - 1));
        selectedDeviceIds.clear();
        updateUndoButton();
        updateContextualUI();
    }

    // --- SMART CABLE PORT CLEANUP ---
    function clearPortConnIfMatch(devId, portNum) {
        const dev = devices.find(d => d.id === devId);
        if (!dev || !dev.ports || !dev.ports[portNum]) return;
        const cfg = dev.ports[portNum];
        delete cfg.conn;
        const hasOtherConfig = !!(cfg.label || cfg.vlan || cfg.notes || (cfg.mode && cfg.mode !== 'access'));
        if (!hasOtherConfig) {
            delete dev.ports[portNum];
        }
    }

    function clearSmartCablePortConnections(cableObj) {
        if (!cableObj || !('fromDev' in cableObj)) return;
        if (cableObj.fromDev && cableObj.fromPort !== undefined) {
            clearPortConnIfMatch(cableObj.fromDev, cableObj.fromPort);
        }
        if (cableObj.toDev && cableObj.toPort !== undefined) {
            clearPortConnIfMatch(cableObj.toDev, cableObj.toPort);
        }
    }

    function removeDeviceAndLinks(devId) {
        selectedDeviceIds.delete(devId);
        cables.forEach(c => {
            if (c.fromDev === devId || c.toDev === devId) {
                clearSmartCablePortConnections(c);
            }
        });
        cables = cables.filter(c => c.fromDev !== devId && c.toDev !== devId);
        if (cables.length === 0) {
            cables.push({ type: selectCableType.value || 'cat6', points: [] });
        }
        activeCableIndex = Math.min(activeCableIndex, cables.length - 1);
        devices = devices.filter(d => d.id !== devId);
    }

    // --- MÓDVÁLTÁS ---
    const MODE_BUTTONS = Object.assign(Object.create(null), {
        scale: btnScale,
        select: btnSelect,
        measure: btnMeasure,
        wireway: btnWireway,
        wall: btnWall,
        connect: btnConnect,
        delete: btnDelete
    });

    function setMode(newMode) {
        mode = newMode;
        Object.values(MODE_BUTTONS).forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btnNewCable.classList.remove('active');
        btnNewWireway.classList.remove('active');
        canvasContainer.classList.remove('delete-mode', 'select-mode');
        canvasContainer.style.cursor = '';

        if (activePlaceDevice) {
            activePlaceDevice = null;
            document.querySelectorAll('.sidebar-item').forEach(i => {
                i.classList.remove('active-place');
                i.setAttribute('aria-pressed', 'false');
            });
        }
        if (newMode !== 'select') {
            selectedDeviceIds.clear();
        }
        if (newMode !== 'connect') {
            connectState = { devA: null, portA: null, points: [] };
            hidePortPopup();
        }
        if (newMode !== 'wall') {
            wallStartPt = null;
        }

        if (MODE_BUTTONS[newMode]) {
            MODE_BUTTONS[newMode].classList.add('active');
            MODE_BUTTONS[newMode].setAttribute('aria-pressed', 'true');
        }
        if (newMode === 'delete') canvasContainer.classList.add('delete-mode');
        else if (newMode === 'select') canvasContainer.classList.add('select-mode');

        updateContextualUI();
    }

    // --- TÉMA ÉS NYELV ---
    function updateThemeUI() {
        document.body.setAttribute('data-theme', theme);
        document.getElementById('theme-icon').innerHTML = theme === 'light' ? ICON_MOON : ICON_SUN;
        cachedCanvasBg = getComputedStyle(document.body).getPropertyValue('--canvas-bg').trim() || '#ccd0da';
    }

    document.getElementById('btn-theme').addEventListener('click', () => {
        theme = theme === 'light' ? 'dark' : 'light';
        updateThemeUI();
        redraw();
    });

    function updateLanguageUI() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.innerText = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const label = t(el.getAttribute('data-i18n-title'));
            el.title = label;
            if (el.hasAttribute('aria-label')) {
                el.setAttribute('aria-label', label);
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
        });
        updateThemeUI();
        if (swSelectedPort !== null) {
            document.getElementById('sw-port-editor-title').textContent = t('swPortTitle', swSelectedPort);
        }
        if (switchModalDevice && switchModalDevice.type === 'rack') {
            document.getElementById('sw-rack-info').textContent = t('swRackInfo');
        }
        redraw();
    }
    document.getElementById('lang-select').addEventListener('change', e => { lang = e.target.value; updateLanguageUI(); });

    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', () => {
            if (!img.src) return;
            if (activePlaceDevice === item.dataset.type) {
                activePlaceDevice = null;
                item.classList.remove('active-place');
                item.setAttribute('aria-pressed', 'false');
                setMode('select');
            } else {
                setMode('none');
                activePlaceDevice = item.dataset.type;
                item.classList.add('active-place');
                item.setAttribute('aria-pressed', 'true');
            }
            redraw();
        });
    });

    // --- FÁJL BETÖLTÉS ÉS GOMBOK ---
    function resizeCanvas() {
        canvasCssW = canvasContainer.clientWidth || 1;
        canvasCssH = canvasContainer.clientHeight || 1;
        canvasDpr = Math.min(window.devicePixelRatio || 1, 3);
        canvas.width = Math.round(canvasCssW * canvasDpr);
        canvas.height = Math.round(canvasCssH * canvasDpr);
        redraw();
    }
    window.addEventListener('resize', resizeCanvas);

    function restoreState(data, resetCamera) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) return;
        scalePoints = sanitizePoints(data.scalePoints).slice(0, 2);
        const rawCables = Array.isArray(data.cables) ? data.cables.slice(0, MAX_CABLES) : [{ type: 'cat6', points: [] }];
        cables = rawCables.map(sanitizeCable).filter(Boolean);
        if (cables.length === 0) cables.push({ type: 'cat6', points: [] });

        const rawDevices = Array.isArray(data.devices) ? data.devices.slice(0, MAX_DEVICES) : [];
        devices = rawDevices.map(sanitizeDevice).filter(Boolean);

        const ppm = Number(data.pixelsPerMeter);
        pixelsPerMeter = (Number.isFinite(ppm) && ppm > 0) ? ppm : null;
        gridOffsetX = Number.isFinite(Number(data.gridOffsetX)) ? Number(data.gridOffsetX) : 0;
        gridOffsetY = Number.isFinite(Number(data.gridOffsetY)) ? Number(data.gridOffsetY) : 0;
        activeCableIndex = cables.length - 1;

        const rawWireways = Array.isArray(data.wireways) ? data.wireways.slice(0, MAX_WIREWAYS) : [{ points: [] }];
        wireways = rawWireways.map(w => ({ points: sanitizePoints(w && w.points) }));
        if (wireways.length === 0) wireways.push({ points: [] });
        activeWirewayIndex = wireways.length - 1;

        const rawWalls = Array.isArray(data.walls) ? data.walls.slice(0, MAX_WALLS) : [];
        walls = rawWalls.map(sanitizeWall).filter(Boolean);
        wallStartPt = null;
        ensureCableCodes();

        if (Number.isFinite(Number(data.bomSlackPct))) {
            bomSlackPct = Math.max(0, Math.min(100, Number(data.bomSlackPct)));
        }
        if (Number.isFinite(Number(data.bomDropMeters))) {
            bomDropMeters = Math.max(0, Math.min(50, Number(data.bomDropMeters)));
        }
        if (data.layers && typeof data.layers === 'object') {
            Object.keys(layers).forEach(k => {
                if (typeof data.layers[k] === 'boolean') layers[k] = data.layers[k];
            });
        } else {
            if (typeof data.showCableLabels === 'boolean') layers.labels = data.showCableLabels;
            if (typeof data.showWifiCoverage === 'boolean') layers.wifi = data.showWifiCoverage;
        }
        syncLayerCheckboxes();

        actionHistory = [];
        redoHistory = [];
        setWorkspaceEnabled(!!img.src);
        setMode(img.src ? 'select' : 'none');
        updateUndoButton();
        if (resetCamera && img.width > 0 && img.height > 0) {
            const zVal = Number(data.zoom);
            zoom = (Number.isFinite(zVal) && zVal >= 0.05 && zVal <= 15) ? zVal : Math.min(canvasCssW / img.width, canvasCssH / img.height) * 0.95;
            const cxVal = Number(data.cameraX), cyVal = Number(data.cameraY);
            cameraX = Number.isFinite(cxVal) ? cxVal : (canvasCssW - img.width * zoom) / 2;
            cameraY = Number.isFinite(cyVal) ? cyVal : (canvasCssH - img.height * zoom) / 2;
        }
        redraw();
    }

    function updatePdfPageUI() {
        const isMulti = !!(currentPdfBuffer && pdfNumPages > 1);
        pdfPageControls.classList.toggle('hidden', !isMulti);
        if (isMulti) {
            pdfPageLabel.textContent = `${pdfCurrentPage} / ${pdfNumPages}`;
            btnPdfPrev.disabled = pdfCurrentPage <= 1;
            btnPdfNext.disabled = pdfCurrentPage >= pdfNumPages;
        }
    }

    function renderPdfPage(pageNum, resetWorkspace) {
        if (!currentPdfBuffer || !window.pdfjsLib) return;
        pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER_URL;
        let pdfDoc = null;
        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(currentPdfBuffer.slice(0)), isEvalSupported: false });
        loadingTask.promise
            .then(pdf => {
                pdfDoc = pdf;
                pdfNumPages = pdf.numPages || 1;
                pdfCurrentPage = Math.max(1, Math.min(pageNum, pdfNumPages));
                updatePdfPageUI();
                return pdf.getPage(pdfCurrentPage);
            })
            .then(page => {
                const baseVp = page.getViewport({ scale: 1.0 });
                const safeScale = Math.min(2.0, MAX_PDF_CANVAS_DIM / Math.max(1, baseVp.width), MAX_PDF_CANVAS_DIM / Math.max(1, baseVp.height));
                const vp = page.getViewport({ scale: safeScale });
                const tc = document.createElement('canvas'), tctx = tc.getContext('2d');
                tc.width = Math.max(1, Math.round(vp.width));
                tc.height = Math.max(1, Math.round(vp.height));
                return page.render({ canvasContext: tctx, viewport: vp }).promise.then(() => {
                    const dataUrl = tc.toDataURL('image/png');
                    if (resetWorkspace) {
                        loadImageData(dataUrl, true);
                    } else {
                        img.onerror = () => { showToast(t('alertImgLoadErr'), 'error'); };
                        img.onload = () => {
                            resizeCanvas();
                            redraw();
                            saveFloorplanImage();
                            autoSave();
                        };
                        img.src = dataUrl;
                    }
                });
            })
            .catch(err => {
                console.error('PDF render failed:', err);
                showToast(t('alertPdfErr'), 'error');
            })
            .finally(() => {
                if (pdfDoc && typeof pdfDoc.cleanup === 'function') pdfDoc.cleanup();
                if (loadingTask && typeof loadingTask.destroy === 'function') loadingTask.destroy();
            });
    }

    btnPdfPrev.addEventListener('click', () => {
        if (currentPdfBuffer && pdfCurrentPage > 1) renderPdfPage(pdfCurrentPage - 1, false);
    });

    btnPdfNext.addEventListener('click', () => {
        if (currentPdfBuffer && pdfCurrentPage < pdfNumPages) renderPdfPage(pdfCurrentPage + 1, false);
    });

    function handleFileLoad(file) {
        if (!file) return;
        if (file.size > MAX_FILE_BYTES) {
            showToast(t('alertFileTooLarge'), 'error');
            return;
        }
        const reader = new FileReader();
        const nameLower = (file.name || '').toLowerCase();
        if (nameLower.endsWith('.json') || nameLower.endsWith('.plan')) {
            reader.onload = ev => {
                try {
                    const data = JSON.parse(ev.target.result);
                    if (!data || typeof data !== 'object' || Array.isArray(data)) {
                        throw new Error('Invalid plan');
                    }
                    if (data.imgSrc !== undefined && data.imgSrc !== null) {
                        if (!isSafeRasterDataUrl(data.imgSrc)) {
                            showToast(t('alertInvalidImg'), 'error');
                            return;
                        }
                        currentPdfBuffer = null; pdfNumPages = 0; pdfCurrentPage = 1; updatePdfPageUI();
                        img.onerror = () => { showToast(t('alertImgLoadErr'), 'error'); };
                        img.onload = () => { resizeCanvas(); restoreState(data, true); saveFloorplanImage(); autoSave(); };
                        img.src = data.imgSrc;
                    } else if (img.src) {
                        restoreState(data, false);
                        autoSave();
                    } else {
                        pendingPlanData = data;
                        showToast(t('alertNoImgPlan'), 'error');
                    }
                } catch (err) { showToast(t('alertJsonErr'), 'error'); }
            };
            reader.readAsText(file);
        } else if (file.type === 'application/pdf' || nameLower.endsWith('.pdf')) {
            if (!window.pdfjsLib) {
                showToast(t(window.location.protocol === 'file:' ? 'alertPdfFileProto' : 'alertPdfErr'), 'error');
                return;
            }
            reader.onload = event => {
                currentPdfBuffer = event.target.result.slice(0);
                renderPdfPage(1, true);
            };
            reader.readAsArrayBuffer(file);
        } else if (nameLower.endsWith('.dxf')) {
            reader.onload = ev => {
                const dataUrl = ENGINE.parseDxfToImageDataUrl(ev.target.result);
                if (!dataUrl) {
                    showToast(t('alertDxfErr'), 'error');
                    return;
                }
                loadImageData(dataUrl, false);
            };
            reader.readAsText(file);
        } else if (ALLOWED_IMAGE_MIMES.has(file.type) || (!file.type && ALLOWED_IMAGE_EXTS.test(nameLower))) {
            reader.onload = ev => loadImageData(ev.target.result, false);
            reader.readAsDataURL(file);
        } else {
            showToast(t('alertUnsupportedFile'), 'error');
        }
    }

    document.getElementById('upload').addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        handleFileLoad(file);
        e.target.value = '';
    });

    let dragDepth = 0;
    window.addEventListener('dragenter', e => {
        e.preventDefault();
        dragDepth++;
        if (dropOverlay) dropOverlay.classList.remove('hidden');
    });

    window.addEventListener('dragover', e => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    });

    window.addEventListener('dragleave', e => {
        e.preventDefault();
        dragDepth = Math.max(0, dragDepth - 1);
        if (dragDepth === 0 && dropOverlay) dropOverlay.classList.add('hidden');
    });

    window.addEventListener('drop', e => {
        e.preventDefault();
        dragDepth = 0;
        if (dropOverlay) dropOverlay.classList.add('hidden');
        const file = e.dataTransfer.files[0];
        if (file) handleFileLoad(file);
    });

    function loadImageData(src, fromPdf = false) {
        if (!isSafeRasterDataUrl(src)) {
            showToast(t('alertInvalidImg'), 'error');
            return;
        }
        if (!fromPdf) {
            currentPdfBuffer = null;
            pdfNumPages = 0;
            pdfCurrentPage = 1;
            updatePdfPageUI();
        }
        img.onerror = () => { showToast(t('alertImgLoadErr'), 'error'); };
        img.onload = () => {
            resizeCanvas();
            if (pendingPlanData) {
                restoreState(pendingPlanData, true);
                pendingPlanData = null;
            } else {
                scalePoints = []; cables = [{ type: selectCableType.value || 'cat6', points: [] }]; devices = []; wireways = [{ points: [] }]; walls = []; wallStartPt = null; actionHistory = []; redoHistory = []; activeCableIndex = 0; activeWirewayIndex = 0; pixelsPerMeter = null;
                zoom = Math.min(canvasCssW / img.width, canvasCssH / img.height) * 0.95;
                cameraX = (canvasCssW - img.width * zoom) / 2; cameraY = (canvasCssH - img.height * zoom) / 2;
                setWorkspaceEnabled(true);
                setMode('select');
                updateUndoButton();
            }
            redraw();
            saveFloorplanImage();
            autoSave();
        }; img.src = src;
    }

    // --- ZOOM ÉS EGÉR KOORDINÁTÁK ---
    canvasContainer.addEventListener('wheel', e => {
        if (!img.src) return;
        e.preventDefault();
        const zFactor = e.deltaY > 0 ? 0.9 : 1.1;
        const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
        const wx = (mx - cameraX) / zoom, wy = (my - cameraY) / zoom;
        zoom = Math.max(0.05, Math.min(zoom * zFactor, 15));
        cameraX = mx - wx * zoom; cameraY = my - wy * zoom; 
        scheduleRedraw();
    }, {passive: false});

    function getWorldPos(e) {
        const r = canvas.getBoundingClientRect(), cx = e.clientX || (e.touches && e.touches[0].clientX) || 0, cy = e.clientY || (e.touches && e.touches[0].clientY) || 0;
        return { x: ((cx - r.left) - cameraX) / zoom, y: ((cy - r.top) - cameraY) / zoom };
    }

    function computeDeviceLayout() {
        const rackBuckets = new Map();
        for (let i = 0; i < devices.length; i++) {
            const d = devices[i];
            if (d.type !== 'rack') continue;
            const key = `${Math.round(d.x)},${Math.round(d.y)}`;
            let list = rackBuckets.get(key);
            if (!list) { list = []; rackBuckets.set(key, list); }
            list.push(d);
        }

        const nonRackBuckets = new Map();
        const drawPosByIndex = new Array(devices.length);
        const drawPosById = new Map();
        const stackedRackByIndex = new Array(devices.length);

        for (let i = 0; i < devices.length; i++) {
            const d = devices[i];
            if (d.type === 'rack') {
                const pos = { x: d.x, y: d.y };
                drawPosByIndex[i] = pos;
                drawPosById.set(d.id, pos);
                stackedRackByIndex[i] = null;
                continue;
            }

            const bx = Math.round(d.x), by = Math.round(d.y);
            let stackedRack = null;
            for (let ox = -1; ox <= 1 && !stackedRack; ox++) {
                for (let oy = -1; oy <= 1 && !stackedRack; oy++) {
                    const cand = rackBuckets.get(`${bx + ox},${by + oy}`);
                    if (!cand) continue;
                    for (let j = 0; j < cand.length; j++) {
                        if (Math.abs(cand[j].x - d.x) < 1 && Math.abs(cand[j].y - d.y) < 1) {
                            stackedRack = cand[j];
                            break;
                        }
                    }
                }
            }

            let stackIndex = 0;
            for (let ox = -1; ox <= 1; ox++) {
                for (let oy = -1; oy <= 1; oy++) {
                    const prev = nonRackBuckets.get(`${bx + ox},${by + oy}`);
                    if (!prev) continue;
                    for (let j = 0; j < prev.length; j++) {
                        if (Math.abs(prev[j].x - d.x) < 1 && Math.abs(prev[j].y - d.y) < 1) {
                            stackIndex++;
                        }
                    }
                }
            }

            const ownKey = `${bx},${by}`;
            let ownList = nonRackBuckets.get(ownKey);
            if (!ownList) { ownList = []; nonRackBuckets.set(ownKey, ownList); }
            ownList.push(d);

            const pos = stackedRack
                ? { x: d.x, y: d.y - (stackedRack.height || 110) / 2 + 15 + (stackIndex * 16) }
                : { x: d.x, y: d.y + (stackIndex * 20) / zoom };

            drawPosByIndex[i] = pos;
            drawPosById.set(d.id, pos);
            stackedRackByIndex[i] = stackedRack;
        }

        return { drawPosByIndex, drawPosById, stackedRackByIndex };
    }

    function findStackedRack(d) {
        if (!d || d.type === 'rack') return null;
        return devices.find(r => r.type === 'rack' && Math.abs(r.x - d.x) < 1 && Math.abs(r.y - d.y) < 1) || null;
    }

    function getDeviceDrawPos(index) {
        const d = devices[index];
        if (!d) return { x: 0, y: 0 };
        if (d.type === 'rack') return { x: d.x, y: d.y };

        const stackedRack = findStackedRack(d);
        let stackIndex = 0;
        for (let i = 0; i < index; i++) {
            if (devices[i].type !== 'rack' && Math.abs(devices[i].x - d.x) < 1 && Math.abs(devices[i].y - d.y) < 1) {
                stackIndex++;
            }
        }
        if (stackedRack) {
            const rh = stackedRack.height || 110;
            return { x: d.x, y: d.y - rh/2 + 15 + (stackIndex * 16) };
        }
        return { x: d.x, y: d.y + (stackIndex * 20) / zoom };
    }

    function getDeviceDrawPosById(id) {
        const idx = devices.findIndex(d => d.id === id);
        return idx === -1 ? null : getDeviceDrawPos(idx);
    }

    function getCablePoints(cableObj) {
        if (!('fromDev' in cableObj)) return cableObj.points;
        const p1 = getDeviceDrawPosById(cableObj.fromDev);
        const p2 = getDeviceDrawPosById(cableObj.toDev);
        return (p1 && p2) ? [p1, ...cableObj.points, p2] : null;
    }

    function getRackEdgeHit(wPos) {
        const threshold = 10 / zoom;
        for (let i = devices.length - 1; i >= 0; i--) {
            const d = devices[i];
            if (d.type !== 'rack') continue;
            const pos = getDeviceDrawPos(i);
            const rw = d.width || 50, rh = d.height || 110;
            const left = pos.x - rw/2, right = pos.x + rw/2;
            const top = pos.y - rh/2, bottom = pos.y + rh/2;
            if (wPos.x < left - threshold || wPos.x > right + threshold || wPos.y < top - threshold || wPos.y > bottom + threshold) continue;
            const edges = {
                left: Math.abs(wPos.x - left) < threshold,
                right: Math.abs(wPos.x - right) < threshold,
                top: Math.abs(wPos.y - top) < threshold,
                bottom: Math.abs(wPos.y - bottom) < threshold
            };
            if (edges.left || edges.right || edges.top || edges.bottom) {
                return {
                    index: i,
                    edges,
                    fixed: {
                        x: edges.left ? right : (edges.right ? left : null),
                        y: edges.top ? bottom : (edges.bottom ? top : null)
                    }
                };
            }
        }
        return null;
    }

    function getResizeCursor(edges) {
        if ((edges.left && edges.top) || (edges.right && edges.bottom)) return 'nwse-resize';
        if ((edges.right && edges.top) || (edges.left && edges.bottom)) return 'nesw-resize';
        if (edges.left || edges.right) return 'ew-resize';
        if (edges.top || edges.bottom) return 'ns-resize';
        return '';
    }

    function deleteTarget(target) {
        if (!target) return;
        pushUndoSnapshot();
        if (target.type === 'device') {
            removeDeviceAndLinks(devices[target.index].id);
        } else if (target.type === 'cable') {
            cables[target.cableIndex].points.splice(target.index, 1);
            if (cables[target.cableIndex].points.length === 0 && !('fromDev' in cables[target.cableIndex])) {
                cables.splice(target.cableIndex, 1);
                if (cables.length === 0) cables.push({ type: selectCableType.value || 'cat6', points: [] });
                activeCableIndex = cables.length - 1;
            }
        } else if (target.type === 'wireway') {
            wireways[target.wirewayIndex].points.splice(target.index, 1);
            if (wireways[target.wirewayIndex].points.length === 0) {
                wireways.splice(target.wirewayIndex, 1);
                if (wireways.length === 0) wireways.push({ points: [] });
                activeWirewayIndex = wireways.length - 1;
            }
        } else if (target.type === 'scale') {
            scalePoints.splice(target.index, 1);
            pixelsPerMeter = null;
            btnSetScale.disabled = true;
            setMode('scale');
        }
        redraw();
        autoSave();
    }

    function findHoveredPoint(wPos) {
        const hit = 18 / zoom;
        
        // 1. menet: Minden más eszköz keresése (nem rack)
        for (let i = devices.length - 1; i >= 0; i--) {
            const d = devices[i];
            if (d.type === 'rack') continue;
            
            const pos = getDeviceDrawPos(i);
            if (d.type === 'note') {
                const label = d.name || 'Label';
                const halfW = Math.max(26, (label.length * 6.5 + 14) / 2) / zoom;
                const halfH = 12 / zoom;
                if (wPos.x >= pos.x - halfW && wPos.x <= pos.x + halfW && wPos.y >= pos.y - halfH && wPos.y <= pos.y + halfH) {
                    return { array: devices, index: i, type: 'device' };
                }
                continue;
            }
            const stackedRack = findStackedRack(d);
            if (stackedRack) {
                const rw = stackedRack.width || 50;
                const uw = rw - 10;
                const uh = 14;
                if (wPos.x >= pos.x - uw/2 && wPos.x <= pos.x + uw/2 && wPos.y >= pos.y - uh/2 && wPos.y <= pos.y + uh/2) {
                    return { array: devices, index: i, type: 'device' };
                }
            } else if (Math.hypot(pos.x - wPos.x, pos.y - wPos.y) < hit) {
                return { array: devices, index: i, type: 'device' };
            }
        }
        
        // 2. menet: Csak a rack szekrények keresése
        for (let i = devices.length - 1; i >= 0; i--) {
            const d = devices[i];
            if (d.type !== 'rack') continue;
            
            const pos = getDeviceDrawPos(i);
            const rw = d.width || 50;
            const rh = d.height || 110;
            if (wPos.x >= pos.x - rw/2 && wPos.x <= pos.x + rw/2 && wPos.y >= pos.y - rh/2 && wPos.y <= pos.y + rh/2) {
                return { array: devices, index: i, type: 'device' };
            }
            if (Math.hypot(pos.x - wPos.x, pos.y - wPos.y) < hit) return { array: devices, index: i, type: 'device' };
        }
        for (let i = 0; i < scalePoints.length; i++) if (Math.hypot(scalePoints[i].x - wPos.x, scalePoints[i].y - wPos.y) < hit) return { array: scalePoints, index: i, type: 'scale' };
        for (let c = cables.length - 1; c >= 0; c--) for (let i = 0; i < cables[c].points.length; i++) if (Math.hypot(cables[c].points[i].x - wPos.x, cables[c].points[i].y - wPos.y) < hit) return { array: cables[c].points, index: i, type: 'cable', cableIndex: c };
        for (let w = wireways.length - 1; w >= 0; w--) for (let i = 0; i < wireways[w].points.length; i++) if (Math.hypot(wireways[w].points[i].x - wPos.x, wireways[w].points[i].y - wPos.y) < hit) return { array: wireways[w].points, index: i, type: 'wireway', wirewayIndex: w };
        return null;
    }

    // --- CONTEXT MENU (JOBB KLIKK) ---
    window.addEventListener('contextmenu', e => {
        e.preventDefault(); 
        contextMenu.style.display = 'none';
        if (!img.src || !e.target.closest('#canvas-container') || hasDragged) return;

        const hov = findHoveredPoint(getWorldPos(e));
        activeContextMenuTarget = hov;

        document.getElementById('ctx-rename').style.display = 'none';
        document.getElementById('ctx-delete-device').style.display = 'none';
        document.getElementById('ctx-delete-point').style.display = 'none';

        if (hov && hov.type === 'device') {
            document.getElementById('ctx-rename').style.display = 'flex';
            document.getElementById('ctx-delete-device').style.display = 'flex';
        } else if (hov && (hov.type === 'cable' || hov.type === 'scale' || hov.type === 'wireway')) {
            document.getElementById('ctx-delete-point').style.display = 'flex';
        }
        
        contextMenu.style.display = 'flex';
        contextMenu.style.left = e.clientX + 'px';
        contextMenu.style.top = e.clientY + 'px';
    });

    function closeFileDropdown() {
        fileDropdown.classList.remove('open');
        btnFileMenu.setAttribute('aria-expanded', 'false');
    }

    btnOpen.addEventListener('click', () => {
        const uploadInput = document.getElementById('upload');
        if (uploadInput) uploadInput.click();
    });

    btnFileMenu.addEventListener('click', e => {
        e.stopPropagation();
        const isOpen = fileDropdown.classList.toggle('open');
        btnFileMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    function closeLayersDropdown() {
        layersDropdown.classList.remove('open');
        btnLayers.setAttribute('aria-expanded', 'false');
    }

    window.addEventListener('click', e => {
        if (!e.target.closest('#context-menu')) contextMenu.style.display = 'none';
        if (!e.target.closest('#file-menu-wrap')) closeFileDropdown();
        if (!e.target.closest('#layers-menu-wrap')) closeLayersDropdown();
    });

    async function renameDevice(d) {
        const newName = await showPrompt(t('promptRename'), d.name || deviceShortnames[d.type]);
        if (newName !== null) {
            const normalized = newName.trim() === "" ? null : newName.trim();
            if (d.name !== normalized) {
                pushUndoSnapshot();
                d.name = normalized;
                redraw();
                autoSave();
            }
        }
    }

    document.getElementById('ctx-rename').addEventListener('click', () => {
        contextMenu.style.display = 'none';
        if (activeContextMenuTarget && activeContextMenuTarget.type === 'device') {
            renameDevice(devices[activeContextMenuTarget.index]);
        }
    });

    document.getElementById('ctx-delete-device').addEventListener('click', () => {
        contextMenu.style.display = 'none';
        if (activeContextMenuTarget && activeContextMenuTarget.type === 'device') {
            deleteTarget(activeContextMenuTarget);
        }
    });

    document.getElementById('ctx-delete-point').addEventListener('click', () => {
        contextMenu.style.display = 'none';
        deleteTarget(activeContextMenuTarget);
    });

    document.getElementById('ctx-undo').addEventListener('click', () => {
        contextMenu.style.display = 'none';
        if (!btnUndo.disabled) btnUndo.dispatchEvent(new MouseEvent('click'));
    });

    function duplicateSelectedDevices() {
        if (selectedDeviceIds.size === 0) return;
        pushUndoSnapshot();
        const offset = 24 / zoom;
        const newIds = [];
        selectedDeviceIds.forEach(id => {
            const orig = devices.find(d => d.id === id);
            if (!orig) return;
            const copy = cloneData(orig);
            copy.id = genId();
            copy.x += offset;
            copy.y += offset;
            if (copy.ports && typeof copy.ports === 'object') {
                Object.keys(copy.ports).forEach(k => {
                    if (copy.ports[k]) delete copy.ports[k].conn;
                });
            }
            devices.push(copy);
            newIds.push(copy.id);
        });
        selectedDeviceIds.clear();
        newIds.forEach(id => selectedDeviceIds.add(id));
        redraw();
        autoSave();
    }

    // --- KEYBOARD SHORTCUTS ---
    window.addEventListener('keydown', e => {
        if (e.key === 'Shift' && !isShiftPressed) {
            isShiftPressed = true;
            if (mode === 'measure' || mode === 'wireway' || (mode === 'connect' && connectState.devA)) {
                scheduleRedraw();
            }
        }

        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) {
            if (e.key === 'Escape') {
                if (dialogOverlay.classList.contains('open')) {
                    e.preventDefault(); closeCustomDialog(null);
                } else if (document.getElementById('switch-modal-overlay').classList.contains('open')) {
                    e.preventDefault(); closeSwModal();
                } else if (document.getElementById('bom-modal-overlay').classList.contains('open')) {
                    e.preventDefault(); closeBomModal();
                } else if (document.getElementById('info-modal-overlay').classList.contains('open')) {
                    e.preventDefault(); closeInfoModal();
                } else if (document.getElementById('shortcuts-modal-overlay').classList.contains('open')) {
                    e.preventDefault(); closeShortcutsModal();
                } else if (document.getElementById('request-device-overlay').classList.contains('open')) {
                    e.preventDefault(); closeRequestDeviceModal();
                }
            }
            return;
        }

        if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            if (document.getElementById('shortcuts-modal-overlay').classList.contains('open')) closeShortcutsModal();
            else openShortcutsModal();
            return;
        }

        // Space: Pan camera while held
        if (e.code === 'Space' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            if (document.querySelector('.modal-overlay.open, #switch-modal-overlay.open')) return;
            e.preventDefault();
            if (!isSpacePressed) {
                isSpacePressed = true;
                canvasContainer.classList.add('space-pan');
            }
            return;
        }

        // Ctrl + D: Duplicate selected devices
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
            if (mode === 'select' && selectedDeviceIds.size > 0) {
                e.preventDefault();
                duplicateSelectedDevices();
            }
            return;
        }

        // Arrow keys: Nudge selected devices
        if (mode === 'select' && selectedDeviceIds.size > 0 && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            pushUndoSnapshot();
            const step = (e.shiftKey ? 10 : 2) / zoom;
            const dx = e.key === 'ArrowLeft' ? -step : (e.key === 'ArrowRight' ? step : 0);
            const dy = e.key === 'ArrowUp' ? -step : (e.key === 'ArrowDown' ? step : 0);
            selectedDeviceIds.forEach(id => {
                const d = devices.find(x => x.id === id);
                if (d) { d.x += dx; d.y += dy; }
            });
            redraw();
            scheduleAutoSave();
            return;
        }

        // Alt + O / O: Open layout
        const isAltO = e.altKey && e.key.toLowerCase() === 'o';
        const isKeyO = e.key.toLowerCase() === 'o' && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (isAltO || isKeyO) {
            e.preventDefault();
            const uploadBtn = document.getElementById('upload');
            if (uploadBtn) uploadBtn.click();
            return;
        }

        // Ctrl + Z: Undo
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            if (!btnUndo.disabled) btnUndo.click();
            return;
        }

        // Ctrl + Y: Redo
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
            e.preventDefault();
            performRedo();
            return;
        }

        // F2: Rename device
        if (e.key === 'F2') {
            e.preventDefault();
            if (activeContextMenuTarget && activeContextMenuTarget.type === 'device') {
                renameDevice(devices[activeContextMenuTarget.index]);
            } else if (mode === 'select' && selectedDeviceIds.size === 1) {
                const id = [...selectedDeviceIds][0];
                const d = devices.find(x => x.id === id);
                if (d) renameDevice(d);
            }
            return;
        }

        // Enter: Finish current cable or wire-way path
        if (e.key === 'Enter' && (mode === 'measure' || mode === 'wireway')) {
            e.preventDefault();
            finishActivePath();
            return;
        }

        // Escape: close popups/modals or return to default Select mode
        if (e.key === 'Escape' || e.key === 'Esc') {
            e.preventDefault();
            if (fileDropdown.classList.contains('open')) {
                closeFileDropdown();
                return;
            }
            if (dialogOverlay.classList.contains('open')) {
                closeCustomDialog(null);
                return;
            }
            if (document.getElementById('request-device-overlay').classList.contains('open')) {
                closeRequestDeviceModal();
                return;
            }
            if (document.getElementById('shortcuts-modal-overlay').classList.contains('open')) {
                closeShortcutsModal();
                return;
            }
            if (document.getElementById('switch-modal-overlay').classList.contains('open')) {
                closeSwModal();
                return;
            }
            if (document.getElementById('bom-modal-overlay').classList.contains('open')) {
                closeBomModal();
                return;
            }
            if (document.getElementById('info-modal-overlay').classList.contains('open')) {
                closeInfoModal();
                return;
            }
            if (mode === 'connect' && connectState.devA) {
                connectState = { devA: null, portA: null, points: [] };
                hidePortPopup();
                redraw();
                return;
            }
            selectedDeviceIds.clear();
            setMode(img.src ? 'select' : 'none');
            redraw();
            return;
        }

        // Mode Keys: S, D/V, M, N, C, E, W, Q, L
        const MODE_SHORTCUTS = Object.assign(Object.create(null), {
            s: btnScale, d: btnSelect, v: btnSelect, m: btnMeasure,
            n: btnNewCable, c: btnConnect, e: btnDelete, w: btnWireway, q: btnNewWireway, l: btnWall
        });
        const shortcutBtn = MODE_SHORTCUTS[e.key.toLowerCase()];
        if (shortcutBtn) {
            e.preventDefault();
            if (!shortcutBtn.disabled) shortcutBtn.click();
        } else if (e.key === 'Delete' || e.key === 'Backspace') {
            if (mode === 'connect' && connectState.devA && connectState.points && connectState.points.length > 0) {
                e.preventDefault();
                connectState.points.pop();
                redraw();
            } else if (selectedDeviceIds.size > 0) {
                e.preventDefault();
                deleteSelectedDevices();
            } else if (mode === 'delete' && activeContextMenuTarget) {
                e.preventDefault();
                deleteTarget(activeContextMenuTarget);
            }
        }
    });

    window.addEventListener('keyup', e => {
        if (e.code === 'Space' && isSpacePressed) {
            isSpacePressed = false;
            canvasContainer.classList.remove('space-pan');
        }
        if (e.key === 'Shift' && isShiftPressed) {
            isShiftPressed = false;
            if (mode === 'measure' || mode === 'wireway' || (mode === 'connect' && connectState.devA)) {
                scheduleRedraw();
            }
        }
    });

    window.addEventListener('blur', () => {
        if (isSpacePressed) {
            isSpacePressed = false;
            canvasContainer.classList.remove('space-pan');
        }
        isShiftPressed = false;
    });

    // --- SWITCH PANEL LOGIC ---
    let switchModalDevice = null;
    let swSelectedPort = null;
    let lastFocusedBeforeModal = null;

    function getModalFocusable(container) {
        return [...container.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')]
            .filter(el => el.offsetParent !== null);
    }

    function setupModalFocusTrap(modalEl) {
        modalEl.addEventListener('keydown', e => {
            if (e.key !== 'Tab') return;
            const focusables = getModalFocusable(modalEl);
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey) {
                if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
                    e.preventDefault();
                    last.focus();
                }
            } else {
                if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    setupModalFocusTrap(document.getElementById('switch-modal'));
    setupModalFocusTrap(document.getElementById('bom-modal'));
    setupModalFocusTrap(document.getElementById('info-modal'));
    setupModalFocusTrap(document.getElementById('dialog-modal'));
    setupModalFocusTrap(document.getElementById('shortcuts-modal'));
    setupModalFocusTrap(document.getElementById('request-device-modal'));

    function getDefaultPortCount(type) {
        if (type === 'switch' || type === 'patch' || type === 'patchpanel') return 24;
        if (type === 'router') return 4;
        return 1;
    }

    function getDefaultPoeBudget(type) {
        return type === 'switch' ? 120 : 0;
    }

    function getDefaultPoeDraw(type) {
        if (type === 'ap') return 15;
        if (type === 'camera') return 12;
        return 0;
    }

    function computeDevicePoeUsage(sourceDevId) {
        let usedW = 0;
        const counted = new Set();
        cables.forEach(c => {
            if (!('fromDev' in c)) return;
            let peerId = null;
            if (c.fromDev === sourceDevId) peerId = c.toDev;
            else if (c.toDev === sourceDevId) peerId = c.fromDev;
            if (!peerId || counted.has(peerId)) return;
            const peer = devices.find(d => d.id === peerId);
            if (!peer) return;
            const draw = peer.poeDrawW !== undefined ? peer.poeDrawW : getDefaultPoeDraw(peer.type);
            if (draw > 0) {
                usedW += draw;
                counted.add(peerId);
            }
        });
        return usedW;
    }

    function computePoeSummaryRows() {
        const rows = [];
        devices.forEach(d => {
            if (d.type !== 'switch' && d.type !== 'router') return;
            const budgetW = d.poeBudgetW !== undefined ? d.poeBudgetW : getDefaultPoeBudget(d.type);
            const usedW = computeDevicePoeUsage(d.id);
            if (budgetW > 0 || usedW > 0) {
                rows.push({
                    id: d.id,
                    name: d.name || getDeviceTitle(d.type),
                    usedW,
                    budgetW,
                    overloaded: budgetW > 0 ? usedW > budgetW : usedW > 0
                });
            }
        });
        return rows;
    }

    function renderRackElevation(rackDev) {
        const el = document.getElementById('sw-rack-elevation');
        const capU = rackDev.rackCapacityU || 24;
        const stacked = devices.filter(d => d.type !== 'rack' && d.type !== 'note' && Math.abs(d.x - rackDev.x) < 1 && Math.abs(d.y - rackDev.y) < 1);
        let usedU = 0;
        stacked.forEach(d => { usedU += (d.rackUnits || 1); });

        el.replaceChildren();
        const head = document.createElement('div');
        head.className = 'rack-elev-head';
        const left = document.createElement('span');
        left.textContent = `${rackDev.name || 'Rack Cabinet'} (${capU}U)`;
        const right = document.createElement('span');
        right.textContent = `Used: ${usedU}U / ${capU}U`;
        head.append(left, right);
        el.appendChild(head);

        const list = document.createElement('div');
        list.className = 'rack-u-list';
        let uCursor = 1;
        stacked.forEach(d => {
            const units = d.rackUnits || 1;
            const row = document.createElement('div');
            row.className = 'rack-u-row';
            const num = document.createElement('span');
            num.className = 'rack-u-num';
            num.textContent = units > 1 ? `${uCursor}-${uCursor + units - 1}U` : `${uCursor}U`;
            const slot = document.createElement('div');
            slot.className = 'rack-u-slot occupied';
            const title = document.createElement('span');
            title.textContent = `${d.name || getDeviceTitle(d.type)} (${d.portCount || getDefaultPortCount(d.type)}p)`;
            const meta = document.createElement('span');
            const poeStr = (d.type === 'switch' || d.type === 'router') ? `PoE ${computeDevicePoeUsage(d.id)}/${d.poeBudgetW ?? getDefaultPoeBudget(d.type)}W` : '';
            meta.textContent = poeStr;
            slot.append(title, meta);
            row.append(num, slot);
            list.appendChild(row);
            uCursor += units;
        });

        const showEmptyLimit = Math.min(capU, Math.max(uCursor + 5, 12));
        for (let u = uCursor; u <= showEmptyLimit; u++) {
            const row = document.createElement('div');
            row.className = 'rack-u-row';
            const num = document.createElement('span');
            num.className = 'rack-u-num';
            num.textContent = `${u}U`;
            const slot = document.createElement('div');
            slot.className = 'rack-u-slot empty';
            slot.textContent = '—';
            row.append(num, slot);
            list.appendChild(row);
        }
        el.appendChild(list);
    }

    function isSafeHttpsUrl(u) {
        return typeof u === 'string' && /^https:\/\/[^\s]+$/i.test(u.trim());
    }

    function updatePresetSourceLink(deviceType, presetId) {
        const link = document.getElementById('sw-preset-source');
        if (!link) return;
        const list = Object.hasOwn(ENGINE.DEVICE_CATALOG, deviceType) ? ENGINE.DEVICE_CATALOG[deviceType] : [];
        const preset = list.find(x => x.id === presetId);
        if (preset && isSafeHttpsUrl(preset.source)) {
            link.href = preset.source;
            link.classList.remove('hidden');
        } else {
            link.removeAttribute('href');
            link.classList.add('hidden');
        }
    }

    function populatePresetDropdown(device) {
        const sel = document.getElementById('sw-f-preset');
        sel.replaceChildren();
        const customOpt = document.createElement('option');
        customOpt.value = '';
        customOpt.textContent = t('swPresetCustom');
        sel.appendChild(customOpt);
        const list = Object.hasOwn(ENGINE.DEVICE_CATALOG, device.type) ? ENGINE.DEVICE_CATALOG[device.type] : [];
        const groups = Object.create(null);
        list.forEach(item => {
            const gName = item.group || 'Catalog';
            if (!Object.hasOwn(groups, gName)) {
                const og = document.createElement('optgroup');
                og.label = gName;
                groups[gName] = og;
                sel.appendChild(og);
            }
            const opt = document.createElement('option');
            opt.value = item.id;
            opt.textContent = item.label;
            groups[gName].appendChild(opt);
        });
        sel.value = device.presetId || '';
        updatePresetSourceLink(device.type, sel.value);
    }

    function updateModalPoeBadge(device) {
        const badge = document.getElementById('sw-poe-usage-badge');
        const usedW = computeDevicePoeUsage(device.id);
        const budgetW = device.poeBudgetW !== undefined ? device.poeBudgetW : getDefaultPoeBudget(device.type);
        badge.textContent = `${usedW} / ${budgetW} W`;
        badge.classList.toggle('overload', budgetW > 0 ? usedW > budgetW : usedW > 0);
    }

    function getDeviceTitle(type) {
        const titles = Object.assign(Object.create(null), { patch: 'Patch Panel', patchpanel: 'Patch Panel', rack: 'Rack Cabinet', camera: 'IP Camera', note: 'Label' });
        if (Object.hasOwn(titles, type)) return titles[type];
        const safeType = VALID_DEVICE_TYPES.has(type) ? type : 'pc';
        return safeType.charAt(0).toUpperCase() + safeType.slice(1);
    }

    function openSwitchModal(device) {
        if (device.type === 'note') {
            renameDevice(device);
            return;
        }
        lastFocusedBeforeModal = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        modalOpenSnapshot = captureStateSnapshot();
        modalDirty = false;
        switchModalDevice = device;
        if (!device.ports) device.ports = {};
        device.portCount = clampPortCount(device.portCount, getDefaultPortCount(device.type));
        swSelectedPort = null;
        
        document.getElementById('sw-device-name').value = device.name || '';
        const titleType = getDeviceTitle(device.type);
        
        const iconType = device.type === 'patchpanel' ? 'patch' : (VALID_DEVICE_TYPES.has(device.type) ? device.type : 'pc');
        const sideIcon = document.querySelector(`.sidebar-item[data-type="${iconType}"] svg`);
        const modalIconEl = document.getElementById('sw-modal-icon');
        if (sideIcon && modalIconEl) {
            const cloned = sideIcon.cloneNode(true);
            cloned.id = 'sw-modal-icon';
            cloned.removeAttribute('style');
            modalIconEl.replaceWith(cloned);
        }
        
        populatePresetDropdown(device);
        document.getElementById('sw-f-price').value = device.unitPrice || 0;

        const poeBudgetWrap = document.getElementById('sw-poe-budget-wrap');
        const poeDrawWrap = document.getElementById('sw-poe-draw-wrap');
        const camFields = document.getElementById('sw-cam-fields');
        const rackUWrap = document.getElementById('sw-rack-u-wrap');
        const rackElev = document.getElementById('sw-rack-elevation');

        const isPoeSource = (device.type === 'switch' || device.type === 'router');
        const isPoeConsumer = (device.type === 'ap' || device.type === 'camera' || device.type === 'pc');
        poeBudgetWrap.classList.toggle('hidden', !isPoeSource);
        poeDrawWrap.classList.toggle('hidden', !isPoeConsumer);
        camFields.classList.toggle('hidden', device.type !== 'camera');
        rackUWrap.classList.toggle('hidden', device.type !== 'rack');

        if (isPoeSource) {
            document.getElementById('sw-f-poe-budget').value = device.poeBudgetW !== undefined ? device.poeBudgetW : getDefaultPoeBudget(device.type);
            updateModalPoeBadge(device);
        }
        if (isPoeConsumer) {
            document.getElementById('sw-f-poe-draw').value = device.poeDrawW !== undefined ? device.poeDrawW : getDefaultPoeDraw(device.type);
        }
        if (device.type === 'camera') {
            document.getElementById('sw-f-fov-angle').value = device.fovAngle ?? 90;
            document.getElementById('sw-f-fov-rot').value = device.fovRotation ?? 0;
            document.getElementById('sw-f-fov-range').value = device.fovRangeM ?? 20;
        }

        const wifiContainer = document.getElementById('sw-wifi-radius-container');
        if (device.type === 'ap') {
            wifiContainer.classList.remove('hidden');
            document.getElementById('sw-f-wifi-radius').value = device.wifiRadius || 12;
        } else {
            wifiContainer.classList.add('hidden');
        }

        if (device.type === 'rack') {
            document.getElementById('sw-modal-title').textContent = device.name || titleType;
            document.getElementById('sw-f-rack-u').value = String(device.rackCapacityU || 24);
            document.getElementById('sw-f-port-count').parentElement.style.display = 'none';
            document.getElementById('sw-faceplate').style.display = 'none';
            document.getElementById('sw-editor-placeholder').style.display = 'none';
            document.getElementById('sw-port-editor').style.display = 'none';
            const rackInfo = document.getElementById('sw-rack-info');
            rackInfo.textContent = t('swRackInfo');
            rackInfo.style.display = 'block';
            rackElev.classList.remove('hidden');
            renderRackElevation(device);
            document.getElementById('sw-btn-clear-port').style.display = 'none';
            document.getElementById('switch-modal-overlay').classList.add('open');
            document.getElementById('sw-device-name').focus();
            return;
        } else {
            rackElev.classList.add('hidden');
            document.getElementById('sw-f-port-count').parentElement.style.display = 'flex';
            document.getElementById('sw-faceplate').style.display = 'block';
            document.getElementById('sw-rack-info').style.display = 'none';
            document.getElementById('sw-btn-clear-port').style.display = 'inline-flex';
        }

        document.getElementById('sw-modal-title').textContent = device.name || titleType;
        document.getElementById('sw-f-port-count').value = device.portCount;
        
        buildSwitchFaceplate(device);
        showSwEditor(null);
        document.getElementById('switch-modal-overlay').classList.add('open');
        document.getElementById('sw-device-name').focus();
    }

    function buildSwitchFaceplate(device) {
        const portCount = device.portCount;
        const ledRow = document.getElementById('sw-port-leds');
        ledRow.replaceChildren();
        for (let p = 1; p <= portCount; p++) {
            const led = document.createElement('div');
            led.className = 'sw-port-led';
            led.textContent = p;
            led.dataset.port = p;
            const cfg = device.ports[p];
            if (cfg && (cfg.label || cfg.vlan || cfg.conn || (cfg.mode && cfg.mode !== 'access'))) led.classList.add('has-config');
            led.addEventListener('click', () => selectSwPort(p, device));
            ledRow.appendChild(led);
        }
    }

    function selectSwPort(portNum, device) {
        swSelectedPort = portNum;
        document.querySelectorAll('.sw-port-led').forEach(el => el.classList.toggle('selected', +el.dataset.port === portNum));
        showSwEditor(portNum, device);
    }

    // [id, stateKey, defaultVal]
    const SW_FIELDS = [
        ['sw-f-label', 'label', ''],
        ['sw-f-vlan',  'vlan',  ''],
        ['sw-f-mode',  'mode',  'access'],
        ['sw-f-conn',  'conn',  ''],
        ['sw-f-notes', 'notes', '']
    ];

    function showSwEditor(portNum, device) {
        const ph = document.getElementById('sw-editor-placeholder');
        const ed = document.getElementById('sw-port-editor');
        if (portNum === null) { ph.style.display = ''; ed.style.display = 'none'; return; }
        ph.style.display = 'none'; ed.style.display = 'block';
        const cfg = (device || switchModalDevice).ports[portNum] || {};
        document.getElementById('sw-port-editor-title').textContent = t('swPortTitle', portNum);
        SW_FIELDS.forEach(([id, key, def]) => { document.getElementById(id).value = cfg[key] ?? def; });
    }

    function saveCurrentPortFields() {
        if (swSelectedPort === null || !switchModalDevice) return;
        const cfg = {};
        SW_FIELDS.forEach(([id, key]) => { cfg[key] = document.getElementById(id).value; });
        cfg.vlan = parseInt(cfg.vlan) || null;
        if (typeof cfg.label === 'string') cfg.label = cfg.label.trim();
        if (typeof cfg.conn  === 'string') cfg.conn  = cfg.conn.trim();
        if (typeof cfg.notes === 'string') cfg.notes = cfg.notes.trim();
        const isConfigured = !!(cfg.label || cfg.vlan || cfg.conn || cfg.notes || (cfg.mode && cfg.mode !== 'access'));
        const prev = switchModalDevice.ports[swSelectedPort];
        const changed = isConfigured
            ? (!prev || prev.label !== cfg.label || prev.vlan !== cfg.vlan || prev.mode !== cfg.mode || prev.conn !== cfg.conn || prev.notes !== cfg.notes)
            : !!prev;
        if (changed) modalDirty = true;
        if (isConfigured) { switchModalDevice.ports[swSelectedPort] = cfg; }
        else { delete switchModalDevice.ports[swSelectedPort]; }
        const ledEl = document.querySelector(`.sw-port-led[data-port="${swSelectedPort}"]`);
        if (ledEl) ledEl.classList.toggle('has-config', isConfigured);
    }

    function closeSwModal() {
        saveCurrentPortFields();
        if (modalDirty && modalOpenSnapshot) {
            pushUndoSnapshot(modalOpenSnapshot);
        }
        modalOpenSnapshot = null;
        modalDirty = false;
        switchModalDevice = null;
        swSelectedPort = null;
        document.getElementById('switch-modal-overlay').classList.remove('open');
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
        lastFocusedBeforeModal = null;
        autoSave(); redraw();
    }
    document.getElementById('switch-modal-close').addEventListener('click', closeSwModal);
    document.getElementById('sw-btn-save').addEventListener('click', closeSwModal);
    document.getElementById('sw-f-port-count').addEventListener('change', e => {
        if (!switchModalDevice) return;
        const count = clampPortCount(e.target.value, 1);
        e.target.value = count;
        if (switchModalDevice.portCount !== count) {
            modalDirty = true;
            switchModalDevice.portCount = count;
            scheduleAutoSave();
        }
        buildSwitchFaceplate(switchModalDevice);
        if (swSelectedPort > count) showSwEditor(null);
    });

    document.getElementById('sw-f-preset').addEventListener('change', e => {
        if (!switchModalDevice) return;
        const pid = e.target.value;
        const list = Object.hasOwn(ENGINE.DEVICE_CATALOG, switchModalDevice.type) ? ENGINE.DEVICE_CATALOG[switchModalDevice.type] : [];
        const preset = list.find(x => x.id === pid);
        switchModalDevice.presetId = pid || null;
        updatePresetSourceLink(switchModalDevice.type, pid);
        if (preset) {
            modalDirty = true;
            if (!switchModalDevice.name) {
                switchModalDevice.name = preset.label.split(' (')[0];
                document.getElementById('sw-device-name').value = switchModalDevice.name;
                document.getElementById('sw-modal-title').textContent = switchModalDevice.name;
            }
            if (preset.unitPrice !== undefined) {
                switchModalDevice.unitPrice = preset.unitPrice;
                document.getElementById('sw-f-price').value = preset.unitPrice;
            }
            if (preset.portCount !== undefined) {
                switchModalDevice.portCount = preset.portCount;
                document.getElementById('sw-f-port-count').value = preset.portCount;
                buildSwitchFaceplate(switchModalDevice);
            }
            if (preset.poeBudgetW !== undefined) {
                switchModalDevice.poeBudgetW = preset.poeBudgetW;
                document.getElementById('sw-f-poe-budget').value = preset.poeBudgetW;
                updateModalPoeBadge(switchModalDevice);
            }
            if (preset.poeDrawW !== undefined) {
                switchModalDevice.poeDrawW = preset.poeDrawW;
                document.getElementById('sw-f-poe-draw').value = preset.poeDrawW;
            }
            if (preset.wifiRadius !== undefined) {
                switchModalDevice.wifiRadius = preset.wifiRadius;
                document.getElementById('sw-f-wifi-radius').value = preset.wifiRadius;
            }
            if (preset.fovAngle !== undefined) {
                switchModalDevice.fovAngle = preset.fovAngle;
                document.getElementById('sw-f-fov-angle').value = preset.fovAngle;
            }
            if (preset.fovRangeM !== undefined) {
                switchModalDevice.fovRangeM = preset.fovRangeM;
                document.getElementById('sw-f-fov-range').value = preset.fovRangeM;
            }
            if (preset.rackUnits !== undefined) switchModalDevice.rackUnits = preset.rackUnits;
            if (preset.rackCapacityU !== undefined) {
                switchModalDevice.rackCapacityU = preset.rackCapacityU;
                document.getElementById('sw-f-rack-u').value = String(preset.rackCapacityU);
                renderRackElevation(switchModalDevice);
            }
            scheduleRedraw();
            scheduleAutoSave();
        }
    });

    document.getElementById('sw-f-price').addEventListener('change', e => {
        if (!switchModalDevice) return;
        const val = Math.max(0, Math.min(999999, parseFloat(e.target.value) || 0));
        e.target.value = val;
        if (switchModalDevice.unitPrice !== val) { modalDirty = true; switchModalDevice.unitPrice = val; scheduleAutoSave(); }
    });

    document.getElementById('sw-f-poe-budget').addEventListener('change', e => {
        if (!switchModalDevice) return;
        const val = Math.max(0, Math.min(5000, parseFloat(e.target.value) || 0));
        e.target.value = val;
        if (switchModalDevice.poeBudgetW !== val) { modalDirty = true; switchModalDevice.poeBudgetW = val; updateModalPoeBadge(switchModalDevice); scheduleRedraw(); scheduleAutoSave(); }
    });

    document.getElementById('sw-f-poe-draw').addEventListener('change', e => {
        if (!switchModalDevice) return;
        const val = Math.max(0, Math.min(200, parseFloat(e.target.value) || 0));
        e.target.value = val;
        if (switchModalDevice.poeDrawW !== val) { modalDirty = true; switchModalDevice.poeDrawW = val; scheduleRedraw(); scheduleAutoSave(); }
    });

    ['sw-f-fov-angle', 'sw-f-fov-rot', 'sw-f-fov-range'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
            if (!switchModalDevice || switchModalDevice.type !== 'camera') return;
            const v = parseFloat(e.target.value);
            if (!Number.isFinite(v)) return;
            modalDirty = true;
            if (id === 'sw-f-fov-angle') switchModalDevice.fovAngle = Math.max(15, Math.min(360, v));
            else if (id === 'sw-f-fov-rot') switchModalDevice.fovRotation = ((v % 360) + 360) % 360;
            else if (id === 'sw-f-fov-range') switchModalDevice.fovRangeM = Math.max(2, Math.min(100, v));
            scheduleRedraw();
            scheduleAutoSave();
        });
    });

    document.getElementById('sw-f-rack-u').addEventListener('change', e => {
        if (!switchModalDevice || switchModalDevice.type !== 'rack') return;
        const val = parseInt(e.target.value, 10) || 24;
        if (switchModalDevice.rackCapacityU !== val) {
            modalDirty = true;
            switchModalDevice.rackCapacityU = val;
            renderRackElevation(switchModalDevice);
            scheduleAutoSave();
        }
    });

    document.getElementById('sw-f-wifi-radius').addEventListener('change', e => {
        if (!switchModalDevice || switchModalDevice.type !== 'ap') return;
        const val = Math.max(1, Math.min(100, parseFloat(e.target.value) || 12));
        e.target.value = val;
        if (switchModalDevice.wifiRadius !== val) {
            modalDirty = true;
            switchModalDevice.wifiRadius = val;
            scheduleRedraw();
            scheduleAutoSave();
        }
    });

    const handleDeviceNameChange = e => {
        if (!switchModalDevice) return;
        const val = e.target.value.trim();
        const nextName = val === '' ? null : val;
        if (switchModalDevice.name !== nextName) {
            modalDirty = true;
            switchModalDevice.name = nextName;
            document.getElementById('sw-modal-title').textContent = switchModalDevice.name || getDeviceTitle(switchModalDevice.type);
            scheduleRedraw();
            scheduleAutoSave();
        }
    };
    document.getElementById('sw-device-name').addEventListener('input', handleDeviceNameChange);
    document.getElementById('sw-device-name').addEventListener('change', handleDeviceNameChange);

    document.getElementById('sw-btn-clear-port').addEventListener('click', () => {
        if (swSelectedPort === null || !switchModalDevice) return;
        if (switchModalDevice.ports[swSelectedPort]) modalDirty = true;
        delete switchModalDevice.ports[swSelectedPort];
        showSwEditor(swSelectedPort, switchModalDevice);
        buildSwitchFaceplate(switchModalDevice);
        scheduleAutoSave();
    });

    SW_FIELDS.forEach(([id]) => {
        const el = document.getElementById(id);
        const save = () => {
            if (swSelectedPort !== null) {
                saveCurrentPortFields();
                scheduleAutoSave();
            }
        };
        el.addEventListener('input', save);
        el.addEventListener('change', save);
    });

    // Close on overlay backdrop click
    document.getElementById('switch-modal-overlay').addEventListener('click', e => {
        if (e.target === document.getElementById('switch-modal-overlay')) {
            closeSwModal();
        }
    });

    function applyOrthoSnap(origin, target) {
        if (!origin) return target;
        const dx = target.x - origin.x;
        const dy = target.y - origin.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1e-6) return target;
        const angle = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
        return {
            x: origin.x + Math.cos(angle) * dist,
            y: origin.y + Math.sin(angle) * dist
        };
    }

    function getCameraRotateHandle(d, pos) {
        if (!pixelsPerMeter) return null;
        const rangePx = (d.fovRangeM || 20) * pixelsPerMeter;
        const dist = Math.min(rangePx * 0.55, 54 / zoom);
        const rad = ((d.fovRotation ?? 0) * Math.PI) / 180;
        return { x: pos.x + Math.cos(rad) * dist, y: pos.y + Math.sin(rad) * dist };
    }

    function getCameraHandleHit(wPos) {
        if (!layers.cctv || !pixelsPerMeter) return null;
        const hit = 12 / zoom;
        for (let i = devices.length - 1; i >= 0; i--) {
            const d = devices[i];
            if (d.type !== 'camera') continue;
            const h = getCameraRotateHandle(d, getDeviceDrawPos(i));
            if (h && Math.hypot(h.x - wPos.x, h.y - wPos.y) < hit) {
                return { index: i };
            }
        }
        return null;
    }

    // --- EGÉR ÉS ÉRINTŐ ESEMÉNYEK ---
    function handleStart(e, isTouch) {
        if (!img.src || contextMenu.style.display === 'flex') return;
        const wPos = getWorldPos(e), hov = findHoveredPoint(wPos), btn = isTouch ? 0 : e.button;
        downClientX = isTouch ? e.touches[0].clientX : e.clientX;
        downClientY = isTouch ? e.touches[0].clientY : e.clientY;
        hasDragged = false;

        if (btn === 2 || btn === 1 || (btn === 0 && isSpacePressed)) {
            isPanning = true;
            panStartX = downClientX - cameraX;
            panStartY = downClientY - cameraY;
            canvasContainer.classList.add('grabbing');
            return;
        }

        if (snapToGrid && btn === 0 && !hov && (e.altKey || (e.shiftKey && selectedDeviceIds.size === 0))) {
            isPanningGrid = true;
            gridPanStartX = downClientX - gridOffsetX * zoom;
            gridPanStartY = downClientY - gridOffsetY * zoom;
            return;
        }

        if (mode === 'connect') {
            if (hov && hov.type === 'device') {
                showPortPopup(hov.index, wPos.x, wPos.y);
            } else if (connectState.devA) {
                connectState.points = connectState.points || [];
                const origin = connectState.points.length > 0
                    ? connectState.points[connectState.points.length - 1]
                    : getDeviceDrawPosById(connectState.devA);
                let pt = e.shiftKey ? applyOrthoSnap(origin, wPos) : wPos;
                connectState.points.push(applyGridSnap(pt));
                redraw();
            } else {
                hidePortPopup();
            }
            return;
        }

        if (mode === 'delete') {
            if (hov) {
                deleteTarget(hov);
            } else {
                for (let c = cables.length - 1; c >= 0; c--) {
                    const cableObj = cables[c];
                    const fullCable = getCablePoints(cableObj) || cableObj.points;
                    for (let i = 1; i < fullCable.length; i++) {
                        if (distToSegment(wPos, fullCable[i-1], fullCable[i]) < 10 / zoom) {
                            pushUndoSnapshot();
                            clearSmartCablePortConnections(cableObj);
                            cables.splice(c, 1);
                            if (cables.length === 0) cables.push({ type: selectCableType.value || 'cat6', points: [] });
                            activeCableIndex = cables.length - 1;
                            redraw();
                            autoSave();
                            return;
                        }
                    }
                }
                for (let w = wireways.length - 1; w >= 0; w--) {
                    const points = wireways[w].points;
                    for (let i = 1; i < points.length; i++) {
                        if (distToSegment(wPos, points[i-1], points[i]) < 10 / zoom) {
                            pushUndoSnapshot();
                            wireways.splice(w, 1);
                            if (wireways.length === 0) wireways.push({ points: [] });
                            activeWirewayIndex = wireways.length - 1;
                            redraw();
                            autoSave();
                            return;
                        }
                    }
                }
                for (let k = walls.length - 1; k >= 0; k--) {
                    const wl = walls[k];
                    if (distToSegment(wPos, { x: wl.x1, y: wl.y1 }, { x: wl.x2, y: wl.y2 }) < 10 / zoom) {
                        pushUndoSnapshot();
                        walls.splice(k, 1);
                        redraw();
                        autoSave();
                        return;
                    }
                }
            }
            return;
        }

        if (activePlaceDevice && btn === 0) {
            if (activePlaceDevice === 'note') {
                const placePos = applyGridSnap(wPos);
                showPrompt(t('promptNote'), 'Label').then(entered => {
                    if (entered === null) return;
                    pushUndoSnapshot();
                    devices.push({ id: genId(), type: 'note', x: placePos.x, y: placePos.y, name: entered.trim() || 'Label' });
                    redraw();
                    autoSave();
                });
                return;
            }
            pushUndoSnapshot();
            let p = applyGridSnap(wPos);
            devices.push({ id: genId(), type: activePlaceDevice, x: p.x, y: p.y, name: null });
            redraw();
            autoSave();
            return;
        }

        if (mode === 'select' && btn === 0) {
            if (e.ctrlKey && !hov) {
                isPanning = true;
                panStartX = downClientX - cameraX;
                panStartY = downClientY - cameraY;
                canvasContainer.classList.add('grabbing');
                return;
            }

            const beginDeviceInteraction = devIndex => {
                const clickedDev = devices[devIndex];
                const isMod = e.shiftKey || e.ctrlKey || e.metaKey;
                const wasAlreadyMultiSelected = selectedDeviceIds.has(clickedDev.id) && selectedDeviceIds.size > 1;
                if (!selectedDeviceIds.has(clickedDev.id)) {
                    if (!isMod) selectedDeviceIds.clear();
                    selectedDeviceIds.add(clickedDev.id);
                } else if (isMod) {
                    selectedDeviceIds.delete(clickedDev.id);
                    redraw();
                    return;
                }

                pendingDragSnapshot = captureStateSnapshot();
                draggedPoint = {
                    type: 'multi-move',
                    clickedIndex: devIndex,
                    openModalOnClick: !isMod && !wasAlreadyMultiSelected,
                    collapseOnClick: !isMod && wasAlreadyMultiSelected
                };
                wStartPos = wPos;
                selectedDeviceOrigPositions = Object.create(null);
                selectedDeviceIds.forEach(id => {
                    const dev = devices.find(x => x.id === id);
                    if (dev) selectedDeviceOrigPositions[id] = { x: dev.x, y: dev.y };
                });
                redraw();
            };

            // 0. Camera FOV rotation handle
            const camHit = getCameraHandleHit(wPos);
            if (camHit) {
                pendingDragSnapshot = captureStateSnapshot();
                draggedPoint = { type: 'cam-rotate', index: camHit.index };
                redraw();
                return;
            }

            // 1. Non-rack devices take priority (including devices stacked inside a rack)
            if (hov && hov.type === 'device' && devices[hov.index].type !== 'rack') {
                beginDeviceInteraction(hov.index);
                return;
            }

            // 2. Rack edge / corner resize
            const rackHit = getRackEdgeHit(wPos);
            if (rackHit) {
                pendingDragSnapshot = captureStateSnapshot();
                draggedPoint = { type: 'rack-resize', ...rackHit };
                redraw();
                return;
            }

            // 3. Rack body click / drag
            if (hov && hov.type === 'device') {
                beginDeviceInteraction(hov.index);
                return;
            }

            // 4. Existing cable, wireway, or scale point
            if (hov && (hov.type === 'scale' || hov.type === 'cable' || hov.type === 'wireway')) {
                selectedDeviceIds.clear();
                pendingDragSnapshot = captureStateSnapshot();
                draggedPoint = hov;
                const hovPos = hov.array[hov.index];
                dragOffsetX = hovPos.x - wPos.x;
                dragOffsetY = hovPos.y - wPos.y;
                if (hov.type === 'cable') activeCableIndex = hov.cableIndex;
                if (hov.type === 'wireway') activeWirewayIndex = hov.wirewayIndex;
                redraw();
                return;
            }

            // 5. Cable or wireway segment (click selects active run; drag inserts a bend point)
            for (let c = cables.length - 1; c >= 0; c--) {
                const cableObj = cables[c];
                const fullCable = getCablePoints(cableObj) || cableObj.points;
                for (let i = 1; i < fullCable.length; i++) {
                    if (distToSegment(wPos, fullCable[i-1], fullCable[i]) < 10 / zoom) {
                        selectedDeviceIds.clear();
                        activeCableIndex = c;
                        pendingDragSnapshot = captureStateSnapshot();
                        draggedPoint = {
                            type: 'segment-insert',
                            kind: 'cable',
                            cableIndex: c,
                            insertIndex: ('fromDev' in cableObj) ? i - 1 : i
                        };
                        redraw();
                        return;
                    }
                }
            }
            for (let w = wireways.length - 1; w >= 0; w--) {
                const points = wireways[w].points;
                for (let i = 1; i < points.length; i++) {
                    if (distToSegment(wPos, points[i-1], points[i]) < 10 / zoom) {
                        selectedDeviceIds.clear();
                        activeWirewayIndex = w;
                        pendingDragSnapshot = captureStateSnapshot();
                        draggedPoint = {
                            type: 'segment-insert',
                            kind: 'wireway',
                            wirewayIndex: w,
                            insertIndex: i
                        };
                        redraw();
                        return;
                    }
                }
            }

            // 6. Empty canvas → marquee selection box
            if (!e.shiftKey && !e.ctrlKey && !e.metaKey) {
                selectedDeviceIds.clear();
            }
            draggedPoint = { type: 'selection-marquee' };
            selectionStartPos = wPos;
            selectionBox = { x1: wPos.x, y1: wPos.y, x2: wPos.x, y2: wPos.y };
            redraw();
            return;
        }

        if (mode === 'scale' && btn === 0) {
            if (hov && hov.type === 'scale') {
                pendingDragSnapshot = captureStateSnapshot();
                draggedPoint = hov;
                dragOffsetX = hov.array[hov.index].x - wPos.x;
                dragOffsetY = hov.array[hov.index].y - wPos.y;
                redraw();
                return;
            }
            if (scalePoints.length < 2) {
                pushUndoSnapshot();
                scalePoints.push(applyGridSnap(wPos));
                updateContextualUI();
                redraw();
                autoSave();
            }
            return;
        }

        if (mode === 'measure' && btn === 0) {
            const pts = cables[activeCableIndex].points;
            let raw = (e.shiftKey && pts.length > 0) ? applyOrthoSnap(pts[pts.length - 1], wPos) : wPos;
            const p = applyGridSnap(raw);
            if (pts.length > 0 && Math.hypot(pts[pts.length - 1].x - p.x, pts[pts.length - 1].y - p.y) < 2 / zoom) {
                return;
            }
            pushUndoSnapshot();
            pts.push(p);
            btnNewCable.classList.remove('active');
            redraw();
            autoSave();
            return;
        }

        if (mode === 'wireway' && btn === 0) {
            const pts = wireways[activeWirewayIndex].points;
            let raw = (e.shiftKey && pts.length > 0) ? applyOrthoSnap(pts[pts.length - 1], wPos) : wPos;
            const p = applyGridSnap(raw);
            if (pts.length > 0 && Math.hypot(pts[pts.length - 1].x - p.x, pts[pts.length - 1].y - p.y) < 2 / zoom) {
                return;
            }
            pushUndoSnapshot();
            pts.push(p);
            btnNewWireway.classList.remove('active');
            redraw();
            autoSave();
            return;
        }

        if (mode === 'wall' && btn === 0) {
            if (!wallStartPt) {
                wallStartPt = applyGridSnap(wPos);
                redraw();
            } else {
                const raw = e.shiftKey ? applyOrthoSnap(wallStartPt, wPos) : wPos;
                const endPt = applyGridSnap(raw);
                if (Math.hypot(endPt.x - wallStartPt.x, endPt.y - wallStartPt.y) >= 4 / zoom) {
                    pushUndoSnapshot();
                    walls.push({
                        id: genId(),
                        x1: wallStartPt.x, y1: wallStartPt.y,
                        x2: endPt.x, y2: endPt.y,
                        material: selectWallMaterial.value || 'brick'
                    });
                    wallStartPt = null;
                    redraw();
                    autoSave();
                }
            }
        }
    }

    function handleMove(e, isTouch) {
        if (!img.src) return;
        const wPos = getWorldPos(e);
        const clientX = isTouch ? e.touches[0].clientX : e.clientX;
        const clientY = isTouch ? e.touches[0].clientY : e.clientY;
        lastMouseWorldPos = wPos;

        if (isPanningGrid) {
            hasDragged = true;
            gridOffsetX = (clientX - gridPanStartX) / zoom;
            gridOffsetY = (clientY - gridPanStartY) / zoom;
            scheduleRedraw();
            return;
        }

        if (isPanning) {
            if (!hasDragged && Math.hypot(clientX - downClientX, clientY - downClientY) >= DRAG_THRESHOLD_PX) {
                hasDragged = true;
                contextMenu.style.display = 'none';
            }
            if (hasDragged) {
                cameraX = clientX - panStartX;
                cameraY = clientY - panStartY;
                scheduleRedraw();
            }
            return;
        }

        if (draggedPoint) {
            if (!hasDragged) {
                if (Math.hypot(clientX - downClientX, clientY - downClientY) < DRAG_THRESHOLD_PX) {
                    return;
                }
                hasDragged = true;
            }

            if (draggedPoint.type === 'segment-insert') {
                let pos = applyGridSnap(wPos);
                if (draggedPoint.kind === 'cable') {
                    pos = getSnappedPos(pos);
                    const cableObj = cables[draggedPoint.cableIndex];
                    cableObj.points.splice(draggedPoint.insertIndex, 0, { x: pos.x, y: pos.y });
                    draggedPoint = { array: cableObj.points, index: draggedPoint.insertIndex, type: 'cable', cableIndex: draggedPoint.cableIndex };
                } else {
                    const wirewayObj = wireways[draggedPoint.wirewayIndex];
                    wirewayObj.points.splice(draggedPoint.insertIndex, 0, { x: pos.x, y: pos.y });
                    draggedPoint = { array: wirewayObj.points, index: draggedPoint.insertIndex, type: 'wireway', wirewayIndex: draggedPoint.wirewayIndex };
                }
                dragOffsetX = 0;
                dragOffsetY = 0;
                canvasContainer.classList.add('grabbing');
                scheduleRedraw();
                return;
            }

            if (draggedPoint.type === 'selection-marquee') {
                selectionBox = { x1: selectionStartPos.x, y1: selectionStartPos.y, x2: wPos.x, y2: wPos.y };

                if (!e.shiftKey && !e.ctrlKey && !e.metaKey) {
                    selectedDeviceIds.clear();
                }
                const xMin = Math.min(selectionBox.x1, selectionBox.x2);
                const xMax = Math.max(selectionBox.x1, selectionBox.x2);
                const yMin = Math.min(selectionBox.y1, selectionBox.y2);
                const yMax = Math.max(selectionBox.y1, selectionBox.y2);
                devices.forEach(d => {
                    if (d.x >= xMin && d.x <= xMax && d.y >= yMin && d.y <= yMax) {
                        selectedDeviceIds.add(d.id);
                    }
                });
                scheduleRedraw();
                return;
            }

            if (draggedPoint.type === 'multi-move') {
                canvasContainer.classList.add('grabbing');
                let rawPos = getWorldPos(e);
                if (isTouch) rawPos.y -= 40 / zoom;
                const dx = rawPos.x - wStartPos.x;
                const dy = rawPos.y - wStartPos.y;

                selectedDeviceIds.forEach(id => {
                    const dev = devices.find(x => x.id === id);
                    if (dev && selectedDeviceOrigPositions[id]) {
                        const orig = selectedDeviceOrigPositions[id];
                        const pos = applyGridSnap({ x: orig.x + dx, y: orig.y + dy });
                        dev.x = pos.x;
                        dev.y = pos.y;
                    }
                });
                scheduleRedraw();
                return;
            }

            if (draggedPoint.type === 'cam-rotate') {
                const d = devices[draggedPoint.index];
                if (d) {
                    const pos = getDeviceDrawPos(draggedPoint.index);
                    let deg = Math.atan2(wPos.y - pos.y, wPos.x - pos.x) * 180 / Math.PI;
                    if (e.shiftKey) deg = Math.round(deg / 15) * 15;
                    d.fovRotation = ((Math.round(deg) % 360) + 360) % 360;
                    canvasContainer.classList.add('grabbing');
                    scheduleRedraw();
                }
                return;
            }

            if (draggedPoint.type === 'rack-resize') {
                let rawPos = getWorldPos(e);
                if (isTouch) rawPos.y -= 40 / zoom;
                let pos = applyGridSnap(rawPos);
                const d = devices[draggedPoint.index];
                const edges = draggedPoint.edges;
                const fixed = draggedPoint.fixed;

                canvasContainer.style.cursor = getResizeCursor(edges);
                canvasContainer.classList.add('grabbing');

                if (edges.left) {
                    const newWidth = Math.max(30, fixed.x - pos.x);
                    d.width = newWidth;
                    d.x = fixed.x - newWidth / 2;
                } else if (edges.right) {
                    const newWidth = Math.max(30, pos.x - fixed.x);
                    d.width = newWidth;
                    d.x = fixed.x + newWidth / 2;
                }

                if (edges.top) {
                    const newHeight = Math.max(30, fixed.y - pos.y);
                    d.height = newHeight;
                    d.y = fixed.y - newHeight / 2;
                } else if (edges.bottom) {
                    const newHeight = Math.max(30, pos.y - fixed.y);
                    d.height = newHeight;
                    d.y = fixed.y + newHeight / 2;
                }

                scheduleRedraw();
                return;
            }

            const canDrag = (mode === 'select') || (mode === 'scale' && draggedPoint.type === 'scale');
            if (canDrag) {
                canvasContainer.classList.add('grabbing');
                let rawPos = getWorldPos(e);
                if (isTouch) rawPos.y -= 40 / zoom;
                rawPos.x += dragOffsetX;
                rawPos.y += dragOffsetY;

                let pos = applyGridSnap(rawPos);
                if (draggedPoint.type === 'cable') {
                    pos = getSnappedPos(pos);
                }
                draggedPoint.array[draggedPoint.index].x = pos.x;
                draggedPoint.array[draggedPoint.index].y = pos.y;
                if (draggedPoint.type === 'scale' && pixelsPerMeter) {
                    pixelsPerMeter = null;
                    setMode('scale');
                }
                scheduleRedraw();
            }
        } else if (mode === 'select' && !isSpacePressed) {
            if (getCameraHandleHit(wPos)) {
                canvasContainer.style.cursor = 'grab';
            } else {
                const hov = findHoveredPoint(wPos);
                if (hov && hov.type === 'device' && devices[hov.index].type !== 'rack') {
                    canvasContainer.style.cursor = 'pointer';
                } else {
                    const rackHit = getRackEdgeHit(wPos);
                    canvasContainer.style.cursor = rackHit ? getResizeCursor(rackHit.edges) : '';
                }
            }
        } else if (mode === 'connect' && connectState.devA) {
            isShiftPressed = !!e.shiftKey;
            scheduleRedraw();
        } else if ((mode === 'measure' && cables[activeCableIndex] && cables[activeCableIndex].points.length > 0) ||
                   (mode === 'wireway' && wireways[activeWirewayIndex] && wireways[activeWirewayIndex].points.length > 0) ||
                   (mode === 'wall' && wallStartPt)) {
            isShiftPressed = !!e.shiftKey;
            scheduleRedraw();
        }
    }

    function handleEnd() {
        isPanning = false;
        isPanningGrid = false;
        canvasContainer.classList.remove('grabbing');

        if (draggedPoint) {
            if (draggedPoint.type === 'selection-marquee') {
                selectionBox = null;
                selectionStartPos = null;
            } else if (!hasDragged && draggedPoint.type === 'multi-move') {
                const dev = devices[draggedPoint.clickedIndex];
                const shouldOpen = draggedPoint.openModalOnClick;
                const shouldCollapse = draggedPoint.collapseOnClick;
                draggedPoint = null;
                pendingDragSnapshot = null;
                if (shouldOpen && dev) {
                    redraw();
                    openSwitchModal(dev);
                    return;
                }
                if (shouldCollapse && dev) {
                    selectedDeviceIds.clear();
                    selectedDeviceIds.add(dev.id);
                    redraw();
                    return;
                }
            }
        }

        if (hasDragged && pendingDragSnapshot) {
            pushUndoSnapshot(pendingDragSnapshot);
        }
        if (hasDragged) autoSave();
        draggedPoint = null;
        pendingDragSnapshot = null;
        redraw();
    }

    canvasContainer.addEventListener('mousedown', e => handleStart(e, false));
    canvasContainer.addEventListener('mousemove', e => handleMove(e, false));
    window.addEventListener('mouseup', handleEnd);
    canvasContainer.addEventListener('dblclick', () => {
        if (mode === 'measure' || mode === 'wireway') {
            finishActivePath();
        }
    });

    // Single-click on a switch device opens the switch panel modal (handled in handleEnd)

    canvasContainer.addEventListener('touchstart', e => { 
        if(e.touches.length === 1) {
            e.preventDefault(); 
            handleStart(e, true); 
        } else if (e.touches.length === 2) {
            e.preventDefault();
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            lastPinchDistance = Math.hypot(dx, dy);
            lastPinchCenter = {
                x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
                y: (e.touches[0].clientY + e.touches[1].clientY) / 2
            };
            isPanning = false; 
        }
    }, {passive: false});

    canvasContainer.addEventListener('touchmove', e => { 
        if(e.touches.length === 1) {
            e.preventDefault(); 
            handleMove(e, true); 
        } else if (e.touches.length === 2 && lastPinchDistance) {
            e.preventDefault();
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            const zFactor = dist / lastPinchDistance;
            
            const r = canvas.getBoundingClientRect();
            const currentCenter = {
                x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
                y: (e.touches[0].clientY + e.touches[1].clientY) / 2
            };

            const mxPrev = lastPinchCenter.x - r.left;
            const myPrev = lastPinchCenter.y - r.top;
            
            const wx = (mxPrev - cameraX) / zoom;
            const wy = (myPrev - cameraY) / zoom;
            
            const newZoom = Math.max(0.05, Math.min(zoom * zFactor, 15));
            
            const mxCurr = currentCenter.x - r.left;
            const myCurr = currentCenter.y - r.top;

            cameraX = mxCurr - wx * newZoom;
            cameraY = myCurr - wy * newZoom;
            zoom = newZoom;

            lastPinchDistance = dist;
            lastPinchCenter = currentCenter;
            
            scheduleRedraw();
        }
    }, {passive: false});

    window.addEventListener('touchend', e => { 
        if (e.touches.length < 2) {
            lastPinchDistance = null;
            lastPinchCenter = null;
        }
        if (e.touches.length === 0) {
            handleEnd(); 
        }
    });

    function applyGridSnap(pos) {
        if (!snapToGrid) return pos;
        const gridSize = 20;
        return {
            x: Math.round((pos.x - gridOffsetX) / gridSize) * gridSize + gridOffsetX,
            y: Math.round((pos.y - gridOffsetY) / gridSize) * gridSize + gridOffsetY
        };
    }

    // Snapping helper
    function getSnappedPos(pos) {
        const snapDist = 15 / zoom;
        for (let i = devices.length - 1; i >= 0; i--) {
            const dPos = getDeviceDrawPos(i);
            if (Math.hypot(dPos.x - pos.x, dPos.y - pos.y) < snapDist) return { x: dPos.x, y: dPos.y };
        }
        for (let s of scalePoints) {
            if (Math.hypot(s.x - pos.x, s.y - pos.y) < snapDist) return { x: s.x, y: s.y };
        }
        return pos;
    }

    // Auto-save logic
    function saveFloorplanImage() {
        if (!autoSaveEnabled || !img.src) return;
        try {
            if (img.src.length < 1500000) {
                localStorage.setItem(STORAGE_IMG_KEY, img.src);
            } else {
                localStorage.removeItem(STORAGE_IMG_KEY);
            }
        } catch (err) {
            console.warn('Image auto-save failed:', err);
        }
    }

    function autoSave() {
        if (autoSaveTimer !== null) {
            clearTimeout(autoSaveTimer);
            autoSaveTimer = null;
        }
        if (!autoSaveEnabled || !img.src) return;
        const data = {
            scalePoints, cables, devices, wireways, walls, pixelsPerMeter,
            zoom, cameraX, cameraY, gridOffsetX, gridOffsetY,
            bomSlackPct, bomDropMeters, layers, showCableLabels, showWifiCoverage
        };
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (err) {
            console.warn('Auto-save failed (storage quota or unavailable):', err);
        }
    }

    function scheduleAutoSave() {
        if (!autoSaveEnabled || !img.src) return;
        if (autoSaveTimer !== null) clearTimeout(autoSaveTimer);
        autoSaveTimer = setTimeout(() => {
            autoSaveTimer = null;
            autoSave();
        }, 350);
    }

    window.addEventListener('beforeunload', () => {
        if (autoSaveTimer !== null) autoSave();
    });

    function finishActivePath() {
        if (mode === 'measure') {
            if (cables[activeCableIndex] && cables[activeCableIndex].points.length > 0) {
                pushUndoSnapshot();
                cables.push({ type: selectCableType.value || 'cat6', points: [] });
                activeCableIndex = cables.length - 1;
                btnNewCable.classList.add('active');
                autoSave();
            }
            redraw();
        } else if (mode === 'wireway') {
            if (wireways[activeWirewayIndex] && wireways[activeWirewayIndex].points.length > 0) {
                pushUndoSnapshot();
                wireways.push({ points: [] });
                activeWirewayIndex = wireways.length - 1;
                btnNewWireway.classList.add('active');
                autoSave();
            }
            redraw();
        }
    }

    selectCableType.addEventListener('change', () => {
        const activeCable = cables[activeCableIndex];
        if (activeCable && activeCable.points.length === 0 && !('fromDev' in activeCable)) {
            activeCable.type = selectCableType.value || 'cat6';
        }
    });

    // Gombok logika & UNDO / REDO
    btnSetScale.addEventListener('click', async () => {
        if (scalePoints.length !== 2) return;
        const val = await showPrompt(t('promptMeter'), '10');
        if (val) {
            const parsed = parseFloat(val.replace(',', '.'));
            if (!isNaN(parsed) && parsed > 0) {
                pushUndoSnapshot();
                pixelsPerMeter = Math.hypot(scalePoints[1].x - scalePoints[0].x, scalePoints[1].y - scalePoints[0].y) / parsed;
                setWorkspaceEnabled(true);
                setMode('select');
                updateUndoButton();
                redraw();
                autoSave();
                showToast(t('toastScaleSet'), 'success');
            } else {
                showToast(t('statScaleInvalid'), 'error');
            }
        }
    });

    btnScale.addEventListener('click', () => {
        if (mode === 'scale' && scalePoints.length === 0 && pixelsPerMeter === null) {
            setMode('select');
            redraw();
            return;
        }
        if (scalePoints.length > 0 || pixelsPerMeter !== null) pushUndoSnapshot();
        scalePoints = [];
        pixelsPerMeter = null;
        setMode('scale');
        redraw();
    });

    btnMeasure.addEventListener('click', () => {
        setMode(mode === 'measure' ? 'select' : 'measure');
        redraw();
    });

    btnNewCable.addEventListener('click', () => {
        setMode('measure');
        finishActivePath();
    });

    btnConnect.addEventListener('click', () => {
        setMode(mode === 'connect' ? 'select' : 'connect');
        connectState = { devA: null, portA: null, points: [] };
        redraw();
    });

    btnDelete.addEventListener('click', () => {
        if (mode === 'select' && selectedDeviceIds.size > 0) {
            deleteSelectedDevices();
            return;
        }
        setMode(mode === 'delete' ? 'select' : 'delete');
        redraw();
    });

    btnSelect.addEventListener('click', () => {
        setMode('select');
        redraw();
    });

    btnWireway.addEventListener('click', () => {
        setMode(mode === 'wireway' ? 'select' : 'wireway');
        redraw();
    });

    btnWall.addEventListener('click', () => {
        setMode(mode === 'wall' ? 'select' : 'wall');
        redraw();
    });

    btnNewWireway.addEventListener('click', () => {
        setMode('wireway');
        finishActivePath();
    });

    function deleteSelectedDevices() {
        if (selectedDeviceIds.size === 0) return;
        pushUndoSnapshot();
        const idsToDelete = [...selectedDeviceIds];
        idsToDelete.forEach(devId => removeDeviceAndLinks(devId));
        selectedDeviceIds.clear();
        redraw();
        autoSave();
    }

    // Globális Undo
    btnUndo.addEventListener('click', () => {
        if (actionHistory.length === 0) return;
        redoHistory.push(captureStateSnapshot());
        const prevState = actionHistory.pop();
        restoreStateSnapshot(prevState);
        redraw();
        autoSave();
    });

    // Globális Redo
    function performRedo() {
        if (redoHistory.length === 0) return;
        actionHistory.push(captureStateSnapshot());
        const nextState = redoHistory.pop();
        restoreStateSnapshot(nextState);
        redraw();
        autoSave();
    }

    btnRedo.addEventListener('click', performRedo);

    btnClear.addEventListener('click', async () => {
        closeFileDropdown();
        if (await showConfirm(t('confirmClear'))) {
            pushUndoSnapshot();
            scalePoints = [];
            cables = [{ type: selectCableType.value || 'cat6', points: [] }];
            devices = [];
            wireways = [{ points: [] }];
            walls = [];
            wallStartPt = null;
            activeCableIndex = 0;
            activeWirewayIndex = 0;
            pixelsPerMeter = null;
            gridOffsetX = 0;
            gridOffsetY = 0;
            selectedDeviceIds.clear();
            updateContextualUI();
            redraw();
            autoSave();
            showToast(t('toastCleared'), 'info');
        }
    });

    btnExportPlan.addEventListener('click', () => {
        closeFileDropdown();
        if (!img.src) return;
        const data = {
            scalePoints, cables, devices, wireways, walls, pixelsPerMeter,
            zoom, cameraX, cameraY, gridOffsetX, gridOffsetY,
            bomSlackPct, bomDropMeters, layers, showCableLabels, showWifiCoverage
        };
        data.imgSrc = img.src;
        const jsonStr = JSON.stringify(data);
        const blob = new Blob([jsonStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "workspace.plan";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(t('toastSavedPlan'), 'success');
    });

    function buildCableLabelList() {
        ensureCableCodes();
        const layout = computeDeviceLayout();
        const list = [];
        cables.forEach(c => {
            const isSmart = ('fromDev' in c);
            let pts = c.points;
            if (isSmart) {
                const p1 = layout.drawPosById.get(c.fromDev);
                const p2 = layout.drawPosById.get(c.toDev);
                if (!p1 || !p2) return;
                pts = [p1, ...c.points, p2];
            }
            if (!pts || pts.length < 2) return;
            let lenM = 0;
            if (pixelsPerMeter) {
                for (let i = 1; i < pts.length; i++) {
                    lenM += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y) / pixelsPerMeter;
                }
            }
            const typeName = Object.hasOwn(CABLE_TYPES, c.type) ? CABLE_TYPES[c.type].name : (c.type || 'Default');
            let routeLabel = 'Manual run';
            if (isSmart) {
                const dA = devices.find(d => d.id === c.fromDev);
                const dB = devices.find(d => d.id === c.toDev);
                const nA = dA ? (dA.name || deviceShortnames[dA.type]) : '?';
                const nB = dB ? (dB.name || deviceShortnames[dB.type]) : '?';
                routeLabel = `${nA}:P${c.fromPort || '?'} -> ${nB}:P${c.toPort || '?'}`;
            }
            list.push({
                code: c.code || 'C-000',
                typeName,
                lengthLabel: pixelsPerMeter ? `${lenM.toFixed(1)} m` : '-',
                routeLabel
            });
        });
        return list;
    }

    btnExport.addEventListener('click', () => {
        closeFileDropdown();
        if (!img.src) return;
        const prevMode = mode;
        mode = 'export';
        redraw();

        try {
            const { jsPDF } = window.jspdf;
            const imgData = canvas.toDataURL('image/jpeg', 0.94);
            ENGINE.generateClientPdfReport(jsPDF, {
                canvasDataUrl: imgData,
                canvasW: canvasCssW || canvas.width,
                canvasH: canvasCssH || canvas.height,
                bom: computeBomData(),
                poeRows: computePoeSummaryRows(),
                cableList: buildCableLabelList(),
                pixelsPerMeter,
                bomSlackPct,
                bomDropMeters,
                theme
            });
            showToast(t('toastExportPdf'), 'success');
        } catch (e) {
            console.error("PDF export failed, falling back to PNG", e);
            const link = document.createElement('a');
            link.download = 'floorplan_measured.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }

        mode = prevMode;
        redraw();
    });

    document.getElementById('btn-wipe-storage').addEventListener('click', async () => {
        closeFileDropdown();
        if (!(await showConfirm(t('confirmWipeStorage')))) return;
        if (autoSaveTimer !== null) {
            clearTimeout(autoSaveTimer);
            autoSaveTimer = null;
        }
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(STORAGE_IMG_KEY);
        } catch (err) { console.warn(err); }
        img = new Image();
        scalePoints = [];
        cables = [{ type: selectCableType.value || 'cat6', points: [] }];
        devices = [];
        wireways = [{ points: [] }];
        walls = [];
        wallStartPt = null;
        actionHistory = [];
        redoHistory = [];
        activeCableIndex = 0;
        activeWirewayIndex = 0;
        pixelsPerMeter = null;
        gridOffsetX = 0;
        gridOffsetY = 0;
        pendingPlanData = null;
        currentPdfBuffer = null;
        pdfNumPages = 0;
        pdfCurrentPage = 1;
        updatePdfPageUI();
        setWorkspaceEnabled(false);
        setMode('none');
        updateUndoButton();
        document.getElementById('upload').value = '';
        redraw();
        showToast(t('toastWiped'), 'info');
    });

    document.getElementById('btn-autosave').addEventListener('click', (e) => {
        autoSaveEnabled = !autoSaveEnabled;
        e.currentTarget.classList.toggle('active', autoSaveEnabled);
        e.currentTarget.setAttribute('aria-checked', autoSaveEnabled ? 'true' : 'false');
        if (!autoSaveEnabled) {
            if (autoSaveTimer !== null) {
                clearTimeout(autoSaveTimer);
                autoSaveTimer = null;
            }
        } else if (img.src) {
            saveFloorplanImage();
            autoSave();
        }
    });

    btnToggleLabels.addEventListener('click', () => {
        layers.labels = !layers.labels;
        syncLayerCheckboxes();
        redraw();
        autoSave();
    });

    btnToggleWifi.addEventListener('click', () => {
        layers.wifi = !layers.wifi;
        syncLayerCheckboxes();
        redraw();
        autoSave();
    });

    document.querySelectorAll('.layer-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.layer;
            if (Object.hasOwn(layers, key)) {
                layers[key] = !layers[key];
                syncLayerCheckboxes();
                redraw();
                autoSave();
            }
        });
    });

    // --- BOM & CSV EXPORT + INFO MODAL ---
    const bomOverlay = document.getElementById('bom-modal-overlay');
    const bomSlackInput = document.getElementById('bom-slack-pct');
    const bomDropInput = document.getElementById('bom-drop-m');
    const bomContent = document.getElementById('bom-content');
    const bomUncalibratedNote = document.getElementById('bom-uncalibrated-note');
    const infoOverlay = document.getElementById('info-modal-overlay');
    let lastFocusedBeforeBom = null;
    let lastFocusedBeforeInfo = null;

    function escapeCsvCell(val) {
        let s = String(val ?? '');
        if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
        if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
        return s;
    }

    function downloadCsv(filename, rows) {
        const csv = '\uFEFF' + rows.map(r => r.map(escapeCsvCell).join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(t('toastExportCsv'), 'success');
    }

    function computeBomData() {
        const layout = computeDeviceLayout();
        const cableStats = Object.create(null);
        const slackMult = 1 + (bomSlackPct / 100);
        const dropPerRun = 2 * bomDropMeters;

        cables.forEach(c => {
            let pts = c.points;
            if ('fromDev' in c) {
                const p1 = layout.drawPosById.get(c.fromDev);
                const p2 = layout.drawPosById.get(c.toDev);
                if (!p1 || !p2) return;
                pts = [p1, ...c.points, p2];
            }
            if (!pts || pts.length < 2) return;
            const cType = c.type || 'default';
            if (!Object.hasOwn(cableStats, cType)) {
                const typeName = Object.hasOwn(CABLE_TYPES, cType) ? CABLE_TYPES[cType].name : cType;
                cableStats[cType] = { name: typeName, runs: 0, netM: 0, totalM: 0, cost: 0 };
            }
            cableStats[cType].runs++;
            if (pixelsPerMeter) {
                let len = 0;
                for (let i = 1; i < pts.length; i++) {
                    len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y) / pixelsPerMeter;
                }
                const tot = (len + dropPerRun) * slackMult;
                const unitP = Object.hasOwn(cablePrices, cType) ? cablePrices[cType] : 0.6;
                cableStats[cType].netM += len;
                cableStats[cType].totalM += tot;
                cableStats[cType].cost += tot * unitP;
            }
        });

        const devStats = Object.create(null);
        const portRows = [];
        devices.forEach(d => {
            if (d.type === 'note') return;
            if (!Object.hasOwn(devStats, d.type)) devStats[d.type] = { title: getDeviceTitle(d.type), count: 0, cost: 0, names: [] };
            devStats[d.type].count++;
            devStats[d.type].cost += Number(d.unitPrice) || 0;
            devStats[d.type].names.push(d.name || deviceShortnames[d.type] || d.type.toUpperCase());

            if (d.ports && typeof d.ports === 'object') {
                const devLabel = d.name || getDeviceTitle(d.type);
                Object.keys(d.ports)
                    .map(Number)
                    .filter(Number.isFinite)
                    .sort((a, b) => a - b)
                    .forEach(pNum => {
                        const cfg = d.ports[pNum];
                        if (!cfg) return;
                        portRows.push({
                            device: devLabel,
                            port: pNum,
                            label: cfg.label || '',
                            vlan: cfg.vlan || '',
                            mode: cfg.mode || 'access',
                            conn: cfg.conn || '',
                            notes: cfg.notes || ''
                        });
                    });
            }
        });

        return { cableStats, devStats, portRows };
    }

    function buildDomTable(headers, rows, totalRow) {
        const table = document.createElement('table');
        table.className = 'bom-table';
        const thead = document.createElement('thead');
        const trH = document.createElement('tr');
        headers.forEach(h => {
            const th = document.createElement('th');
            th.textContent = h;
            trH.appendChild(th);
        });
        thead.appendChild(trH);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        rows.forEach(r => {
            const tr = document.createElement('tr');
            r.forEach(cell => {
                const td = document.createElement('td');
                td.textContent = cell;
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        if (totalRow) {
            const trT = document.createElement('tr');
            trT.className = 'bom-total-row';
            totalRow.forEach(cell => {
                const td = document.createElement('td');
                td.textContent = cell;
                trT.appendChild(td);
            });
            tbody.appendChild(trT);
        }
        table.appendChild(tbody);
        return table;
    }

    function renderBomModal() {
        bomSlackInput.value = bomSlackPct;
        bomDropInput.value = bomDropMeters;
        bomUncalibratedNote.classList.toggle('hidden', !!pixelsPerMeter);
        bomContent.replaceChildren();

        const { cableStats, devStats, portRows } = computeBomData();

        // 1. Cables section
        const h1 = document.createElement('h4');
        h1.className = 'bom-section-title';
        h1.textContent = t('bomSecCables');
        bomContent.appendChild(h1);
        const cKeys = Object.keys(cableStats);
        if (cKeys.length === 0) {
            const p = document.createElement('p');
            p.className = 'bom-empty';
            p.textContent = t('bomEmpty');
            bomContent.appendChild(p);
        } else {
            const hasOver90 = pixelsPerMeter && cables.some(c => {
                if (!COPPER_CABLE_TYPES.has(c.type)) return false;
                const pts = getCablePoints(c) || c.points;
                if (!pts || pts.length < 2) return false;
                let len = 0;
                for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y) / pixelsPerMeter;
                return len > 90;
            });
            if (hasOver90) {
                const warn = document.createElement('p');
                warn.className = 'bom-status-overload';
                warn.textContent = t('copperLimitWarn');
                bomContent.appendChild(warn);
            }
            let sumRuns = 0, sumNet = 0, sumTot = 0, sumCost = 0;
            const cRows = cKeys.map(k => {
                const st = cableStats[k];
                sumRuns += st.runs; sumNet += st.netM; sumTot += st.totalM; sumCost += st.cost;
                return [st.name, String(st.runs), pixelsPerMeter ? st.netM.toFixed(2) : '-', pixelsPerMeter ? st.totalM.toFixed(2) : '-', pixelsPerMeter ? `$${st.cost.toFixed(2)}` : '-'];
            });
            const totRow = [t('bomGrandTotal'), String(sumRuns), pixelsPerMeter ? sumNet.toFixed(2) : '-', pixelsPerMeter ? sumTot.toFixed(2) : '-', pixelsPerMeter ? `$${sumCost.toFixed(2)}` : '-'];
            bomContent.appendChild(buildDomTable([t('bomColType'), t('bomColRuns'), t('bomColNet'), t('bomColTotal'), t('bomColCost')], cRows, totRow));
        }

        // 2. Devices section
        const h2 = document.createElement('h4');
        h2.className = 'bom-section-title';
        h2.textContent = t('bomSecDevices');
        bomContent.appendChild(h2);
        const dKeys = Object.keys(devStats);
        if (dKeys.length === 0) {
            const p = document.createElement('p');
            p.className = 'bom-empty';
            p.textContent = t('bomEmpty');
            bomContent.appendChild(p);
        } else {
            let sumDev = 0, sumDevCost = 0;
            const dRows = dKeys.map(k => {
                sumDev += devStats[k].count;
                sumDevCost += devStats[k].cost;
                return [devStats[k].title, String(devStats[k].count), `$${devStats[k].cost.toFixed(2)}`, devStats[k].names.join(', ')];
            });
            bomContent.appendChild(buildDomTable([t('bomColType'), t('bomColCount'), t('bomColCost'), t('bomColNames')], dRows, [t('bomGrandTotal'), String(sumDev), `$${sumDevCost.toFixed(2)}`, '']));
        }

        // 3. PoE Budget section
        const poeRows = computePoeSummaryRows();
        if (poeRows.length > 0) {
            const hPoe = document.createElement('h4');
            hPoe.className = 'bom-section-title';
            hPoe.textContent = t('bomSecPoe');
            bomContent.appendChild(hPoe);
            const pTable = buildDomTable(
                [t('bomColSource'), t('bomColUsed'), t('bomColBudget'), t('bomColStatus')],
                poeRows.map(p => [p.name, `${p.usedW} W`, `${p.budgetW} W`, p.overloaded ? 'OVERLOAD' : 'OK']),
                null
            );
            pTable.querySelectorAll('tbody tr').forEach((tr, idx) => {
                const statusTd = tr.lastElementChild;
                if (statusTd) statusTd.className = poeRows[idx].overloaded ? 'bom-status-overload' : 'bom-status-ok';
            });
            bomContent.appendChild(pTable);
        }

        // 3. Port schedule section
        const h3 = document.createElement('h4');
        h3.className = 'bom-section-title';
        h3.textContent = t('bomSecPorts');
        bomContent.appendChild(h3);
        if (portRows.length === 0) {
            const p = document.createElement('p');
            p.className = 'bom-empty';
            p.textContent = t('bomEmpty');
            bomContent.appendChild(p);
        } else {
            const pRows = portRows.map(r => [r.device, String(r.port), r.label, String(r.vlan), r.mode, r.conn, r.notes]);
            bomContent.appendChild(buildDomTable([t('bomColDevice'), t('bomColPort'), t('bomColLabel'), t('bomColVlan'), t('bomColMode'), t('bomColConn'), t('bomColNotes')], pRows, null));
        }
    }

    function openBomModal() {
        closeFileDropdown();
        lastFocusedBeforeBom = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        renderBomModal();
        bomOverlay.classList.add('open');
        bomSlackInput.focus();
    }

    function closeBomModal() {
        bomOverlay.classList.remove('open');
        if (lastFocusedBeforeBom && typeof lastFocusedBeforeBom.focus === 'function') lastFocusedBeforeBom.focus();
        lastFocusedBeforeBom = null;
    }

    function openInfoModal() {
        closeFileDropdown();
        lastFocusedBeforeInfo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        infoOverlay.classList.add('open');
        document.getElementById('info-btn-close').focus();
    }

    function closeInfoModal() {
        infoOverlay.classList.remove('open');
        if (lastFocusedBeforeInfo && typeof lastFocusedBeforeInfo.focus === 'function') lastFocusedBeforeInfo.focus();
        lastFocusedBeforeInfo = null;
    }

    btnBomModal.addEventListener('click', openBomModal);
    document.getElementById('bom-modal-close').addEventListener('click', closeBomModal);
    document.getElementById('bom-btn-close').addEventListener('click', closeBomModal);
    bomOverlay.addEventListener('click', e => { if (e.target === bomOverlay) closeBomModal(); });

    const onBomParamsChange = () => {
        bomSlackPct = Math.max(0, Math.min(100, parseFloat(bomSlackInput.value) || 0));
        bomDropMeters = Math.max(0, Math.min(50, parseFloat(bomDropInput.value) || 0));
        renderBomModal();
        scheduleAutoSave();
    };
    bomSlackInput.addEventListener('input', onBomParamsChange);
    bomDropInput.addEventListener('input', onBomParamsChange);

    document.getElementById('btn-export-bom-csv').addEventListener('click', () => {
        const { cableStats, devStats } = computeBomData();
        const rows = [
            ['Section', 'Type', 'Count / Runs', 'Net (m)', `Total (+${bomDropMeters}m/end, +${bomSlackPct}% slack)`, 'Details']
        ];
        Object.keys(cableStats).forEach(k => {
            const st = cableStats[k];
            const name = Object.hasOwn(CABLE_TYPES, k) ? CABLE_TYPES[k].name : k;
            rows.push(['Cable', name, st.runs, pixelsPerMeter ? st.netM.toFixed(2) : '', pixelsPerMeter ? st.totalM.toFixed(2) : '', '']);
        });
        Object.keys(devStats).forEach(k => {
            rows.push(['Device', getDeviceTitle(k), devStats[k].count, '', '', devStats[k].names.join('; ')]);
        });
        downloadCsv('network_bom.csv', rows);
    });

    document.getElementById('btn-export-ports-csv').addEventListener('click', () => {
        const { portRows } = computeBomData();
        const rows = [['Device', 'Port', 'Label', 'VLAN', 'Mode', 'Connected To', 'Notes']];
        portRows.forEach(r => rows.push([r.device, r.port, r.label, r.vlan, r.mode, r.conn, r.notes]));
        downloadCsv('port_schedule.csv', rows);
    });

    document.getElementById('btn-export-labels-pdf').addEventListener('click', () => {
        const list = buildCableLabelList();
        if (list.length === 0) return;
        try {
            const { jsPDF } = window.jspdf;
            ENGINE.generateCableLabelsPdf(jsPDF, list);
            showToast(t('toastExportLabels'), 'success');
        } catch (err) {
            console.error('Label PDF export failed:', err);
        }
    });

    const shortcutsOverlay = document.getElementById('shortcuts-modal-overlay');
    const shortcutsList = document.getElementById('shortcuts-list');
    let lastFocusedBeforeShortcuts = null;

    function renderShortcutsModal() {
        const items = lang === 'hu'
            ? [
                ['V / D', 'Kijelölés, mozgatás, rack/kamera méretezés'],
                ['S', 'Méretarány kalibrálás'],
                ['M / N', 'Kábel rajzolása / Új kábel'],
                ['W / Q', 'Nyomvonal rajzolása / Új nyomvonal'],
                ['L', 'RF / takarófal rajzolása'],
                ['C', 'Port-port összekötés (Connect)'],
                ['E / Del', 'Törlés mód / Kijelölt elemek törlése'],
                ['Shift (rajzolás)', '90° / 45° Ortho szög-rögzítés'],
                ['Enter / Dupla klikk', 'Aktív kábel vagy nyomvonal lezárása'],
                ['Space + húzás', 'Vászon mozgatása (Pan)'],
                ['Ctrl + D', 'Kijelölt eszközök duplikálása'],
                ['Nyilak / Shift+Nyíl', 'Finommozgatás (2px / 10px)'],
                ['Ctrl + Z / Y', 'Visszavonás / Újra'],
                ['O / ?', 'Fájl megnyitása / Gyorsbillentyűk']
              ]
            : [
                ['V / D', 'Select, move, resize rack, rotate camera'],
                ['S', 'Calibrate scale'],
                ['M / N', 'Draw cables / Start new cable'],
                ['W / Q', 'Draw wire-way / Start new wire-way'],
                ['L', 'Draw RF / occlusion wall'],
                ['C', 'Connect device ports'],
                ['E / Del', 'Delete tool / Delete selected'],
                ['Shift (drawing)', '90° / 45° Ortho angle snap'],
                ['Enter / Dbl-click', 'Finish active cable or wire-way'],
                ['Space + Drag', 'Pan canvas'],
                ['Ctrl + D', 'Duplicate selected devices'],
                ['Arrows / Shift+Arr', 'Nudge selected (2px / 10px)'],
                ['Ctrl + Z / Y', 'Undo / Redo'],
                ['O / ?', 'Open file / Shortcuts help']
              ];
        const grid = document.createElement('div');
        grid.className = 'shortcuts-grid';
        items.forEach(([key, desc]) => {
            const row = document.createElement('div');
            row.className = 'shortcut-row';
            const d = document.createElement('span');
            d.textContent = desc;
            const k = document.createElement('kbd');
            k.className = 'shortcut-kbd';
            k.textContent = key;
            row.append(d, k);
            grid.appendChild(row);
        });
        shortcutsList.replaceChildren(grid);
    }

    function openShortcutsModal() {
        closeFileDropdown();
        lastFocusedBeforeShortcuts = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        renderShortcutsModal();
        shortcutsOverlay.classList.add('open');
        document.getElementById('shortcuts-btn-close').focus();
    }

    function closeShortcutsModal() {
        shortcutsOverlay.classList.remove('open');
        if (lastFocusedBeforeShortcuts && typeof lastFocusedBeforeShortcuts.focus === 'function') lastFocusedBeforeShortcuts.focus();
        lastFocusedBeforeShortcuts = null;
    }

    const GITHUB_REPO_URL = 'https://github.com/kicsirigo/network-floorplan-measurer';
    const reqDevOverlay = document.getElementById('request-device-overlay');
    const reqDevType = document.getElementById('req-dev-type');
    const reqDevName = document.getElementById('req-dev-name');
    const reqDevCountry = document.getElementById('req-dev-country');
    const reqDevEnv = document.getElementById('req-dev-env');
    const reqDevUrl = document.getElementById('req-dev-url');
    let lastFocusedBeforeReqDev = null;

    function buildDeviceRequestIssueUrl({ type, name, country, env, specUrl }) {
        const title = `[Device Request] ${name} (${type.toUpperCase()})`;
        const lines = [
            '### Requested Device',
            `- **Device Name / Model:** ${name}`,
            `- **Category:** ${type}`,
            `- **Country / Region:** ${country || 'Not specified'}`,
            `- **Environment:** ${env || 'Home / SMB'}`,
            `- **Official Spec / Source URL:** ${specUrl || 'N/A'}`,
            '',
            '_Submitted from Measurer App_'
        ];
        const params = new URLSearchParams({
            title,
            labels: 'device-request',
            body: lines.join('\n')
        });
        return `${GITHUB_REPO_URL}/issues/new?${params.toString()}`;
    }

    function openRequestDeviceModal() {
        lastFocusedBeforeReqDev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        if (switchModalDevice && switchModalDevice.type && switchModalDevice.type !== 'note') {
            reqDevType.value = switchModalDevice.type;
        }
        reqDevName.value = (switchModalDevice && switchModalDevice.name && !switchModalDevice.presetId) ? switchModalDevice.name : '';
        reqDevCountry.value = lang === 'hu' ? 'Hungary' : '';
        reqDevUrl.value = '';
        reqDevOverlay.classList.add('open');
        reqDevName.focus();
    }

    function closeRequestDeviceModal() {
        reqDevOverlay.classList.remove('open');
        if (lastFocusedBeforeReqDev && typeof lastFocusedBeforeReqDev.focus === 'function') lastFocusedBeforeReqDev.focus();
        lastFocusedBeforeReqDev = null;
    }

    document.getElementById('btn-request-device').addEventListener('click', openRequestDeviceModal);
    document.getElementById('req-dev-close').addEventListener('click', closeRequestDeviceModal);
    document.getElementById('req-dev-cancel').addEventListener('click', closeRequestDeviceModal);
    reqDevOverlay.addEventListener('click', e => { if (e.target === reqDevOverlay) closeRequestDeviceModal(); });
    document.getElementById('req-dev-submit').addEventListener('click', () => {
        const name = reqDevName.value.trim();
        if (!name) {
            showToast(t('reqDevNameRequired'), 'error');
            reqDevName.focus();
            return;
        }
        const rawUrl = reqDevUrl.value.trim();
        const specUrl = isSafeHttpsUrl(rawUrl) ? rawUrl : '';
        const issueUrl = buildDeviceRequestIssueUrl({
            type: reqDevType.value,
            name,
            country: reqDevCountry.value.trim(),
            env: reqDevEnv.value,
            specUrl
        });
        window.open(issueUrl, '_blank', 'noopener,noreferrer');
        closeRequestDeviceModal();
        showToast(t('reqDevOpened'), 'success');
    });

    btnShortcutsModal.addEventListener('click', openShortcutsModal);
    document.getElementById('shortcuts-modal-close').addEventListener('click', closeShortcutsModal);
    document.getElementById('shortcuts-btn-close').addEventListener('click', closeShortcutsModal);
    shortcutsOverlay.addEventListener('click', e => { if (e.target === shortcutsOverlay) closeShortcutsModal(); });

    btnInfoModal.addEventListener('click', openInfoModal);
    document.getElementById('info-modal-close').addEventListener('click', closeInfoModal);
    document.getElementById('info-btn-close').addEventListener('click', closeInfoModal);
    infoOverlay.addEventListener('click', e => { if (e.target === infoOverlay) closeInfoModal(); });

    btnLayers.addEventListener('click', e => {
        e.stopPropagation();
        const isOpen = layersDropdown.classList.toggle('open');
        btnLayers.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    btnGrid.addEventListener('click', () => {
        snapToGrid = !snapToGrid;
        btnGrid.classList.toggle('active', snapToGrid);
        btnGrid.setAttribute('aria-pressed', snapToGrid ? 'true' : 'false');
        redraw();
    });

    document.getElementById('btn-zoom-in').addEventListener('click', () => {
        if (!img.src) return;
        zoom = Math.min(zoom * 1.2, 15);
        redraw();
        autoSave();
    });

    document.getElementById('btn-zoom-out').addEventListener('click', () => {
        if (!img.src) return;
        zoom = Math.max(zoom * 0.8, 0.05);
        redraw();
        autoSave();
    });

    document.getElementById('btn-zoom-reset').addEventListener('click', () => {
        if (!img.src) return;
        zoom = Math.min(canvasCssW / img.width, canvasCssH / img.height) * 0.95;
        cameraX = (canvasCssW - img.width * zoom) / 2;
        cameraY = (canvasCssH - img.height * zoom) / 2;
        redraw();
        autoSave();
    });

    function getPolylineMidpoint(pts) {
        if (!pts || pts.length < 2) return null;
        let total = 0;
        const segs = [];
        for (let i = 1; i < pts.length; i++) {
            const len = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
            segs.push(len);
            total += len;
        }
        if (total <= 0) return pts[0];
        let half = total / 2;
        for (let i = 0; i < segs.length; i++) {
            if (half <= segs[i]) {
                const t = segs[i] > 0 ? half / segs[i] : 0;
                return {
                    x: pts[i].x + (pts[i + 1].x - pts[i].x) * t,
                    y: pts[i].y + (pts[i + 1].y - pts[i].y) * t
                };
            }
            half -= segs[i];
        }
        return pts[pts.length - 1];
    }

    function drawLengthBadge(x, y, text, borderColor) {
        ctx.save();
        ctx.font = `bold ${10 / zoom}px 'Segoe UI', sans-serif`;
        const padX = 5 / zoom, h = 15 / zoom;
        const w = ctx.measureText(text).width + padX * 2;
        ctx.fillStyle = theme === 'light' ? 'rgba(239, 241, 245, 0.92)' : 'rgba(30, 32, 48, 0.92)';
        ctx.strokeStyle = borderColor || (theme === 'light' ? '#bcc0cc' : '#494d64');
        ctx.lineWidth = 1.2 / zoom;
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - h / 2, w, h, 4 / zoom);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = theme === 'light' ? '#4c4f69' : '#cad3f5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y + 0.5 / zoom);
        ctx.restore();
    }

    // --- RAJZOLÓ MOTOR ---
    function redraw() {
        if (!canvas) return;
        if (redrawRafId !== null) {
            cancelAnimationFrame(redrawRafId);
            redrawRafId = null;
        }
        ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);
        ctx.clearRect(0, 0, canvasCssW, canvasCssH);
        
        ctx.fillStyle = cachedCanvasBg;
        ctx.fillRect(0, 0, canvasCssW, canvasCssH);

        const isExport = (mode === 'export');
        const layout = computeDeviceLayout();

        // Kamera transzformáció megnyitása (alaprajz + térbeli objektumok)
        ctx.save();
        ctx.translate(cameraX, cameraY);
        ctx.scale(zoom, zoom);

        if (img.src) {
            if (theme === 'dark' && layers.darkFloorplan) {
                ctx.save();
                ctx.filter = 'invert(0.88) hue-rotate(180deg) brightness(0.95) contrast(1.05)';
                ctx.drawImage(img, 0, 0);
                ctx.restore();
            } else {
                ctx.drawImage(img, 0, 0);
            }
        }

        if (snapToGrid && !isExport && img.src) {
            ctx.save();
            ctx.strokeStyle = 'rgba(120, 120, 120, 0.4)';
            ctx.lineWidth = 1 / zoom;
            const gridSize = 20;
            const dx = ((gridOffsetX % gridSize) + gridSize) % gridSize;
            const dy = ((gridOffsetY % gridSize) + gridSize) % gridSize;
            const viewLeft = Math.max(0, -cameraX / zoom);
            const viewRight = Math.min(img.width, (canvasCssW - cameraX) / zoom);
            const viewTop = Math.max(0, -cameraY / zoom);
            const viewBottom = Math.min(img.height, (canvasCssH - cameraY) / zoom);
            if (viewLeft <= viewRight && viewTop <= viewBottom) {
                const startX = dx + Math.max(0, Math.floor((viewLeft - dx) / gridSize)) * gridSize;
                const startY = dy + Math.max(0, Math.floor((viewTop - dy) / gridSize)) * gridSize;
                ctx.beginPath();
                for (let x = startX; x <= viewRight; x += gridSize) { ctx.moveTo(x, viewTop); ctx.lineTo(x, viewBottom); }
                for (let y = startY; y <= viewBottom; y += gridSize) { ctx.moveTo(viewLeft, y); ctx.lineTo(viewRight, y); }
                ctx.stroke();
            }
            ctx.restore();
        }

        // Méretarány vonalak rajzolása
        if (scalePoints.length > 0) {
            ctx.strokeStyle = '#1e66f5'; ctx.lineWidth = 4 / zoom; ctx.fillStyle = 'white';
            if (scalePoints.length === 2) { ctx.beginPath(); ctx.moveTo(scalePoints[0].x, scalePoints[0].y); ctx.lineTo(scalePoints[1].x, scalePoints[1].y); ctx.stroke(); }
            scalePoints.forEach((p, i) => { ctx.globalAlpha = draggedPoint && hasDragged && draggedPoint.type === 'scale' && draggedPoint.index === i && !isExport ? 0.4 : 1.0; ctx.beginPath(); ctx.arc(p.x, p.y, 8 / zoom, 0, 2*Math.PI); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1.0; });
        }

        let totalMeters = 0, activeLen = 0;
        const typeLengths = pixelsPerMeter ? Object.create(null) : null;

        if (showLayers) {
            ensureCableCodes();

            // 1. Fal-alapú Wi-Fi RF hőtérkép (cached offscreen canvas)
            if (layers.wifi && pixelsPerMeter && img.width > 0 && img.height > 0) {
                const aps = [];
                devices.forEach((d, i) => {
                    if (d.type === 'ap') {
                        const pos = layout.drawPosByIndex[i];
                        aps.push({ x: pos.x, y: pos.y, wifiRadius: d.wifiRadius || 12 });
                    }
                });
                if (aps.length > 0) {
                    if (walls.length === 0) {
                        // Direct native HiDPI vector gradients — infinite crispness at any zoom
                        ctx.save();
                        aps.forEach(ap => {
                            const rPx = Math.max(1, ap.wifiRadius || 12) * 1.45 * pixelsPerMeter;
                            const grad = ctx.createRadialGradient(ap.x, ap.y, 0, ap.x, ap.y, rPx);
                            grad.addColorStop(0.00, 'rgba(46, 204, 113, 0.44)');
                            grad.addColorStop(0.32, 'rgba(130, 214, 96, 0.38)');
                            grad.addColorStop(0.58, 'rgba(245, 178, 68, 0.30)');
                            grad.addColorStop(0.80, 'rgba(237, 115, 96, 0.16)');
                            grad.addColorStop(1.00, 'rgba(237, 95, 100, 0.00)');
                            ctx.fillStyle = grad;
                            ctx.beginPath();
                            ctx.arc(ap.x, ap.y, rPx, 0, 2 * Math.PI);
                            ctx.fill();
                        });
                        ctx.restore();
                    } else {
                        const hmKey = `${img.width}x${img.height}|${pixelsPerMeter.toFixed(3)}|${aps.map(a => `${a.x.toFixed(1)},${a.y.toFixed(1)},${a.wifiRadius}`).join(';')}|${walls.map(w => `${w.x1.toFixed(1)},${w.y1.toFixed(1)},${w.x2.toFixed(1)},${w.y2.toFixed(1)},${w.material}`).join(';')}`;
                        if (heatmapCache.key !== hmKey) {
                            heatmapCache.key = hmKey;
                            heatmapCache.result = ENGINE.renderWifiHeatmapCanvas(img.width, img.height, aps, walls, pixelsPerMeter);
                        }
                        if (heatmapCache.result && heatmapCache.result.canvas) {
                            const hm = heatmapCache.result;
                            ctx.save();
                            ctx.imageSmoothingEnabled = true;
                            ctx.imageSmoothingQuality = 'high';
                            ctx.drawImage(hm.canvas, hm.x, hm.y, hm.w, hm.h);
                            ctx.restore();
                        }
                    }
                }
            }

            // 2. IP Kamera FOV / DORI látószög-kúpok fal-kitakarással
            if (layers.cctv && pixelsPerMeter) {
                devices.forEach((d, i) => {
                    if (d.type !== 'camera') return;
                    const pos = layout.drawPosByIndex[i];
                    const rangeM = d.fovRangeM || 20;
                    const rangePx = rangeM * pixelsPerMeter;
                    const rot = d.fovRotation ?? 0;
                    const angle = d.fovAngle ?? 90;
                    const poly = ENGINE.computeCameraFovPolygon(pos.x, pos.y, rot, angle, rangePx, walls);
                    if (poly.length < 3) return;
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(poly[0].x, poly[0].y);
                    for (let k = 1; k < poly.length; k++) ctx.lineTo(poly[k].x, poly[k].y);
                    ctx.closePath();
                    ctx.fillStyle = 'rgba(230, 69, 83, 0.14)';
                    ctx.fill();
                    ctx.strokeStyle = 'rgba(230, 69, 83, 0.55)';
                    ctx.lineWidth = 1.5 / zoom;
                    ctx.stroke();

                    // DORI zone arcs clipped inside the FOV polygon
                    ctx.clip();
                    ctx.setLineDash([4 / zoom, 4 / zoom]);
                    ctx.strokeStyle = 'rgba(230, 69, 83, 0.35)';
                    ctx.lineWidth = 1 / zoom;
                    [0.25, 0.5].forEach(frac => {
                        ctx.beginPath();
                        ctx.arc(pos.x, pos.y, rangePx * frac, 0, 2 * Math.PI);
                        ctx.stroke();
                    });
                    ctx.setLineDash([]);
                    ctx.restore();

                    if (mode === 'select' && !isExport) {
                        const h = getCameraRotateHandle(d, pos);
                        if (h) {
                            ctx.save();
                            ctx.strokeStyle = '#e64553';
                            ctx.lineWidth = 1.5 / zoom;
                            ctx.beginPath();
                            ctx.moveTo(pos.x, pos.y);
                            ctx.lineTo(h.x, h.y);
                            ctx.stroke();
                            ctx.fillStyle = '#ffffff';
                            ctx.beginPath();
                            ctx.arc(h.x, h.y, 5 / zoom, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.stroke();
                            ctx.restore();
                        }
                    }
                });
            }

            // 3. RF / Takarófalak
            if (layers.walls && walls.length > 0) {
                walls.forEach(wl => {
                    const mat = Object.hasOwn(ENGINE.WALL_MATERIALS, wl.material) ? ENGINE.WALL_MATERIALS[wl.material] : ENGINE.WALL_MATERIALS.brick;
                    ctx.save();
                    ctx.strokeStyle = mat.color;
                    ctx.lineWidth = mat.width / zoom;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(wl.x1, wl.y1);
                    ctx.lineTo(wl.x2, wl.y2);
                    ctx.stroke();
                    ctx.restore();
                });
            }

            // 4. Nyomvonalak (wireways)
            if (layers.wireways) wireways.forEach((wirewayObj, wIndex) => {
                let points = wirewayObj.points;
                if (points.length === 0) return;

                // 1. Vastag külső szürke vonal
                ctx.strokeStyle = '#7c7f93'; 
                ctx.lineWidth = (wIndex === activeWirewayIndex && mode === 'wireway' ? 10 : 8) / zoom;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);
                for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
                ctx.stroke();

                // 2. Belső fehér szaggatott vonal csatorna kinézethez
                ctx.strokeStyle = '#f4f4f7';
                ctx.lineWidth = 2 / zoom;
                ctx.setLineDash([6, 6]);
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);
                for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
                ctx.stroke();
                ctx.setLineDash([]); // reset line dash

                // Pontok/húzókák kirajzolása wireway vagy select módban
                if ((mode === 'wireway' || mode === 'select') && !isExport) {
                    points.forEach((p, i) => {
                        ctx.globalAlpha = draggedPoint && hasDragged && draggedPoint.type === 'wireway' && draggedPoint.wirewayIndex === wIndex && draggedPoint.index === i && !isExport ? 0.4 : 1.0;
                        ctx.strokeStyle = '#7c7f93';
                        ctx.lineWidth = 2 / zoom;
                        ctx.fillStyle = wIndex === activeWirewayIndex && mode === 'wireway' ? '#a6da95' : 'white';
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, (wIndex === activeWirewayIndex && mode === 'wireway' ? 6 : 4) / zoom, 0, 2*Math.PI);
                        ctx.fill();
                        ctx.stroke();
                        ctx.globalAlpha = 1.0;
                    });
                }
            });

            // Kábelek rajzolása + hossz-számítás egyetlen menetben
            const cableLabelsToDraw = [];
            cables.forEach((cableObj, cIndex) => {
                const isSmart = ('fromDev' in cableObj);
                let cable = cableObj.points;
                if (isSmart) {
                    const p1 = layout.drawPosById.get(cableObj.fromDev);
                    const p2 = layout.drawPosById.get(cableObj.toDev);
                    if (!p1 || !p2) return;
                    cable = [p1, ...cableObj.points, p2];
                }
                if (cable.length === 0) return;

                const isPower = cableObj.type === 'power';
                const layerVisible = isPower ? layers.power : layers.data;
                if (!layerVisible) return;

                let cableLenMeters = 0;
                if (pixelsPerMeter) {
                    const cType = cableObj.type || 'default';
                    if (!Object.hasOwn(typeLengths, cType)) typeLengths[cType] = 0;
                    for (let i = 1; i < cable.length; i++) {
                        const seg = Math.hypot(cable[i].x - cable[i - 1].x, cable[i].y - cable[i - 1].y) / pixelsPerMeter;
                        cableLenMeters += seg;
                        totalMeters += seg;
                        typeLengths[cType] += seg;
                        if (cIndex === activeCableIndex) activeLen += seg;
                    }
                }

                const overCopperLimit = !!(pixelsPerMeter && COPPER_CABLE_TYPES.has(cableObj.type) && cableLenMeters > 90);
                const typeColor = overCopperLimit ? '#c00c33' : (Object.hasOwn(CABLE_TYPES, cableObj.type) ? CABLE_TYPES[cableObj.type].color : '#f5bde6');
                ctx.strokeStyle = typeColor; ctx.lineWidth = (cIndex === activeCableIndex ? 5 : (overCopperLimit ? 4 : 3)) / zoom; ctx.fillStyle = 'white';
                ctx.beginPath(); ctx.moveTo(cable[0].x, cable[0].y);
                for (let i = 1; i < cable.length; i++) ctx.lineTo(cable[i].x, cable[i].y); ctx.stroke();

                if (layers.labels && pixelsPerMeter && cableLenMeters > 0) {
                    const mid = getPolylineMidpoint(cable);
                    const idPrefix = cableObj.code ? `${cableObj.code} · ` : '';
                    const warnSuffix = overCopperLimit ? ' !' : '';
                    if (mid) cableLabelsToDraw.push({ x: mid.x, y: mid.y, text: `${idPrefix}${cableLenMeters.toFixed(1)} m${warnSuffix}`, color: typeColor });
                }
                
                if (!isSmart) {
                    cable.forEach((p, i) => { ctx.globalAlpha = draggedPoint && hasDragged && draggedPoint.type === 'cable' && draggedPoint.cableIndex === cIndex && draggedPoint.index === i && !isExport ? 0.4 : 1.0; ctx.beginPath(); ctx.arc(p.x, p.y, (cIndex === activeCableIndex ? 6 : 4) / zoom, 0, 2*Math.PI); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1.0; });
                } else {
                    cableObj.points.forEach((p, i) => { ctx.globalAlpha = draggedPoint && hasDragged && draggedPoint.type === 'cable' && draggedPoint.cableIndex === cIndex && draggedPoint.index === i && !isExport ? 0.4 : 1.0; ctx.beginPath(); ctx.arc(p.x, p.y, (cIndex === activeCableIndex ? 6 : 4) / zoom, 0, 2*Math.PI); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1.0; });
                }
            });

            cableLabelsToDraw.forEach(lbl => drawLengthBadge(lbl.x, lbl.y, lbl.text, lbl.color));

            // Live rubber-band preview (Measure / Wire-way / Connect) with Shift Ortho snap
            if (!isExport && lastMouseWorldPos) {
                if (mode === 'measure' && cables[activeCableIndex] && cables[activeCableIndex].points.length > 0) {
                    const pts = cables[activeCableIndex].points;
                    const origin = pts[pts.length - 1];
                    const target = applyGridSnap(isShiftPressed ? applyOrthoSnap(origin, lastMouseWorldPos) : lastMouseWorldPos);
                    const cType = cables[activeCableIndex].type || 'cat6';
                    const previewColor = Object.hasOwn(CABLE_TYPES, cType) ? CABLE_TYPES[cType].color : '#a6da95';
                    ctx.save();
                    ctx.strokeStyle = previewColor;
                    ctx.lineWidth = 3 / zoom;
                    ctx.setLineDash([5 / zoom, 5 / zoom]);
                    ctx.beginPath();
                    ctx.moveTo(origin.x, origin.y);
                    ctx.lineTo(target.x, target.y);
                    ctx.stroke();
                    ctx.setLineDash([]);
                    ctx.restore();
                    if (pixelsPerMeter) {
                        const segM = Math.hypot(target.x - origin.x, target.y - origin.y) / pixelsPerMeter;
                        if (segM > 0.05) drawLengthBadge((origin.x + target.x) / 2, (origin.y + target.y) / 2, `${segM.toFixed(1)} m`, previewColor);
                    }
                } else if (mode === 'wireway' && wireways[activeWirewayIndex] && wireways[activeWirewayIndex].points.length > 0) {
                    const pts = wireways[activeWirewayIndex].points;
                    const origin = pts[pts.length - 1];
                    const target = applyGridSnap(isShiftPressed ? applyOrthoSnap(origin, lastMouseWorldPos) : lastMouseWorldPos);
                    ctx.save();
                    ctx.strokeStyle = '#7c7f93';
                    ctx.lineWidth = 6 / zoom;
                    ctx.globalAlpha = 0.55;
                    ctx.setLineDash([6 / zoom, 6 / zoom]);
                    ctx.beginPath();
                    ctx.moveTo(origin.x, origin.y);
                    ctx.lineTo(target.x, target.y);
                    ctx.stroke();
                    ctx.setLineDash([]);
                    ctx.restore();
                } else if (mode === 'wall' && wallStartPt) {
                    const target = applyGridSnap(isShiftPressed ? applyOrthoSnap(wallStartPt, lastMouseWorldPos) : lastMouseWorldPos);
                    const mat = Object.hasOwn(ENGINE.WALL_MATERIALS, selectWallMaterial.value) ? ENGINE.WALL_MATERIALS[selectWallMaterial.value] : ENGINE.WALL_MATERIALS.brick;
                    ctx.save();
                    ctx.strokeStyle = mat.color;
                    ctx.lineWidth = mat.width / zoom;
                    ctx.setLineDash([6 / zoom, 4 / zoom]);
                    ctx.beginPath();
                    ctx.moveTo(wallStartPt.x, wallStartPt.y);
                    ctx.lineTo(target.x, target.y);
                    ctx.stroke();
                    ctx.setLineDash([]);
                    ctx.restore();
                } else if (mode === 'connect' && connectState.devA) {
                    const devAPos = layout.drawPosById.get(connectState.devA);
                    if (devAPos) {
                        const pts = connectState.points || [];
                        const origin = pts.length > 0 ? pts[pts.length - 1] : devAPos;
                        const target = applyGridSnap(isShiftPressed ? applyOrthoSnap(origin, lastMouseWorldPos) : lastMouseWorldPos);
                        ctx.strokeStyle = '#a6da95';
                        ctx.lineWidth = 4 / zoom;
                        ctx.lineCap = 'round';
                        ctx.lineJoin = 'round';
                        ctx.setLineDash([4 / zoom, 4 / zoom]);
                        ctx.beginPath();
                        ctx.moveTo(devAPos.x, devAPos.y);
                        pts.forEach(p => ctx.lineTo(p.x, p.y));
                        ctx.lineTo(target.x, target.y);
                        ctx.stroke();
                        ctx.setLineDash([]);

                        pts.forEach(p => {
                            ctx.strokeStyle = '#a6da95';
                            ctx.fillStyle = 'white';
                            ctx.lineWidth = 2 / zoom;
                            ctx.beginPath();
                            ctx.arc(p.x, p.y, 4 / zoom, 0, 2*Math.PI);
                            ctx.fill();
                            ctx.stroke();
                        });
                    }
                }
            }

            // Eszközök rajzolása
            const drawDevice = (d, i) => {
                const pos = layout.drawPosByIndex[i];
                ctx.save(); ctx.translate(pos.x, pos.y);
                let color = Object.hasOwn(deviceColors, d.type) ? deviceColors[d.type] : '#8aadf4';
                const shortLabel = d.name || (Object.hasOwn(deviceShortnames, d.type) ? deviceShortnames[d.type] : 'DEV');
                const radius = 15 / zoom;

                let isCurrentDragged = draggedPoint && hasDragged && draggedPoint.index === i;
                let draggedType = draggedPoint ? draggedPoint.type : '';
                ctx.globalAlpha = isCurrentDragged && (draggedType === 'device' || draggedType === 'rack-resize') && !isExport ? 0.4 : 1.0;
                
                const stackedRack = layout.stackedRackByIndex[i];

                if (d.type === 'note') {
                    if (!layers.labels) { ctx.restore(); return; }
                    const labelText = d.name || 'Label';
                    ctx.font = `600 ${11 / zoom}px 'Segoe UI', sans-serif`;
                    const padX = 8 / zoom;
                    const nw = Math.max(48 / zoom, ctx.measureText(labelText).width + padX * 2);
                    const nh = 22 / zoom;

                    if (selectedDeviceIds.has(d.id)) {
                        ctx.strokeStyle = 'rgba(23, 89, 219, 0.45)';
                        ctx.lineWidth = 5 / zoom;
                        ctx.beginPath();
                        ctx.roundRect(-nw / 2 - 2 / zoom, -nh / 2 - 2 / zoom, nw + 4 / zoom, nh + 4 / zoom, 6 / zoom);
                        ctx.stroke();
                    }

                    ctx.fillStyle = theme === 'light' ? '#fef3c7' : '#363a4f';
                    ctx.strokeStyle = '#df8e1d';
                    ctx.lineWidth = 1.8 / zoom;
                    ctx.beginPath();
                    ctx.roundRect(-nw / 2, -nh / 2, nw, nh, 5 / zoom);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = theme === 'light' ? '#4c4f69' : '#cad3f5';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(labelText, 0, 0.5 / zoom);
                } else if (d.type === 'rack') {
                    const rw = d.width || 50;
                    const rh = d.height || 110;
                    
                    if (selectedDeviceIds.has(d.id)) {
                        ctx.strokeStyle = 'rgba(30, 102, 245, 0.4)';
                        ctx.lineWidth = 6 / zoom;
                        ctx.beginPath();
                        ctx.roundRect(-rw/2 - 3/zoom, -rh/2 - 3/zoom, rw + 6/zoom, rh + 6/zoom, 4 / zoom);
                        ctx.stroke();
                    }

                    ctx.fillStyle = theme === 'light' ? '#e6e9ef' : '#1e2030';
                    ctx.strokeStyle = '#494d64';
                    ctx.lineWidth = 3 / zoom;
                    ctx.beginPath();
                    ctx.roundRect(-rw/2, -rh/2, rw, rh, 4 / zoom);
                    ctx.fill();
                    ctx.stroke();

                    ctx.strokeStyle = '#bcc0cc';
                    ctx.lineWidth = 1.5 / zoom;
                    ctx.beginPath();
                    ctx.moveTo(-rw/2 + 4/zoom, -rh/2); ctx.lineTo(-rw/2 + 4/zoom, rh/2);
                    ctx.moveTo(rw/2 - 4/zoom, -rh/2); ctx.lineTo(rw/2 - 4/zoom, rh/2);
                    ctx.stroke();

                    ctx.fillStyle = theme === 'light' ? '#4c4f69' : '#cad3f5';
                    ctx.font = `bold ${10 / zoom}px 'Segoe UI', sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'bottom';
                    ctx.fillText(shortLabel, 0, -rh/2 - 2/zoom);

                    if (mode === 'select' && selectedDeviceIds.has(d.id) && !isExport) {
                        ctx.strokeStyle = '#1e66f5';
                        ctx.lineWidth = 1 / zoom;
                        ctx.setLineDash([4 / zoom, 4 / zoom]);
                        ctx.beginPath();
                        ctx.roundRect(-rw/2 - 2/zoom, -rh/2 - 2/zoom, rw + 4/zoom, rh + 4/zoom, 4 / zoom);
                        ctx.stroke();
                        ctx.setLineDash([]);
                    }
                } else if (stackedRack) {
                    const rw = stackedRack.width || 50;
                    const uw = rw - 10;
                    const uh = 14;

                    if (selectedDeviceIds.has(d.id)) {
                        ctx.strokeStyle = 'rgba(30, 102, 245, 0.4)';
                        ctx.lineWidth = 4 / zoom;
                        ctx.beginPath();
                        ctx.roundRect(-uw/2 - 2/zoom, -uh/2 - 2/zoom, uw + 4/zoom, uh + 4/zoom, 2 / zoom);
                        ctx.stroke();
                    }

                    ctx.fillStyle = color;
                    ctx.strokeStyle = theme === 'light' ? '#4c4f69' : '#11111b';
                    ctx.lineWidth = 1.5 / zoom;

                    ctx.beginPath();
                    ctx.roundRect(-uw/2, -uh/2, uw, uh, 2 / zoom);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#bcc0cc';
                    ctx.beginPath();
                    ctx.arc(-uw/2 - 2/zoom, 0, 1/zoom, 0, 2*Math.PI);
                    ctx.arc(uw/2 + 2/zoom, 0, 1/zoom, 0, 2*Math.PI);
                    ctx.fill();

                    ctx.fillStyle = '#11111b';
                    ctx.font = `bold ${9 / zoom}px 'Segoe UI', sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(shortLabel, 0, 0.5 / zoom);
                } else {
                    if (selectedDeviceIds.has(d.id)) {
                        ctx.strokeStyle = 'rgba(30, 102, 245, 0.4)';
                        ctx.lineWidth = 6 / zoom;
                        ctx.beginPath();
                        ctx.arc(0, 0, radius + 3/zoom, 0, 2 * Math.PI);
                        ctx.stroke();
                    }

                    ctx.fillStyle = color;
                    const poeOverload = (d.type === 'switch' || d.type === 'router') && (() => {
                        const b = d.poeBudgetW !== undefined ? d.poeBudgetW : getDefaultPoeBudget(d.type);
                        const u = computeDevicePoeUsage(d.id);
                        return b > 0 ? u > b : u > 0;
                    })();
                    ctx.strokeStyle = poeOverload ? '#c00c33' : (theme === 'light' ? '#ffffff' : '#11111b');
                    ctx.lineWidth = (poeOverload ? 3.5 : 2.5) / zoom;
                    
                    ctx.beginPath();
                    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
                    ctx.fill(); 
                    ctx.stroke();

                    ctx.fillStyle = '#11111b'; 
                    ctx.font = `bold ${11 / zoom}px 'Segoe UI', sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(shortLabel, 0, 0.5 / zoom);
                }

                ctx.restore();
            };

            devices.forEach((d, i) => {
                if (d.type === 'rack') drawDevice(d, i);
            });
            devices.forEach((d, i) => {
                if (d.type !== 'rack') drawDevice(d, i);
            });

            if (mode === 'select' && selectionBox) {
                const x = Math.min(selectionBox.x1, selectionBox.x2);
                const y = Math.min(selectionBox.y1, selectionBox.y2);
                const w = Math.abs(selectionBox.x2 - selectionBox.x1);
                const h = Math.abs(selectionBox.y2 - selectionBox.y1);
                
                ctx.fillStyle = 'rgba(30, 102, 245, 0.15)';
                ctx.strokeStyle = '#1e66f5';
                ctx.lineWidth = 1.5 / zoom;
                ctx.beginPath();
                ctx.rect(x, y, w, h);
                ctx.fill();
                ctx.stroke();
            }
        } else if (pixelsPerMeter) {
            cables.forEach((cableObj, cIndex) => {
                let cable = cableObj.points;
                if ('fromDev' in cableObj) {
                    const p1 = layout.drawPosById.get(cableObj.fromDev);
                    const p2 = layout.drawPosById.get(cableObj.toDev);
                    if (!p1 || !p2) return;
                    cable = [p1, ...cableObj.points, p2];
                }
                const cType = cableObj.type || 'default';
                if (!Object.hasOwn(typeLengths, cType)) typeLengths[cType] = 0;
                for (let i = 1; i < cable.length; i++) {
                    const seg = Math.hypot(cable[i].x - cable[i - 1].x, cable[i].y - cable[i - 1].y) / pixelsPerMeter;
                    totalMeters += seg;
                    typeLengths[cType] += seg;
                    if (cIndex === activeCableIndex) activeLen += seg;
                }
            });
        }

        // Close camera transform
        ctx.restore();

        if (btnZoomReset) {
            btnZoomReset.textContent = `${Math.round(zoom * 100)}%`;
        }

        // Update measurements DOM only when values or language actually change
        if (pixelsPerMeter) {
            const activeKeys = Object.keys(typeLengths).filter(k => typeLengths[k] > 0);
            const measKey = `${lang}|${activeCableIndex}|${activeLen.toFixed(2)}|${totalMeters.toFixed(2)}|${activeKeys.map(k => k + ':' + typeLengths[k].toFixed(2)).join(',')}`;
            if (measKey !== lastMeasurementsKey) {
                lastMeasurementsKey = measKey;
                const makeMetricSpan = (className, labelText, valueText) => {
                    const span = document.createElement('span');
                    span.className = className;
                    span.appendChild(document.createTextNode(labelText + ': '));
                    const b = document.createElement('b');
                    b.textContent = valueText;
                    span.appendChild(b);
                    return span;
                };

                const nodes = [
                    makeMetricSpan('meas-active', t('textActive', activeCableIndex + 1), `${activeLen.toFixed(2)} m`),
                    makeMetricSpan('meas-total', t('textTotal'), `${totalMeters.toFixed(2)} m`)
                ];

                if (activeKeys.length > 0) {
                    const typesWrap = document.createElement('span');
                    typesWrap.className = 'meas-types';
                    typesWrap.appendChild(document.createTextNode('('));
                    activeKeys.forEach((k, idx) => {
                        if (idx > 0) typesWrap.appendChild(document.createTextNode(' | '));
                        const spec = Object.hasOwn(CABLE_TYPES, k) ? CABLE_TYPES[k] : null;
                        const sp = document.createElement('span');
                        sp.style.color = spec ? spec.color : '#f5bde6';
                        sp.textContent = `${spec ? spec.name : k}: ${typeLengths[k].toFixed(2)}m`;
                        typesWrap.appendChild(sp);
                    });
                    typesWrap.appendChild(document.createTextNode(')'));
                    nodes.push(typesWrap);
                }

                measurements.replaceChildren(...nodes);
            }
        } else if (lastMeasurementsKey !== '') {
            lastMeasurementsKey = '';
            measurements.replaceChildren();
        }
    }

    function loadSavedWorkspace() {
        try {
            const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            if (!data || typeof data !== 'object' || Array.isArray(data)) return;
            const storedImg = localStorage.getItem(STORAGE_IMG_KEY) || data.imgSrc;
            if (storedImg && isSafeRasterDataUrl(storedImg)) {
                img.onerror = () => { showToast(t('alertImgLoadErr'), 'error'); };
        img.onload = () => { resizeCanvas(); restoreState(data, true); };
                img.src = storedImg;
            } else {
                restoreState(data, false);
            }
        } catch (e) {
            console.error('Error loading saved workspace', e);
        }
    }

    // Call load on startup
    resizeCanvas();
    loadSavedWorkspace();
    updateLanguageUI();
    const btnMobileMenu = document.getElementById('btn-mobile-menu');
    btnMobileMenu.addEventListener('click', () => {
        const isOpen = toolbarMain.classList.toggle('open');
        btnMobileMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    toolbarMain.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toolbarMain.classList.remove('open');
                btnMobileMenu.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Smart Connections Popup
    const portPopup = document.getElementById('port-selector-popup');
    const portPopupGrid = document.getElementById('port-popup-grid');
    
    function showPortPopup(devIndex, wx, wy) {
        const dev = devices[devIndex];
        if (!dev.id) dev.id = genId();
        if (!dev.ports) dev.ports = {};
        dev.portCount = clampPortCount(dev.portCount, getDefaultPortCount(dev.type));
        
        portPopupGrid.replaceChildren();
        for (let i = 1; i <= dev.portCount; i++) {
            const p = dev.ports[i] || {};
            const btn = document.createElement('div');
            btn.className = 'port-popup-btn' + (p.conn ? ' used' : '');
            btn.innerText = i;
            btn.onclick = () => {
                if (p.conn) return; // already used
                hidePortPopup();
                if (!connectState.devA) {
                    connectState.devA = dev.id;
                    connectState.portA = i;
                    connectState.points = [];
                } else {
                    if (connectState.devA === dev.id) return; // same device
                    pushUndoSnapshot();
                    // Create smart cable
                    cables.push({
                        type: selectCableType.value || 'cat6',
                        fromDev: connectState.devA, fromPort: connectState.portA,
                        toDev: dev.id, toPort: i,
                        points: connectState.points || []
                    });
                    // Update connection strings
                    const dA = devices.find(d => d.id === connectState.devA);
                    if (!dev.ports[i]) dev.ports[i] = {};
                    if (dA) {
                        if (!dA.ports[connectState.portA]) dA.ports[connectState.portA] = {};
                        dA.ports[connectState.portA].conn = `${dev.type.toUpperCase()} port ${i}`;
                    }
                    dev.ports[i].conn = `${dA ? dA.type.toUpperCase() : '?'} port ${connectState.portA}`;
                    setMode('select');
                    redraw(); autoSave();
                }
            };
            portPopupGrid.appendChild(btn);
        }
        // Position relative to viewport using canvas bounding rect
        const rect = canvas.getBoundingClientRect();
        let cx = rect.left + wx * zoom + cameraX;
        let cy = rect.top + wy * zoom + cameraY;
        portPopup.classList.add('open');
        const popupW = portPopup.offsetWidth || 270;
        const popupH = portPopup.offsetHeight || 200;
        cx = Math.max(8, Math.min(cx, window.innerWidth - popupW - 8));
        cy = Math.max(8, Math.min(cy, window.innerHeight - popupH - 8));
        portPopup.style.left = cx + 'px';
        portPopup.style.top = cy + 'px';
    }

    function hidePortPopup() { portPopup.classList.remove('open'); }
    
    // Hide popup on canvas move/pan
    canvas.addEventListener('mousedown', () => { if(mode !== 'connect') hidePortPopup(); });

function distToSegment(p, v, w) {
    const l2 = (w.x - v.x)**2 + (w.y - v.y)**2;
    if (l2 == 0) return Math.hypot(p.x - v.x, p.y - v.y);
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
}

/* Measurer App Pro Engine: RF Heatmap, Camera FOV Raycast, DXF Parser, Catalog, PDF Reports */
(function () {
    'use strict';

    const WALL_MATERIALS = Object.assign(Object.create(null), {
        drywall:  { name: 'Drywall',  db: 3,  color: '#94a3b8', width: 3 },
        glass:    { name: 'Glass',    db: 2,  color: '#7dc4e4', width: 2.5 },
        brick:    { name: 'Brick',    db: 8,  color: '#f5a97f', width: 4.5 },
        concrete: { name: 'Concrete', db: 15, color: '#ed8796', width: 6 }
    });

    const DEFAULT_CABLE_PRICES = Object.assign(Object.create(null), {
        cat5e: 0.45,
        cat6: 0.65,
        cat6a: 0.95,
        fiber: 1.80,
        power: 1.20,
        default: 0.60
    });

    const DEVICE_CATALOG = Object.assign(Object.create(null), {
        router: [
            // Home / SMB (HU & International)
            { id: 'mikrotik-hap-ax3',   group: 'Home / SMB', label: 'MikroTik hAP ax3 (5p)',             portCount: 5,  poeBudgetW: 15, poeDrawW: 0, unitPrice: 139, rackUnits: 1, source: 'https://mikrotik.com/product/hap_ax3' },
            { id: 'mikrotik-rb5009',    group: 'Home / SMB', label: 'MikroTik RB5009UG+S+IN (8p, 1U)',   portCount: 8,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 219, rackUnits: 1, source: 'https://mikrotik.com/product/rb5009ug_s_in' },
            { id: 'tplink-er605',       group: 'Home / SMB', label: 'TP-Link Omada ER605 (5p)',          portCount: 5,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 59,  rackUnits: 1, source: 'https://www.tp-link.com/en/business-networking/omada-sdn-router/er605/' },
            { id: 'tplink-er7206',      group: 'Home / SMB', label: 'TP-Link Omada ER7206 (6p)',         portCount: 6,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 149, rackUnits: 1, source: 'https://www.tp-link.com/en/business-networking/omada-sdn-router/er7206/' },
            { id: 'unifi-ucg-ultra',    group: 'Home / SMB', label: 'Ubiquiti Cloud Gateway Ultra (5p)', portCount: 5,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 129, rackUnits: 1, source: 'https://store.ui.com/us/en/products/ucg-ultra' },
            { id: 'unifi-udm-pro',      group: 'Home / SMB', label: 'Ubiquiti UniFi UDM-Pro (8p, 1U)',   portCount: 8,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 379, rackUnits: 1, source: 'https://store.ui.com/us/en/products/udm-pro' },
            { id: 'asus-rt-ax86u-pro',  group: 'Home / SMB', label: 'ASUS RT-AX86U Pro (5p)',            portCount: 5,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 249, rackUnits: 1, source: 'https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax86u-pro/' },
            { id: 'avm-fritzbox-7590',  group: 'Home / SMB', label: 'AVM FRITZ!Box 7590 AX (5p, EU)',    portCount: 5,  poeBudgetW: 0,  poeDrawW: 0, unitPrice: 269, rackUnits: 1, source: 'https://en.avm.de/products/fritzbox/fritzbox-7590-ax/' },
            // Enterprise / Industrial
            { id: 'mikrotik-ccr2004',   group: 'Enterprise / Industrial', label: 'MikroTik CCR2004-16G-2S+ (18p, 1U)', portCount: 18, poeBudgetW: 0, poeDrawW: 0, unitPrice: 465, rackUnits: 1, source: 'https://mikrotik.com/product/ccr2004_16g_2s_pc' },
            { id: 'fortigate-60f',      group: 'Enterprise / Industrial', label: 'Fortinet FortiGate 60F (10p)',       portCount: 10, poeBudgetW: 0, poeDrawW: 0, unitPrice: 590, rackUnits: 1, source: 'https://www.fortinet.com/products/next-generation-firewall' },
            { id: 'cisco-c8200',        group: 'Enterprise / Industrial', label: 'Cisco Catalyst 8200 (6p, 1U)',       portCount: 6,  poeBudgetW: 0, poeDrawW: 0, unitPrice: 1250, rackUnits: 1, source: 'https://www.cisco.com/site/us/en/products/networking/routers/catalyst-8200-series-edge-platforms/index.html' },
            { id: 'teltonika-rutx50',   group: 'Enterprise / Industrial', label: 'Teltonika RUTX50 (Industrial 5G)',   portCount: 5,  poeBudgetW: 0, poeDrawW: 0, unitPrice: 540, rackUnits: 1, source: 'https://teltonika-networks.com/products/routers/rutx50' },
            { id: 'teltonika-rut241',   group: 'Enterprise / Industrial', label: 'Teltonika RUT241 (Industrial LTE)',  portCount: 2,  poeBudgetW: 0, poeDrawW: 0, unitPrice: 145, rackUnits: 1, source: 'https://teltonika-networks.com/products/routers/rut241' }
        ],
        switch: [
            // Home / SMB (HU & International)
            { id: 'tplink-sg108pe',     group: 'Home / SMB', label: 'TP-Link TL-SG108PE (8p, 64W PoE)',     portCount: 8,  poeBudgetW: 64,  poeDrawW: 0, unitPrice: 59,  rackUnits: 1, source: 'https://www.tp-link.com/en/business-networking/easy-smart-switch/tl-sg108pe/' },
            { id: 'tplink-sg2210mp',    group: 'Home / SMB', label: 'TP-Link Omada SG2210MP (10p, 150W)',   portCount: 10, poeBudgetW: 150, poeDrawW: 0, unitPrice: 149, rackUnits: 1, source: 'https://www.tp-link.com/en/business-networking/omada-sdn-switch/tl-sg2210mp/' },
            { id: 'tplink-sg2428p',     group: 'Home / SMB', label: 'TP-Link Omada SG2428P (28p, 250W)',    portCount: 28, poeBudgetW: 250, poeDrawW: 0, unitPrice: 279, rackUnits: 1, source: 'https://www.tp-link.com/en/business-networking/omada-sdn-switch/tl-sg2428p/' },
            { id: 'mikrotik-css610-8p', group: 'Home / SMB', label: 'MikroTik CSS610-8P-2S+IN (10p, 140W)', portCount: 10, poeBudgetW: 140, poeDrawW: 0, unitPrice: 219, rackUnits: 1, source: 'https://mikrotik.com/product/css610_8p_2s_in' },
            { id: 'mikrotik-crs328',    group: 'Home / SMB', label: 'MikroTik CRS328-24P-4S+RM (28p, 500W)',portCount: 28, poeBudgetW: 500, poeDrawW: 0, unitPrice: 439, rackUnits: 1, source: 'https://mikrotik.com/product/crs328_24p_4s_rm' },
            { id: 'unifi-lite-16-poe',  group: 'Home / SMB', label: 'Ubiquiti UniFi Lite 16 PoE (45W)',     portCount: 16, poeBudgetW: 45,  poeDrawW: 0, unitPrice: 199, rackUnits: 1, source: 'https://store.ui.com/us/en/products/usw-lite-16-poe' },
            { id: 'unifi-pro-24-poe',   group: 'Home / SMB', label: 'Ubiquiti UniFi Pro 24 PoE (400W, 1U)', portCount: 26, poeBudgetW: 400, poeDrawW: 0, unitPrice: 699, rackUnits: 1, source: 'https://store.ui.com/us/en/products/usw-pro-24-poe' },
            { id: 'zyxel-gs1920-24hp',  group: 'Home / SMB', label: 'Zyxel GS1920-24HPv2 (28p, 375W)',      portCount: 28, poeBudgetW: 375, poeDrawW: 0, unitPrice: 369, rackUnits: 1, source: 'https://www.zyxel.com/global/en/products/switch/8-24-48-port-gbe-smart-managed-switch-gs1920v2-series' },
            // Enterprise / Industrial
            { id: 'cisco-c1000-24p',    group: 'Enterprise / Industrial', label: 'Cisco Catalyst 1000-24P (195W, 1U)',   portCount: 28, poeBudgetW: 195, poeDrawW: 0, unitPrice: 950,  rackUnits: 1, source: 'https://www.cisco.com/c/en/us/products/switches/catalyst-1000-series-switches/index.html' },
            { id: 'cisco-c9200l-24p',   group: 'Enterprise / Industrial', label: 'Cisco Catalyst 9200L-24P (370W, 1U)',  portCount: 28, poeBudgetW: 370, poeDrawW: 0, unitPrice: 1890, rackUnits: 1, source: 'https://www.cisco.com/site/us/en/products/networking/switches/catalyst-9200-series/index.html' },
            { id: 'aruba-cx6100-24p',   group: 'Enterprise / Industrial', label: 'HPE Aruba CX 6100 24G PoE (370W)',     portCount: 28, poeBudgetW: 370, poeDrawW: 0, unitPrice: 1290, rackUnits: 1, source: 'https://www.arubanetworks.com/products/switches/access/6100-series/' },
            { id: 'cisco-ie3300',       group: 'Enterprise / Industrial', label: 'Cisco Catalyst IE3300 (Industrial 240W)', portCount: 10, poeBudgetW: 240, poeDrawW: 0, unitPrice: 2150, rackUnits: 1, source: 'https://www.cisco.com/c/en/us/products/switches/catalyst-ie3300-rugged-series/index.html' },
            { id: 'moxa-eds-p510a',     group: 'Enterprise / Industrial', label: 'Moxa EDS-P510A (Industrial 180W PoE)', portCount: 10, poeBudgetW: 180, poeDrawW: 0, unitPrice: 1120, rackUnits: 1, source: 'https://www.moxa.com/en/products/industrial-network-infrastructure/ethernet-switches/layer-2-managed-switches/eds-p510a-8poe-series' }
        ],
        ap: [
            // Home / SMB (HU & International)
            { id: 'tplink-eap610',      group: 'Home / SMB', label: 'TP-Link Omada EAP610 (AX1800, 12W)',  portCount: 1, poeDrawW: 12, wifiRadius: 13, unitPrice: 89,  source: 'https://www.tp-link.com/en/business-networking/omada-sdn-access-point/eap610/' },
            { id: 'tplink-eap650',      group: 'Home / SMB', label: 'TP-Link Omada EAP650 (AX3000, 14W)',  portCount: 1, poeDrawW: 14, wifiRadius: 15, unitPrice: 119, source: 'https://www.tp-link.com/en/business-networking/omada-sdn-access-point/eap650/' },
            { id: 'mikrotik-cap-ax',    group: 'Home / SMB', label: 'MikroTik cAP ax (Wi-Fi 6, 15W)',      portCount: 2, poeDrawW: 15, wifiRadius: 14, unitPrice: 129, source: 'https://mikrotik.com/product/cap_ax' },
            { id: 'unifi-u6-plus',      group: 'Home / SMB', label: 'Ubiquiti UniFi U6+ (Wi-Fi 6, 9W)',    portCount: 1, poeDrawW: 9,  wifiRadius: 13, unitPrice: 129, source: 'https://store.ui.com/us/en/products/u6-plus' },
            { id: 'unifi-u6-pro',       group: 'Home / SMB', label: 'Ubiquiti UniFi U6 Pro (13W, 15m)',    portCount: 1, poeDrawW: 13, wifiRadius: 15, unitPrice: 159, source: 'https://store.ui.com/us/en/products/u6-pro' },
            { id: 'unifi-u7-pro',       group: 'Home / SMB', label: 'Ubiquiti UniFi U7 Pro (Wi-Fi 7, 21W)',portCount: 1, poeDrawW: 21, wifiRadius: 17, unitPrice: 189, source: 'https://store.ui.com/us/en/products/u7-pro' },
            { id: 'aruba-ion-ap22',     group: 'Home / SMB', label: 'HPE Aruba Instant On AP22 (10W)',     portCount: 1, poeDrawW: 10, wifiRadius: 14, unitPrice: 149, source: 'https://www.arubainstanton.com/products/access-points/access-point-22/' },
            // Enterprise / Industrial
            { id: 'mikrotik-wap-ax',    group: 'Enterprise / Industrial', label: 'MikroTik wAP ax (Outdoor/Ind, 12W)',  portCount: 2, poeDrawW: 12, wifiRadius: 18, unitPrice: 89,  source: 'https://mikrotik.com/product/wap_ax' },
            { id: 'unifi-u6-mesh-pro',  group: 'Enterprise / Industrial', label: 'Ubiquiti U6 Mesh Pro (Outdoor, 9W)',  portCount: 2, poeDrawW: 9,  wifiRadius: 22, unitPrice: 199, source: 'https://store.ui.com/us/en/products/u6-mesh-pro' },
            { id: 'aruba-ap635',        group: 'Enterprise / Industrial', label: 'HPE Aruba AP-635 (Wi-Fi 6E, 25W)',    portCount: 2, poeDrawW: 25, wifiRadius: 18, unitPrice: 890, source: 'https://www.arubanetworks.com/products/wireless/access-points/indoor-access-points/630-series/' },
            { id: 'cisco-cw9162i',      group: 'Enterprise / Industrial', label: 'Cisco Catalyst CW9162I (6E, 25W)',    portCount: 1, poeDrawW: 25, wifiRadius: 17, unitPrice: 950, source: 'https://www.cisco.com/site/us/en/products/networking/wireless/access-points/catalyst-9100-series/index.html' },
            { id: 'ruckus-r650',        group: 'Enterprise / Industrial', label: 'RUCKUS R650 (Enterprise, 25W)',       portCount: 2, poeDrawW: 25, wifiRadius: 18, unitPrice: 820, source: 'https://www.ruckusnetworks.com/products/wireless-access-points/r650/' },
            { id: 'siemens-w774',       group: 'Enterprise / Industrial', label: 'Siemens SCALANCE W774-1 (Industrial)',portCount: 2, poeDrawW: 12, wifiRadius: 20, unitPrice: 980, source: 'https://mall.industry.siemens.com/mall/en/WW/Catalog/Products/10221647' }
        ],
        camera: [
            // Home / SMB (HU & International)
            { id: 'hikvision-2143g2',   group: 'Home / SMB', label: 'Hikvision DS-2CD2143G2-I (4MP Dome)',   portCount: 1, poeDrawW: 7,  fovAngle: 103, fovRangeM: 25, unitPrice: 115, source: 'https://www.hikvision.com/en/products/IP-Products/Network-Cameras/Pro-Series-EasyIP-/ds-2cd2143g2-i-u-/' },
            { id: 'hikvision-2043g2',   group: 'Home / SMB', label: 'Hikvision DS-2CD2043G2-I (4MP Bullet)', portCount: 1, poeDrawW: 7,  fovAngle: 84,  fovRangeM: 35, unitPrice: 119, source: 'https://www.hikvision.com/en/products/IP-Products/Network-Cameras/Pro-Series-EasyIP-/ds-2cd2043g2-i-u-/' },
            { id: 'dahua-hdw2449t',     group: 'Home / SMB', label: 'Dahua IPC-HDW2449T-S-IL (4MP Eyeball)', portCount: 1, poeDrawW: 8,  fovAngle: 95,  fovRangeM: 30, unitPrice: 99,  source: 'https://www.dahuasecurity.com/products/All-Products/Network-Cameras/WizSense-Series/2-Series/Smart-Dual-Light/IPC-HDW2449T-S-IL' },
            { id: 'reolink-rlc810a',    group: 'Home / SMB', label: 'Reolink RLC-810A (4K PoE Bullet)',      portCount: 1, poeDrawW: 12, fovAngle: 87,  fovRangeM: 30, unitPrice: 85,  source: 'https://reolink.com/product/rlc-810a/' },
            { id: 'unifi-g5-turret',    group: 'Home / SMB', label: 'Ubiquiti UniFi G5 Turret Ultra (2K)',   portCount: 1, poeDrawW: 4,  fovAngle: 102, fovRangeM: 25, unitPrice: 99,  source: 'https://store.ui.com/us/en/products/uvc-g5-turret-ultra' },
            // Enterprise / Industrial
            { id: 'unifi-g5-pro',       group: 'Enterprise / Industrial', label: 'Ubiquiti UniFi G5 Pro (4K, 10W)',       portCount: 1, poeDrawW: 10, fovAngle: 110, fovRangeM: 35, unitPrice: 379, source: 'https://store.ui.com/us/en/products/uvc-g5-pro' },
            { id: 'axis-p3265-lve',     group: 'Enterprise / Industrial', label: 'Axis P3265-LVE (Enterprise Outdoor)',   portCount: 1, poeDrawW: 11, fovAngle: 100, fovRangeM: 35, unitPrice: 699, source: 'https://www.axis.com/products/axis-p3265-lve' },
            { id: 'cam-fisheye-360',    group: 'Enterprise / Industrial', label: '360 Fisheye PoE Dome (180 deg, 12W)',   portCount: 1, poeDrawW: 12, fovAngle: 180, fovRangeM: 16, unitPrice: 289, source: 'https://www.axis.com/products/panoramic-cameras' }
        ],
        patch: [
            { id: 'pp-24-cat6',         group: 'Home / SMB', label: '24-Port Cat6 Patch Panel (1U)',           portCount: 24, poeBudgetW: 0, poeDrawW: 0, unitPrice: 45,  rackUnits: 1, source: 'https://www.digitus.info/en/products/copper-network-technology/patch-panels/' },
            { id: 'pp-24-keystone',     group: 'Home / SMB', label: '24-Port Shielded Keystone Panel (1U)',    portCount: 24, poeBudgetW: 0, poeDrawW: 0, unitPrice: 55,  rackUnits: 1, source: 'https://www.legrand.com/' },
            { id: 'pp-48-cat6a',        group: 'Enterprise / Industrial', label: '48-Port Cat6A Shielded Patch Panel (2U)', portCount: 48, poeBudgetW: 0, poeDrawW: 0, unitPrice: 119, rackUnits: 2, source: 'https://www.panduit.com/' }
        ],
        pc: [
            { id: 'pc-workstation',     group: 'Home / SMB', label: 'Office Workstation (0W)',           portCount: 1, poeDrawW: 0,  unitPrice: 800, source: '' },
            { id: 'yealink-t43u',       group: 'Home / SMB', label: 'Yealink SIP-T43U IP Phone (PoE 5W)',portCount: 2, poeDrawW: 5,  unitPrice: 109, source: 'https://www.yealink.com/en/product-detail/ip-phone-t43u' },
            { id: 'plc-industrial',     group: 'Enterprise / Industrial', label: 'Industrial PLC / HMI Terminal', portCount: 2, poeDrawW: 0, unitPrice: 650, source: 'https://www.siemens.com/global/en/products/automation/systems/industrial/plc.html' }
        ],
        rack: [
            { id: 'rack-12u',           group: 'Home / SMB', label: '12U Wall Mount Cabinet',               rackCapacityU: 12, unitPrice: 240, source: 'https://www.digitus.info/en/products/network-and-server-cabinets/' },
            { id: 'rack-24u',           group: 'Home / SMB', label: '24U Floor Standing Rack (600x800)',    rackCapacityU: 24, unitPrice: 520, source: 'https://www.rittal.com/' },
            { id: 'rack-42u',           group: 'Enterprise / Industrial', label: '42U Enterprise Server Rack (800x1000)', rackCapacityU: 42, unitPrice: 980, source: 'https://www.apc.com/us/en/product-category/88974-racks-and-accessories/' }
        ]
    });

    function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
        const rx = bx - ax, ry = by - ay;
        const sx = dx - cx, sy = dy - cy;
        const denom = rx * sy - ry * sx;
        if (Math.abs(denom) < 1e-9) return false;
        const qpx = cx - ax, qpy = cy - ay;
        const t = (qpx * sy - qpy * sx) / denom;
        const u = (qpx * ry - qpy * rx) / denom;
        return t > 0.001 && t < 0.999 && u >= 0 && u <= 1;
    }

    function raySegmentHitDist(ox, oy, dx, dy, maxDist, wx1, wy1, wx2, wy2) {
        const sx = wx2 - wx1, sy = wy2 - wy1;
        const denom = dx * sy - dy * sx;
        if (Math.abs(denom) < 1e-9) return maxDist;
        const qpx = wx1 - ox, qpy = wy1 - oy;
        const t = (qpx * sy - qpy * sx) / denom;
        const u = (qpx * dy - qpy * dx) / denom;
        if (t > 0.001 && t < maxDist && u >= 0 && u <= 1) return t;
        return maxDist;
    }

    function computeCameraFovPolygon(ox, oy, rotDeg, fovDeg, rangePx, walls) {
        const clampedFov = Math.max(10, Math.min(360, fovDeg || 90));
        const halfRad = (clampedFov * Math.PI / 180) / 2;
        const baseRad = (rotDeg || 0) * Math.PI / 180;
        const startRad = baseRad - halfRad;
        const endRad = baseRad + halfRad;
        const steps = Math.max(18, Math.ceil(clampedFov / 3));
        const pts = [];

        if (clampedFov < 359) pts.push({ x: ox, y: oy });

        for (let i = 0; i <= steps; i++) {
            const a = startRad + (endRad - startRad) * (i / steps);
            const dx = Math.cos(a), dy = Math.sin(a);
            let best = rangePx;
            for (let w = 0; w < walls.length; w++) {
                const wl = walls[w];
                const d = raySegmentHitDist(ox, oy, dx, dy, best, wl.x1, wl.y1, wl.x2, wl.y2);
                if (d < best) best = d;
            }
            pts.push({ x: ox + dx * best, y: oy + dy * best });
        }
        return pts;
    }

    function renderWifiHeatmapCanvas(imgW, imgH, aps, walls, pixelsPerMeter) {
        if (!imgW || !imgH || !aps.length || !pixelsPerMeter || !walls.length) return null;

        // Compute tight bounding box covering all AP coverage zones so large PDFs keep crisp hi-res
        let minX = imgW, minY = imgH, maxX = 0, maxY = 0;
        const apData = aps.map(ap => {
            const radM = Math.max(1, ap.wifiRadius || 12);
            const maxR = radM * 1.45;
            const maxRPx = maxR * pixelsPerMeter;
            minX = Math.min(minX, ap.x - maxRPx);
            minY = Math.min(minY, ap.y - maxRPx);
            maxX = Math.max(maxX, ap.x + maxRPx);
            maxY = Math.max(maxY, ap.y + maxRPx);
            return { x: ap.x, y: ap.y, radM, maxR, maxRPx };
        });

        const bx = Math.max(0, Math.floor(minX));
        const by = Math.max(0, Math.floor(minY));
        const bx2 = Math.min(imgW, Math.ceil(maxX));
        const by2 = Math.min(imgH, Math.ceil(maxY));
        const bw = bx2 - bx;
        const bh = by2 - by;
        if (bw <= 2 || bh <= 2) return null;

        const maxGrid = 900;
        const scale = Math.min(1, maxGrid / Math.max(bw, bh));
        const gw = Math.max(64, Math.round(bw * scale));
        const gh = Math.max(64, Math.round(bh * scale));

        const off = document.createElement('canvas');
        off.width = gw;
        off.height = gh;
        const octx = off.getContext('2d');

        const imgData = octx.createImageData(gw, gh);
        const buf = imgData.data;

        const wallMeta = walls.map(w => ({
            x1: w.x1, y1: w.y1, x2: w.x2, y2: w.y2,
            minX: Math.min(w.x1, w.x2), maxX: Math.max(w.x1, w.x2),
            minY: Math.min(w.y1, w.y2), maxY: Math.max(w.y1, w.y2),
            db: (Object.hasOwn(WALL_MATERIALS, w.material) ? WALL_MATERIALS[w.material].db : 6)
        }));

        const cellW = bw / gw;
        const cellH = bh / gh;

        for (let gy = 0; gy < gh; gy++) {
            const wy = by + (gy + 0.5) * cellH;
            for (let gx = 0; gx < gw; gx++) {
                const wx = bx + (gx + 0.5) * cellW;
                let bestDbm = -120;
                let bestFade = 0;

                for (let a = 0; a < apData.length; a++) {
                    const ap = apData[a];
                    const dx = wx - ap.x, dy = wy - ap.y;
                    const distPx = Math.hypot(dx, dy);
                    if (distPx >= ap.maxRPx) continue;
                    const distM = distPx / pixelsPerMeter;

                    const refRatio = Math.max(0.25, distM) / ap.radM;
                    let rssi = -68 - 32 * Math.log10(refRatio);

                    const rMinX = ap.x < wx ? ap.x : wx, rMaxX = ap.x > wx ? ap.x : wx;
                    const rMinY = ap.y < wy ? ap.y : wy, rMaxY = ap.y > wy ? ap.y : wy;
                    for (let w = 0; w < wallMeta.length; w++) {
                        const wl = wallMeta[w];
                        if (wl.maxX < rMinX || wl.minX > rMaxX || wl.maxY < rMinY || wl.minY > rMaxY) continue;
                        if (segmentsIntersect(ap.x, ap.y, wx, wy, wl.x1, wl.y1, wl.x2, wl.y2)) {
                            rssi -= wl.db;
                        }
                    }

                    const edgeT = Math.max(0, 1 - distM / ap.maxR);
                    const edgeFade = Math.min(1, edgeT * 3.5);
                    if (rssi > bestDbm) {
                        bestDbm = rssi;
                        bestFade = edgeFade;
                    }
                }

                if (bestDbm < -88 || bestFade <= 0.001) continue;
                const idx = (gy * gw + gx) * 4;
                let r = 0, g = 0, b = 0, alpha = 0;
                if (bestDbm >= -55) {
                    r = 46; g = 204; b = 113; alpha = 108;
                } else if (bestDbm >= -65) {
                    const t = (bestDbm + 65) / 10;
                    r = Math.round(166 - 120 * t); g = Math.round(218 - 14 * t); b = Math.round(70 + 43 * t); alpha = Math.round(92 + 16 * t);
                } else if (bestDbm >= -74) {
                    const t = (bestDbm + 74) / 9;
                    r = Math.round(245 - 79 * t); g = Math.round(169 + 49 * t); b = Math.round(60 + 10 * t); alpha = Math.round(74 + 18 * t);
                } else {
                    const t = Math.max(0, (bestDbm + 88) / 14);
                    r = 237; g = Math.round(95 + 74 * t); b = 100; alpha = Math.round(74 * t * t);
                }
                buf[idx] = r;
                buf[idx + 1] = g;
                buf[idx + 2] = b;
                buf[idx + 3] = Math.round(alpha * bestFade);
            }
        }
        octx.putImageData(imgData, 0, 0);
        return { canvas: off, x: bx, y: by, w: bw, h: bh };
    }

    function parseDxfToImageDataUrl(dxfText) {
        const lines = String(dxfText || '').split(/\r?\n/);
        const entities = [];
        let inEntities = false;
        let cur = null;

        const flush = () => {
            if (cur) entities.push(cur);
            cur = null;
        };

        for (let i = 0; i + 1 < lines.length; i += 2) {
            const code = parseInt(lines[i].trim(), 10);
            const val = lines[i + 1].trim();
            if (Number.isNaN(code)) continue;

            if (code === 0 && val === 'SECTION') continue;
            if (code === 2 && val === 'ENTITIES') { inEntities = true; continue; }
            if (code === 0 && val === 'ENDSEC' && inEntities) { flush(); break; }
            if (!inEntities) continue;

            if (code === 0) {
                if (val === 'LINE') {
                    flush();
                    cur = { type: 'LINE', x1: 0, y1: 0, x2: 0, y2: 0 };
                } else if (val === 'LWPOLYLINE') {
                    flush();
                    cur = { type: 'LWPOLYLINE', pts: [], closed: false };
                } else if (val === 'CIRCLE' || val === 'ARC') {
                    flush();
                    cur = { type: val, cx: 0, cy: 0, r: 0, a1: 0, a2: 360 };
                } else {
                    flush();
                }
                continue;
            }
            if (!cur) continue;
            const num = parseFloat(val);
            if (cur.type === 'LINE') {
                if (code === 10) cur.x1 = num;
                else if (code === 20) cur.y1 = num;
                else if (code === 11) cur.x2 = num;
                else if (code === 21) cur.y2 = num;
            } else if (cur.type === 'LWPOLYLINE') {
                if (code === 70) cur.closed = (parseInt(val, 10) & 1) === 1;
                else if (code === 10) cur.pts.push({ x: num, y: 0 });
                else if (code === 20 && cur.pts.length > 0) cur.pts[cur.pts.length - 1].y = num;
            } else if (cur.type === 'CIRCLE' || cur.type === 'ARC') {
                if (code === 10) cur.cx = num;
                else if (code === 20) cur.cy = num;
                else if (code === 40) cur.r = num;
                else if (code === 50) cur.a1 = num;
                else if (code === 51) cur.a2 = num;
            }
        }
        flush();
        if (entities.length === 0) return null;

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        const expand = (x, y) => {
            if (!Number.isFinite(x) || !Number.isFinite(y)) return;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        };
        entities.forEach(e => {
            if (e.type === 'LINE') { expand(e.x1, e.y1); expand(e.x2, e.y2); }
            else if (e.type === 'LWPOLYLINE') { e.pts.forEach(p => expand(p.x, p.y)); }
            else if (e.type === 'CIRCLE' || e.type === 'ARC') {
                expand(e.cx - e.r, e.cy - e.r);
                expand(e.cx + e.r, e.cy + e.r);
            }
        });
        if (!Number.isFinite(minX) || maxX <= minX || maxY <= minY) return null;

        const pad = 48;
        const maxDim = 1800;
        const dx = maxX - minX, dy = maxY - minY;
        const scale = (maxDim - pad * 2) / Math.max(dx, dy);
        const w = Math.max(400, Math.round(dx * scale + pad * 2));
        const h = Math.max(300, Math.round(dy * scale + pad * 2));

        const tc = document.createElement('canvas');
        tc.width = w; tc.height = h;
        const g = tc.getContext('2d');
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#1e293b';
        g.lineWidth = 2;
        g.lineCap = 'round';
        g.lineJoin = 'round';

        const tx = x => pad + (x - minX) * scale;
        const ty = y => h - pad - (y - minY) * scale;

        entities.forEach(e => {
            g.beginPath();
            if (e.type === 'LINE') {
                g.moveTo(tx(e.x1), ty(e.y1));
                g.lineTo(tx(e.x2), ty(e.y2));
            } else if (e.type === 'LWPOLYLINE' && e.pts.length > 1) {
                g.moveTo(tx(e.pts[0].x), ty(e.pts[0].y));
                for (let i = 1; i < e.pts.length; i++) g.lineTo(tx(e.pts[i].x), ty(e.pts[i].y));
                if (e.closed) g.closePath();
            } else if (e.type === 'CIRCLE' && e.r > 0) {
                g.arc(tx(e.cx), ty(e.cy), e.r * scale, 0, 2 * Math.PI);
            } else if (e.type === 'ARC' && e.r > 0) {
                g.arc(tx(e.cx), ty(e.cy), e.r * scale, -e.a1 * Math.PI / 180, -e.a2 * Math.PI / 180, true);
            }
            g.stroke();
        });

        return tc.toDataURL('image/png');
    }

    function generateClientPdfReport(jsPDF, opts) {
        const { canvasDataUrl, canvasW, canvasH, bom, poeRows, cableList, pixelsPerMeter, bomSlackPct, bomDropMeters, theme } = opts;
        const isDark = theme === 'dark';
        const bgRgb = isDark ? [30, 32, 48] : [255, 255, 255];
        const titleRgb = isDark ? [202, 211, 245] : [30, 41, 59];
        const subRgb = isDark ? [165, 173, 203] : [100, 116, 139];
        const bodyRgb = isDark ? [202, 211, 245] : [15, 23, 42];
        const lineRgb = isDark ? [73, 77, 100] : [203, 213, 225];
        const dangerRgb = isDark ? [237, 135, 150] : [192, 12, 51];

        const paintBg = doc => {
            if (!isDark) return;
            doc.setFillColor(...bgRgb);
            doc.rect(0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), 'F');
        };

        const orient = canvasW > canvasH ? 'landscape' : 'portrait';
        const pdf = new jsPDF({ orientation: orient, unit: 'mm', format: 'a4' });
        paintBg(pdf);

        // Page 1: Floorplan
        const pW = pdf.internal.pageSize.getWidth();
        const pH = pdf.internal.pageSize.getHeight();
        pdf.setFontSize(13);
        pdf.setTextColor(...titleRgb);
        pdf.text('Network Floorplan Report', 12, 12);
        pdf.setFontSize(8.5);
        pdf.setTextColor(...subRgb);
        pdf.text(`Generated: ${new Date().toISOString().slice(0, 10)}  |  Slack: +${bomSlackPct}%  |  Drop: ${bomDropMeters}m/end`, 12, 17);

        const availW = pW - 24, availH = pH - 28;
        const ratio = Math.min(availW / canvasW, availH / canvasH);
        const drawW = canvasW * ratio, drawH = canvasH * ratio;
        const drawX = 12 + (availW - drawW) / 2;
        const drawY = 21 + (availH - drawH) / 2;
        pdf.addImage(canvasDataUrl, 'JPEG', drawX, drawY, drawW, drawH);

        // Page 2: BOM, Pricing & PoE Budget
        pdf.addPage('a4', 'portrait');
        paintBg(pdf);
        let y = 16;
        const pageH = pdf.internal.pageSize.getHeight();
        const ensureSpace = need => {
            if (y + need > pageH - 14) { pdf.addPage('a4', 'portrait'); paintBg(pdf); y = 16; }
        };

        pdf.setDrawColor(...lineRgb);
        pdf.setFontSize(14);
        pdf.setTextColor(...titleRgb);
        pdf.text('Bill of Materials, Pricing & PoE Budget', 14, y);
        y += 8;

        // Cables table
        pdf.setFontSize(10);
        pdf.text('Cables Summary', 14, y); y += 5;
        pdf.setFontSize(8.5);
        pdf.setTextColor(...subRgb);
        pdf.text('Type', 14, y); pdf.text('Runs', 56, y); pdf.text('Net (m)', 76, y); pdf.text('Total (m)', 104, y); pdf.text('Est. Cost ($)', 142, y);
        y += 2; pdf.line(14, y, 196, y); y += 4.5;

        let grandCost = 0;
        pdf.setTextColor(...bodyRgb);
        Object.keys(bom.cableStats).forEach(k => {
            ensureSpace(6);
            const st = bom.cableStats[k];
            grandCost += st.cost || 0;
            pdf.text(String(st.name || k), 14, y);
            pdf.text(String(st.runs), 56, y);
            pdf.text(pixelsPerMeter ? st.netM.toFixed(2) : '-', 76, y);
            pdf.text(pixelsPerMeter ? st.totalM.toFixed(2) : '-', 104, y);
            pdf.text(pixelsPerMeter ? `$${(st.cost || 0).toFixed(2)}` : '-', 142, y);
            y += 5;
        });

        // Devices table
        y += 5; ensureSpace(16);
        pdf.setFontSize(10); pdf.setTextColor(...titleRgb);
        pdf.text('Devices Summary', 14, y); y += 5;
        pdf.setFontSize(8.5); pdf.setTextColor(...subRgb);
        pdf.text('Type', 14, y); pdf.text('Count', 56, y); pdf.text('Est. Cost ($)', 78, y); pdf.text('Names', 112, y);
        y += 2; pdf.line(14, y, 196, y); y += 4.5;

        pdf.setTextColor(...bodyRgb);
        Object.keys(bom.devStats).forEach(k => {
            ensureSpace(6);
            const st = bom.devStats[k];
            grandCost += st.cost || 0;
            pdf.text(String(st.title || k), 14, y);
            pdf.text(String(st.count), 56, y);
            pdf.text(`$${(st.cost || 0).toFixed(2)}`, 78, y);
            pdf.text(st.names.join(', ').slice(0, 52), 112, y);
            y += 5;
        });

        y += 2; pdf.line(14, y, 196, y); y += 5;
        pdf.setFontSize(10); pdf.setTextColor(...titleRgb);
        pdf.text(`Estimated Total Material Cost: $${grandCost.toFixed(2)}`, 14, y);
        y += 9;

        // PoE Budget
        if (poeRows.length > 0) {
            ensureSpace(16);
            pdf.setFontSize(10); pdf.setTextColor(...titleRgb);
            pdf.text('PoE Power Budget', 14, y); y += 5;
            pdf.setFontSize(8.5); pdf.setTextColor(...subRgb);
            pdf.text('Switch / Source', 14, y); pdf.text('Used (W)', 80, y); pdf.text('Budget (W)', 110, y); pdf.text('Status', 146, y);
            y += 2; pdf.line(14, y, 196, y); y += 4.5;
            poeRows.forEach(p => {
                ensureSpace(6);
                pdf.setTextColor(...(p.overloaded ? dangerRgb : bodyRgb));
                pdf.text(String(p.name), 14, y);
                pdf.text(`${p.usedW} W`, 80, y);
                pdf.text(`${p.budgetW} W`, 110, y);
                pdf.text(p.overloaded ? 'OVERLOAD' : 'OK', 146, y);
                y += 5;
            });
        }

        // Page 3: Cable IDs & Port Patch Schedule
        if (cableList.length > 0 || bom.portRows.length > 0) {
            pdf.addPage('a4', 'portrait');
            paintBg(pdf);
            pdf.setDrawColor(...lineRgb);
            y = 16;
            pdf.setFontSize(14); pdf.setTextColor(...titleRgb);
            pdf.text('Cable Schedule & Port Patch Table', 14, y);
            y += 8;

            if (cableList.length > 0) {
                pdf.setFontSize(10); pdf.text('Cable IDs', 14, y); y += 5;
                pdf.setFontSize(8.5); pdf.setTextColor(...subRgb);
                pdf.text('ID', 14, y); pdf.text('Type', 36, y); pdf.text('Length', 62, y); pdf.text('Route / Endpoints', 90, y);
                y += 2; pdf.line(14, y, 196, y); y += 4.5;
                pdf.setTextColor(...bodyRgb);
                cableList.forEach(c => {
                    ensureSpace(6);
                    pdf.text(c.code, 14, y);
                    pdf.text(c.typeName, 36, y);
                    pdf.text(c.lengthLabel, 62, y);
                    pdf.text(c.routeLabel.slice(0, 62), 90, y);
                    y += 5;
                });
                y += 6;
            }

            if (bom.portRows.length > 0) {
                ensureSpace(16);
                pdf.setFontSize(10); pdf.setTextColor(...titleRgb);
                pdf.text('Configured Ports', 14, y); y += 5;
                pdf.setFontSize(8.5); pdf.setTextColor(...subRgb);
                pdf.text('Device', 14, y); pdf.text('Port', 52, y); pdf.text('Label', 68, y); pdf.text('VLAN', 102, y); pdf.text('Mode', 118, y); pdf.text('Connected To', 142, y);
                y += 2; pdf.line(14, y, 196, y); y += 4.5;
                pdf.setTextColor(...bodyRgb);
                bom.portRows.forEach(r => {
                    ensureSpace(6);
                    pdf.text(String(r.device).slice(0, 20), 14, y);
                    pdf.text(String(r.port), 52, y);
                    pdf.text(String(r.label).slice(0, 18), 68, y);
                    pdf.text(String(r.vlan), 102, y);
                    pdf.text(String(r.mode), 118, y);
                    pdf.text(String(r.conn).slice(0, 28), 142, y);
                    y += 5;
                });
            }
        }

        pdf.save('floorplan_report.pdf');
    }

    function generateCableLabelsPdf(jsPDF, cableList) {
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        pdf.setFontSize(11);
        pdf.setTextColor(30, 41, 59);
        pdf.text('Printable Cable Labels', 12, 12);

        const cols = 3, cellW = 60, cellH = 22, gapX = 4, gapY = 4;
        let col = 0, row = 0, startY = 18;

        cableList.forEach(c => {
            const x = 12 + col * (cellW + gapX);
            const y = startY + row * (cellH + gapY);
            if (y + cellH > 286) {
                pdf.addPage('a4', 'portrait');
                col = 0; row = 0; startY = 14;
            }
            const cx = 12 + col * (cellW + gapX);
            const cy = startY + row * (cellH + gapY);
            pdf.setDrawColor(148, 163, 184);
            pdf.roundedRect(cx, cy, cellW, cellH, 2, 2);
            pdf.setFontSize(10);
            pdf.setTextColor(15, 23, 42);
            pdf.text(`${c.code}  [${c.typeName}]`, cx + 3, cy + 6.5);
            pdf.setFontSize(7.5);
            pdf.setTextColor(71, 85, 105);
            pdf.text(c.routeLabel.slice(0, 34), cx + 3, cy + 12.5);
            pdf.text(`Len: ${c.lengthLabel}`, cx + 3, cy + 18);

            col++;
            if (col >= cols) { col = 0; row++; }
        });

        pdf.save('cable_labels.pdf');
    }

    window.MeasurerEngine = {
        WALL_MATERIALS,
        DEFAULT_CABLE_PRICES,
        DEVICE_CATALOG,
        segmentsIntersect,
        computeCameraFovPolygon,
        renderWifiHeatmapCanvas,
        parseDxfToImageDataUrl,
        generateClientPdfReport,
        generateCableLabelsPdf
    };
})();

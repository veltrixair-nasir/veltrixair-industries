import { useMemo } from "react";

/**
 * Simplified Saudi Arabia land boundary (lon, lat), WGS84.
 * Derived from public-domain country polygons (world.geo.json style low-detail outline).
 */
const KSA_OUTLINE_LONLAT = [
    [42.779332, 16.347891],
    [42.649573, 16.774635],
    [42.347989, 17.075806],
    [42.270888, 17.474722],
    [41.754382, 17.833046],
    [41.221391, 18.6716],
    [40.939341, 19.486485],
    [40.247652, 20.174635],
    [39.801685, 20.338862],
    [39.139399, 21.291905],
    [39.023696, 21.986875],
    [39.066329, 22.579656],
    [38.492772, 23.688451],
    [38.02386, 24.078686],
    [37.483635, 24.285495],
    [37.154818, 24.858483],
    [37.209491, 25.084542],
    [36.931627, 25.602959],
    [36.639604, 25.826228],
    [36.249137, 26.570136],
    [35.640182, 27.37652],
    [35.130187, 28.063352],
    [34.632336, 28.058546],
    [34.787779, 28.607427],
    [34.83222, 28.957483],
    [34.956037, 29.356555],
    [36.068941, 29.197495],
    [36.501214, 29.505254],
    [36.740528, 29.865283],
    [37.503582, 30.003776],
    [37.66812, 30.338665],
    [37.998849, 30.5085],
    [37.002166, 31.508413],
    [39.004886, 32.010217],
    [39.195468, 32.161009],
    [40.399994, 31.889992],
    [41.889981, 31.190009],
    [44.709499, 29.178891],
    [46.568713, 29.099025],
    [47.459822, 29.002519],
    [47.708851, 28.526063],
    [48.416094, 28.552004],
    [48.807595, 27.689628],
    [49.299554, 27.461218],
    [49.470914, 27.109999],
    [50.152422, 26.689663],
    [50.212935, 26.277027],
    [50.113303, 25.943972],
    [50.239859, 25.60805],
    [50.527387, 25.327808],
    [50.660557, 24.999896],
    [50.810108, 24.754743],
    [51.112415, 24.556331],
    [51.389608, 24.627386],
    [51.579519, 24.245497],
    [51.617708, 24.014219],
    [52.000733, 23.001154],
    [55.006803, 22.496948],
    [55.208341, 22.70833],
    [55.666659, 22.000001],
    [54.999982, 19.999994],
    [52.00001, 19.000003],
    [49.116672, 18.616668],
    [48.183344, 18.166669],
    [47.466695, 17.116682],
    [47.000005, 16.949999],
    [46.749994, 17.283338],
    [46.366659, 17.233315],
    [45.399999, 17.333335],
    [45.216651, 17.433329],
    [44.062613, 17.410359],
    [43.791519, 17.319977],
    [43.380794, 17.579987],
    [43.115798, 17.08844],
    [43.218375, 16.66689],
    [42.779332, 16.347891],
];

const VB = { w: 500, h: 460 };
const BBOX = { minLon: 34.35, maxLon: 55.95, minLat: 16.05, maxLat: 32.5 };

function project(lon, lat) {
    const { minLon, maxLon, minLat, maxLat } = BBOX;
    const x = ((lon - minLon) / (maxLon - minLon)) * VB.w;
    const y = ((maxLat - lat) / (maxLat - minLat)) * VB.h;
    return [x, y];
}

function ringToPath(ring) {
    const pts = ring.map(([lon, lat]) => project(lon, lat));
    const [fx, fy] = pts[0];
    const tail = pts
        .slice(1)
        .map(([px, py]) => `L${px.toFixed(2)} ${py.toFixed(2)}`)
        .join(" ");
    return `M${fx.toFixed(2)} ${fy.toFixed(2)} ${tail}Z`;
}

const HUBS = [
    {
        key: "riyadh",
        label: "RIYADH HQ",
        lon: 46.6753,
        lat: 24.7136,
        hq: true,
        r: 14,
        r2: 7,
        labelDx: 12,
        labelDy: 4,
        fontWeight: "600",
    },
    {
        key: "jeddah",
        label: "JEDDAH",
        lon: 39.1825,
        lat: 21.4858,
        hq: false,
        r: 10,
        r2: 5,
        labelDx: -58,
        labelDy: -14,
    },
    {
        key: "dammam",
        label: "DAMMAM",
        lon: 50.1033,
        lat: 26.4207,
        hq: false,
        r: 10,
        r2: 5,
        labelDx: 10,
        labelDy: 6,
    },
    {
        key: "neom",
        label: "NEOM",
        lon: 35.0,
        lat: 28.05,
        hq: false,
        r: 10,
        r2: 5,
        labelDx: 12,
        labelDy: 4,
    },
    {
        key: "yanbu",
        label: "YANBU",
        lon: 38.0637,
        lat: 24.0892,
        hq: false,
        r: 9,
        r2: 4.5,
        labelDx: -48,
        labelDy: -10,
    },
    {
        key: "jubail",
        label: "JUBAIL",
        lon: 49.6667,
        lat: 27.0174,
        hq: false,
        r: 9,
        r2: 4.5,
        labelDx: -52,
        labelDy: -14,
    },
];

export default function CoverageNetworkMap() {
    const landPath = useMemo(() => ringToPath(KSA_OUTLINE_LONLAT), []);

    const projected = useMemo(
        () =>
            HUBS.map((h) => {
                const [cx, cy] = project(h.lon, h.lat);
                return { ...h, cx, cy };
            }),
        []
    );

    const riyadh = projected.find((p) => p.key === "riyadh");

    return (
        <svg viewBox={`0 0 ${VB.w} ${VB.h}`} width="100%" height="100%" fill="none" aria-label="Saudi Arabia coverage map">
            <title>Saudi Arabia service coverage map</title>

            <path
                d={landPath}
                fill="#0A2540"
                fillOpacity={0.06}
                stroke="#0A2540"
                strokeWidth={1.2}
            />

            <g stroke="#0A2540" strokeWidth={0.3} opacity={0.06}>
                <line x1="0" y1="100" x2="500" y2="100" />
                <line x1="0" y1="200" x2="500" y2="200" />
                <line x1="0" y1="300" x2="500" y2="300" />
                <line x1="0" y1="400" x2="500" y2="400" />
                <line x1="100" y1="0" x2="100" y2="460" />
                <line x1="200" y1="0" x2="200" y2="460" />
                <line x1="300" y1="0" x2="300" y2="460" />
                <line x1="400" y1="0" x2="400" y2="460" />
            </g>

            {riyadh && (
                <g stroke="#E85D04" strokeWidth={0.8} strokeDasharray="3 3" opacity={0.5}>
                    {projected
                        .filter((p) => !p.hq)
                        .map((p) => (
                            <line key={p.key} x1={riyadh.cx} y1={riyadh.cy} x2={p.cx} y2={p.cy} />
                        ))}
                </g>
            )}

            {projected.map((p) => (
                <g key={p.key}>
                    <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.hq ? "#E85D04" : "#1B4D8F"} opacity={0.18} />
                    <circle cx={p.cx} cy={p.cy} r={p.r2} fill={p.hq ? "#E85D04" : "#1B4D8F"} />
                    {p.hq && <circle cx={p.cx} cy={p.cy} r={3} fill="#0A2540" />}
                    <text
                        x={p.cx + p.labelDx}
                        y={p.cy + p.labelDy}
                        fontFamily="JetBrains Mono, ui-monospace, monospace"
                        fontSize={10}
                        fill="#0A2540"
                        fontWeight={p.fontWeight || "400"}
                    >
                        {p.label}
                    </text>
                </g>
            ))}

            <g transform="translate(420, 410)">
                <text fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize={9} fill="#0A2540" opacity={0.6}>
                    N
                </text>
                <line x1="6" y1="-2" x2="6" y2="-12" stroke="#0A2540" strokeWidth={1} opacity={0.6} />
                <path d="M3 -12 L6 -16 L9 -12 Z" fill="#0A2540" opacity={0.6} />
            </g>
        </svg>
    );
}

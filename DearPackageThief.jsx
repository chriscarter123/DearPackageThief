import { useState, useRef, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const DOG_PARKS = [
  { name: "Schuylkill River Dog Run", address: "300 S 25th St, 19103", neighborhood: "Fitler Square", lat: 39.9481, lng: -75.1815, fenced: true, offLeash: true, separateAreas: true, membership: "Free", ground: "Synthetic grass", water: true, amenities: "Fountains, waste bags, separate large/small areas" },
  { name: "Seger Dog Park", address: "1001 Rodman St, 19147", neighborhood: "Washington Square West", lat: 39.9432, lng: -75.1593, fenced: true, offLeash: true, separateAreas: false, membership: "$50/yr suggested", ground: "Artificial turf", water: true, amenities: "Benches, water fountains, seasonal events" },
  { name: "Mario Lanza Dog Park", address: "200 Queen St, 19147", neighborhood: "Queen Village", lat: 39.9412, lng: -75.1483, fenced: true, offLeash: true, separateAreas: true, membership: "Free", ground: "Gravel", water: true, amenities: "Water fountains, benches, tables, night lighting" },
  { name: "Columbus Square Dog Park", address: "1200 Wharton St, 19147", neighborhood: "South Philadelphia", lat: 39.9321, lng: -75.1617, fenced: true, offLeash: true, separateAreas: true, membership: "Free", ground: "Pea gravel / turf", water: true, amenities: "Water fountains, benches, shade trees" },
  { name: "Orianna Hill Dog Park", address: "901 N Orianna St, 19123", neighborhood: "Northern Liberties", lat: 39.966, lng: -75.1417, fenced: true, offLeash: true, separateAreas: false, membership: "Free reg, $50/yr suggested", ground: "Mixed", water: true, amenities: "Tennis balls, water fountain, bowls, trail" },
  { name: "Pop's Playground Dog Park", address: "2171 E Hazzard St, 19125", neighborhood: "Fishtown / Kensington", lat: 39.9748, lng: -75.1241, fenced: true, offLeash: true, separateAreas: false, membership: "Key access required", ground: "Mixed", water: false, amenities: "Key access" },
  { name: "Palmer Doggie Depot", address: "37 E Palmer St, 19125", neighborhood: "Fishtown", lat: 39.9712, lng: -75.1327, fenced: true, offLeash: true, separateAreas: false, membership: "Free", ground: "Dirt and cobblestone", water: true, amenities: "Doggie fountain, solar lighting" },
  { name: "Pretzel Park Dog Run", address: "4300 Silverwood St, 19127", neighborhood: "Manayunk", lat: 40.0259, lng: -75.2243, fenced: true, offLeash: true, separateAreas: false, membership: "Free", ground: "Dirt and wood chips", water: false, amenities: "Fencing" },
  { name: "Roxborough Dog Park", address: "4117 Mitchell St, 19128", neighborhood: "Roxborough", lat: 40.031, lng: -75.2254, fenced: true, offLeash: true, separateAreas: true, membership: "$25+/yr", ground: "Mixed", water: false, amenities: "Separate large/small areas" },
  { name: "Lanier Dog Park", address: "2911 Tasker St, 19145", neighborhood: "Grays Ferry", lat: 39.9377, lng: -75.1854, fenced: true, offLeash: true, separateAreas: true, membership: "$50/yr suggested", ground: "ForeverLawn turf", water: true, amenities: "Toys, water dishes, poop bags, pools (summer)" },
  { name: "Bok Building Dog Park", address: "9th & Dudley St, 19148", neighborhood: "South Philadelphia", lat: 39.9268, lng: -75.1569, fenced: true, offLeash: true, separateAreas: false, membership: "Free", ground: "Mixed", water: true, amenities: "Cement seating, water area, poop station" },
  { name: "Penn's Landing Dog Park", address: "N Columbus Blvd & Market St, 19106", neighborhood: "Old City", lat: 39.9507, lng: -75.1393, fenced: true, offLeash: true, separateAreas: true, membership: "Free", ground: "Mixed", water: true, amenities: "Benches, water stations, river views" },
  { name: "Green Street Dog Park", address: "156 W Wildey St, 19123", neighborhood: "Northern Liberties", lat: 39.967, lng: -75.146, fenced: true, offLeash: true, separateAreas: false, membership: "Membership required", ground: "Mixed", water: false, amenities: "Fenced area, green space" },
  { name: "Chester Avenue Dog Park", address: "Chester Ave & 48th St, 19143", neighborhood: "Cedar Park", lat: 39.9525, lng: -75.2208, fenced: true, offLeash: true, separateAreas: false, membership: "$60/yr + deposit", ground: "Mixed", water: true, amenities: "Kiddie pool, ramps, hurdles, toys" },
  { name: "Clark Park Dog Bowl", address: "4300 Baltimore Ave, 19104", neighborhood: "University City", lat: 39.9485, lng: -75.2108, fenced: false, offLeash: false, separateAreas: false, membership: "Free", ground: "Grass and dirt", water: false, amenities: "Open green space" },
  { name: "The Boozy Mutt", address: "2653 W Girard Ave, 19130", neighborhood: "Brewerytown", lat: 39.9717, lng: -75.18, fenced: true, offLeash: true, separateAreas: false, membership: "Day pass required", ground: "Turf", water: true, amenities: "Bar, restaurant, dog menu" },
];

const COMMUNITY_RESOURCES = [
  { name: "Broad Street Ministry", address: "315 S Broad St, 19107", lat: 39.9469, lng: -75.1657, type: "Meals & Services", phone: "(215) 735-4847", description: "Free meals, mail services, case management, and ID assistance." },
  { name: "Project HOME Hub of Hope", address: "1500 JFK Blvd (Suburban Station), 19102", lat: 39.9543, lng: -75.1676, type: "Shelter & Services", phone: "(215) 232-7272", description: "Drop-in center offering meals, showers, laundry, and connection to housing." },
  { name: "SHARE Food Program", address: "2901 W Hunting Park Ave, 19129", lat: 39.9908, lng: -75.173, type: "Food Pantry", phone: "(215) 223-2220", description: "Food distribution hub supporting 700+ community organizations." },
  { name: "Philabundance", address: "3616 S Galloway St, 19148", lat: 39.9118, lng: -75.1586, type: "Food Bank", phone: "(215) 339-0900", description: "Region's largest hunger relief organization serving 135,000+ weekly." },
  { name: "Health Center #3", address: "555 S 43rd St, 19104", lat: 39.9481, lng: -75.2142, type: "Health Clinic", phone: "(215) 685-7504", description: "City-run health center. Accepts Medicare, Medicaid, and sliding-scale fees." },
  { name: "Health Center #2", address: "1700 S Broad St, 19145", lat: 39.9286, lng: -75.1711, type: "Health Clinic", phone: "(215) 685-1803", description: "Comprehensive primary care, immunizations, and women's health." },
  { name: "Health Center #5", address: "1900 N 20th St, 19121", lat: 39.9812, lng: -75.1711, type: "Health Clinic", phone: "(215) 685-2133", description: "Family medicine, pediatrics, behavioral health, and dental care." },
  { name: "Health Center #10", address: "2230 Cottman Ave, 19149", lat: 40.0537, lng: -75.0981, type: "Health Clinic", phone: "(215) 685-0639", description: "Primary care, pharmacy, and WIC services in Northeast Philly." },
  { name: "Prevention Point Philadelphia", address: "2913 Kensington Ave, 19134", lat: 39.9942, lng: -75.1282, type: "Health & Harm Reduction", phone: "(215) 634-5272", description: "Harm reduction services, Narcan, HIV/Hep C testing, and case management." },
  { name: "MANNA", address: "420 N 20th St, 19130", lat: 39.9602, lng: -75.1723, type: "Nutrition Services", phone: "(215) 496-2662", description: "Medically tailored meals for people with serious illnesses." },
  { name: "People's Emergency Center", address: "325 N 39th St, 19104", lat: 39.958, lng: -75.2041, type: "Shelter & Housing", phone: "(267) 777-5816", description: "Emergency housing, workforce development, and early childhood education." },
  { name: "Sunday Breakfast Rescue Mission", address: "302 N 13th St, 19107", lat: 39.9582, lng: -75.1581, type: "Shelter & Meals", phone: "(215) 922-6400", description: "Emergency shelter, three daily meals, recovery programs, and job training." },
  { name: "Bethesda Project", address: "1630 S Broad St, 19145", lat: 39.9303, lng: -75.1703, type: "Shelter & Services", phone: "(215) 985-1600", description: "Shelter and supportive housing for individuals experiencing homelessness." },
  { name: "Chosen 300 Ministries", address: "Locations vary", lat: 39.9526, lng: -75.1652, type: "Meals & Outreach", phone: "(215) 382-1231", description: "Outdoor feeding and resource distribution at 15+ locations." },
  { name: "Philadelphia FIGHT", address: "1233 Locust St, 19107", lat: 39.9464, lng: -75.161, type: "Health Clinic", phone: "(215) 985-4448", description: "Primary care, HIV services, dental, and behavioral health for all." },
  { name: "Benefits Data Trust", address: "30 S 15th St, 19102", lat: 39.951, lng: -75.1654, type: "Benefits Enrollment", phone: "(844) 848-4376", description: "Help enrolling in SNAP, Medicaid, LIHEAP, and other benefit programs." },
];

const ZIP_COORDS = {
  "19101":{lat:39.9526,lng:-75.1652},"19102":{lat:39.9535,lng:-75.1681},"19103":{lat:39.9509,lng:-75.1726},
  "19104":{lat:39.9571,lng:-75.2011},"19106":{lat:39.9465,lng:-75.1441},"19107":{lat:39.9521,lng:-75.1583},
  "19109":{lat:39.9498,lng:-75.1629},"19110":{lat:39.9526,lng:-75.1652},"19111":{lat:40.0581,lng:-75.0749},
  "19112":{lat:39.8914,lng:-75.1764},"19113":{lat:39.8685,lng:-75.2526},"19114":{lat:40.0714,lng:-74.9975},
  "19115":{lat:40.0898,lng:-75.0419},"19116":{lat:40.1176,lng:-75.0094},"19118":{lat:40.0779,lng:-75.2094},
  "19119":{lat:40.0596,lng:-75.1859},"19120":{lat:40.0345,lng:-75.1194},"19121":{lat:39.9786,lng:-75.1744},
  "19122":{lat:39.9726,lng:-75.1487},"19123":{lat:39.964,lng:-75.1486},"19124":{lat:40.0215,lng:-75.0983},
  "19125":{lat:39.975,lng:-75.1306},"19126":{lat:40.0557,lng:-75.1437},"19127":{lat:40.0263,lng:-75.2244},
  "19128":{lat:40.0462,lng:-75.2261},"19129":{lat:40.011,lng:-75.184},"19130":{lat:39.967,lng:-75.1752},
  "19131":{lat:39.9853,lng:-75.2329},"19132":{lat:40.0032,lng:-75.1723},"19133":{lat:39.9929,lng:-75.1389},
  "19134":{lat:39.993,lng:-75.1082},"19135":{lat:40.0263,lng:-75.0476},"19136":{lat:40.0468,lng:-75.0266},
  "19137":{lat:39.9987,lng:-75.0717},"19138":{lat:40.0556,lng:-75.1612},"19139":{lat:39.9614,lng:-75.2301},
  "19140":{lat:40.0125,lng:-75.1479},"19141":{lat:40.038,lng:-75.1535},"19142":{lat:39.9225,lng:-75.235},
  "19143":{lat:39.9398,lng:-75.2267},"19144":{lat:40.0362,lng:-75.1764},"19145":{lat:39.9168,lng:-75.1825},
  "19146":{lat:39.9392,lng:-75.1774},"19147":{lat:39.9359,lng:-75.154},"19148":{lat:39.9166,lng:-75.1534},
  "19149":{lat:40.0375,lng:-75.0667},"19150":{lat:40.0726,lng:-75.1664},"19151":{lat:39.9721,lng:-75.2611},
  "19152":{lat:40.0645,lng:-75.0517},"19153":{lat:39.8995,lng:-75.2236},"19154":{lat:40.1019,lng:-74.9805},
};

function haversine(lat1, lng1, lat2, lng2) {
  const R = 3959;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearest(lat, lng, items, count = 3) {
  return items.map((item) => ({ ...item, distance: haversine(lat, lng, item.lat, item.lng) })).sort((a, b) => a.distance - b.distance).slice(0, count);
}

// ─── ICONS ───────────────────────────────────────────────────────────────────
const PackageIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

const PawIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="8" cy="6" rx="2.5" ry="3" /><ellipse cx="16" cy="6" rx="2.5" ry="3" />
    <ellipse cx="4.5" cy="13" rx="2" ry="2.5" /><ellipse cx="19.5" cy="13" rx="2" ry="2.5" />
    <path d="M12 22c-3 0-5-2.5-5-5 0-1.5 1-3 2.5-3.5C10.5 13 11 12 12 12s1.5 1 2.5 1.5C16 14 17 15.5 17 17c0 2.5-2 5-5 5z" />
  </svg>
);

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const PrinterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function DogParkCard({ park, rank }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #f5f0f0 0%, #f0e8e5 100%)",
      border: "1px solid #d8ccc0",
      borderRadius: 14,
      padding: "22px 26px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 12, right: 16, background: "#8b4513", color: "#fff", borderRadius: 20, padding: "2px 12px", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>
        {park.distance.toFixed(1)} mi
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <div style={{ width: 30, height: 30, background: "#8b4513", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", flexShrink: 0 }}>
          {rank}
        </div>
        <h3 style={{ margin: 0, fontSize: 17, fontFamily: "'Libre Baskerville', 'Georgia', serif", fontWeight: 700, color: "#2c1810", lineHeight: 1.2 }}>
          {park.name}
        </h3>
      </div>
      <p style={{ margin: "4px 0 12px 40px", fontSize: 12, color: "#7a6050", fontFamily: "'IBM Plex Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
        <MapPinIcon /> {park.address} · {park.neighborhood}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginLeft: 40, marginBottom: 12 }}>
        {[
          { label: "Fenced", val: park.fenced },
          { label: "Off-Leash", val: park.offLeash },
          { label: "Sm/Lg Areas", val: park.separateAreas },
          { label: "Water", val: park.water },
        ].map(({ label, val }) => (
          <span key={label} style={{
            display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11, fontFamily: "'IBM Plex Sans', sans-serif",
            padding: "2px 9px", borderRadius: 16, fontWeight: 500,
            background: val ? "#dcedc8" : "#fce4ec", color: val ? "#33691e" : "#880e4f",
          }}>
            {val ? <CheckIcon /> : <XIcon />} {label}
          </span>
        ))}
      </div>
      <div style={{ marginLeft: 40 }}>
        <p style={{ margin: "3px 0", fontSize: 12, color: "#4a3828", fontFamily: "'IBM Plex Sans', sans-serif" }}>
          <strong style={{ color: "#2c1810" }}>Ground:</strong> {park.ground} · <strong style={{ color: "#2c1810" }}>Access:</strong> {park.membership}
        </p>
        <p style={{ margin: "3px 0 0", fontSize: 12, color: "#4a3828", fontFamily: "'IBM Plex Sans', sans-serif" }}>
          <strong style={{ color: "#2c1810" }}>Amenities:</strong> {park.amenities}
        </p>
      </div>
    </div>
  );
}

function ResourceCard({ resource }) {
  const typeColors = {
    "Food Pantry": { bg: "#dcedc8", fg: "#33691e", border: "#558b2f" },
    "Food Bank": { bg: "#dcedc8", fg: "#33691e", border: "#558b2f" },
    "Health Clinic": { bg: "#bbdefb", fg: "#0d47a1", border: "#1565c0" },
    "Health & Harm Reduction": { bg: "#e1bee7", fg: "#4a148c", border: "#7b1fa2" },
    "Nutrition Services": { bg: "#ffe0b2", fg: "#e65100", border: "#ef6c00" },
    "Shelter & Services": { bg: "#ffcdd2", fg: "#b71c1c", border: "#c62828" },
    "Shelter & Housing": { bg: "#ffcdd2", fg: "#b71c1c", border: "#c62828" },
    "Shelter & Meals": { bg: "#ffcdd2", fg: "#b71c1c", border: "#c62828" },
    "Meals & Services": { bg: "#fff9c4", fg: "#f57f17", border: "#f9a825" },
    "Meals & Outreach": { bg: "#fff9c4", fg: "#f57f17", border: "#f9a825" },
    "Benefits Enrollment": { bg: "#d1c4e9", fg: "#311b92", border: "#4527a0" },
  };
  const tc = typeColors[resource.type] || { bg: "#f0f0f0", fg: "#555", border: "#888" };

  return (
    <div style={{
      background: "#faf8f6",
      border: "1px solid #e0d8d0",
      borderRadius: 12,
      padding: "18px 22px",
      borderLeft: `4px solid ${tc.border}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
        <div>
          <span style={{ display: "inline-block", fontSize: 10, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", padding: "2px 10px", borderRadius: 10, background: tc.bg, color: tc.fg, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
            {resource.type}
          </span>
          <h4 style={{ margin: "4px 0", fontSize: 15, fontFamily: "'Libre Baskerville', 'Georgia', serif", fontWeight: 700, color: "#1a1210" }}>
            {resource.name}
          </h4>
        </div>
        <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#8b4513", fontWeight: 500, whiteSpace: "nowrap" }}>
          {resource.distance.toFixed(1)} mi
        </span>
      </div>
      <p style={{ margin: "5px 0", fontSize: 13, color: "#5a4838", fontFamily: "'IBM Plex Sans', sans-serif", lineHeight: 1.45 }}>
        {resource.description}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6, fontSize: 12, color: "#6a5a48", fontFamily: "'IBM Plex Sans', sans-serif" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><MapPinIcon /> {resource.address}</span>
        {resource.phone && <span style={{ display: "flex", alignItems: "center", gap: 4 }}><PhoneIcon /> {resource.phone}</span>}
      </div>
    </div>
  );
}

function GreetingCard({ park, resources, zipCode }) {
  const cardRef = useRef(null);

  const handlePrint = () => {
    const win = window.open("", "", "width=900,height=700");
    win.document.write(`<!DOCTYPE html><html><head><title>Dear Package Thief</title>
      <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
      <style>
        @page { size: 7in 5in landscape; margin: 0; }
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'IBM Plex Sans', sans-serif; }
        .card { width: 7in; height: 5in; padding: 0.45in 0.5in; position: relative; overflow: hidden;
          background: #faf5ef; border: 3px solid #2c1810; }
        .card::before { content: ''; position: absolute; inset: 6px; border: 1px solid #d5c4a8; pointer-events: none; }
        .stamp { position: absolute; top: 18px; right: 22px; width: 56px; height: 56px; border: 2px solid #8b4513;
          display: flex; align-items: center; justify-content: center; font-size: 28px;
          transform: rotate(8deg); opacity: 0.7; }
        .title { font-family: 'Libre Baskerville', serif; font-size: 24px; font-weight: 700; color: #2c1810;
          margin: 0 0 2px; }
        .tagline { font-family: 'JetBrains Mono', monospace; font-size: 9px; color: #8b4513;
          text-transform: uppercase; letter-spacing: 3px; margin-bottom: 12px; }
        .divider { border: none; border-top: 1px solid #d5c4a8; margin: 10px 0; }
        .section-title { font-family: 'JetBrains Mono', monospace; font-size: 8px; color: #8b4513;
          text-transform: uppercase; letter-spacing: 2px; margin: 8px 0 4px; }
        .park-name { font-family: 'Libre Baskerville', serif; font-size: 14px; font-weight: 700; color: #2c1810; }
        .detail { font-size: 10px; color: #4a3828; margin: 1.5px 0; line-height: 1.4; }
        .resources-list { list-style: none; padding: 0; margin: 4px 0; }
        .resources-list li { font-size: 9.5px; color: #4a3828; padding: 2.5px 0; border-bottom: 1px dotted #d5c4a8; }
        .resources-list li:last-child { border-bottom: none; }
        .res-name { font-weight: 600; }
        .res-type { font-family: 'JetBrains Mono', monospace; font-size: 7.5px; color: #8b4513; text-transform: uppercase; }
        .message-area { margin-top: 10px; padding: 8px 12px; background: #fff; border-radius: 6px;
          border: 1px dashed #c4a882; min-height: 44px; }
        .message-label { font-family: 'JetBrains Mono', monospace; font-size: 7px; color: #b09070;
          text-transform: uppercase; letter-spacing: 2px; }
        .footer { position: absolute; bottom: 12px; left: 0.5in; right: 0.5in; display: flex; justify-content: space-between;
          font-family: 'JetBrains Mono', monospace; font-size: 7px; color: #b09070; letter-spacing: 1px; }
        .cols { display: flex; gap: 20px; }
        .col { flex: 1; }
      </style>
    </head><body><div class="card">
      <div class="stamp">📦</div>
      <div class="tagline">A greeting card for your porch pirate</div>
      <div class="title">Dear Package Thief,</div>
      <hr class="divider">
      <div class="cols">
        <div class="col">
          <div class="section-title">🐕 Nearest Dog Park — Maybe take a walk?</div>
          <div class="park-name">${park.name}</div>
          <div class="detail">${park.address}</div>
          <div class="detail">${park.neighborhood} · ${park.distance.toFixed(1)} mi away</div>
          <div class="detail">${park.fenced ? '✓ Fenced' : '✗ Not Fenced'} · ${park.offLeash ? '✓ Off-Leash' : '✗ On-Leash'} · ${park.water ? '✓ Water' : '✗ No Water'}</div>
          <div class="detail"><em>${park.ground} · ${park.membership}</em></div>
          <div class="message-area">
            <div class="message-label">Your personal message</div>
          </div>
        </div>
        <div class="col">
          <div class="section-title">❤️ We all need help sometimes</div>
          <ul class="resources-list">
            ${resources.map(r => `<li><span class="res-name">${r.name}</span> <span class="res-type">${r.type}</span><br/>${r.address} · ${r.distance.toFixed(1)} mi${r.phone ? ` · ${r.phone}` : ''}<br/><em style="font-size:8.5px;color:#6a5a48">${r.description}</em></li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="footer">
        <span>DEAR PACKAGE THIEF · ZIP ${zipCode}</span>
        <span>dearpackagethief.com</span>
      </div>
    </div></body></html>`);
    win.document.close();
    setTimeout(() => { win.print(); win.close(); }, 600);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: "'Libre Baskerville', Georgia, serif", fontSize: 24, fontWeight: 700, color: "#2c1810" }}>
            Your Greeting Card
          </h2>
          <p style={{ margin: "2px 0 0", fontSize: 13, color: "#7a6050", fontFamily: "'IBM Plex Sans', sans-serif" }}>
            Print it. Leave it on the porch. Kill 'em with kindness.
          </p>
        </div>
        <button onClick={handlePrint} style={{
          display: "flex", alignItems: "center", gap: 8, padding: "12px 24px", background: "#2c1810", color: "#faf5ef",
          border: "none", borderRadius: 8, fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14, fontWeight: 600,
          cursor: "pointer", transition: "all 0.2s", letterSpacing: 0.5,
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "#4a2820"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#2c1810"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          <PrinterIcon /> Print Card
        </button>
      </div>

      {/* Card Preview */}
      <div ref={cardRef} style={{
        background: "#faf5ef",
        borderRadius: 16, border: "3px solid #2c1810", padding: "32px 36px", position: "relative", overflow: "hidden",
        boxShadow: "0 8px 32px rgba(44,24,16,0.12), 0 2px 8px rgba(44,24,16,0.08)",
      }}>
        {/* Inner border */}
        <div style={{ position: "absolute", inset: 8, border: "1px solid #d5c4a8", borderRadius: 10, pointerEvents: "none" }} />
        {/* Stamp */}
        <div style={{ position: "absolute", top: 16, right: 20, width: 54, height: 54, border: "2px solid #8b4513", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, transform: "rotate(8deg)", opacity: 0.6 }}>📦</div>

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#8b4513", textTransform: "uppercase", letterSpacing: 3, marginBottom: 4 }}>
          A greeting card for your porch pirate
        </div>
        <h3 style={{ fontFamily: "'Libre Baskerville', Georgia, serif", fontSize: 28, fontWeight: 700, color: "#2c1810", margin: "0 0 4px" }}>
          Dear Package Thief,
        </h3>
        <hr style={{ border: "none", borderTop: "1px solid #d5c4a8", margin: "12px 0 16px" }} />

        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {/* Left column */}
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#8b4513", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>
              🐕 Nearest Dog Park — Maybe take a walk?
            </div>
            <div style={{ fontFamily: "'Libre Baskerville', Georgia, serif", fontSize: 18, fontWeight: 700, color: "#2c1810" }}>{park.name}</div>
            <p style={{ fontSize: 13, color: "#4a3828", margin: "4px 0", fontFamily: "'IBM Plex Sans', sans-serif" }}>{park.address}</p>
            <p style={{ fontSize: 12, color: "#7a6050", margin: "2px 0", fontFamily: "'IBM Plex Sans', sans-serif" }}>
              {park.neighborhood} · {park.distance.toFixed(1)} mi away
            </p>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              {[
                park.fenced && "Fenced",
                park.offLeash && "Off-Leash",
                park.water && "Water",
                park.separateAreas && "Sm/Lg Areas",
              ].filter(Boolean).map(t => (
                <span key={t} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 8, background: "#dcedc8", color: "#33691e", fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 500 }}>✓ {t}</span>
              ))}
            </div>

            {/* Message area */}
            <div style={{ marginTop: 16, padding: "14px 18px", background: "#fff", borderRadius: 8, border: "1px dashed #c4a882", minHeight: 60 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#b09070", textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 }}>
                Your personal message
              </div>
              <p style={{ fontSize: 13, color: "#8a7050", fontStyle: "italic", fontFamily: "'IBM Plex Sans', sans-serif", margin: 0 }}>
                (Coming soon — write your own message here)
              </p>
            </div>
          </div>

          {/* Right column */}
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#8b4513", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>
              ❤️ We all need help sometimes
            </div>
            {resources.map((r, i) => (
              <div key={i} style={{ padding: "7px 0", borderBottom: i < resources.length - 1 ? "1px dotted #d5c4a8" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                  <strong style={{ fontSize: 13, fontFamily: "'IBM Plex Sans', sans-serif", color: "#2c1810" }}>{r.name}</strong>
                  <span style={{ fontSize: 9, fontFamily: "'JetBrains Mono', monospace", color: "#8b4513", textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.type}</span>
                </div>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "#5a4838", fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  {r.address} · {r.distance.toFixed(1)} mi{r.phone ? ` · ${r.phone}` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#b09070", letterSpacing: 1 }}>
          <span>DEAR PACKAGE THIEF · ZIP {zipCode}</span>
          <span>dearpackagethief.com</span>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function DearPackageThiefApp() {
  const [zip, setZip] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const resultsRef = useRef(null);

  const handleSearch = () => {
    const cleanZip = zip.trim();
    if (!/^\d{5}$/.test(cleanZip)) {
      setError("Please enter a valid 5-digit Philadelphia ZIP code.");
      setResults(null);
      return;
    }
    const coords = ZIP_COORDS[cleanZip];
    if (!coords) {
      setError("This ZIP code isn't in our Philadelphia database. Try a Philly ZIP (19101\u201319154).");
      setResults(null);
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      const nearParks = findNearest(coords.lat, coords.lng, DOG_PARKS, 3);
      const nearResources = findNearest(coords.lat, coords.lng, COMMUNITY_RESOURCES, 5);
      setResults({ parks: nearParks, resources: nearResources, zip: cleanZip });
      setLoading(false);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }, 500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f0ea", fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* ─ HERO ─ */}
      <div style={{
        minHeight: results ? 300 : "100vh",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(175deg, #1a0e08 0%, #2c1810 35%, #4a2820 100%)",
        position: "relative", overflow: "hidden", transition: "min-height 0.6s ease",
        padding: "48px 20px",
      }}>
        {/* Scattered package emojis */}
        {["📦","📦","📦","📦","📦","📦"].map((emoji, i) => (
          <div key={i} style={{
            position: "absolute", opacity: 0.05, fontSize: [50, 35, 65, 42, 55, 38][i],
            top: `${[8, 30, 65, 80, 18, 52][i]}%`,
            left: `${[6, 88, 12, 78, 55, 38][i]}%`,
            transform: `rotate(${[15, -25, 40, -10, 30, -35][i]}deg)`,
            pointerEvents: "none",
          }}>{emoji}</div>
        ))}

        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 600, width: "100%" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#8b451320", padding: "6px 16px", borderRadius: 6,
            color: "#c4956a", fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
            textTransform: "uppercase", letterSpacing: 3, marginBottom: 24,
            border: "1px solid #8b451330",
          }}>
            <PackageIcon /> Philadelphia, PA
          </div>

          <h1 style={{
            fontFamily: "'Libre Baskerville', Georgia, serif", fontWeight: 700,
            fontSize: results ? 34 : 52, color: "#faf5ef", margin: "0 0 8px",
            lineHeight: 1.15, transition: "font-size 0.4s ease",
          }}>
            Dear Package Thief,
          </h1>
          <p style={{
            fontFamily: "'IBM Plex Sans', sans-serif", fontSize: results ? 13 : 17,
            color: "#a08a70", margin: "0 0 12px", lineHeight: 1.5,
            transition: "font-size 0.4s ease", maxWidth: 460, marginLeft: "auto", marginRight: "auto",
          }}>
            A printable greeting card for your neighborhood porch pirate — with local dog parks and community resources, because maybe they just need a little help.
          </p>

          {!results && (
            <p style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
              color: "#6a5a48", margin: "0 0 32px", letterSpacing: 0.5,
            }}>
              Kill 'em with kindness. And information.
            </p>
          )}

          <div style={{
            display: "flex", gap: 10, maxWidth: 400, margin: "0 auto",
            flexDirection: "row", alignItems: "stretch",
          }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                value={zip}
                onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Your ZIP code"
                style={{
                  width: "100%", padding: "14px 16px", borderRadius: 8,
                  border: "2px solid #8b451340", background: "#ffffff0d",
                  color: "#faf5ef", fontSize: 17, fontFamily: "'JetBrains Mono', monospace",
                  outline: "none", boxSizing: "border-box", letterSpacing: 2,
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "#8b4513"}
                onBlur={e => e.target.style.borderColor = "#8b451340"}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              style={{
                padding: "14px 24px", borderRadius: 8, border: "2px solid #8b4513",
                background: loading ? "#5a3018" : "#8b4513", color: "#faf5ef",
                fontSize: 15, fontWeight: 600, fontFamily: "'IBM Plex Sans', sans-serif",
                cursor: loading ? "wait" : "pointer", transition: "all 0.2s",
                whiteSpace: "nowrap", letterSpacing: 0.5,
              }}
              onMouseEnter={e => !loading && (e.currentTarget.style.background = "#6a3510")}
              onMouseLeave={e => !loading && (e.currentTarget.style.background = "#8b4513")}
            >
              {loading ? "Finding..." : "Make Card"}
            </button>
          </div>

          {error && (
            <p style={{ color: "#e8a0a0", marginTop: 14, fontSize: 13, fontFamily: "'IBM Plex Sans', sans-serif" }}>
              {error}
            </p>
          )}
        </div>
      </div>

      {/* ─ RESULTS ─ */}
      {results && (
        <div ref={resultsRef} style={{ maxWidth: 860, margin: "0 auto", padding: "44px 20px 60px" }}>

          {/* Greeting Card — featured first */}
          <div style={{ marginBottom: 52 }}>
            <GreetingCard park={results.parks[0]} resources={results.resources} zipCode={results.zip} />
          </div>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "48px 0 36px" }}>
            <div style={{ flex: 1, height: 1, background: "#d5c4a8" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#8b4513", textTransform: "uppercase", letterSpacing: 3, whiteSpace: "nowrap" }}>
              Full Details
            </span>
            <div style={{ flex: 1, height: 1, background: "#d5c4a8" }} />
          </div>

          {/* Dog Parks */}
          <div style={{ marginBottom: 44 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div style={{ width: 38, height: 38, background: "#8b4513", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#faf5ef" }}>
                <PawIcon />
              </div>
              <div>
                <h2 style={{ margin: 0, fontFamily: "'Libre Baskerville', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#2c1810" }}>
                  Nearest Dog Parks
                </h2>
                <p style={{ margin: 0, fontSize: 12, color: "#7a6050", fontFamily: "'JetBrains Mono', monospace" }}>
                  from ZIP {results.zip} — fresh air does wonders
                </p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {results.parks.map((park, i) => (
                <DogParkCard key={park.name} park={park} rank={i + 1} />
              ))}
            </div>
          </div>

          {/* Community Resources */}
          <div style={{ marginBottom: 44 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div style={{ width: 38, height: 38, background: "#b71c1c", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                <HeartIcon />
              </div>
              <div>
                <h2 style={{ margin: 0, fontFamily: "'Libre Baskerville', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#2c1810" }}>
                  Community Resources
                </h2>
                <p style={{ margin: 0, fontSize: 12, color: "#7a6050", fontFamily: "'JetBrains Mono', monospace" }}>
                  shelters, food, health & benefits nearby
                </p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {results.resources.map((r, i) => (
                <ResourceCard key={i} resource={r} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─ FOOTER ─ */}
      <footer style={{
        textAlign: "center", padding: "28px 20px",
        background: "#1a0e08", color: "#6a5a48",
        fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
        letterSpacing: 1.5, lineHeight: 1.8,
      }}>
        DEAR PACKAGE THIEF · PHILADELPHIA, PA<br/>
        <span style={{ color: "#4a3828" }}>Data from OpenDataPhilly, BringFido & community sources · Not affiliated with any porch pirate</span>
      </footer>
    </div>
  );
}

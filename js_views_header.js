// Đầu trang: danh hiệu + hình nhân vật ngồi thiền tu luyện
const AURA = ["#9fb8ad", "#6fae9a", "#5aa0d8", "#d9b44a", "#b07ad9", "#e86a5a"]; // màu linh quang theo cảnh giới
function cultivatorSvg() {
  const c = S.dead ? "#777" : AURA[S.realm] || AURA[0], full = !S.dead && S.qi >= need();
  const dots = S.dead ? "" : Array.from({ length: 7 }, (_, i) => `<circle class="qd" cx="${40 + i * 20}" cy="150" r="${2 + (i % 3)}" style="animation-delay:${(i * 0.45).toFixed(2)}s"/>`).join("");
  return `<svg viewBox="0 0 200 170" role="img" aria-label="Nhân vật ngồi thiền tu luyện">
    <defs><radialGradient id="ag"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
    <circle class="aura" cx="100" cy="92" r="72" fill="url(#ag)"/>
    <circle class="ring" cx="100" cy="92" r="58" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="3 7"/>
    <g fill="${c}">${dots}</g>
    <ellipse cx="100" cy="150" rx="62" ry="9" fill="#000" opacity=".25"/>
    <ellipse cx="100" cy="146" rx="52" ry="10" fill="#6b4a2f"/>
    <g class="body">
      <path d="M52 140 Q100 112 148 140 Q100 152 52 140Z" fill="#3c5a66"/>
      <path d="M80 80 Q100 72 120 80 L134 134 Q100 144 66 134Z" fill="#4c7280"/>
      <path d="M100 78 L90 112 M100 78 L110 112" stroke="#e8e0cc" stroke-width="2" fill="none"/>
      <path d="M82 84 Q66 104 88 124 Q100 128 112 124 Q134 104 118 84" fill="none" stroke="#4c7280" stroke-width="9" stroke-linecap="round"/>
      <circle cx="100" cy="124" r="5" fill="#f0d9b5"/>
      <rect x="95" y="66" width="10" height="10" fill="#f0d9b5"/>
      <circle cx="100" cy="56" r="14" fill="#f0d9b5"/>
      <path d="M86 54 Q88 38 100 38 Q112 38 114 54 Q108 46 100 46 Q92 46 86 54Z" fill="#1d1d1d"/>
      <circle cx="100" cy="34" r="6" fill="#1d1d1d"/><rect x="92" y="33" width="16" height="2" fill="${c}"/>
      <path d="M93 57 q2 2 4 0 M103 57 q2 2 4 0" stroke="#333" stroke-width="1.2" fill="none"/>
      <circle class="dan" cx="100" cy="104" r="3" fill="${c}"/>
    </g>
  </svg>`;
}
function cultivator() { // ảnh nhân vật ngồi thiền (char_nam.jpg / char_nu.jpg); thiếu ảnh thì dùng hình vẽ SVG
  const c = S.dead ? "#777" : AURA[S.realm] || AURA[0], full = !S.dead && S.qi >= need();
  const sparks = S.dead ? "" : Array.from({ length: 8 }, (_, i) => `<i style="left:${10 + i * 11}%;animation-delay:${(i * 0.4).toFixed(1)}s"></i>`).join("");
  return `<div class="cult${S.dead ? " dead" : ""}${full ? " full" : ""}" style="--aura:${c}">
  <div class="pic"><div class="glow"></div><img src="char_${S.gender === "nu" ? "nu" : "nam"}.jpg" alt="Nhân vật ngồi thiền" onerror="this.parentNode.innerHTML=cultivatorSvg()"><div class="sparks">${sparks}</div></div>
  <div class="cap">${S.dead ? "Đã tọa hóa" : full ? "Linh khí viên mãn — có thể đột phá!" : "Đang tu luyện…"}</div></div>`;
}
function renderHeader() {
  $("title").textContent = `${R().name} tầng ${S.layer}${S.dead ? " · Đã tọa hóa" : ""} · ${S.age} tuổi · ${O().name}`;
  $("portrait").innerHTML = cultivator() + `<div class="tags">${imgTag("realms", R().name)}${imgTag("roots", RT().name)}${imgTag("physiques", PH().name)}
    <small>${RT().name}${RT().hidden && S.awake ? " (Hỗn Độn đã thức tỉnh)" : ""} · ${PH().name}${S.home ? ` · Quê: ${S.home}` : ""}${S.sectName ? ` · ${S.sectName}` : ""}</small></div>`;
}
function showScene(group, name, text) { $("scene").hidden = false; $("scene").innerHTML = `${imgTag(group, name, "big")}<p>${text}</p>`; }

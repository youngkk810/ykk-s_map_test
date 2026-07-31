const places = [
  {
    id: "haeundae-edu",
    name: "부산광역시 해운대교육지원청",
    category: "고향 · 성장",
    emoji: "🌊",
    lat: 35.1768665,
    lng: 129.1753582,
    description: "학창시절까지 부산에서 보낸 김영경의 뿌리가 닿아 있는 해운대 지역입니다.",
    address: "부산광역시 해운대구 세실로 137"
  },
  {
    id: "knue",
    name: "한국교원대학교",
    category: "대학 · 졸업",
    emoji: "🎓",
    lat: 36.6098093,
    lng: 127.3598856,
    description: "교원 양성의 명문, 한국교원대학교를 졸업하며 교사의 꿈을 키웠습니다.",
    address: "충청북도 청주시 흥덕구 강내면 태성탑연로 250"
  },
  {
    id: "seowon-ms",
    name: "청주 서원중학교",
    category: "직장 · 지리교사",
    emoji: "🗺️",
    lat: 36.6315059,
    lng: 127.4345144,
    description: "현재 충청북도 청주에서 지리교사로 열정적으로 가르치고 있는 학교입니다.",
    address: "충청북도 청주시 흥덕구 가경로189번길 61"
  },
  {
    id: "kongju-univ",
    name: "국립공주대학교",
    category: "연수 · 자격",
    emoji: "📚",
    lat: 36.4682808,
    lng: 127.1401671,
    description: "1급 정교사 자격연수 과정을 수료하며 전문성을 한층 더 키우고 있습니다.",
    address: "충청남도 공주시 공주대학로 56"
  },
  {
    id: "jyp",
    name: "JYP 엔터테인먼트 사옥",
    category: "팬 · 소속사",
    emoji: "🎤",
    lat: 37.52428,
    lng: 127.1276443,
    description: "스트레이 키즈(Stray Kids)가 소속된 JYP의 본사, K-pop의 심장부입니다.",
    address: "서울특별시 강동구 강동대로 205 (성내동, JYP Center)"
  },
  {
    id: "kspo-dome",
    name: "올림픽공원 KSPO DOME",
    category: "콘서트 · 이번 주말",
    emoji: "🎵",
    lat: 37.5154371,
    lng: 127.1288645,
    description: "이번 주말, 스트레이 키즈 콘서트를 보러 서울로 향하는 설레는 목적지입니다.",
    address: "서울특별시 송파구 올림픽로 424"
  },
  {
    id: "gupo-station",
    name: "KTX 구포역",
    category: "여행 · 귀향",
    emoji: "🚄",
    lat: 35.2053084,
    lng: 128.9973006,
    description: "다음 주 연수가 끝난 뒤 KTX를 타고 고향 부산으로 돌아가는 출발역입니다.",
    address: "부산광역시 북구 구포만세길 82"
  }
];

const map = L.map("map", {
  scrollWheelZoom: true
}).setView([36.2, 127.5], 7);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const markerMap = new Map();

function createPopupContent(place) {
  return `
    <div class="popup">
      <div class="popup-header">
        <span class="popup-emoji">${place.emoji}</span>
        <strong class="popup-title">${place.name}</strong>
      </div>
      <span class="popup-category">${place.category}</span>
      <p class="popup-desc">${place.description}</p>
      <p class="popup-address">📍 ${place.address}</p>
    </div>
  `;
}

function createEmojiIcon(emoji) {
  return L.divIcon({
    className: "emoji-marker",
    html: `<span>${emoji}</span>`,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -18]
  });
}

places.forEach((place) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: createEmojiIcon(place.emoji)
  })
    .addTo(map)
    .bindPopup(createPopupContent(place), {
      maxWidth: 320,
      minWidth: 240
    });

  markerMap.set(place.id, marker);
});

const bounds = L.latLngBounds(places.map((place) => [place.lat, place.lng]));
map.fitBounds(bounds, { padding: [50, 50] });

const placeList = document.getElementById("place-list");

places.forEach((place) => {
  const item = document.createElement("li");
  item.innerHTML = `
    <button type="button" class="place-item" data-id="${place.id}">
      <span class="emoji">${place.emoji}</span>
      <span class="name">${place.name}</span>
      <span class="category">${place.category}</span>
    </button>
  `;
  placeList.appendChild(item);

  item.querySelector("button").addEventListener("click", () => {
    document.querySelectorAll(".place-item").forEach((el) => el.classList.remove("active"));
    item.querySelector("button").classList.add("active");

    const marker = markerMap.get(place.id);
    map.setView([place.lat, place.lng], 13, { animate: true });
    marker.openPopup();
  });
});

// Patagonia Landmarks Data
const landmarks = [
    {
        id: 1,
        name: "Torres del Paine National Park",
        lat: -50.9423,
        lng: -73.4068,
        type: "national-park",
        icon: "🏞️",
        description: "One of the most spectacular national parks in the world. Famous for the three granite towers, turquoise lakes, and incredible wildlife. Perfect for hiking and camping.",
        highlights: "Hiking trails, Torres viewpoint, Grey Glacier, wildlife watching"
    },
    {
        id: 2,
        name: "Perito Moreno Glacier",
        lat: -50.4696,
        lng: -73.0303,
        type: "glacier",
        icon: "🧊",
        description: "A massive advancing glacier, one of the few in the world still growing. Watch huge chunks of ice calve into the lake with thunderous crashes.",
        highlights: "Ice trekking, viewing platforms, boat tours"
    },
    {
        id: 3,
        name: "El Chaltén",
        lat: -49.3319,
        lng: -72.8864,
        type: "town",
        icon: "🏘️",
        description: "Argentina's trekking capital, nestled at the base of the Andes. Gateway to Mount Fitz Roy and Cerro Torre. Great campervan facilities and hiking trails.",
        highlights: "Fitz Roy hike, Laguna de los Tres, restaurants, gear shops"
    },
    {
        id: 4,
        name: "Mount Fitz Roy",
        lat: -49.2708,
        lng: -73.0453,
        type: "viewpoint",
        icon: "⛰️",
        description: "Iconic jagged mountain peak. The sunrise hike to Laguna de los Tres offers one of the most breathtaking views in Patagonia.",
        highlights: "Laguna de los Tres, sunrise views, photography"
    },
    {
        id: 5,
        name: "Marble Caves (Cuevas de Mármol)",
        lat: -46.6578,
        lng: -72.6264,
        type: "viewpoint",
        icon: "⛰️",
        description: "Stunning natural marble formations carved by water over 6,000 years. Beautiful blue waters and swirling marble patterns. Accessible by boat from Puerto Río Tranquilo.",
        highlights: "Boat tours, kayaking, photography"
    },
    {
        id: 6,
        name: "Ushuaia",
        lat: -54.8019,
        lng: -68.3029,
        type: "town",
        icon: "🏘️",
        description: "The southernmost city in the world, known as 'The End of the World'. Great starting point for exploring Tierra del Fuego and Antarctica cruises.",
        highlights: "Beagle Channel, penguin colonies, restaurants, museums"
    },
    {
        id: 7,
        name: "Tierra del Fuego National Park",
        lat: -54.8333,
        lng: -68.5500,
        type: "national-park",
        icon: "🏞️",
        description: "Beautiful coastal park with forests, mountains, and lakes. The southernmost national park in Argentina. Great for hiking and wildlife spotting.",
        highlights: "Coastal trail, Lapataia Bay, End of the World Train"
    },
    {
        id: 8,
        name: "Los Glaciares National Park",
        lat: -49.3333,
        lng: -73.0500,
        type: "national-park",
        icon: "🏞️",
        description: "UNESCO World Heritage Site home to 47 glaciers. Contains both Perito Moreno Glacier and Mount Fitz Roy. Essential stop on any Patagonia road trip.",
        highlights: "Multiple glaciers, trekking, ice climbing"
    },
    {
        id: 9,
        name: "Carretera Austral",
        lat: -45.5736,
        lng: -72.0689,
        type: "viewpoint",
        icon: "⛰️",
        description: "One of the world's most scenic road trips. This 1,200 km route winds through Chilean Patagonia with incredible mountain, lake, and forest views.",
        highlights: "Scenic driving, remote landscapes, small villages"
    },
    {
        id: 10,
        name: "Puerto Natales",
        lat: -51.7236,
        lng: -72.5089,
        type: "town",
        icon: "🏘️",
        description: "Charming town on the shores of Última Esperanza Sound. Main gateway to Torres del Paine. Good restaurants and campervan-friendly facilities.",
        highlights: "Restaurants, tour operators, waterfront walks"
    },
    {
        id: 11,
        name: "Laguna Torre",
        lat: -49.2931,
        lng: -73.0906,
        type: "viewpoint",
        icon: "⛰️",
        description: "Stunning glacial lake with views of Cerro Torre, one of the most challenging peaks to climb. Easier hike than Fitz Roy, equally spectacular.",
        highlights: "Day hike, Cerro Torre views, glacier viewing"
    },
    {
        id: 12,
        name: "El Calafate",
        lat: -50.3375,
        lng: -72.2647,
        type: "town",
        icon: "🏘️",
        description: "Tourist hub on the shores of Lago Argentino. Base for visiting Perito Moreno and other glaciers. Good infrastructure for campervans.",
        highlights: "Glacier tours, restaurants, ice cream shops"
    },
    {
        id: 13,
        name: "Upsala Glacier",
        lat: -49.8833,
        lng: -73.3000,
        type: "glacier",
        icon: "🧊",
        description: "Third largest glacier in South America. Best viewed by boat tour from El Calafate. Massive icebergs and stunning blue ice.",
        highlights: "Boat tours, iceberg viewing"
    },
    {
        id: 14,
        name: "Peninsula Valdés",
        lat: -42.5060,
        lng: -63.7932,
        type: "national-park",
        icon: "🏞️",
        description: "UNESCO World Heritage Site famous for whale watching. See southern right whales, orcas, penguins, sea lions, and elephant seals.",
        highlights: "Whale watching (Jun-Dec), wildlife, beaches"
    },
    {
        id: 15,
        name: "Punta Tombo",
        lat: -44.0272,
        lng: -65.1556,
        type: "viewpoint",
        icon: "⛰️",
        description: "Largest colony of Magellanic penguins in South America. Over a million penguins visit during breeding season (Sep-Apr).",
        highlights: "Penguin colony, wildlife photography, coastal walks"
    },
    {
        id: 16,
        name: "Cerro Castillo",
        lat: -46.0969,
        lng: -72.3231,
        type: "viewpoint",
        icon: "⛰️",
        description: "Dramatic mountain range along the Carretera Austral. Multi-day trek or day hikes available. Beautiful turquoise lagoons.",
        highlights: "Trekking, camping, mountain views"
    },
    {
        id: 17,
        name: "Bariloche",
        lat: -41.1335,
        lng: -71.3103,
        type: "town",
        icon: "🏘️",
        description: "Alpine-style town in the northern Patagonia Lake District. Famous for chocolate, skiing, and beautiful lake views. Great starting point for road trips.",
        highlights: "Chocolate shops, lake circuit, skiing, hiking"
    },
    {
        id: 18,
        name: "Nahuel Huapi National Park",
        lat: -41.2000,
        lng: -71.5000,
        type: "national-park",
        icon: "🏞️",
        description: "Argentina's oldest national park. Beautiful lakes, forests, and mountains. Multiple campgrounds and scenic drives.",
        highlights: "Lake Nahuel Huapi, hiking, camping, water sports"
    },
    {
        id: 19,
        name: "Grey Glacier",
        lat: -51.0333,
        lng: -73.2333,
        type: "glacier",
        icon: "🧊",
        description: "Spectacular glacier in Torres del Paine. Accessible by boat or multi-day trek. Stunning grey-blue ice formations.",
        highlights: "Boat tours, ice trekking, kayaking"
    },
    {
        id: 20,
        name: "Punta Arenas",
        lat: -53.1638,
        lng: -70.9171,
        type: "town",
        icon: "🏘️",
        description: "Historic port city on the Strait of Magellan. Great for supplies and exploring the region's maritime history.",
        highlights: "Museums, penguin colonies nearby, historic cemetery"
    },
    {
        id: 21,
        name: "Laguna de los Tres",
        lat: -49.2708,
        lng: -73.0453,
        type: "viewpoint",
        icon: "⛰️",
        description: "The most iconic viewpoint of Mount Fitz Roy. Challenging hike but absolutely worth it for sunrise. Bring warm clothes!",
        highlights: "Best Fitz Roy viewpoint, sunrise hikes, photography"
    },
    {
        id: 22,
        name: "Queulat National Park",
        lat: -44.3167,
        lng: -72.5667,
        type: "national-park",
        icon: "🏞️",
        description: "Home to the hanging glacier (Ventisquero Colgante). Lush rainforest and dramatic waterfalls. Along the Carretera Austral.",
        highlights: "Hanging glacier, rainforest trails, waterfalls"
    },
    {
        id: 23,
        name: "Coyhaique",
        lat: -45.5752,
        lng: -72.0662,
        type: "town",
        icon: "🏘️",
        description: "Main city of the Aysén Region. Good base for exploring the Carretera Austral. Stock up on supplies here.",
        highlights: "Restaurants, markets, outdoor gear shops"
    },
    {
        id: 24,
        name: "Cerro Torre",
        lat: -49.2931,
        lng: -73.0906,
        type: "viewpoint",
        icon: "⛰️",
        description: "One of the most beautiful and challenging mountains in the world. Even if you don't climb, the hike to Laguna Torre offers spectacular views.",
        highlights: "Mountain photography, Laguna Torre hike"
    }
];

// Initialize map
let map;
let markers = [];
let currentFilter = 'all';

// Icon mapping for markers
const iconMap = {
    'national-park': '🏞️',
    'glacier': '🧊',
    'town': '🏘️',
    'viewpoint': '⛰️'
};

// Initialize the map when page loads
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    populateLandmarkList();
    setupFilterButtons();
});

function initMap() {
    // Center map on Patagonia region
    map = L.map('map').setView([-48.5, -70.0], 6);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);

    // Add all markers
    addMarkers();
}

function addMarkers() {
    landmarks.forEach(landmark => {
        const marker = createMarker(landmark);
        markers.push({ marker, data: landmark });
    });
}

function createMarker(landmark) {
    // Create custom icon with emoji
    const customIcon = L.divIcon({
        html: `<div style="font-size: 24px;">${landmark.icon}</div>`,
        className: 'custom-marker',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });

    const marker = L.marker([landmark.lat, landmark.lng], { icon: customIcon })
        .addTo(map);

    // Create popup content
    const popupContent = `
        <div class="popup-content">
            <h3>${landmark.icon} ${landmark.name}</h3>
            <p>${landmark.description}</p>
            <p><strong>Highlights:</strong> ${landmark.highlights}</p>
            <span class="popup-type">${formatType(landmark.type)}</span>
        </div>
    `;

    marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: 'custom-popup'
    });

    return marker;
}

function populateLandmarkList() {
    const listContainer = document.getElementById('landmark-list');
    listContainer.innerHTML = '';

    landmarks.forEach(landmark => {
        const item = document.createElement('div');
        item.className = 'landmark-item';
        item.dataset.type = landmark.type;
        item.innerHTML = `
            <h3>${landmark.icon} ${landmark.name}</h3>
            <p>${landmark.description}</p>
            <span class="landmark-type">${formatType(landmark.type)}</span>
        `;

        item.addEventListener('click', () => {
            // Fly to marker on map
            map.flyTo([landmark.lat, landmark.lng], 12, {
                duration: 1.5
            });

            // Open popup
            const markerObj = markers.find(m => m.data.id === landmark.id);
            if (markerObj) {
                setTimeout(() => {
                    markerObj.marker.openPopup();
                }, 800);
            }
        });

        listContainer.appendChild(item);
    });
}

function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Apply filter
            const filter = button.dataset.filter;
            currentFilter = filter;
            applyFilter(filter);
        });
    });
}

function applyFilter(filter) {
    const landmarkItems = document.querySelectorAll('.landmark-item');

    // Filter list items
    landmarkItems.forEach(item => {
        if (filter === 'all' || item.dataset.type === filter) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });

    // Filter map markers
    markers.forEach(({ marker, data }) => {
        if (filter === 'all' || data.type === filter) {
            marker.addTo(map);
        } else {
            marker.remove();
        }
    });
}

function formatType(type) {
    return type.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Add some CSS for custom markers
const style = document.createElement('style');
style.textContent = `
    .custom-marker {
        background: none;
        border: none;
    }
    .custom-popup .leaflet-popup-content {
        margin: 15px;
    }
`;
document.head.appendChild(style);

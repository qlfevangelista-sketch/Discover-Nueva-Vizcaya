
var map = L.map('map').setView([16.48, 121.15], 10);

L.tileLayer(
    'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5s1m_1_63e8a90a1038e90782c7417f',
    {
        maxZoom: 20,
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
    }
).addTo(map);


var attractions = [

    {
        name: "Capisaan Cave",
        category: "Caves & Underground Wonders",
        location: "Kasibu, Nueva Vizcaya",
        lat: 16.10,
        lng: 121.23,
        description: "Discover the fascinating underground beauty of Capisaan Cave. It is known for its impressive limestone formations and cave passages.",
        travelTime: "Varies depending on your starting point",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf9paR2u-cKzWofI5UQZNq7WWUiN4ToeYBHvnkKSNmBw&s=10"
    },

    {
        name: "Imugan Falls",
        category: "Waterfalls & Rivers",
        location: "Santa Fe, Nueva Vizcaya",
        lat: 16.06,
        lng: 120.99,
        description: "Experience the refreshing beauty of Imugan Falls, surrounded by lush greenery and natural scenery.",
        travelTime: "Varies depending on your starting point",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgiskVjpBrDHm6hyphenhyphenaNMmI6cyUk3_y6vZlYV3mc6gEtHEoVPPLW2C0UHSze3kyZoa4z-XqEwIFrKNJoD6NS8Bya9OiJdMXPdhleJwhbfjBc06T3b0omGiR3T4Cvt0w8y_MnRyrnN45KB95H7/s1600/P1060946.JPG"
    },

    {
        name: "Mount Palali",
        category: "Mountains & Nature",
        location: "Nueva Vizcaya",
        lat: 16.45,
        lng: 121.20,
        description: "Explore the mountain scenery and natural landscapes of Mount Palali, a destination for nature enthusiasts.",
        travelTime: "Varies depending on your starting point",
        image: "https://highlandreflections.com/wp-content/uploads/2024/05/cropped-pxl_20240323_221128133.jpg"
    },

    {
        name: "Saint Dominic Cathedral",
        category: "Churches & Heritage Sites",
        location: "Bayombong, Nueva Vizcaya",
        lat: 16.482,
        lng: 121.151,
        description: "Visit Saint Dominic Cathedral, a religious landmark in Bayombong that reflects the area's Catholic heritage.",
        travelTime: "Varies depending on your starting point",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/73/00/38/the-cathedral.jpg?w=1200&h=-1&s=1"
    },

    {
        name: "Lower Magat Eco-Tourism Park",
        category: "Parks & Cultural Attractions",
        location: "Diadi area, Nueva Vizcaya",
        lat: 16.58,
        lng: 121.28,
        description: "Discover an eco-tourism destination where visitors can appreciate nature and outdoor activities.",
        travelTime: "Varies depending on your starting point",
        image: "https://www.rjdexplorer.com/wp-content/uploads/2026/08/batch_12-14-1024x709.jpg"
    }

];


var markers = [];

var selectedMarker = null;


// FONT AWESOME ICONS

var attractionIcons = [
    "fa-solid fa-mountain",
    "fa-solid fa-water",
    "fa-solid fa-mountain-sun",
    "fa-solid fa-church",
    "fa-solid fa-tree"
];


// CREATE ATTRACTION BUTTONS

function createPlaceButtons() {

    var placeList = document.getElementById("place-list");

    placeList.innerHTML = "";

    attractions.forEach(function(place, index) {

        var button = document.createElement("button");

        button.className = "place-button";

        button.innerHTML = `
            <i class="${attractionIcons[index]}"></i>
            <span>${place.name}</span>
        `;

        button.addEventListener("click", function() {

            selectPlace(index);

        });

        placeList.appendChild(button);

    });

}


// DISPLAY ATTRACTION DETAILS

function displayPlaceDetails(place) {

    var details = document.getElementById("place-details");

    details.innerHTML = `

        <div class="place-image-container">

            <img
                src="${place.image}"
                alt="${place.name}"
                class="place-image"
                onerror="this.style.display='none'"
            >

        </div>

        <h2 class="place-title">${place.name}</h2>

        <p class="place-description">
            ${place.description}
        </p>

        <div class="place-info">

            <div class="info-item">
                <i class="fa-solid fa-location-dot info-icon"></i>
                <span>${place.location}</span>
            </div>

            <div class="info-item">
                <i class="fa-solid fa-tag info-icon"></i>
                <span>${place.category}</span>
            </div>

            <div class="info-item">
                <i class="fa-solid fa-clock info-icon"></i>
                <span>${place.travelTime}</span>
            </div>

        </div>

        <a
            class="route-button"
            href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}"
            target="_blank"
            rel="noopener noreferrer"
        >
            <i class="fa-solid fa-diamond-turn-right"></i>
            Get Directions
        </a>

    `;

}


// SELECT ATTRACTION

function selectPlace(index) {

    var place = attractions[index];

    displayPlaceDetails(place);

    var buttons = document.querySelectorAll(".place-button");

    buttons.forEach(function(button) {

        button.classList.remove("active");

    });

    buttons[index].classList.add("active");

    if (selectedMarker) {

        selectedMarker.setIcon(defaultIcon);

    }

    selectedMarker = markers[index];

    selectedMarker.setIcon(activeIcon);

    map.flyTo(
        [place.lat, place.lng],
        14,
        {
            animate: true,
            duration: 1.5
        }
    );

    selectedMarker.openPopup();

}


// DEFAULT MAP MARKER

var defaultIcon = L.divIcon({

    className: "custom-marker",

    html: '<div style="background:#88AECF;width:18px;height:18px;border:3px solid white;border-radius:50%;box-shadow:0 2px 5px #555;"></div>',

    iconSize: [24, 24],

    iconAnchor: [12, 12]

});


// ACTIVE MAP MARKER

var activeIcon = L.divIcon({

    className: "custom-marker",

    html: '<div style="background:#2f4d6a;width:24px;height:24px;border:4px solid white;border-radius:50%;box-shadow:0 2px 7px #555;"></div>',

    iconSize: [30, 30],

    iconAnchor: [15, 15]

});


// CREATE MAP MARKERS

function createMapMarkers() {

    attractions.forEach(function(place, index) {

        var marker = L.marker(
            [place.lat, place.lng],
            {
                icon: defaultIcon
            }
        ).addTo(map);

        marker.bindPopup(
            "<b>" + place.name + "</b><br>" +
            place.location
        );

        marker.on("click", function() {

            displayPlaceDetails(place);

            var buttons = document.querySelectorAll(".place-button");

            buttons.forEach(function(button) {

                button.classList.remove("active");

            });

            buttons[index].classList.add("active");

            if (selectedMarker) {

                selectedMarker.setIcon(defaultIcon);

            }

            selectedMarker = marker;

            selectedMarker.setIcon(activeIcon);

        });

        markers.push(marker);

    });

}


// INITIALIZE WEBSITE

createPlaceButtons();

createMapMarkers();

selectPlace(0);

const places = [
  { label: 'Central Station, Dhaka', lat: 23.733, lng: 90.425 },
  { label: 'Hazrat Shahjalal Airport', lat: 23.843, lng: 90.397 },
  { label: 'Gulshan 2 Circle', lat: 23.794, lng: 90.414 }
];

function searchAddress(query) {
  return places.filter(p => p.label.toLowerCase().includes(query.toLowerCase()));
}

module.exports = { places, searchAddress };

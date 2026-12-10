export const NIGERIA_LOCATIONS = [
  "Lekki Phase 1", "Lekki Phase 2", "Victoria Island", "Ikoyi", "Ajah", "Yaba",
  "Surulere", "Ikeja", "Maryland", "Gbagada", "Ojota", "Oshodi", "Festac",
  "Apapa", "Ikorodu", "Badagry", "Epe", "Magodo", "Ogudu", "Ketu", "Mile 2",
  "CMS", "Obalende", "Marina", "Unilag", "LASU", "Berger", "Ojodu",
  "Wuse 2", "Maitama", "Garki", "Asokoro", "Gwarinpa", "Kubwa", "Nyanya",
  "Lugbe", "Jabi", "Utako", "Central Area", "Abuja City Gate", "Airport Road",
  "Ibadan", "Bodija", "UI Ibadan", "Port Harcourt", "GRA PH", "Enugu",
  "New Haven Enugu", "Kano", "Kaduna", "Benin City", "Warri", "Calabar",
  "Abeokuta", "Olumo Rock", "Jos", "Ilorin", "Owerri", "Awka", "Onitsha",
  "Aba", "Uyo", "Makurdi", "Minna", "Sokoto", "Maiduguri", "Zaria",
  "National Arts Theatre", "Zuma Rock",
];

export function suggestLocations(query: string, limit = 6): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return NIGERIA_LOCATIONS.slice(0, limit);
  return NIGERIA_LOCATIONS.filter((l) => l.toLowerCase().includes(q)).slice(0, limit);
}

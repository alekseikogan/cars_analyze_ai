const currentYear = new Date().getFullYear();

export const YEARS = [];
for (let y = currentYear; y >= 2000; y -= 1) {
  YEARS.push(y);
}

export const BODY_TYPES = [
  "Sedan",
  "Hatchback",
  "SUV",
  "Wagon",
  "Coupe",
  "Convertible",
  "Van",
  "Pickup",
];

export const COLORS = [
  "Black",
  "White",
  "Silver",
  "Gray",
  "Blue",
  "Red",
  "Green",
  "Orange",
  "Brown",
  "Beige",
];


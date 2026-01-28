export interface EVAPricing {
  vehicle: string;
  years: string;
  price2D: number;
  price3D: number;
  wholesalePrice2D: number;
  wholesalePrice3D: number;
}

export const evaPricingData: EVAPricing[] = [
  { vehicle: "Volkswagen Passat B6", years: "2005-2010", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Volkswagen Passat B7", years: "2010-2014", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Volkswagen Passat B8", years: "2014-2000", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Volkswagen II. Tiguan", years: "2015-2023", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Octavia A5", years: "2005-2013", price2D: 2700, price3D: 2900, wholesalePrice2D: 2300, wholesalePrice3D: 2500 },
  { vehicle: "Škoda Octavia A7", years: "2013-2023", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Octavia A8", years: "2013-2023", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Superb B2", years: "2008-2015", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Superb B3", years: "2015-2021", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Kodiaq", years: "2017-2021", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Karoq", years: "2017-2023", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Škoda Rapid", years: "2013-2019", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Kia Sportage IV.", years: "2015-2021", price2D: 2900, price3D: 3100, wholesalePrice2D: 2500, wholesalePrice3D: 2700 },
  { vehicle: "Kia Sportage V.", years: "2015-2021", price2D: 2900, price3D: 3100, wholesalePrice2D: 2500, wholesalePrice3D: 2700 },
  { vehicle: "Kia Rio", years: "2017-2023", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Kia Rio 3", years: "2011-2017", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Kia Ceed 3", years: "2021+", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Peugeot 308", years: "2014-2024", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Mercedes E class 213", years: "2017", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Mercedes GLSx253", years: "2015-2022", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Mercedes W 164", years: "2005-2011", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
  { vehicle: "Honda CRV", years: "2017+", price2D: 2800, price3D: 3000, wholesalePrice2D: 2400, wholesalePrice3D: 2600 },
];

export const OTHER_VEHICLE = "other";

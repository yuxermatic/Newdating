
export interface Country {
  name: string;
  code: string;
  phoneCode: string;
  cities: string[];
}

export const countries: Country[] = [
  {
    name: "Nigeria",
    code: "NG",
    phoneCode: "+234",
    cities: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Benin City", "Kaduna", "Enugu"]
  },
  {
    name: "Ghana",
    code: "GH",
    phoneCode: "+233",
    cities: ["Accra", "Kumasi", "Tamale", "Takoradi", "Cape Coast", "Tema"]
  },
  {
    name: "Kenya",
    code: "KE",
    phoneCode: "+254",
    cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika"]
  },
  {
    name: "South Africa",
    code: "ZA",
    phoneCode: "+27",
    cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth", "Bloemfontein"]
  },
  {
    name: "United States",
    code: "US",
    phoneCode: "+1",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose", "Atlanta", "Miami", "Washington DC"]
  },
  {
    name: "United Kingdom",
    code: "GB",
    phoneCode: "+44",
    cities: ["London", "Birmingham", "Manchester", "Liverpool", "Leeds", "Sheffield", "Bristol", "Edinburgh", "Glasgow"]
  },
  {
    name: "Canada",
    code: "CA",
    phoneCode: "+1",
    cities: ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg"]
  },
  {
    name: "Ethiopia",
    code: "ET",
    phoneCode: "+251",
    cities: ["Addis Ababa", "Dire Dawa", "Mekelle", "Gondar", "Bahir Dar", "Hawassa"]
  },
  {
    name: "Tanzania",
    code: "TZ",
    phoneCode: "+255",
    cities: ["Dar es Salaam", "Dodoma", "Mwanza", "Arusha", "Mbeya", "Zanzibar City"]
  },
  {
    name: "Uganda",
    code: "UG",
    phoneCode: "+256",
    cities: ["Kampala", "Gulu", "Lira", "Mbarara", "Jinja", "Mbale"]
  }
];

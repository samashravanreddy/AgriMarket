// English values are retained for API requests; Telugu values are display labels.
export const telanganaDistricts = [
  { en: "Adilabad", te: "ఆదిలాబాద్" },
  { en: "Bhadradri Kothagudem", te: "భద్రాద్రి కొత్తగూడెం" },
  { en: "Hanumakonda", te: "హనుమకొండ" },
  { en: "Hyderabad", te: "హైదరాబాద్" },
  { en: "Jagtial", te: "జగిత్యాల" },
  { en: "Jangaon", te: "జనగామ" },
  { en: "Jayashankar Bhupalpally", te: "జయశంకర్ భూపాలపల్లి" },
  { en: "Jogulamba Gadwal", te: "జోగులాంబ గద్వాల్" },
  { en: "Kamareddy", te: "కామారెడ్డి" },
  { en: "Karimnagar", te: "కరీంనగర్" },
  { en: "Khammam", te: "ఖమ్మం" },
  { en: "Kumuram Bheem Asifabad", te: "కుమురం భీం ఆసిఫాబాద్" },
  { en: "Mahabubabad", te: "మహబూబాబాద్" },
  { en: "Mahabubnagar", te: "మహబూబ్‌నగర్" },
  { en: "Mancherial", te: "మంచిర్యాల" },
  { en: "Medak", te: "మెదక్" },
  { en: "Medchal-Malkajgiri", te: "మేడ్చల్–మల్కాజిగిరి" },
  { en: "Mulugu", te: "ములుగు" },
  { en: "Nagarkurnool", te: "నాగర్‌కర్నూల్" },
  { en: "Nalgonda", te: "నల్గొండ" },
  { en: "Narayanpet", te: "నారాయణపేట" },
  { en: "Nirmal", te: "నిర్మల్" },
  { en: "Nizamabad", te: "నిజామాబాద్" },
  { en: "Peddapalli", te: "పెద్దపల్లి" },
  { en: "Rajanna Sircilla", te: "రాజన్న సిరిసిల్ల" },
  { en: "Rangareddy", te: "రంగారెడ్డి" },
  { en: "Sangareddy", te: "సంగారెడ్డి" },
  { en: "Siddipet", te: "సిద్దిపేట" },
  { en: "Suryapet", te: "సూర్యాపేట" },
  { en: "Vikarabad", te: "వికారాబాద్" },
  { en: "Wanaparthy", te: "వనపర్తి" },
  { en: "Warangal", te: "వరంగల్" },
  { en: "Yadadri Bhuvanagiri", te: "యాదాద్రి భువనగిరి" },
];

const districtTranslations = new Map(
  telanganaDistricts.map(({ en, te }) => [en.toLowerCase(), te])
);

// Handle common spelling variants found in older API records.
districtTranslations.set("komaram bheem asifabad", "కుమురం భీం ఆసిఫాబాద్");
districtTranslations.set("rajanna siricilla", "రాజన్న సిరిసిల్ల");
districtTranslations.set("rajanna sircilla", "రాజన్న సిరిసిల్ల");
districtTranslations.set("ranga reddy", "రంగారెడ్డి");

export function getDistrictLabel(value, language = "en") {
  if (!value) return "";
  const name = String(value).trim();

  if (language !== "te") return name;
  if (name.toLowerCase() === "all districts") return "అన్ని జిల్లాలు";

  return districtTranslations.get(name.toLowerCase()) || name;
}

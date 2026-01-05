
export interface PoliticianRef {
  name: string;
  party: string;
  state: string;
  role: string;
}

// A simulated database of "scraped" politicians for autocomplete recommendations
export const PRELOADED_POLITICIANS: PoliticianRef[] = [
  // National Leaders / Union Cabinet
  { name: "Narendra Modi", party: "BJP", state: "Uttar Pradesh", role: "Prime Minister" },
  { name: "Amit Shah", party: "BJP", state: "Gujarat", role: "Home Minister" },
  { name: "Rajnath Singh", party: "BJP", state: "Uttar Pradesh", role: "Defence Minister" },
  { name: "Nitin Gadkari", party: "BJP", state: "Maharashtra", role: "Minister of Road Transport" },
  { name: "Nirmala Sitharaman", party: "BJP", state: "Karnataka", role: "Finance Minister" },
  { name: "S. Jaishankar", party: "BJP", state: "Gujarat", role: "External Affairs Minister" },
  { name: "Piyush Goyal", party: "BJP", state: "Maharashtra", role: "Minister of Commerce" },
  { name: "Ashwini Vaishnaw", party: "BJP", state: "Odisha", role: "Minister of Railways" },
  { name: "Smriti Irani", party: "BJP", state: "Uttar Pradesh", role: "Former Minister" },
  { name: "Kiren Rijiju", party: "BJP", state: "Arunachal Pradesh", role: "Minister of Earth Sciences" },
  
  // Opposition Leaders
  { name: "Rahul Gandhi", party: "INC", state: "Uttar Pradesh", role: "Leader of Opposition (LS)" },
  { name: "Mallikarjun Kharge", party: "INC", state: "Karnataka", role: "Leader of Opposition (RS)" },
  { name: "Sonia Gandhi", party: "INC", state: "Rajasthan", role: "MP (Rajya Sabha)" },
  { name: "Priyanka Gandhi Vadra", party: "INC", state: "Kerala", role: "General Secretary" },
  { name: "Shashi Tharoor", party: "INC", state: "Kerala", role: "MP" },
  { name: "Jairam Ramesh", party: "INC", state: "Karnataka", role: "MP (Rajya Sabha)" },
  { name: "K. C. Venugopal", party: "INC", state: "Kerala", role: "MP" },
  { name: "Supriya Sule", party: "NCP (SP)", state: "Maharashtra", role: "MP" },
  { name: "Akhilesh Yadav", party: "SP", state: "Uttar Pradesh", role: "MP" },
  { name: "Dimple Yadav", party: "SP", state: "Uttar Pradesh", role: "MP" },
  { name: "Mahua Moitra", party: "TMC", state: "West Bengal", role: "MP" },
  { name: "Asaduddin Owaisi", party: "AIMIM", state: "Telangana", role: "MP" },
  { name: "Raghav Chadha", party: "AAP", state: "Punjab", role: "MP (Rajya Sabha)" },
  { name: "Sanjay Singh", party: "AAP", state: "Delhi", role: "MP (Rajya Sabha)" },

  // Chief Ministers & Regional Leaders
  { name: "Yogi Adityanath", party: "BJP", state: "Uttar Pradesh", role: "Chief Minister" },
  { name: "Mamata Banerjee", party: "TMC", state: "West Bengal", role: "Chief Minister" },
  { name: "Arvind Kejriwal", party: "AAP", state: "Delhi", role: "Chief Minister" },
  { name: "M. K. Stalin", party: "DMK", state: "Tamil Nadu", role: "Chief Minister" },
  { name: "Pinarayi Vijayan", party: "CPI(M)", state: "Kerala", role: "Chief Minister" },
  { name: "Eknath Shinde", party: "Shiv Sena", state: "Maharashtra", role: "Chief Minister" },
  { name: "Devendra Fadnavis", party: "BJP", state: "Maharashtra", role: "Deputy CM" },
  { name: "Uddhav Thackeray", party: "Shiv Sena (UBT)", state: "Maharashtra", role: "Former CM" },
  { name: "Nitish Kumar", party: "JDU", state: "Bihar", role: "Chief Minister" },
  { name: "Tejashwi Yadav", party: "RJD", state: "Bihar", role: "Leader of Opposition" },
  { name: "Hemant Soren", party: "JMM", state: "Jharkhand", role: "Chief Minister" },
  { name: "Revanth Reddy", party: "INC", state: "Telangana", role: "Chief Minister" },
  { name: "N. Chandrababu Naidu", party: "TDP", state: "Andhra Pradesh", role: "Chief Minister" },
  { name: "Y. S. Jagan Mohan Reddy", party: "YSRCP", state: "Andhra Pradesh", role: "Former CM" },
  { name: "Siddaramaiah", party: "INC", state: "Karnataka", role: "Chief Minister" },
  { name: "D. K. Shivakumar", party: "INC", state: "Karnataka", role: "Deputy CM" },
  { name: "Bhagwant Mann", party: "AAP", state: "Punjab", role: "Chief Minister" },
  
  // Prominent MPs/MLAs
  { name: "Tejasvi Surya", party: "BJP", state: "Karnataka", role: "MP" },
  { name: "Gautam Gambhir", party: "BJP", state: "Delhi", role: "Former MP" },
  { name: "Hema Malini", party: "BJP", state: "Uttar Pradesh", role: "MP" },
  { name: "Sunny Deol", party: "BJP", state: "Punjab", role: "Former MP" },
  { name: "Kangana Ranaut", party: "BJP", state: "Himachal Pradesh", role: "MP" },
  { name: "Chirag Paswan", party: "LJP (RV)", state: "Bihar", role: "Minister" },
  { name: "Omar Abdullah", party: "JKNC", state: "J&K", role: "Former CM" },
  { name: "Mehbooba Mufti", party: "PDP", state: "J&K", role: "Former CM" },
];

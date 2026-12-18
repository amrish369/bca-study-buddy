// Fixed launch curriculum, not an archive or a claim of PDF availability.
export const ignouBrand = "IGNOU Assignment Hub";
export const programmeGroups = [
  { code: "UG", name: "Compulsory UG", hindi: "अनिवार्य स्नातक विषय", phase: "Priority 1" },
  { code: "BAG", name: "BA General · Year 1", hindi: "बीए सामान्य · प्रथम वर्ष", phase: "Priority 1" },
  { code: "BCOMG", name: "B.Com General", hindi: "बीकॉम सामान्य", phase: "Priority 2" },
  { code: "MA", name: "MA & Social Work", hindi: "एमए और समाज कार्य", phase: "Priority 2" },
  { code: "BCA", name: "BCA · All semesters", hindi: "बीसीए · सभी सेमेस्टर", phase: "Existing resources" },
] as const;
export const prioritySubjects = [
  { courseCode: "BEVAE-181", title: "Environmental Studies", hindi: "पर्यावरण अध्ययन", programme: "UG" },
  { courseCode: "BEGAE-182", title: "English Communication Skills", hindi: "अंग्रेज़ी संचार कौशल", programme: "UG" },
  { courseCode: "BHDAE-182", title: "Hindi Language and Communication", hindi: "हिन्दी भाषा और संप्रेषण", programme: "UG" },
  { courseCode: "BPSC-131", title: "Introduction to Political Theory", hindi: "राजनीतिक सिद्धांत का परिचय", programme: "BAG" },
  { courseCode: "BPSC-132", title: "Indian Government and Politics", hindi: "भारत में सरकार और राजनीति", programme: "BAG" },
  { courseCode: "BHIC-131", title: "History of India from the Earliest Times to c. 300 CE", hindi: "भारत का इतिहास: आरंभ से लगभग 300 ईस्वी तक", programme: "BAG" },
  { courseCode: "BHIC-132", title: "History of India from c. 300 to 1206", hindi: "भारत का इतिहास: लगभग 300–1206 ईस्वी", programme: "BAG" },
  { courseCode: "BHDC-131", title: "Hindi Sahitya ka Itihas", hindi: "हिन्दी साहित्य का इतिहास", programme: "BAG" },
  { courseCode: "BHDC-132", title: "Madhyakaleen Hindi Kavita", hindi: "मध्यकालीन हिन्दी कविता", programme: "BAG" },
  { courseCode: "BSOC-131", title: "Introduction to Sociology", hindi: "समाजशास्त्र का परिचय", programme: "BAG" },
  { courseCode: "BSOC-132", title: "Sociology of India", hindi: "भारत का समाजशास्त्र", programme: "BAG" },
  { courseCode: "BEGC-131", title: "Individual and Society", hindi: "व्यक्ति और समाज", programme: "BAG" },
  { courseCode: "BEGC-132", title: "Selections from Indian Writing: Cultural Diversity", hindi: "भारतीय लेखन: सांस्कृतिक विविधता", programme: "BAG" },
  { courseCode: "BPAC-131", title: "Perspectives on Public Administration", hindi: "लोक प्रशासन के परिप्रेक्ष्य", programme: "BAG" },
  { courseCode: "BPAC-132", title: "Administrative Thinkers", hindi: "प्रशासनिक विचारक", programme: "BAG" },
  { courseCode: "BPCC-131", title: "Introduction to Psychology", hindi: "मनोविज्ञान का परिचय", programme: "BAG" },
  { courseCode: "BPCC-132", title: "Biopsychology", hindi: "जैवमनोविज्ञान", programme: "BAG" },
] as const;
export const nextProgrammes = [
  { code: "BCOMG", name: "B.Com General", hindi: "बीकॉम सामान्य" },
  { code: "MPS", name: "Political Science", hindi: "राजनीति विज्ञान" },
  { code: "MEG", name: "English", hindi: "अंग्रेज़ी" },
  { code: "MHD", name: "Hindi", hindi: "हिन्दी" },
  { code: "MAHI", name: "History", hindi: "इतिहास" },
  { code: "MSO", name: "Sociology", hindi: "समाजशास्त्र" },
  { code: "MSW", name: "Social Work", hindi: "समाज कार्य" },
] as const;

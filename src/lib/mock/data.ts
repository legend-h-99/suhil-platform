/**
 * Mock data for all modules — used for demo/preview mode.
 * Comprehensive dataset for سهيل ٢ (Suhil 2) platform.
 */

// ─── Departments (أقسام تدريبية) ────────────────────────
// trainers = count from MOCK_TRAINERS; trainees = sum of MOCK_SPECIALIZATIONS.enrolled per dept
export const MOCK_DEPARTMENTS = [
  { id: "dept-1", name_ar: "قسم تقنية الحاسب", name_en: "Computer Technology Dept.", head_ar: "م. خالد القحطاني", head_en: "Eng. Khalid Al-Qahtani", trainers: 13, trainees: 193, specializations: 4, status: "active" },
  { id: "dept-2", name_ar: "قسم الشبكات وأمن المعلومات", name_en: "Networks & Cybersecurity Dept.", head_ar: "م. عبدالعزيز الشهري", head_en: "Eng. Abdulaziz Al-Shahri", trainers: 10, trainees: 127, specializations: 3, status: "active" },
  { id: "dept-3", name_ar: "قسم العلوم الإدارية", name_en: "Administrative Sciences Dept.", head_ar: "أ. سلطان الغامدي", head_en: "Sultan Al-Ghamdi", trainers: 11, trainees: 160, specializations: 4, status: "active" },
  { id: "dept-4", name_ar: "قسم التقنية الكهربائية", name_en: "Electrical Technology Dept.", head_ar: "م. فهد الحربي", head_en: "Eng. Fahd Al-Harbi", trainers: 5, trainees: 66, specializations: 2, status: "active" },
  { id: "dept-5", name_ar: "قسم التقنية الميكانيكية", name_en: "Mechanical Technology Dept.", head_ar: "م. ناصر العتيبي", head_en: "Eng. Nasser Al-Otaibi", trainers: 4, trainees: 52, specializations: 2, status: "active" },
  { id: "dept-6", name_ar: "قسم العلوم الأساسية", name_en: "Basic Sciences Dept.", head_ar: "د. أحمد المنصور", head_en: "Dr. Ahmed Al-Mansour", trainers: 7, trainees: 0, specializations: 0, status: "active" },
];

// ─── Specializations (تخصصات) ───────────────────────────
export const MOCK_SPECIALIZATIONS = [
  { id: "sp-1", code: "IT-SD", name_ar: "تطوير البرمجيات", name_en: "Software Development", dept_id: "dept-1", dept_ar: "قسم تقنية الحاسب", capacity: 60, enrolled: 52, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-2", code: "IT-DB", name_ar: "قواعد البيانات", name_en: "Database Administration", dept_id: "dept-1", dept_ar: "قسم تقنية الحاسب", capacity: 40, enrolled: 38, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-3", code: "IT-TS", name_ar: "الدعم الفني", name_en: "Technical Support", dept_id: "dept-1", dept_ar: "قسم تقنية الحاسب", capacity: 60, enrolled: 55, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-4", code: "NET-CS", name_ar: "أمن المعلومات", name_en: "Cybersecurity", dept_id: "dept-2", dept_ar: "قسم الشبكات وأمن المعلومات", capacity: 40, enrolled: 40, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-5", code: "NET-NA", name_ar: "إدارة الشبكات", name_en: "Network Administration", dept_id: "dept-2", dept_ar: "قسم الشبكات وأمن المعلومات", capacity: 50, enrolled: 42, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-6", code: "ADM-OA", name_ar: "الإدارة المكتبية", name_en: "Office Administration", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 60, enrolled: 55, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-7", code: "ADM-AC", name_ar: "المحاسبة", name_en: "Accounting", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 50, enrolled: 48, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-8", code: "ADM-MK", name_ar: "التسويق", name_en: "Marketing", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 40, enrolled: 32, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-9", code: "ELC-PM", name_ar: "القوى الكهربائية", name_en: "Electrical Power", dept_id: "dept-4", dept_ar: "قسم التقنية الكهربائية", capacity: 40, enrolled: 38, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-10", code: "ELC-EC", name_ar: "الإلكترونيات", name_en: "Electronics", dept_id: "dept-4", dept_ar: "قسم التقنية الكهربائية", capacity: 35, enrolled: 28, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-11", code: "MEC-AC", name_ar: "التبريد والتكييف", name_en: "HVAC", dept_id: "dept-5", dept_ar: "قسم التقنية الميكانيكية", capacity: 35, enrolled: 30, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-12", code: "MEC-WD", name_ar: "اللحام والتشكيل", name_en: "Welding & Fabrication", dept_id: "dept-5", dept_ar: "قسم التقنية الميكانيكية", capacity: 30, enrolled: 22, levels: 4, diploma: "دبلوم", status: "active" },
  // ─── New TVTC Specializations (from curriculum PDFs) ───
  { id: "sp-13", code: "NET-CN", name_ar: "تقنية شبكات الحاسب", name_en: "Computer Networks Technology", dept_id: "dept-2", dept_ar: "قسم الشبكات وأمن المعلومات", capacity: 50, enrolled: 45, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-14", code: "IT-PW", name_ar: "تقنية البرمجة وتطوير الويب", name_en: "Programming & Web Development", dept_id: "dept-1", dept_ar: "قسم تقنية الحاسب", capacity: 50, enrolled: 48, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-15", code: "ADM-OI", name_ar: "التطبيقات المكتبية وصيانة الحاسب (ذوي الإعاقة السمعية)", name_en: "Office Apps & PC Maintenance (Hearing Impaired)", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 30, enrolled: 25, levels: 5, diploma: "دبلوم", status: "active" },
];

// ─── Trainers/Instructors (مدربين) ──────────────────────
export const MOCK_TRAINERS = [
  { id: "tr-1", name_ar: "م. خالد القحطاني", name_en: "Eng. Khalid Al-Qahtani", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تطوير البرمجيات", qualification: "ماجستير", courses: 4, rating: 4.8, status: "active" },
  { id: "tr-2", name_ar: "أ. محمد الدوسري", name_en: "Mohammed Al-Dosari", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "قواعد البيانات", qualification: "بكالوريوس", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-3", name_ar: "م. عبدالعزيز الشهري", name_en: "Eng. Abdulaziz Al-Shahri", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "أمن المعلومات", qualification: "ماجستير", courses: 3, rating: 4.9, status: "active" },
  { id: "tr-4", name_ar: "م. أحمد الزهراني", name_en: "Eng. Ahmed Al-Zahrani", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "إدارة الشبكات", qualification: "بكالوريوس", courses: 5, rating: 4.3, status: "active" },
  { id: "tr-5", name_ar: "أ. سلطان الغامدي", name_en: "Sultan Al-Ghamdi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "الإدارة المكتبية", qualification: "ماجستير", courses: 3, rating: 4.6, status: "active" },
  { id: "tr-6", name_ar: "أ. نورة الحربي", name_en: "Noura Al-Harbi", rank_ar: "مدربة", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "المحاسبة", qualification: "بكالوريوس", courses: 4, rating: 4.7, status: "active" },
  { id: "tr-7", name_ar: "أ. عبدالله الحربي", name_en: "Abdullah Al-Harbi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التسويق", qualification: "ماجستير", courses: 2, rating: 4.4, status: "active" },
  { id: "tr-8", name_ar: "م. فهد الحربي", name_en: "Eng. Fahd Al-Harbi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "القوى الكهربائية", qualification: "ماجستير", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-9", name_ar: "م. ناصر العتيبي", name_en: "Eng. Nasser Al-Otaibi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "التقنية الميكانيكية", specialization_ar: "التبريد والتكييف", qualification: "ماجستير", courses: 3, rating: 4.6, status: "active" },
  { id: "tr-10", name_ar: "م. سعد المطيري", name_en: "Eng. Saad Al-Mutairi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "الدعم الفني", qualification: "بكالوريوس", courses: 5, rating: 4.2, status: "active" },
  { id: "tr-11", name_ar: "د. أحمد المنصور", name_en: "Dr. Ahmed Al-Mansour", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "الرياضيات", qualification: "دكتوراه", courses: 6, rating: 4.8, status: "active" },
  { id: "tr-12", name_ar: "أ. عمر الشمراني", name_en: "Omar Al-Shamrani", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "اللغة الإنجليزية", qualification: "ماجستير", courses: 8, rating: 4.1, status: "active" },
  { id: "tr-13", name_ar: "م. يوسف العسيري", name_en: "Eng. Yousef Al-Asiri", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "الإلكترونيات", qualification: "بكالوريوس", courses: 4, rating: 4.3, status: "active" },
  { id: "tr-14", name_ar: "م. بندر القرني", name_en: "Eng. Bandar Al-Qarni", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الميكانيكية", specialization_ar: "اللحام والتشكيل", qualification: "بكالوريوس", courses: 3, rating: 4.0, status: "active" },
  { id: "tr-15", name_ar: "م. فيصل الدوسري", name_en: "Eng. Faisal Al-Dosari", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تطوير البرمجيات", qualification: "ماجستير", courses: 3, rating: 4.7, status: "active" },
  { id: "tr-16", name_ar: "م. حسن الشريف", name_en: "Eng. Hassan Al-Sharif", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "الدعم الفني", qualification: "بكالوريوس", courses: 4, rating: 4.3, status: "active" },
  { id: "tr-17", name_ar: "أ. ياسر البلوي", name_en: "Yasser Al-Balawi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "الإدارة المكتبية", qualification: "ماجستير", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-18", name_ar: "م. عادل الرشيدي", name_en: "Eng. Adel Al-Rashidi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "إدارة الشبكات", qualification: "ماجستير", courses: 5, rating: 4.7, status: "active" },
  { id: "tr-19", name_ar: "أ. منصور الحازمي", name_en: "Mansour Al-Hazmi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "الفيزياء", qualification: "بكالوريوس", courses: 4, rating: 4.0, status: "active" },
  { id: "tr-20", name_ar: "م. طارق السلمي", name_en: "Eng. Tariq Al-Sulami", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "القوى الكهربائية", qualification: "بكالوريوس", courses: 3, rating: 4.2, status: "active" },
  // ─── Additional trainers (tr-21 to tr-35) ───────────────
  // تقنية الحاسب
  { id: "tr-21", name_ar: "م. راشد الدهام", name_en: "Eng. Rashed Al-Dahham", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تطوير البرمجيات", qualification: "ماجستير", courses: 5, rating: 4.6, status: "active" },
  { id: "tr-22", name_ar: "م. وليد الشيباني", name_en: "Eng. Waleed Al-Shaibani", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "قواعد البيانات", qualification: "بكالوريوس", courses: 3, rating: 4.1, status: "active" },
  { id: "tr-23", name_ar: "م. أسامة النفيعي", name_en: "Eng. Osama Al-Nafie", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "الدعم الفني", qualification: "بكالوريوس", courses: 4, rating: 3.9, status: "active" },
  // الشبكات وأمن المعلومات
  { id: "tr-24", name_ar: "م. مازن القحطاني", name_en: "Eng. Mazen Al-Qahtani", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "أمن المعلومات", qualification: "دكتوراه", courses: 4, rating: 4.8, status: "active" },
  { id: "tr-25", name_ar: "م. حمد السهلي", name_en: "Eng. Hamad Al-Sahli", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "إدارة الشبكات", qualification: "ماجستير", courses: 3, rating: 4.4, status: "active" },
  // العلوم الإدارية
  { id: "tr-26", name_ar: "أ. هدى العمري", name_en: "Huda Al-Amri", rank_ar: "مدربة", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "المحاسبة", qualification: "ماجستير", courses: 4, rating: 4.5, status: "active" },
  { id: "tr-27", name_ar: "أ. سعاد المالكي", name_en: "Suad Al-Malki", rank_ar: "مدربة أولى", rank_en: "Senior Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التسويق", qualification: "ماجستير", courses: 3, rating: 4.6, status: "active" },
  // التقنية الكهربائية
  { id: "tr-28", name_ar: "م. جمال الشريف", name_en: "Eng. Jamal Al-Sharif", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "الإلكترونيات", qualification: "دكتوراه", courses: 5, rating: 4.7, status: "active" },
  { id: "tr-29", name_ar: "م. زيد المحمدي", name_en: "Eng. Zaid Al-Mohammadi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "القوى الكهربائية", qualification: "بكالوريوس", courses: 3, rating: 4.0, status: "active" },
  // التقنية الميكانيكية
  { id: "tr-30", name_ar: "م. ياسين الغامدي", name_en: "Eng. Yaseen Al-Ghamdi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "التقنية الميكانيكية", specialization_ar: "التبريد والتكييف", qualification: "ماجستير", courses: 4, rating: 4.5, status: "active" },
  { id: "tr-31", name_ar: "م. عاصم الحربي", name_en: "Eng. Asem Al-Harbi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الميكانيكية", specialization_ar: "اللحام والتشكيل", qualification: "بكالوريوس", courses: 3, rating: 4.2, status: "active" },
  // العلوم الأساسية
  { id: "tr-32", name_ar: "د. سامي الزهراني", name_en: "Dr. Sami Al-Zahrani", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "الكيمياء", qualification: "دكتوراه", courses: 5, rating: 4.6, status: "active" },
  { id: "tr-33", name_ar: "أ. خالد الرحيلي", name_en: "Khalid Al-Ruhaili", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "اللغة الإنجليزية", qualification: "ماجستير", courses: 7, rating: 4.3, status: "active" },
  { id: "tr-34", name_ar: "أ. منيرة الدوسري", name_en: "Muneera Al-Dosari", rank_ar: "مدربة", rank_en: "Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "الرياضيات", qualification: "ماجستير", courses: 5, rating: 4.4, status: "active" },
  { id: "tr-35", name_ar: "أ. ريم السبيعي", name_en: "Reem Al-Subai'i", rank_ar: "مدربة", rank_en: "Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "الفيزياء", qualification: "بكالوريوس", courses: 4, rating: 3.8, status: "active" },
  // ─── INET trainers (تقنية شبكات الحاسب) ─────────────────
  { id: "tr-36", name_ar: "م. تركي الحارثي", name_en: "Eng. Turki Al-Harthi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "تقنية شبكات الحاسب", qualification: "ماجستير", courses: 5, rating: 4.7, status: "active" },
  { id: "tr-37", name_ar: "م. سلطان العمري", name_en: "Eng. Sultan Al-Amri", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "تقنية شبكات الحاسب", qualification: "بكالوريوس", courses: 4, rating: 4.3, status: "active" },
  { id: "tr-38", name_ar: "م. نايف الجهني", name_en: "Eng. Naif Al-Juhani", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "تقنية شبكات الحاسب", qualification: "ماجستير", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-39", name_ar: "م. عبدالرحمن الثبيتي", name_en: "Eng. Abdulrahman Al-Thubaiti", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "تقنية شبكات الحاسب", qualification: "دكتوراه", courses: 4, rating: 4.8, status: "active" },
  { id: "tr-40", name_ar: "م. مشعل الرويلي", name_en: "Eng. Mishal Al-Ruwaili", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "تقنية شبكات الحاسب", qualification: "بكالوريوس", courses: 3, rating: 4.1, status: "active" },
  // ─── IPRG trainers (تقنية البرمجة وتطوير الويب) ─────────
  { id: "tr-41", name_ar: "م. عبدالمجيد الشلهوب", name_en: "Eng. Abdulmajeed Al-Shalhub", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تقنية البرمجة وتطوير الويب", qualification: "ماجستير", courses: 5, rating: 4.6, status: "active" },
  { id: "tr-42", name_ar: "م. بدر الصقر", name_en: "Eng. Badr Al-Saqr", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تقنية البرمجة وتطوير الويب", qualification: "بكالوريوس", courses: 4, rating: 4.4, status: "active" },
  { id: "tr-43", name_ar: "م. أنس القرشي", name_en: "Eng. Anas Al-Qurashi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تقنية البرمجة وتطوير الويب", qualification: "ماجستير", courses: 3, rating: 4.2, status: "active" },
  { id: "tr-44", name_ar: "م. إبراهيم المزيني", name_en: "Eng. Ibrahim Al-Muzaini", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تقنية البرمجة وتطوير الويب", qualification: "دكتوراه", courses: 4, rating: 4.9, status: "active" },
  { id: "tr-45", name_ar: "م. هاني العنزي", name_en: "Eng. Hani Al-Anazi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية الحاسب", specialization_ar: "تقنية البرمجة وتطوير الويب", qualification: "بكالوريوس", courses: 3, rating: 4.0, status: "active" },
  // ─── NAMD trainers (التطبيقات المكتبية - ذوي الإعاقة) ───
  { id: "tr-46", name_ar: "أ. فاطمة الزهراني", name_en: "Fatimah Al-Zahrani", rank_ar: "مدربة أولى", rank_en: "Senior Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", qualification: "ماجستير", courses: 4, rating: 4.7, status: "active" },
  { id: "tr-47", name_ar: "أ. مها الخثلان", name_en: "Maha Al-Khathlan", rank_ar: "مدربة", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", qualification: "بكالوريوس", courses: 3, rating: 4.3, status: "active" },
  { id: "tr-48", name_ar: "م. صالح البقمي", name_en: "Eng. Saleh Al-Buqami", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", qualification: "بكالوريوس", courses: 4, rating: 4.1, status: "active" },
  { id: "tr-49", name_ar: "أ. لمياء الشمري", name_en: "Lamia Al-Shamri", rank_ar: "مدربة أولى", rank_en: "Senior Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", qualification: "ماجستير", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-50", name_ar: "م. عمار الفيفي", name_en: "Eng. Ammar Al-Faifi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", qualification: "بكالوريوس", courses: 3, rating: 3.9, status: "active" },
];

// ─── KPI Snapshots ──────────────────────────────────────
export const MOCK_KPIS = [
  { kpi_key: "active_tasks", value: 47, label_ar: "المهام النشطة", label_en: "Active Tasks", metadata: { icon: "CheckSquare", color: "blue", trend: "up", change: 12 } },
  { kpi_key: "pending_approvals", value: 13, label_ar: "طلبات الاعتماد", label_en: "Pending Approvals", metadata: { icon: "Clock", color: "orange", trend: "down", change: -3 } },
  { kpi_key: "operational_plans", value: 8, label_ar: "الخطط التشغيلية", label_en: "Operational Plans", metadata: { icon: "FileText", color: "green", trend: "flat", change: 0 } },
  { kpi_key: "total_trainees", value: 598, label_ar: "المتدربون", label_en: "Trainees", metadata: { icon: "Users", color: "purple", trend: "up", change: 8 } },
  { kpi_key: "budget_utilization", value: 67, label_ar: "نسبة صرف الميزانية", label_en: "Budget Utilization", metadata: { icon: "DollarSign", color: "emerald", unit: "%", trend: "up", change: 5 } },
  { kpi_key: "quality_score", value: 89, label_ar: "مؤشر الجودة", label_en: "Quality Score", metadata: { icon: "Shield", color: "indigo", unit: "%", trend: "up", change: 3 } },
];

// ─── Governance ─────────────────────────────────────────
export const MOCK_COUNCILS = [
  { id: "c-1", name_ar: "مجلس الكلية", name_en: "College Council", type_ar: "رئيسي", type_en: "Primary", members: 12, status: "active" },
  { id: "c-2", name_ar: "المجلس الاستشاري", name_en: "Advisory Council", type_ar: "استشاري", type_en: "Advisory", members: 8, status: "active" },
  { id: "c-3", name_ar: "لجنة التدريب والتطوير", name_en: "Training Committee", type_ar: "لجنة", type_en: "Committee", members: 6, status: "active" },
  { id: "c-4", name_ar: "لجنة الجودة والاعتماد", name_en: "Quality Committee", type_ar: "لجنة", type_en: "Committee", members: 5, status: "active" },
];

export const MOCK_MEETINGS = [
  { id: "m-1", council_ar: "مجلس الكلية", council_en: "College Council", date: "2026-03-10", time: "10:00", status_ar: "مجدول", status_en: "Scheduled", agenda_items: 5 },
  { id: "m-2", council_ar: "المجلس الاستشاري", council_en: "Advisory Council", date: "2026-03-08", time: "09:00", status_ar: "مكتمل", status_en: "Completed", agenda_items: 4 },
  { id: "m-3", council_ar: "لجنة الجودة", council_en: "Quality Committee", date: "2026-03-15", time: "11:00", status_ar: "مجدول", status_en: "Scheduled", agenda_items: 3 },
  { id: "m-4", council_ar: "مجلس الكلية", council_en: "College Council", date: "2026-02-25", time: "10:00", status_ar: "مكتمل", status_en: "Completed", agenda_items: 7 },
];

export const MOCK_DECISIONS = [
  { id: "d-1", title_ar: "اعتماد الخطة التشغيلية للفصل الثاني", title_en: "Approve operational plan for 2nd semester", council_ar: "مجلس الكلية", date: "2026-02-25", status_ar: "معتمد", status_en: "Approved" },
  { id: "d-2", title_ar: "تشكيل لجنة الاعتماد المؤسسي", title_en: "Form institutional accreditation committee", council_ar: "مجلس الكلية", date: "2026-02-25", status_ar: "معتمد", status_en: "Approved" },
  { id: "d-3", title_ar: "مراجعة سياسة القبول", title_en: "Review admission policy", council_ar: "المجلس الاستشاري", date: "2026-03-08", status_ar: "قيد المراجعة", status_en: "Under Review" },
];

// ─── HR / Staff ─────────────────────────────────────────
export const MOCK_LEAVE_REQUESTS = [
  { id: "lr-1", employee_ar: "م. خالد القحطاني", employee_en: "Khalid Al-Qahtani", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-03-15", to: "2026-03-20", days: 5, status_ar: "معلق", status_en: "Pending" },
  { id: "lr-2", employee_ar: "أ. محمد الدوسري", employee_en: "Mohammed Al-Dosari", type_ar: "إجازة مرضية", type_en: "Sick Leave", from: "2026-03-04", to: "2026-03-05", days: 2, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-3", employee_ar: "أ. نورة الحربي", employee_en: "Noura Al-Harbi", type_ar: "إجازة اضطرارية", type_en: "Emergency Leave", from: "2026-03-01", to: "2026-03-01", days: 1, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-4", employee_ar: "د. سارة المطيري", employee_en: "Dr. Sarah Al-Mutairi", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-04-01", to: "2026-04-10", days: 10, status_ar: "معلق", status_en: "Pending" },
  { id: "lr-5", employee_ar: "م. أحمد الزهراني", employee_en: "Ahmed Al-Zahrani", type_ar: "إجازة مرضية", type_en: "Sick Leave", from: "2026-03-07", to: "2026-03-08", days: 2, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-6", employee_ar: "م. فيصل الدوسري", employee_en: "Faisal Al-Dosari", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-04-15", to: "2026-04-25", days: 10, status_ar: "معلق", status_en: "Pending" },
  { id: "lr-7", employee_ar: "م. عادل الرشيدي", employee_en: "Adel Al-Rashidi", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-03-22", to: "2026-03-27", days: 5, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-8", employee_ar: "أ. منصور الحازمي", employee_en: "Mansour Al-Hazmi", type_ar: "إجازة مرضية", type_en: "Sick Leave", from: "2026-03-09", to: "2026-03-10", days: 2, status_ar: "معلق", status_en: "Pending" },
];

export const MOCK_ATTENDANCE = [
  { id: "a-1", employee_ar: "م. خالد القحطاني", employee_en: "Khalid Al-Qahtani", date: "2026-03-06", check_in: "07:45", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-2", employee_ar: "أ. محمد الدوسري", employee_en: "Mohammed Al-Dosari", date: "2026-03-06", check_in: "08:02", check_out: "14:15", status_ar: "متأخر", status_en: "Late" },
  { id: "a-3", employee_ar: "أ. نورة الحربي", employee_en: "Noura Al-Harbi", date: "2026-03-06", check_in: "07:30", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-4", employee_ar: "د. سارة المطيري", employee_en: "Dr. Sarah Al-Mutairi", date: "2026-03-06", check_in: "—", check_out: "—", status_ar: "إجازة", status_en: "On Leave" },
  { id: "a-5", employee_ar: "م. عبدالعزيز الشهري", employee_en: "Abdulaziz Al-Shahri", date: "2026-03-06", check_in: "07:50", check_out: "14:25", status_ar: "حاضر", status_en: "Present" },
  { id: "a-6", employee_ar: "م. سعد المطيري", employee_en: "Saad Al-Mutairi", date: "2026-03-06", check_in: "07:55", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-7", employee_ar: "م. يوسف العسيري", employee_en: "Yousef Al-Asiri", date: "2026-03-06", check_in: "07:40", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-8", employee_ar: "م. بندر القرني", employee_en: "Bandar Al-Qarni", date: "2026-03-06", check_in: "08:10", check_out: "14:20", status_ar: "متأخر", status_en: "Late" },
  { id: "a-9", employee_ar: "أ. عمر الشمراني", employee_en: "Omar Al-Shamrani", date: "2026-03-06", check_in: "07:35", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-10", employee_ar: "م. حسن الشريف", employee_en: "Hassan Al-Sharif", date: "2026-03-06", check_in: "—", check_out: "—", status_ar: "غائب", status_en: "Absent" },
];

// ─── Admissions ─────────────────────────────────────────
export const MOCK_APPLICATIONS = [
  { id: "app-1", name_ar: "أحمد بن سعد الحربي", name_en: "Ahmed Al-Harbi", program_ar: "تطوير البرمجيات", program_en: "Software Development", gpa: 4.20, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-15" },
  { id: "app-2", name_ar: "عبدالرحمن المالكي", name_en: "Abdulrahman Al-Malki", program_ar: "الإدارة المكتبية", program_en: "Office Administration", gpa: 3.80, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-16" },
  { id: "app-3", name_ar: "فيصل العنزي", name_en: "Faisal Al-Anazi", program_ar: "المحاسبة", program_en: "Accounting", gpa: 3.50, status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-02-20" },
  { id: "app-4", name_ar: "تركي الشهراني", name_en: "Turki Al-Shahrani", program_ar: "أمن المعلومات", program_en: "Cybersecurity", gpa: 4.50, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-14" },
  { id: "app-5", name_ar: "سعود الزهراني", name_en: "Saud Al-Zahrani", program_ar: "إدارة الشبكات", program_en: "Network Admin", gpa: 2.90, status_ar: "مرفوض", status_en: "Rejected", date: "2026-02-22" },
  { id: "app-6", name_ar: "نايف القحطاني", name_en: "Naif Al-Qahtani", program_ar: "القوى الكهربائية", program_en: "Electrical Power", gpa: 3.95, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-18" },
  { id: "app-7", name_ar: "خالد البشري", name_en: "Khalid Al-Bishri", program_ar: "التبريد والتكييف", program_en: "HVAC", gpa: 3.60, status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-02-24" },
  { id: "app-8", name_ar: "مشعل الشمري", name_en: "Mishaal Al-Shamri", program_ar: "تطوير البرمجيات", program_en: "Software Development", gpa: 4.70, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-12" },
  { id: "app-9", name_ar: "عبدالمجيد الرويلي", name_en: "Abdulmajid Al-Ruwaili", program_ar: "أمن المعلومات", program_en: "Cybersecurity", gpa: 4.10, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-17" },
  { id: "app-10", name_ar: "سامي الجهني", name_en: "Sami Al-Juhani", program_ar: "الإلكترونيات", program_en: "Electronics", gpa: 3.30, status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-02-25" },
  { id: "app-11", name_ar: "وليد البقمي", name_en: "Walid Al-Bugami", program_ar: "اللحام والتشكيل", program_en: "Welding & Fabrication", gpa: 3.70, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-19" },
  { id: "app-12", name_ar: "ريان المري", name_en: "Rayan Al-Marri", program_ar: "التسويق", program_en: "Marketing", gpa: 2.80, status_ar: "مرفوض", status_en: "Rejected", date: "2026-02-26" },
];

export const MOCK_TRAINEES = [
  // IT Department — تطوير البرمجيات
  { id: "t-1", name_ar: "يوسف العمري", name_en: "Yousef Al-Amri", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 5, gpa: 3.92, status_ar: "منتظم", status_en: "Active" },
  { id: "t-2", name_ar: "عادل الشمراني", name_en: "Adel Al-Shamrani", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 5, gpa: 4.10, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-3", name_ar: "محمد الحارثي", name_en: "Mohammed Al-Harthi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 3, gpa: 3.65, status_ar: "منتظم", status_en: "Active" },
  // IT Department — قواعد البيانات
  { id: "t-4", name_ar: "عبدالله المحمدي", name_en: "Abdullah Al-Mohammadi", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 4, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-5", name_ar: "سعيد القرني", name_en: "Saeed Al-Qarni", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 3, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  // IT Department — الدعم الفني
  { id: "t-6", name_ar: "راكان السبيعي", name_en: "Rakan Al-Subai'i", program_ar: "الدعم الفني", program_en: "Tech Support", level: 4, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-7", name_ar: "حمد الدوسري", name_en: "Hamad Al-Dosari", program_ar: "الدعم الفني", program_en: "Tech Support", level: 2, gpa: 3.20, status_ar: "منتظم", status_en: "Active" },
  // Networks Department — أمن المعلومات
  { id: "t-8", name_ar: "سلمان القرني", name_en: "Salman Al-Qarni", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 4, gpa: 4.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-9", name_ar: "فهد العنزي", name_en: "Fahd Al-Anazi", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 3, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  // Networks Department — إدارة الشبكات
  { id: "t-10", name_ar: "خالد الشهراني", name_en: "Khalid Al-Shahrani", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 5, gpa: 3.88, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-11", name_ar: "عبدالرحمن الحربي", name_en: "Abdulrahman Al-Harbi", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 2, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  // Admin Sciences — الإدارة المكتبية
  { id: "t-12", name_ar: "ماجد السبيعي", name_en: "Majed Al-Subai'i", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 4, gpa: 3.71, status_ar: "منتظم", status_en: "Active" },
  // Admin Sciences — المحاسبة
  { id: "t-13", name_ar: "بدر الغامدي", name_en: "Badr Al-Ghamdi", program_ar: "المحاسبة", program_en: "Accounting", level: 5, gpa: 4.30, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-14", name_ar: "نواف المطيري", name_en: "Nawaf Al-Mutairi", program_ar: "المحاسبة", program_en: "Accounting", level: 3, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  // Admin Sciences — التسويق
  { id: "t-15", name_ar: "تركي الشمري", name_en: "Turki Al-Shamri", program_ar: "التسويق", program_en: "Marketing", level: 4, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  // Electrical — القوى الكهربائية
  { id: "t-16", name_ar: "مشاري العتيبي", name_en: "Mishari Al-Otaibi", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 4, gpa: 3.85, status_ar: "منتظم", status_en: "Active" },
  // Electrical — الإلكترونيات
  { id: "t-17", name_ar: "صالح الغامدي", name_en: "Saleh Al-Ghamdi", program_ar: "الإلكترونيات", program_en: "Electronics", level: 3, gpa: 3.40, status_ar: "منتظم", status_en: "Active" },
  // Mechanical — التبريد والتكييف
  { id: "t-18", name_ar: "عبدالعزيز الحربي", name_en: "Abdulaziz Al-Harbi", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 4, gpa: 3.75, status_ar: "منتظم", status_en: "Active" },
  // Mechanical — اللحام والتشكيل
  { id: "t-19", name_ar: "فارس القحطاني", name_en: "Fares Al-Qahtani", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 3, gpa: 3.15, status_ar: "منتظم", status_en: "Active" },
  // Special statuses
  { id: "t-20", name_ar: "سلطان العتيبي", name_en: "Sultan Al-Otaibi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 3, gpa: 2.80, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-21", name_ar: "ناصر الشهري", name_en: "Nasser Al-Shahri", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 4, gpa: 3.95, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-22", name_ar: "عمر العسيري", name_en: "Omar Al-Asiri", program_ar: "المحاسبة", program_en: "Accounting", level: 2, gpa: 2.50, status_ar: "منسحب", status_en: "Withdrawn" },
  // ─── Additional trainees (t-23 to t-50) ───────────────
  // تطوير البرمجيات (more)
  { id: "t-23", name_ar: "زياد الجهني", name_en: "Ziyad Al-Juhani", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 4, gpa: 4.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-24", name_ar: "عبدالملك الخالدي", name_en: "Abdulmalik Al-Khalidi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 2, gpa: 3.10, status_ar: "منتظم", status_en: "Active" },
  { id: "t-25", name_ar: "إبراهيم الشلوي", name_en: "Ibrahim Al-Shalawi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 1, gpa: 4.00, status_ar: "منتظم", status_en: "Active" },
  // قواعد البيانات (more)
  { id: "t-26", name_ar: "أنس البقمي", name_en: "Anas Al-Bugami", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 5, gpa: 4.20, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-27", name_ar: "حسين المري", name_en: "Hussain Al-Marri", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 2, gpa: 2.90, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // الدعم الفني (more)
  { id: "t-28", name_ar: "طلال الرويلي", name_en: "Talal Al-Ruwaili", program_ar: "الدعم الفني", program_en: "Tech Support", level: 3, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  { id: "t-29", name_ar: "مهند العمري", name_en: "Muhannad Al-Amri", program_ar: "الدعم الفني", program_en: "Tech Support", level: 1, gpa: 3.75, status_ar: "منتظم", status_en: "Active" },
  // أمن المعلومات (more)
  { id: "t-30", name_ar: "وائل الخالدي", name_en: "Wael Al-Khalidi", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 5, gpa: 4.80, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-31", name_ar: "رائد الشلوي", name_en: "Raed Al-Shalawi", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 2, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-32", name_ar: "عبدالكريم الجهني", name_en: "Abdulkarim Al-Juhani", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 1, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  // إدارة الشبكات (more)
  { id: "t-33", name_ar: "حمزة البقمي", name_en: "Hamza Al-Bugami", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 3, gpa: 3.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-34", name_ar: "سامي الرويلي", name_en: "Sami Al-Ruwaili", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 1, gpa: 2.60, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // الإدارة المكتبية (more)
  { id: "t-35", name_ar: "هاني المري", name_en: "Hani Al-Marri", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 3, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-36", name_ar: "رامي الشلوي", name_en: "Rami Al-Shalawi", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 2, gpa: 3.90, status_ar: "منتظم", status_en: "Active" },
  { id: "t-37", name_ar: "وسام العمري", name_en: "Wisam Al-Amri", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 1, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  // المحاسبة (more)
  { id: "t-38", name_ar: "ثامر الخالدي", name_en: "Thamer Al-Khalidi", program_ar: "المحاسبة", program_en: "Accounting", level: 4, gpa: 4.15, status_ar: "منتظم", status_en: "Active" },
  { id: "t-39", name_ar: "عبدالإله الجهني", name_en: "Abdulilah Al-Juhani", program_ar: "المحاسبة", program_en: "Accounting", level: 1, gpa: 3.35, status_ar: "منتظم", status_en: "Active" },
  // التسويق (more)
  { id: "t-40", name_ar: "أيمن البقمي", name_en: "Ayman Al-Bugami", program_ar: "التسويق", program_en: "Marketing", level: 2, gpa: 2.00, status_ar: "مفصول", status_en: "Dismissed" },
  { id: "t-41", name_ar: "حاتم المري", name_en: "Hatem Al-Marri", program_ar: "التسويق", program_en: "Marketing", level: 3, gpa: 3.10, status_ar: "منتظم", status_en: "Active" },
  // القوى الكهربائية (more)
  { id: "t-42", name_ar: "ماهر الرويلي", name_en: "Maher Al-Ruwaili", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 5, gpa: 4.35, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-43", name_ar: "غازي الشلوي", name_en: "Ghazi Al-Shalawi", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 2, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-44", name_ar: "مروان العمري", name_en: "Marwan Al-Amri", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 1, gpa: 2.40, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // الإلكترونيات (more)
  { id: "t-45", name_ar: "خلف الخالدي", name_en: "Khalaf Al-Khalidi", program_ar: "الإلكترونيات", program_en: "Electronics", level: 4, gpa: 3.95, status_ar: "منتظم", status_en: "Active" },
  { id: "t-46", name_ar: "فواز الجهني", name_en: "Fawaz Al-Juhani", program_ar: "الإلكترونيات", program_en: "Electronics", level: 2, gpa: 3.15, status_ar: "مؤجل", status_en: "Deferred" },
  // التبريد والتكييف (more)
  { id: "t-47", name_ar: "سراج البقمي", name_en: "Siraj Al-Bugami", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 3, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  { id: "t-48", name_ar: "طارق المري", name_en: "Tariq Al-Marri", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 2, gpa: 2.75, status_ar: "مؤجل", status_en: "Deferred" },
  // اللحام والتشكيل (more)
  { id: "t-49", name_ar: "نبيل الرويلي", name_en: "Nabil Al-Ruwaili", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 4, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  { id: "t-50", name_ar: "جابر الشلوي", name_en: "Jaber Al-Shalawi", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 2, gpa: 2.95, status_ar: "منسحب", status_en: "Withdrawn" },
  // ─── Additional trainees (t-51 to t-100) ────────────────
  // تطوير البرمجيات
  { id: "t-51", name_ar: "عبدالرحيم الحازمي", name_en: "Abdulrahim Al-Hazmi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 3, gpa: 3.85, status_ar: "منتظم", status_en: "Active" },
  { id: "t-52", name_ar: "ريان الشمراني", name_en: "Rayan Al-Shamrani", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 1, gpa: 4.10, status_ar: "منتظم", status_en: "Active" },
  { id: "t-53", name_ar: "حمود الزهراني", name_en: "Hammoud Al-Zahrani", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 5, gpa: 4.65, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-54", name_ar: "لؤي السبيعي", name_en: "Louay Al-Subai'i", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 2, gpa: 2.70, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // قواعد البيانات
  { id: "t-55", name_ar: "معتز القرني", name_en: "Mutaz Al-Qarni", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 4, gpa: 3.90, status_ar: "منتظم", status_en: "Active" },
  { id: "t-56", name_ar: "شهاب العنزي", name_en: "Shihab Al-Anazi", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 1, gpa: 3.40, status_ar: "منتظم", status_en: "Active" },
  { id: "t-57", name_ar: "يزيد الدوسري", name_en: "Yazeed Al-Dosari", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 3, gpa: 4.30, status_ar: "منتظم", status_en: "Active" },
  // الدعم الفني
  { id: "t-58", name_ar: "باسل الخثعمي", name_en: "Basel Al-Khathami", program_ar: "الدعم الفني", program_en: "Tech Support", level: 2, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-59", name_ar: "رضا الغامدي", name_en: "Reda Al-Ghamdi", program_ar: "الدعم الفني", program_en: "Tech Support", level: 4, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-60", name_ar: "أمجد السلمي", name_en: "Amjad Al-Sulami", program_ar: "الدعم الفني", program_en: "Tech Support", level: 1, gpa: 2.45, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // أمن المعلومات
  { id: "t-61", name_ar: "حاتم الشمري", name_en: "Hatem Al-Shamri", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 4, gpa: 4.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-62", name_ar: "قصي العتيبي", name_en: "Qusay Al-Otaibi", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 2, gpa: 3.65, status_ar: "منتظم", status_en: "Active" },
  { id: "t-63", name_ar: "شادي الحربي", name_en: "Shadi Al-Harbi", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 1, gpa: 3.20, status_ar: "منتظم", status_en: "Active" },
  { id: "t-64", name_ar: "جهاد المالكي", name_en: "Jihad Al-Malki", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 3, gpa: 2.85, status_ar: "مؤجل", status_en: "Deferred" },
  // إدارة الشبكات
  { id: "t-65", name_ar: "وسيم الجهني", name_en: "Waseem Al-Juhani", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 4, gpa: 4.10, status_ar: "منتظم", status_en: "Active" },
  { id: "t-66", name_ar: "حسام البقمي", name_en: "Hussam Al-Bugami", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 2, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-67", name_ar: "عادل الخالدي", name_en: "Adel Al-Khalidi", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 5, gpa: 4.40, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-68", name_ar: "رعد المطيري", name_en: "Raad Al-Mutairi", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 1, gpa: 3.10, status_ar: "منتظم", status_en: "Active" },
  // الإدارة المكتبية
  { id: "t-69", name_ar: "عمار الرشيدي", name_en: "Ammar Al-Rashidi", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 3, gpa: 3.75, status_ar: "منتظم", status_en: "Active" },
  { id: "t-70", name_ar: "أنور الشهري", name_en: "Anwar Al-Shahri", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 1, gpa: 3.95, status_ar: "منتظم", status_en: "Active" },
  { id: "t-71", name_ar: "بلال العمري", name_en: "Bilal Al-Amri", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 4, gpa: 4.20, status_ar: "منتظم", status_en: "Active" },
  { id: "t-72", name_ar: "ضياء الرويلي", name_en: "Dhiaa Al-Ruwaili", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 2, gpa: 2.55, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // المحاسبة
  { id: "t-73", name_ar: "إياد الغامدي", name_en: "Eyad Al-Ghamdi", program_ar: "المحاسبة", program_en: "Accounting", level: 5, gpa: 4.50, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-74", name_ar: "كمال الشلوي", name_en: "Kamal Al-Shalawi", program_ar: "المحاسبة", program_en: "Accounting", level: 3, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  { id: "t-75", name_ar: "نادر البقمي", name_en: "Nader Al-Bugami", program_ar: "المحاسبة", program_en: "Accounting", level: 1, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  { id: "t-76", name_ar: "صهيب المري", name_en: "Suhaib Al-Marri", program_ar: "المحاسبة", program_en: "Accounting", level: 2, gpa: 2.30, status_ar: "منسحب", status_en: "Withdrawn" },
  // التسويق
  { id: "t-77", name_ar: "طلحة الخالدي", name_en: "Talha Al-Khalidi", program_ar: "التسويق", program_en: "Marketing", level: 4, gpa: 3.85, status_ar: "منتظم", status_en: "Active" },
  { id: "t-78", name_ar: "ظافر الجهني", name_en: "Dhafer Al-Juhani", program_ar: "التسويق", program_en: "Marketing", level: 2, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-79", name_ar: "عصام المالكي", name_en: "Essam Al-Malki", program_ar: "التسويق", program_en: "Marketing", level: 1, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  // القوى الكهربائية
  { id: "t-80", name_ar: "فيصل الرويلي", name_en: "Faisal Al-Ruwaili", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 3, gpa: 3.90, status_ar: "منتظم", status_en: "Active" },
  { id: "t-81", name_ar: "جمال الشلوي", name_en: "Jamal Al-Shalawi", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 1, gpa: 3.15, status_ar: "منتظم", status_en: "Active" },
  { id: "t-82", name_ar: "هشام العمري", name_en: "Hisham Al-Amri", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 5, gpa: 4.70, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-83", name_ar: "إلياس الخالدي", name_en: "Ilyas Al-Khalidi", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 2, gpa: 2.60, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  // الإلكترونيات
  { id: "t-84", name_ar: "كريم الجهني", name_en: "Kareem Al-Juhani", program_ar: "الإلكترونيات", program_en: "Electronics", level: 4, gpa: 4.05, status_ar: "منتظم", status_en: "Active" },
  { id: "t-85", name_ar: "ليث البقمي", name_en: "Laith Al-Bugami", program_ar: "الإلكترونيات", program_en: "Electronics", level: 1, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-86", name_ar: "منتصر المري", name_en: "Muntasir Al-Marri", program_ar: "الإلكترونيات", program_en: "Electronics", level: 3, gpa: 3.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-87", name_ar: "نضال الرويلي", name_en: "Nidal Al-Ruwaili", program_ar: "الإلكترونيات", program_en: "Electronics", level: 5, gpa: 4.35, status_ar: "متدرب تعاوني", status_en: "Coop" },
  // التبريد والتكييف
  { id: "t-88", name_ar: "عثمان الشلوي", name_en: "Othman Al-Shalawi", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 4, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-89", name_ar: "بشار العمري", name_en: "Bashar Al-Amri", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 1, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-90", name_ar: "رشيد الخالدي", name_en: "Rashid Al-Khalidi", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 3, gpa: 2.90, status_ar: "مؤجل", status_en: "Deferred" },
  { id: "t-91", name_ar: "سيف الجهني", name_en: "Saif Al-Juhani", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 2, gpa: 3.65, status_ar: "منتظم", status_en: "Active" },
  // اللحام والتشكيل
  { id: "t-92", name_ar: "توفيق البقمي", name_en: "Tawfiq Al-Bugami", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 4, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  { id: "t-93", name_ar: "عزام المري", name_en: "Azzam Al-Marri", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 1, gpa: 3.05, status_ar: "منتظم", status_en: "Active" },
  { id: "t-94", name_ar: "حمزة الرويلي", name_en: "Hamza Al-Ruwaili", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 3, gpa: 3.40, status_ar: "منتظم", status_en: "Active" },
  // حالات متنوعة إضافية
  { id: "t-95", name_ar: "وائل الشمراني", name_en: "Wael Al-Shamrani", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 4, gpa: 4.75, status_ar: "منتظم", status_en: "Active" },
  { id: "t-96", name_ar: "صالح الخثعمي", name_en: "Saleh Al-Khathami", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 5, gpa: 4.90, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-97", name_ar: "مصطفى الحازمي", name_en: "Mustafa Al-Hazmi", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 3, gpa: 2.15, status_ar: "مفصول", status_en: "Dismissed" },
  { id: "t-98", name_ar: "أحمد الزهراني", name_en: "Ahmed Al-Zahrani", program_ar: "المحاسبة", program_en: "Accounting", level: 4, gpa: 3.95, status_ar: "منتظم", status_en: "Active" },
  { id: "t-99", name_ar: "خليل الدوسري", name_en: "Khalil Al-Dosari", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 3, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-100", name_ar: "نواف الشهري", name_en: "Nawaf Al-Shahri", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 4, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  // ─── INET trainees (تقنية شبكات الحاسب) ── t-101 to t-125
  { id: "t-101", name_ar: "رائد الشهراني", name_en: "Raed Al-Shahrani", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 1, gpa: 3.75, status_ar: "منتظم", status_en: "Active" },
  { id: "t-102", name_ar: "وائل الزبيدي", name_en: "Wael Al-Zubaidi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 1, gpa: 3.20, status_ar: "منتظم", status_en: "Active" },
  { id: "t-103", name_ar: "أيمن القحطاني", name_en: "Ayman Al-Qahtani", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 1, gpa: 4.10, status_ar: "منتظم", status_en: "Active" },
  { id: "t-104", name_ar: "حسام الغامدي", name_en: "Hussam Al-Ghamdi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 1, gpa: 2.55, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-105", name_ar: "فارس الحربي", name_en: "Fares Al-Harbi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 1, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-106", name_ar: "معاذ العمري", name_en: "Muath Al-Amri", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 2, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-107", name_ar: "ثامر البلوي", name_en: "Thamer Al-Balawi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 2, gpa: 4.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-108", name_ar: "أكرم الرشيدي", name_en: "Akram Al-Rashidi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 2, gpa: 3.10, status_ar: "منتظم", status_en: "Active" },
  { id: "t-109", name_ar: "نادر الدوسري", name_en: "Nader Al-Dosari", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 2, gpa: 2.80, status_ar: "مؤجل", status_en: "Deferred" },
  { id: "t-110", name_ar: "طلال المطيري", name_en: "Talal Al-Mutairi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 2, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-111", name_ar: "عادل الزهراني", name_en: "Adel Al-Zahrani", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 3, gpa: 4.40, status_ar: "منتظم", status_en: "Active" },
  { id: "t-112", name_ar: "كمال السعدي", name_en: "Kamal Al-Saadi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 3, gpa: 3.65, status_ar: "منتظم", status_en: "Active" },
  { id: "t-113", name_ar: "هشام الحازمي", name_en: "Hisham Al-Hazmi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 3, gpa: 3.90, status_ar: "منتظم", status_en: "Active" },
  { id: "t-114", name_ar: "زكريا العنزي", name_en: "Zakariya Al-Anazi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 3, gpa: 2.40, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-115", name_ar: "ماجد القرني", name_en: "Majed Al-Qarni", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 3, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  { id: "t-116", name_ar: "عمار الشريف", name_en: "Ammar Al-Sharif", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 4, gpa: 4.60, status_ar: "منتظم", status_en: "Active" },
  { id: "t-117", name_ar: "أنور المحمدي", name_en: "Anwar Al-Mohammadi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 4, gpa: 3.85, status_ar: "منتظم", status_en: "Active" },
  { id: "t-118", name_ar: "هيثم العتيبي", name_en: "Haitham Al-Otaibi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 4, gpa: 4.15, status_ar: "منتظم", status_en: "Active" },
  { id: "t-119", name_ar: "رامي السلمي", name_en: "Rami Al-Sulami", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 4, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-120", name_ar: "جمال الشمراني", name_en: "Jamal Al-Shamrani", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 4, gpa: 2.90, status_ar: "مؤجل", status_en: "Deferred" },
  { id: "t-121", name_ar: "إلياس الحربي", name_en: "Elias Al-Harbi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 5, gpa: 4.70, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-122", name_ar: "عصام البلوي", name_en: "Essam Al-Balawi", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 5, gpa: 4.30, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-123", name_ar: "ضياء القحطاني", name_en: "Dhia Al-Qahtani", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 5, gpa: 3.95, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-124", name_ar: "شريف الدوسري", name_en: "Shareef Al-Dosari", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 5, gpa: 4.50, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-125", name_ar: "سامر الجهني", name_en: "Samer Al-Juhani", program_ar: "تقنية شبكات الحاسب", program_en: "Computer Networks", level: 5, gpa: 3.70, status_ar: "متدرب تعاوني", status_en: "Coop" },
  // ─── IPRG trainees (تقنية البرمجة وتطوير الويب) ── t-126 to t-150
  { id: "t-126", name_ar: "عبدالله الشيخ", name_en: "Abdullah Al-Sheikh", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 1, gpa: 4.20, status_ar: "منتظم", status_en: "Active" },
  { id: "t-127", name_ar: "صهيب العتيبي", name_en: "Suhaib Al-Otaibi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 1, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-128", name_ar: "آدم المالكي", name_en: "Adam Al-Malki", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 1, gpa: 3.85, status_ar: "منتظم", status_en: "Active" },
  { id: "t-129", name_ar: "نايل الحربي", name_en: "Nail Al-Harbi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 1, gpa: 2.60, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-130", name_ar: "حمزة الثبيتي", name_en: "Hamza Al-Thubaiti", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 1, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  { id: "t-131", name_ar: "كريم الرشيدي", name_en: "Kareem Al-Rashidi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 2, gpa: 4.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-132", name_ar: "أسامة الغامدي", name_en: "Osama Al-Ghamdi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 2, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  { id: "t-133", name_ar: "وسام الشهري", name_en: "Wesam Al-Shahri", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 2, gpa: 3.15, status_ar: "منتظم", status_en: "Active" },
  { id: "t-134", name_ar: "أشرف المطيري", name_en: "Ashraf Al-Mutairi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 2, gpa: 2.75, status_ar: "مؤجل", status_en: "Deferred" },
  { id: "t-135", name_ar: "مؤيد الزهراني", name_en: "Muayed Al-Zahrani", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 2, gpa: 3.95, status_ar: "منتظم", status_en: "Active" },
  { id: "t-136", name_ar: "غسان القرشي", name_en: "Ghassan Al-Qurashi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 3, gpa: 4.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-137", name_ar: "لؤي العمري", name_en: "Louay Al-Amri", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 3, gpa: 3.40, status_ar: "منتظم", status_en: "Active" },
  { id: "t-138", name_ar: "ضاري الدوسري", name_en: "Dhari Al-Dosari", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 3, gpa: 4.00, status_ar: "منتظم", status_en: "Active" },
  { id: "t-139", name_ar: "نوح السبيعي", name_en: "Nooh Al-Subai'i", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 3, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  { id: "t-140", name_ar: "إياد الخثعمي", name_en: "Eyad Al-Khathami", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 3, gpa: 2.50, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-141", name_ar: "سالم الحارثي", name_en: "Salem Al-Harthi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 4, gpa: 4.65, status_ar: "منتظم", status_en: "Active" },
  { id: "t-142", name_ar: "يونس الشهراني", name_en: "Younes Al-Shahrani", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 4, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-143", name_ar: "عبدالعزيز البقمي", name_en: "Abdulaziz Al-Bugami", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 4, gpa: 4.20, status_ar: "منتظم", status_en: "Active" },
  { id: "t-144", name_ar: "عمرو السلمي", name_en: "Amr Al-Sulami", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 4, gpa: 3.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-145", name_ar: "خليل الجهني", name_en: "Khalil Al-Juhani", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 4, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-146", name_ar: "بلال العنزي", name_en: "Bilal Al-Anazi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 5, gpa: 4.75, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-147", name_ar: "حازم المحمدي", name_en: "Hazem Al-Mohammadi", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 5, gpa: 4.35, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-148", name_ar: "عدي الرويلي", name_en: "Oday Al-Ruwaili", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 5, gpa: 4.00, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-149", name_ar: "معتصم القرني", name_en: "Mutasem Al-Qarni", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 5, gpa: 4.50, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-150", name_ar: "يحيى الشمراني", name_en: "Yahya Al-Shamrani", program_ar: "تقنية البرمجة وتطوير الويب", program_en: "Programming & Web Dev", level: 5, gpa: 3.85, status_ar: "متدرب تعاوني", status_en: "Coop" },
  // ─── NAMD trainees (التطبيقات المكتبية - ذوي الإعاقة السمعية) ── t-151 to t-175
  { id: "t-151", name_ar: "حمد الفيفي", name_en: "Hamad Al-Faifi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 1, gpa: 3.40, status_ar: "منتظم", status_en: "Active" },
  { id: "t-152", name_ar: "مشاري الشلهوب", name_en: "Mishari Al-Shalhub", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 1, gpa: 3.00, status_ar: "منتظم", status_en: "Active" },
  { id: "t-153", name_ar: "تميم البلوي", name_en: "Tameem Al-Balawi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 1, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  { id: "t-154", name_ar: "واصل الخثلان", name_en: "Wasel Al-Khathlan", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 1, gpa: 2.30, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-155", name_ar: "فراس المزيني", name_en: "Firas Al-Muzaini", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 1, gpa: 3.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-156", name_ar: "حبيب الرحيلي", name_en: "Habeeb Al-Ruhaili", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 2, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  { id: "t-157", name_ar: "داود الحازمي", name_en: "Dawood Al-Hazmi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 2, gpa: 4.10, status_ar: "منتظم", status_en: "Active" },
  { id: "t-158", name_ar: "أنس الشريف", name_en: "Anas Al-Sharif", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 2, gpa: 2.85, status_ar: "منتظم", status_en: "Active" },
  { id: "t-159", name_ar: "رائف الدهام", name_en: "Raef Al-Dahham", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 2, gpa: 3.15, status_ar: "مؤجل", status_en: "Deferred" },
  { id: "t-160", name_ar: "صقر العمري", name_en: "Saqr Al-Amri", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 2, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-161", name_ar: "جاسم القحطاني", name_en: "Jasem Al-Qahtani", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 3, gpa: 4.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-162", name_ar: "نبراس الغامدي", name_en: "Nibras Al-Ghamdi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 3, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-163", name_ar: "مصعب الشهري", name_en: "Musab Al-Shahri", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 3, gpa: 3.90, status_ar: "منتظم", status_en: "Active" },
  { id: "t-164", name_ar: "هاشم المطيري", name_en: "Hashim Al-Mutairi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 3, gpa: 2.65, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-165", name_ar: "نزار الدوسري", name_en: "Nizar Al-Dosari", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 3, gpa: 3.35, status_ar: "منتظم", status_en: "Active" },
  { id: "t-166", name_ar: "أمين الزهراني", name_en: "Ameen Al-Zahrani", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 4, gpa: 4.40, status_ar: "منتظم", status_en: "Active" },
  { id: "t-167", name_ar: "وقاص الحربي", name_en: "Waqqas Al-Harbi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 4, gpa: 3.75, status_ar: "منتظم", status_en: "Active" },
  { id: "t-168", name_ar: "سهيل العتيبي", name_en: "Suhail Al-Otaibi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 4, gpa: 4.05, status_ar: "منتظم", status_en: "Active" },
  { id: "t-169", name_ar: "عارف الرشيدي", name_en: "Aref Al-Rashidi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 4, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-170", name_ar: "مجدي السلمي", name_en: "Majdi Al-Sulami", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 4, gpa: 2.95, status_ar: "مؤجل", status_en: "Deferred" },
  { id: "t-171", name_ar: "رشاد الجهني", name_en: "Rashad Al-Juhani", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 5, gpa: 4.55, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-172", name_ar: "نواف العنزي", name_en: "Nawaf Al-Anazi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 5, gpa: 4.15, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-173", name_ar: "عبدالملك القرني", name_en: "Abdulmalek Al-Qarni", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 5, gpa: 3.80, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-174", name_ar: "سلمان الشمراني", name_en: "Salman Al-Shamrani", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 5, gpa: 4.30, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-175", name_ar: "محسن المحمدي", name_en: "Mohsen Al-Mohammadi", program_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", program_en: "Office Apps (HI)", level: 5, gpa: 3.65, status_ar: "متدرب تعاوني", status_en: "Coop" },
];

// ─── Finance ────────────────────────────────────────────
export const MOCK_BUDGETS = [
  { id: "b-1", name_ar: "ميزانية التشغيل 1447", name_en: "Operating Budget 1447H", allocated: 5200000, spent: 3484000, remaining: 1716000, utilization: 67, status_ar: "نشط", status_en: "Active" },
  { id: "b-2", name_ar: "ميزانية المشاريع", name_en: "Projects Budget", allocated: 1800000, spent: 920000, remaining: 880000, utilization: 51, status_ar: "نشط", status_en: "Active" },
  { id: "b-3", name_ar: "ميزانية التدريب", name_en: "Training Budget", allocated: 450000, spent: 380000, remaining: 70000, utilization: 84, status_ar: "تنبيه", status_en: "Warning" },
];

export const MOCK_TRANSACTIONS = [
  { id: "tx-1", description_ar: "صيانة مختبر الحاسب 3", description_en: "Computer Lab 3 Maintenance", amount: 25000, type_ar: "صرف", type_en: "Expense", date: "2026-03-05", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-2", description_ar: "شراء أجهزة عرض", description_en: "Projector Purchase", amount: 45000, type_ar: "صرف", type_en: "Expense", date: "2026-03-03", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tx-3", description_ar: "رسوم اشتراك برمجيات", description_en: "Software Subscription Fees", amount: 12000, type_ar: "صرف", type_en: "Expense", date: "2026-03-01", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-4", description_ar: "طباعة شهادات التخرج", description_en: "Graduation Certificate Printing", amount: 8500, type_ar: "صرف", type_en: "Expense", date: "2026-02-28", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-5", description_ar: "بيع خردة أثاث مكتبي", description_en: "Office Furniture Scrap Sale", amount: 15000, type_ar: "إيراد", type_en: "Revenue", date: "2026-02-25", status_ar: "مكتمل", status_en: "Completed" },
];

export const MOCK_PURCHASE_ORDERS = [
  { id: "po-1", item_ar: "أجهزة حاسب محمول (20)", item_en: "Laptops (20)", vendor_ar: "شركة التقنية المتقدمة", vendor_en: "Advanced Tech Co.", amount: 120000, date: "2026-03-02", status_ar: "معتمد", status_en: "Approved" },
  { id: "po-2", item_ar: "طابعات ليزر (5)", item_en: "Laser Printers (5)", vendor_ar: "مؤسسة الحلول", vendor_en: "Solutions Est.", amount: 18000, date: "2026-03-04", status_ar: "قيد الاعتماد", status_en: "Pending Approval" },
  { id: "po-3", item_ar: "أثاث مكتبي للقاعات", item_en: "Classroom Furniture", vendor_ar: "شركة الأثاث الحديث", vendor_en: "Modern Furniture Co.", amount: 85000, date: "2026-02-20", status_ar: "تم التوريد", status_en: "Delivered" },
];

// ─── Services ───────────────────────────────────────────
export const MOCK_MAINTENANCE = [
  { id: "mt-1", title_ar: "إصلاح تكييف المبنى A", title_en: "Building A AC Repair", location_ar: "المبنى A - الدور 2", location_en: "Building A - Floor 2", priority_ar: "عاجل", priority_en: "Urgent", status_ar: "قيد التنفيذ", status_en: "In Progress", date: "2026-03-05" },
  { id: "mt-2", title_ar: "صيانة دورية للمصاعد", title_en: "Elevator Routine Maintenance", location_ar: "جميع المباني", location_en: "All Buildings", priority_ar: "عادي", priority_en: "Normal", status_ar: "مجدول", status_en: "Scheduled", date: "2026-03-10" },
  { id: "mt-3", title_ar: "إصلاح تسرب مياه", title_en: "Water Leak Repair", location_ar: "المبنى C - دورات المياه", location_en: "Building C - Restrooms", priority_ar: "عاجل", priority_en: "Urgent", status_ar: "مكتمل", status_en: "Completed", date: "2026-03-01" },
  { id: "mt-4", title_ar: "استبدال إنارة الممرات", title_en: "Corridor Lighting Replacement", location_ar: "المبنى B - جميع الأدوار", location_en: "Building B - All Floors", priority_ar: "عادي", priority_en: "Normal", status_ar: "قيد التنفيذ", status_en: "In Progress", date: "2026-03-04" },
  { id: "mt-5", title_ar: "صيانة أجهزة مختبر الشبكات", title_en: "Network Lab Equipment Maintenance", location_ar: "المبنى A - LAB-2", location_en: "Building A - LAB-2", priority_ar: "متوسط", priority_en: "Medium", status_ar: "مجدول", status_en: "Scheduled", date: "2026-03-12" },
];

// ─── Tasks & Plans ──────────────────────────────────────
export const MOCK_TASKS = [
  { id: "tk-1", title_ar: "إعداد تقرير الجودة الفصلي", title_en: "Prepare quarterly quality report", assignee_ar: "د. سارة المطيري", assignee_en: "Dr. Sarah Al-Mutairi", due: "2026-03-15", priority_ar: "عالي", priority_en: "High", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-2", title_ar: "تحديث الموقع الإلكتروني", title_en: "Update college website", assignee_ar: "م. خالد القحطاني", assignee_en: "Khalid Al-Qahtani", due: "2026-03-20", priority_ar: "متوسط", priority_en: "Medium", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-3", title_ar: "تنظيم يوم مفتوح للقبول", title_en: "Organize admission open day", assignee_ar: "أ. فهد العتيبي", assignee_en: "Fahd Al-Otaibi", due: "2026-04-01", priority_ar: "عالي", priority_en: "High", status_ar: "لم يبدأ", status_en: "Not Started" },
  { id: "tk-4", title_ar: "مراجعة عقود الصيانة", title_en: "Review maintenance contracts", assignee_ar: "أ. سلطان الغامدي", assignee_en: "Sultan Al-Ghamdi", due: "2026-03-12", priority_ar: "عالي", priority_en: "High", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-5", title_ar: "تقييم أداء المدربين", title_en: "Trainer performance evaluation", assignee_ar: "أ. فهد العتيبي", assignee_en: "Fahd Al-Otaibi", due: "2026-03-25", priority_ar: "متوسط", priority_en: "Medium", status_ar: "لم يبدأ", status_en: "Not Started" },
  { id: "tk-6", title_ar: "إعداد الميزانية التقديرية", title_en: "Prepare estimated budget", assignee_ar: "أ. نورة الحربي", assignee_en: "Noura Al-Harbi", due: "2026-03-30", priority_ar: "عالي", priority_en: "High", status_ar: "لم يبدأ", status_en: "Not Started" },
  { id: "tk-7", title_ar: "تجهيز مختبر الذكاء الاصطناعي", title_en: "Set up AI laboratory", assignee_ar: "م. فيصل الدوسري", assignee_en: "Faisal Al-Dosari", due: "2026-04-10", priority_ar: "عالي", priority_en: "High", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-8", title_ar: "تحديث خطط الطوارئ والإخلاء", title_en: "Update emergency evacuation plans", assignee_ar: "م. ناصر العتيبي", assignee_en: "Nasser Al-Otaibi", due: "2026-03-18", priority_ar: "عالي", priority_en: "High", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tk-9", title_ar: "إعداد جدول الاختبارات النهائية", title_en: "Prepare final exam schedule", assignee_ar: "م. عبدالعزيز الشهري", assignee_en: "Abdulaziz Al-Shahri", due: "2026-04-05", priority_ar: "متوسط", priority_en: "Medium", status_ar: "لم يبدأ", status_en: "Not Started" },
  { id: "tk-10", title_ar: "متابعة تقارير التدريب التعاوني", title_en: "Follow up on coop training reports", assignee_ar: "أ. سلطان الغامدي", assignee_en: "Sultan Al-Ghamdi", due: "2026-03-28", priority_ar: "متوسط", priority_en: "Medium", status_ar: "قيد التنفيذ", status_en: "In Progress" },
];

export const MOCK_PLANS = [
  { id: "pl-1", title_ar: "الخطة التشغيلية — الفصل الثاني 1447", title_en: "Operational Plan — 2nd Semester 1447H", owner_ar: "مكتب العميد", owner_en: "Dean's Office", progress: 45, tasks_total: 24, tasks_done: 11, status_ar: "نشط", status_en: "Active" },
  { id: "pl-2", title_ar: "خطة تطوير البرامج التدريبية", title_en: "Training Programs Development Plan", owner_ar: "وكالة التدريب", owner_en: "Training Affairs", progress: 30, tasks_total: 15, tasks_done: 5, status_ar: "نشط", status_en: "Active" },
  { id: "pl-3", title_ar: "خطة الجودة والاعتماد", title_en: "Quality & Accreditation Plan", owner_ar: "وحدة الجودة", owner_en: "Quality Unit", progress: 70, tasks_total: 10, tasks_done: 7, status_ar: "نشط", status_en: "Active" },
];

// ─── Quality ────────────────────────────────────────────
export const MOCK_STANDARDS = [
  { id: "st-1", code: "NCAAA-1", name_ar: "المهمة والحوكمة والإدارة", name_en: "Mission, Governance & Administration", score: 92, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-2", code: "NCAAA-2", name_ar: "التعليم والتعلم", name_en: "Teaching & Learning", score: 85, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-3", code: "NCAAA-3", name_ar: "البحث العلمي والابتكار", name_en: "Research & Innovation", score: 78, status_ar: "جزئي", status_en: "Partially Met" },
  { id: "st-4", code: "NCAAA-4", name_ar: "خدمة المجتمع", name_en: "Community Service", score: 88, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-5", code: "NCAAA-5", name_ar: "إدارة الجودة", name_en: "Quality Management", score: 91, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-6", code: "NCAAA-6", name_ar: "الموارد البشرية", name_en: "Human Resources", score: 83, status_ar: "جزئي", status_en: "Partially Met" },
  { id: "st-7", code: "NCAAA-7", name_ar: "البنية التحتية والمرافق", name_en: "Infrastructure & Facilities", score: 90, status_ar: "مستوفى", status_en: "Met" },
];

// ─── Quality Assessments (تقييمات الجودة) ───────────────
export const MOCK_QUALITY_ASSESSMENTS = [
  { id: "as-1", standard_code: "NCAAA-1", standard_ar: "المهمة والحوكمة والإدارة", standard_en: "Mission, Governance & Administration", period: "1447-1", score: 92, assessor_ar: "د. سارة المطيري", assessor_en: "Dr. Sarah Al-Mutairi", status_ar: "مكتمل", status_en: "Completed", date: "2026-01-15" },
  { id: "as-2", standard_code: "NCAAA-2", standard_ar: "التعليم والتعلم", standard_en: "Teaching & Learning", period: "1447-1", score: 85, assessor_ar: "م. خالد القحطاني", assessor_en: "Eng. Khalid Al-Qahtani", status_ar: "مكتمل", status_en: "Completed", date: "2026-01-20" },
  { id: "as-3", standard_code: "NCAAA-3", standard_ar: "البحث العلمي والابتكار", standard_en: "Research & Innovation", period: "1447-1", score: 78, assessor_ar: "د. أحمد المنصور", assessor_en: "Dr. Ahmed Al-Mansour", status_ar: "مكتمل", status_en: "Completed", date: "2026-01-25" },
  { id: "as-4", standard_code: "NCAAA-5", standard_ar: "إدارة الجودة", standard_en: "Quality Management", period: "1447-1", score: 91, assessor_ar: "د. سارة المطيري", assessor_en: "Dr. Sarah Al-Mutairi", status_ar: "مكتمل", status_en: "Completed", date: "2026-02-01" },
  { id: "as-5", standard_code: "NCAAA-6", standard_ar: "الموارد البشرية", standard_en: "Human Resources", period: "1447-2", score: null, assessor_ar: null, assessor_en: null, status_ar: "مجدول", status_en: "Scheduled", date: "2026-04-01" },
  { id: "as-6", standard_code: "NCAAA-7", standard_ar: "البنية التحتية والمرافق", standard_en: "Infrastructure & Facilities", period: "1447-2", score: null, assessor_ar: null, assessor_en: null, status_ar: "مجدول", status_en: "Scheduled", date: "2026-04-15" },
];

// ─── Research Projects (المشاريع البحثية) ───────────────
export const MOCK_RESEARCH_PROJECTS = [
  { id: "rp-1", title_ar: "أثر التعلم المدمج على التحصيل الأكاديمي", title_en: "Impact of Blended Learning on Academic Achievement", pi_ar: "د. سارة المطيري", pi_en: "Dr. Sarah Al-Mutairi", budget: 50000, spent: 32000, status_ar: "قيد التنفيذ", status_en: "In Progress", start_date: "2026-01-01", end_date: "2026-12-31" },
  { id: "rp-2", title_ar: "تقييم برامج التدريب التقني في المملكة", title_en: "Evaluation of Technical Training Programs in KSA", pi_ar: "م. خالد القحطاني", pi_en: "Eng. Khalid Al-Qahtani", budget: 30000, spent: 30000, status_ar: "مكتمل", status_en: "Completed", start_date: "2025-09-01", end_date: "2026-02-28" },
  { id: "rp-3", title_ar: "تطوير مناهج أمن المعلومات وفق المعايير الدولية", title_en: "Developing Cybersecurity Curricula per International Standards", pi_ar: "م. عبدالعزيز الشهري", pi_en: "Eng. Abdulaziz Al-Shahri", budget: 40000, spent: 15000, status_ar: "قيد التنفيذ", status_en: "In Progress", start_date: "2026-02-01", end_date: "2026-11-30" },
  { id: "rp-4", title_ar: "أثر التدريب التعاوني على فرص التوظيف", title_en: "Impact of Cooperative Training on Employment Opportunities", pi_ar: "أ. سلطان الغامدي", pi_en: "Sultan Al-Ghamdi", budget: 25000, spent: 0, status_ar: "معلق", status_en: "Pending", start_date: "2026-03-15", end_date: "2026-09-30" },
  { id: "rp-5", title_ar: "استخدام الذكاء الاصطناعي في التعليم التقني", title_en: "Using Artificial Intelligence in Technical Education", pi_ar: "م. فيصل الدوسري", pi_en: "Eng. Faisal Al-Dosari", budget: 60000, spent: 0, status_ar: "معتمد", status_en: "Approved", start_date: "2026-04-01", end_date: "2027-03-31" },
];

// ─── Innovation Proposals (مقترحات الابتكار) ────────────
export const MOCK_INNOVATION_PROPOSALS = [
  { id: "in-1", title_ar: "نظام حضور ذكي بالتعرف على الوجه", title_en: "Smart Attendance System with Facial Recognition", proposer_ar: "م. خالد القحطاني", proposer_en: "Eng. Khalid Al-Qahtani", status_ar: "معتمد", status_en: "Approved", date: "2026-02-15", category_ar: "تقنية", category_en: "Technology" },
  { id: "in-2", title_ar: "تطبيق جوال لتتبع طلبات الصيانة", title_en: "Mobile App for Maintenance Request Tracking", proposer_ar: "أ. محمد الدوسري", proposer_en: "Mohammed Al-Dosari", status_ar: "معلق", status_en: "Pending", date: "2026-03-01", category_ar: "خدمات", category_en: "Services" },
  { id: "in-3", title_ar: "منصة تقييم إلكتروني للمقررات التدريبية", title_en: "Electronic Assessment Platform for Training Courses", proposer_ar: "د. أحمد المنصور", proposer_en: "Dr. Ahmed Al-Mansour", status_ar: "معتمد", status_en: "Approved", date: "2026-01-20", category_ar: "تعليم", category_en: "Education" },
  { id: "in-4", title_ar: "روبوت محادثة للإرشاد الأكاديمي", title_en: "Academic Advising Chatbot", proposer_ar: "م. فيصل الدوسري", proposer_en: "Eng. Faisal Al-Dosari", status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-03-05", category_ar: "تقنية", category_en: "Technology" },
  { id: "in-5", title_ar: "نظام إنذار مبكر للمتعثرين أكاديمياً", title_en: "Early Warning System for At-Risk Students", proposer_ar: "د. سارة المطيري", proposer_en: "Dr. Sarah Al-Mutairi", status_ar: "معتمد", status_en: "Approved", date: "2026-02-28", category_ar: "أكاديمي", category_en: "Academic" },
];

// ─── Quality KPIs (مؤشرات أداء الجودة) ─────────────────
export const MOCK_QUALITY_KPIS = {
  overall_quality_score: 86.7,
  standards_met: 5,
  standards_total: 7,
  active_research: 2,
  innovation_approved: 3,
  assessments_completed: 4,
  assessments_total: 6,
  next_accreditation: "1448-01-15",
  improvement_plans: 12,
  staff_trained_quality: 18,
};

// ─── Training Sections (شعب تدريبية) ────────────────────
export const MOCK_TRAINING_SECTIONS = [
  // تطوير البرمجيات
  { id: "sec-1", section_code: "SD-5-A", course_ar: "مشروع التخرج", course_en: "Graduation Project", trainer_ar: "م. خالد القحطاني", trainer_id: "tr-1", specialization_ar: "تطوير البرمجيات", level: 5, day_ar: "الأحد", time_start: "08:00", time_end: "09:40", room: "LAB-1", capacity: 25, enrolled: 22, semester: "1447-2" },
  { id: "sec-2", section_code: "SD-3-A", course_ar: "برمجة Java", course_en: "Java Programming", trainer_ar: "م. فيصل الدوسري", trainer_id: "tr-15", specialization_ar: "تطوير البرمجيات", level: 3, day_ar: "الاثنين", time_start: "08:00", time_end: "09:40", room: "LAB-1", capacity: 30, enrolled: 28, semester: "1447-2" },
  { id: "sec-3", section_code: "SD-4-A", course_ar: "هياكل البيانات", course_en: "Data Structures", trainer_ar: "م. خالد القحطاني", trainer_id: "tr-1", specialization_ar: "تطوير البرمجيات", level: 4, day_ar: "الثلاثاء", time_start: "10:00", time_end: "11:40", room: "LAB-1", capacity: 30, enrolled: 26, semester: "1447-2" },
  { id: "sec-4", section_code: "SD-2-A", course_ar: "تطوير الويب", course_en: "Web Development", trainer_ar: "م. فيصل الدوسري", trainer_id: "tr-15", specialization_ar: "تطوير البرمجيات", level: 2, day_ar: "الأربعاء", time_start: "08:00", time_end: "09:40", room: "LAB-3", capacity: 30, enrolled: 30, semester: "1447-2" },
  // قواعد البيانات
  { id: "sec-5", section_code: "DB-3-A", course_ar: "قواعد البيانات", course_en: "Database Systems", trainer_ar: "أ. محمد الدوسري", trainer_id: "tr-2", specialization_ar: "قواعد البيانات", level: 3, day_ar: "الأحد", time_start: "10:00", time_end: "11:40", room: "LAB-2", capacity: 25, enrolled: 23, semester: "1447-2" },
  { id: "sec-6", section_code: "DB-4-A", course_ar: "إدارة قواعد البيانات", course_en: "Database Administration", trainer_ar: "أ. محمد الدوسري", trainer_id: "tr-2", specialization_ar: "قواعد البيانات", level: 4, day_ar: "الثلاثاء", time_start: "08:00", time_end: "09:40", room: "LAB-2", capacity: 25, enrolled: 20, semester: "1447-2" },
  // الدعم الفني
  { id: "sec-7", section_code: "TS-2-A", course_ar: "صيانة الحاسب", course_en: "Computer Maintenance", trainer_ar: "م. سعد المطيري", trainer_id: "tr-10", specialization_ar: "الدعم الفني", level: 2, day_ar: "الاثنين", time_start: "10:00", time_end: "11:40", room: "WORK-1", capacity: 20, enrolled: 18, semester: "1447-2" },
  { id: "sec-8", section_code: "TS-3-A", course_ar: "أنظمة التشغيل", course_en: "Operating Systems", trainer_ar: "م. حسن الشريف", trainer_id: "tr-16", specialization_ar: "الدعم الفني", level: 3, day_ar: "الأربعاء", time_start: "10:00", time_end: "11:40", room: "LAB-3", capacity: 25, enrolled: 22, semester: "1447-2" },
  { id: "sec-9", section_code: "TS-4-A", course_ar: "شبكات الحاسب", course_en: "Computer Networks", trainer_ar: "م. سعد المطيري", trainer_id: "tr-10", specialization_ar: "الدعم الفني", level: 4, day_ar: "الخميس", time_start: "08:00", time_end: "09:40", room: "LAB-2", capacity: 25, enrolled: 21, semester: "1447-2" },
  // أمن المعلومات
  { id: "sec-10", section_code: "CS-4-A", course_ar: "الاختراق الأخلاقي", course_en: "Ethical Hacking", trainer_ar: "م. عبدالعزيز الشهري", trainer_id: "tr-3", specialization_ar: "أمن المعلومات", level: 4, day_ar: "الأحد", time_start: "12:00", time_end: "13:40", room: "LAB-3", capacity: 20, enrolled: 20, semester: "1447-2" },
  { id: "sec-11", section_code: "CS-3-A", course_ar: "التشفير وأمن البيانات", course_en: "Cryptography & Data Security", trainer_ar: "م. عبدالعزيز الشهري", trainer_id: "tr-3", specialization_ar: "أمن المعلومات", level: 3, day_ar: "الثلاثاء", time_start: "12:00", time_end: "13:40", room: "LAB-3", capacity: 25, enrolled: 24, semester: "1447-2" },
  { id: "sec-12", section_code: "CS-5-A", course_ar: "أمن الشبكات", course_en: "Network Security", trainer_ar: "م. عبدالعزيز الشهري", trainer_id: "tr-3", specialization_ar: "أمن المعلومات", level: 5, day_ar: "الأربعاء", time_start: "12:00", time_end: "13:40", room: "LAB-3", capacity: 20, enrolled: 18, semester: "1447-2" },
  // إدارة الشبكات
  { id: "sec-13", section_code: "NA-3-A", course_ar: "بروتوكولات الشبكات", course_en: "Network Protocols", trainer_ar: "م. أحمد الزهراني", trainer_id: "tr-4", specialization_ar: "إدارة الشبكات", level: 3, day_ar: "الاثنين", time_start: "12:00", time_end: "13:40", room: "LAB-2", capacity: 25, enrolled: 22, semester: "1447-2" },
  { id: "sec-14", section_code: "NA-4-A", course_ar: "إدارة الخوادم", course_en: "Server Administration", trainer_ar: "م. عادل الرشيدي", trainer_id: "tr-18", specialization_ar: "إدارة الشبكات", level: 4, day_ar: "الخميس", time_start: "10:00", time_end: "11:40", room: "LAB-2", capacity: 25, enrolled: 20, semester: "1447-2" },
  // الإدارة المكتبية
  { id: "sec-15", section_code: "OA-2-A", course_ar: "السكرتارية التنفيذية", course_en: "Executive Secretarial", trainer_ar: "أ. سلطان الغامدي", trainer_id: "tr-5", specialization_ar: "الإدارة المكتبية", level: 2, day_ar: "الأحد", time_start: "08:00", time_end: "09:40", room: "A-101", capacity: 35, enrolled: 32, semester: "1447-2" },
  { id: "sec-16", section_code: "OA-3-A", course_ar: "إدارة المكاتب الحديثة", course_en: "Modern Office Management", trainer_ar: "أ. ياسر البلوي", trainer_id: "tr-17", specialization_ar: "الإدارة المكتبية", level: 3, day_ar: "الاثنين", time_start: "08:00", time_end: "09:40", room: "A-102", capacity: 35, enrolled: 30, semester: "1447-2" },
  // المحاسبة
  { id: "sec-17", section_code: "AC-3-A", course_ar: "محاسبة مالية", course_en: "Financial Accounting", trainer_ar: "أ. نورة الحربي", trainer_id: "tr-6", specialization_ar: "المحاسبة", level: 3, day_ar: "الثلاثاء", time_start: "08:00", time_end: "09:40", room: "B-201", capacity: 35, enrolled: 33, semester: "1447-2" },
  { id: "sec-18", section_code: "AC-4-A", course_ar: "محاسبة إدارية", course_en: "Managerial Accounting", trainer_ar: "أ. نورة الحربي", trainer_id: "tr-6", specialization_ar: "المحاسبة", level: 4, day_ar: "الأربعاء", time_start: "08:00", time_end: "09:40", room: "B-201", capacity: 30, enrolled: 28, semester: "1447-2" },
  { id: "sec-19", section_code: "AC-5-A", course_ar: "مراجعة وتدقيق", course_en: "Auditing", trainer_ar: "أ. نورة الحربي", trainer_id: "tr-6", specialization_ar: "المحاسبة", level: 5, day_ar: "الخميس", time_start: "08:00", time_end: "09:40", room: "B-202", capacity: 25, enrolled: 22, semester: "1447-2" },
  // التسويق
  { id: "sec-20", section_code: "MK-3-A", course_ar: "التسويق الرقمي", course_en: "Digital Marketing", trainer_ar: "أ. عبدالله الحربي", trainer_id: "tr-7", specialization_ar: "التسويق", level: 3, day_ar: "الأحد", time_start: "10:00", time_end: "11:40", room: "A-102", capacity: 30, enrolled: 25, semester: "1447-2" },
  // القوى الكهربائية
  { id: "sec-21", section_code: "PM-3-A", course_ar: "الدوائر الكهربائية", course_en: "Electrical Circuits", trainer_ar: "م. فهد الحربي", trainer_id: "tr-8", specialization_ar: "القوى الكهربائية", level: 3, day_ar: "الاثنين", time_start: "10:00", time_end: "11:40", room: "C-301", capacity: 25, enrolled: 24, semester: "1447-2" },
  { id: "sec-22", section_code: "PM-4-A", course_ar: "أنظمة التحكم الكهربائي", course_en: "Electrical Control Systems", trainer_ar: "م. طارق السلمي", trainer_id: "tr-20", specialization_ar: "القوى الكهربائية", level: 4, day_ar: "الأربعاء", time_start: "10:00", time_end: "11:40", room: "C-301", capacity: 25, enrolled: 22, semester: "1447-2" },
  // الإلكترونيات
  { id: "sec-23", section_code: "EC-3-A", course_ar: "الإلكترونيات التناظرية", course_en: "Analog Electronics", trainer_ar: "م. يوسف العسيري", trainer_id: "tr-13", specialization_ar: "الإلكترونيات", level: 3, day_ar: "الثلاثاء", time_start: "10:00", time_end: "11:40", room: "WORK-2", capacity: 20, enrolled: 18, semester: "1447-2" },
  // التبريد والتكييف
  { id: "sec-24", section_code: "AC-3-B", course_ar: "أنظمة التبريد", course_en: "Refrigeration Systems", trainer_ar: "م. ناصر العتيبي", trainer_id: "tr-9", specialization_ar: "التبريد والتكييف", level: 3, day_ar: "الأحد", time_start: "12:00", time_end: "13:40", room: "WORK-1", capacity: 20, enrolled: 18, semester: "1447-2" },
  // اللحام والتشكيل
  { id: "sec-25", section_code: "WD-3-A", course_ar: "اللحام بالقوس الكهربائي", course_en: "Arc Welding", trainer_ar: "م. بندر القرني", trainer_id: "tr-14", specialization_ar: "اللحام والتشكيل", level: 3, day_ar: "الثلاثاء", time_start: "12:00", time_end: "13:40", room: "WORK-2", capacity: 15, enrolled: 12, semester: "1447-2" },
  // ─── تقنية شبكات الحاسب (INET) ───
  { id: "sec-26", section_code: "CN-1-A", course_ar: "مبادئ شبكات الحاسب", course_en: "Network Fundamentals", trainer_ar: "م. تركي الحارثي", trainer_id: "tr-36", specialization_ar: "تقنية شبكات الحاسب", level: 1, day_ar: "الأحد", time_start: "08:00", time_end: "09:40", room: "LAB-4", capacity: 25, enrolled: 24, semester: "1447-2" },
  { id: "sec-27", section_code: "CN-1-B", course_ar: "تجميع الحاسب وتشغيله", course_en: "Computer Assembly and Operating", trainer_ar: "م. سلطان العمري", trainer_id: "tr-37", specialization_ar: "تقنية شبكات الحاسب", level: 1, day_ar: "الاثنين", time_start: "08:00", time_end: "09:40", room: "WORK-1", capacity: 20, enrolled: 20, semester: "1447-2" },
  { id: "sec-28", section_code: "CN-2-A", course_ar: "التوجيه والتحويل (1)", course_en: "Routing and Switching-1", trainer_ar: "م. نايف الجهني", trainer_id: "tr-38", specialization_ar: "تقنية شبكات الحاسب", level: 2, day_ar: "الثلاثاء", time_start: "10:00", time_end: "11:40", room: "LAB-4", capacity: 25, enrolled: 22, semester: "1447-2" },
  { id: "sec-29", section_code: "CN-2-B", course_ar: "نظم التشغيل (1)", course_en: "Operating System-1", trainer_ar: "م. تركي الحارثي", trainer_id: "tr-36", specialization_ar: "تقنية شبكات الحاسب", level: 2, day_ar: "الأربعاء", time_start: "08:00", time_end: "09:40", room: "LAB-4", capacity: 25, enrolled: 23, semester: "1447-2" },
  { id: "sec-30", section_code: "CN-3-A", course_ar: "مقدمة في أمن الشبكات", course_en: "Introduction to Network Security", trainer_ar: "م. عبدالرحمن الثبيتي", trainer_id: "tr-39", specialization_ar: "تقنية شبكات الحاسب", level: 3, day_ar: "الأحد", time_start: "10:00", time_end: "11:40", room: "LAB-4", capacity: 25, enrolled: 21, semester: "1447-2" },
  { id: "sec-31", section_code: "CN-3-B", course_ar: "التوجيه والتحويل (2)", course_en: "Routing and Switching-2", trainer_ar: "م. نايف الجهني", trainer_id: "tr-38", specialization_ar: "تقنية شبكات الحاسب", level: 3, day_ar: "الاثنين", time_start: "10:00", time_end: "11:40", room: "LAB-4", capacity: 25, enrolled: 20, semester: "1447-2" },
  { id: "sec-32", section_code: "CN-4-A", course_ar: "أمن الشبكات المتقدم", course_en: "Advance Network Security", trainer_ar: "م. عبدالرحمن الثبيتي", trainer_id: "tr-39", specialization_ar: "تقنية شبكات الحاسب", level: 4, day_ar: "الثلاثاء", time_start: "08:00", time_end: "09:40", room: "LAB-4", capacity: 25, enrolled: 19, semester: "1447-2" },
  { id: "sec-33", section_code: "CN-4-B", course_ar: "ربط الشبكات", course_en: "Connecting Networks", trainer_ar: "م. مشعل الرويلي", trainer_id: "tr-40", specialization_ar: "تقنية شبكات الحاسب", level: 4, day_ar: "الخميس", time_start: "08:00", time_end: "09:40", room: "LAB-4", capacity: 25, enrolled: 18, semester: "1447-2" },
  // ─── تقنية البرمجة وتطوير الويب (IPRG) ───
  { id: "sec-34", section_code: "PW-1-A", course_ar: "الخوارزميات والمنطق", course_en: "Logic and Algorithms", trainer_ar: "م. عبدالمجيد الشلهوب", trainer_id: "tr-41", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 1, day_ar: "الأحد", time_start: "12:00", time_end: "13:40", room: "LAB-5", capacity: 25, enrolled: 25, semester: "1447-2" },
  { id: "sec-35", section_code: "PW-2-A", course_ar: "أساسيات برمجة الحاسب", course_en: "Programming Fundamentals", trainer_ar: "م. بدر الصقر", trainer_id: "tr-42", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 2, day_ar: "الاثنين", time_start: "12:00", time_end: "13:40", room: "LAB-5", capacity: 25, enrolled: 24, semester: "1447-2" },
  { id: "sec-36", section_code: "PW-2-B", course_ar: "مبادئ برمجة صفحات الانترنت", course_en: "Web Programming Fundamentals", trainer_ar: "م. أنس القرشي", trainer_id: "tr-43", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 2, day_ar: "الثلاثاء", time_start: "12:00", time_end: "13:40", room: "LAB-5", capacity: 25, enrolled: 23, semester: "1447-2" },
  { id: "sec-37", section_code: "PW-3-A", course_ar: "برمجة الانترنت", course_en: "Web Programming", trainer_ar: "م. أنس القرشي", trainer_id: "tr-43", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 3, day_ar: "الأربعاء", time_start: "08:00", time_end: "09:40", room: "LAB-5", capacity: 25, enrolled: 22, semester: "1447-2" },
  { id: "sec-38", section_code: "PW-3-B", course_ar: "برمجة قواعد البيانات", course_en: "Database Programming", trainer_ar: "م. إبراهيم المزيني", trainer_id: "tr-44", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 3, day_ar: "الخميس", time_start: "08:00", time_end: "09:40", room: "LAB-5", capacity: 25, enrolled: 21, semester: "1447-2" },
  { id: "sec-39", section_code: "PW-3-C", course_ar: "هندسة البرمجيات", course_en: "Software Engineering", trainer_ar: "م. عبدالمجيد الشلهوب", trainer_id: "tr-41", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 3, day_ar: "الأحد", time_start: "10:00", time_end: "11:40", room: "LAB-5", capacity: 25, enrolled: 20, semester: "1447-2" },
  { id: "sec-40", section_code: "PW-4-A", course_ar: "تقنيات الانترنت المتقدمة", course_en: "Advanced Internet Technologies", trainer_ar: "م. هاني العنزي", trainer_id: "tr-45", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 4, day_ar: "الاثنين", time_start: "10:00", time_end: "11:40", room: "LAB-5", capacity: 25, enrolled: 19, semester: "1447-2" },
  { id: "sec-41", section_code: "PW-4-B", course_ar: "برمجة الأجهزة الذكية", course_en: "Smart Devices Programming", trainer_ar: "م. إبراهيم المزيني", trainer_id: "tr-44", specialization_ar: "تقنية البرمجة وتطوير الويب", level: 4, day_ar: "الثلاثاء", time_start: "10:00", time_end: "11:40", room: "LAB-5", capacity: 25, enrolled: 18, semester: "1447-2" },
  // ─── التطبيقات المكتبية وصيانة الحاسب - ذوي الإعاقة السمعية (NAMD) ───
  { id: "sec-42", section_code: "OI-1-A", course_ar: "لوحة مفاتيح عربي", course_en: "Keyboard - Arabic", trainer_ar: "أ. فاطمة الزهراني", trainer_id: "tr-46", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 1, day_ar: "الأحد", time_start: "08:00", time_end: "09:40", room: "LAB-6", capacity: 20, enrolled: 18, semester: "1447-2" },
  { id: "sec-43", section_code: "OI-1-B", course_ar: "نظام تشغيل الحاسب", course_en: "Computer Operating System", trainer_ar: "أ. مها الخثلان", trainer_id: "tr-47", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 1, day_ar: "الاثنين", time_start: "08:00", time_end: "09:40", room: "LAB-6", capacity: 20, enrolled: 17, semester: "1447-2" },
  { id: "sec-44", section_code: "OI-2-A", course_ar: "بنية الحاسب", course_en: "Computer Assembly", trainer_ar: "م. صالح البقمي", trainer_id: "tr-48", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 2, day_ar: "الثلاثاء", time_start: "08:00", time_end: "09:40", room: "WORK-1", capacity: 15, enrolled: 14, semester: "1447-2" },
  { id: "sec-45", section_code: "OI-2-B", course_ar: "معالجة نصوص (1)", course_en: "Word Processing-1", trainer_ar: "أ. فاطمة الزهراني", trainer_id: "tr-46", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 2, day_ar: "الأربعاء", time_start: "08:00", time_end: "09:40", room: "LAB-6", capacity: 20, enrolled: 15, semester: "1447-2" },
  { id: "sec-46", section_code: "OI-3-A", course_ar: "صيانة الحاسب", course_en: "Computer Maintenance", trainer_ar: "م. صالح البقمي", trainer_id: "tr-48", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 3, day_ar: "الأحد", time_start: "10:00", time_end: "11:40", room: "WORK-1", capacity: 15, enrolled: 13, semester: "1447-2" },
  { id: "sec-47", section_code: "OI-3-B", course_ar: "تصميم العروض التقديمية", course_en: "Design Using PowerPoint", trainer_ar: "أ. لمياء الشمري", trainer_id: "tr-49", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 3, day_ar: "الاثنين", time_start: "10:00", time_end: "11:40", room: "LAB-6", capacity: 20, enrolled: 12, semester: "1447-2" },
  { id: "sec-48", section_code: "OI-4-A", course_ar: "الجداول الإلكترونية", course_en: "Spread Sheets", trainer_ar: "أ. لمياء الشمري", trainer_id: "tr-49", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 4, day_ar: "الثلاثاء", time_start: "10:00", time_end: "11:40", room: "LAB-6", capacity: 20, enrolled: 11, semester: "1447-2" },
  { id: "sec-49", section_code: "OI-4-B", course_ar: "تطبيقات الحوسبة السحابية", course_en: "Cloud Computing Applications", trainer_ar: "م. عمار الفيفي", trainer_id: "tr-50", specialization_ar: "التطبيقات المكتبية (ذوي الإعاقة السمعية)", level: 4, day_ar: "الأربعاء", time_start: "10:00", time_end: "11:40", room: "LAB-6", capacity: 20, enrolled: 10, semester: "1447-2" },
];

// ─── Weekly Attendance Summary (ملخص الحضور الأسبوعي) ───
export const MOCK_WEEKLY_ATTENDANCE = [
  { day_ar: "الأحد", day_en: "Sun", date: "2026-03-01", present: 425, absent: 28, late: 22, leave: 25 },
  { day_ar: "الاثنين", day_en: "Mon", date: "2026-03-02", present: 430, absent: 22, late: 25, leave: 23 },
  { day_ar: "الثلاثاء", day_en: "Tue", date: "2026-03-03", present: 418, absent: 35, late: 20, leave: 27 },
  { day_ar: "الأربعاء", day_en: "Wed", date: "2026-03-04", present: 422, absent: 30, late: 28, leave: 20 },
  { day_ar: "الخميس", day_en: "Thu", date: "2026-03-05", present: 410, absent: 25, late: 18, leave: 47 },
  { day_ar: "الأحد", day_en: "Sun", date: "2026-03-08", present: 435, absent: 20, late: 24, leave: 21 },
  { day_ar: "الاثنين", day_en: "Mon", date: "2026-03-09", present: 428, absent: 26, late: 21, leave: 25 },
];

// ─── Monthly Budget Spending (إنفاق الميزانية الشهري) ───
export const MOCK_MONTHLY_BUDGET = [
  { month_ar: "شوال", month_en: "Oct", month_num: 10, allocated: 5200000, spent: 480000 },
  { month_ar: "ذو القعدة", month_en: "Nov", month_num: 11, allocated: 5200000, spent: 1050000 },
  { month_ar: "ذو الحجة", month_en: "Dec", month_num: 12, allocated: 5200000, spent: 1680000 },
  { month_ar: "محرم", month_en: "Jan", month_num: 1, allocated: 5200000, spent: 2340000 },
  { month_ar: "صفر", month_en: "Feb", month_num: 2, allocated: 5200000, spent: 2980000 },
  { month_ar: "ربيع الأول", month_en: "Mar", month_num: 3, allocated: 5200000, spent: 3484000 },
];

// ─── Reports (التقارير) ─────────────────────────────────
export const MOCK_REPORTS = [
  { id: "rpt-1", title_ar: "التقرير الشهري — فبراير 2026", title_en: "Monthly Report — February 2026", type_ar: "شهري", type_en: "Monthly", period: "2026-02", author_ar: "د. سارة المطيري", author_en: "Dr. Sarah Al-Mutairi", status_ar: "معتمد", status_en: "Approved", date: "2026-03-03" },
  { id: "rpt-2", title_ar: "التقرير الشهري — يناير 2026", title_en: "Monthly Report — January 2026", type_ar: "شهري", type_en: "Monthly", period: "2026-01", author_ar: "د. سارة المطيري", author_en: "Dr. Sarah Al-Mutairi", status_ar: "معتمد", status_en: "Approved", date: "2026-02-05" },
  { id: "rpt-3", title_ar: "التقرير الشهري — ديسمبر 2025", title_en: "Monthly Report — December 2025", type_ar: "شهري", type_en: "Monthly", period: "2025-12", author_ar: "أ. نورة الحربي", author_en: "Noura Al-Harbi", status_ar: "معتمد", status_en: "Approved", date: "2026-01-04" },
  { id: "rpt-4", title_ar: "التقرير الربعي — الربع الأول 2026", title_en: "Quarterly Report — Q1 2026", type_ar: "ربعي", type_en: "Quarterly", period: "2026-Q1", author_ar: "د. سارة المطيري", author_en: "Dr. Sarah Al-Mutairi", status_ar: "مسودة", status_en: "Draft", date: "2026-03-05" },
  { id: "rpt-5", title_ar: "التقرير الربعي — الربع الرابع 2025", title_en: "Quarterly Report — Q4 2025", type_ar: "ربعي", type_en: "Quarterly", period: "2025-Q4", author_ar: "د. سارة المطيري", author_en: "Dr. Sarah Al-Mutairi", status_ar: "معتمد", status_en: "Approved", date: "2026-01-10" },
  { id: "rpt-6", title_ar: "التقرير النصف سنوي — 2025", title_en: "Semi-Annual Report — 2025", type_ar: "نصف سنوي", type_en: "Semi-Annual", period: "2025-H2", author_ar: "أ. فهد العتيبي", author_en: "Fahd Al-Otaibi", status_ar: "معتمد", status_en: "Approved", date: "2026-01-15" },
  { id: "rpt-7", title_ar: "التقرير السنوي — 1447هـ", title_en: "Annual Report — 1447H", type_ar: "سنوي", type_en: "Annual", period: "1447", author_ar: "د. عبدالله الشمري", author_en: "Dr. Abdullah Al-Shamri", status_ar: "مسودة", status_en: "Draft", date: "2026-03-01" },
  { id: "rpt-8", title_ar: "تقرير خاص — جاهزية الاعتماد المؤسسي", title_en: "Special Report — Institutional Accreditation Readiness", type_ar: "خاص", type_en: "Special", period: "2026", author_ar: "د. سارة المطيري", author_en: "Dr. Sarah Al-Mutairi", status_ar: "معتمد", status_en: "Approved", date: "2026-02-20" },
];

// ─── Coop Training ──────────────────────────────────────
export const MOCK_COMPANIES = [
  { id: "co-1", name_ar: "شركة الاتصالات السعودية STC", name_en: "STC", city_ar: "الرياض", city_en: "Riyadh", trainees: 5, status_ar: "نشط", status_en: "Active" },
  { id: "co-2", name_ar: "أرامكو السعودية", name_en: "Saudi Aramco", city_ar: "الظهران", city_en: "Dhahran", trainees: 3, status_ar: "نشط", status_en: "Active" },
  { id: "co-3", name_ar: "بنك الراجحي", name_en: "Al Rajhi Bank", city_ar: "الرياض", city_en: "Riyadh", trainees: 4, status_ar: "نشط", status_en: "Active" },
  { id: "co-4", name_ar: "شركة علم", name_en: "Elm Company", city_ar: "الرياض", city_en: "Riyadh", trainees: 2, status_ar: "نشط", status_en: "Active" },
  { id: "co-5", name_ar: "مجموعة stc حلول", name_en: "stc solutions", city_ar: "الرياض", city_en: "Riyadh", trainees: 3, status_ar: "نشط", status_en: "Active" },
  { id: "co-6", name_ar: "شركة الكهرباء السعودية", name_en: "Saudi Electricity Co.", city_ar: "الرياض", city_en: "Riyadh", trainees: 2, status_ar: "نشط", status_en: "Active" },
];

// ─── Notifications (الإشعارات) ─────────────────────────
export const MOCK_NOTIFICATIONS = [
  { id: "n-1", type: "leave_approval", title_ar: "طلب إجازة بانتظار الاعتماد", title_en: "Leave request pending approval", body_ar: "م. خالد القحطاني — إجازة سنوية 5 أيام", body_en: "Khalid Al-Qahtani — Annual Leave 5 days", role_keys: ["college_dean", "vice_dean_training", "vice_dean_quality"], read: false, timestamp: "2026-03-06T09:30:00" },
  { id: "n-2", type: "task_due", title_ar: "مهمة مستحقة غداً", title_en: "Task due tomorrow", body_ar: "مراجعة عقود الصيانة — الموعد: 12 مارس", body_en: "Review maintenance contracts — Due: Mar 12", role_keys: ["vice_dean_quality"], read: false, timestamp: "2026-03-06T08:00:00" },
  { id: "n-3", type: "meeting_reminder", title_ar: "تذكير باجتماع مجلس الكلية", title_en: "College Council meeting reminder", body_ar: "الأحد 10 مارس — الساعة 10:00 صباحاً", body_en: "Sunday Mar 10 — 10:00 AM", role_keys: ["college_dean", "vice_dean_trainees", "vice_dean_training", "vice_dean_quality", "council_secretary", "department_head"], read: false, timestamp: "2026-03-06T07:00:00" },
  { id: "n-4", type: "quality_alert", title_ar: "تنبيه: تقييم معيار NCAAA-6 مجدول", title_en: "Alert: NCAAA-6 assessment scheduled", body_ar: "تقييم الموارد البشرية — 1 أبريل 2026", body_en: "Human Resources assessment — Apr 1, 2026", role_keys: ["college_dean", "vice_dean_quality"], read: false, timestamp: "2026-03-05T14:00:00" },
  { id: "n-5", type: "system", title_ar: "تحديث النظام مكتمل", title_en: "System update completed", body_ar: "الإصدار 0.3.0 — تم تحديث الهيكل التنظيمي", body_en: "Version 0.3.0 — Organizational structure updated", role_keys: ["college_dean", "vice_dean_trainees", "vice_dean_training", "vice_dean_quality", "council_secretary", "department_head", "trainer", "finance_head", "registrar"], read: true, timestamp: "2026-03-05T06:00:00" },
  { id: "n-6", type: "leave_approval", title_ar: "تم اعتماد إجازتك", title_en: "Your leave has been approved", body_ar: "إجازة مرضية — 7 إلى 8 مارس", body_en: "Sick Leave — Mar 7 to 8", role_keys: ["trainer"], read: false, timestamp: "2026-03-06T10:00:00" },
  { id: "n-7", type: "task_due", title_ar: "مهمة جديدة: تقييم أداء المدربين", title_en: "New task: Trainer performance evaluation", body_ar: "الموعد النهائي: 25 مارس — الأولوية: متوسط", body_en: "Deadline: Mar 25 — Priority: Medium", role_keys: ["vice_dean_training", "department_head"], read: false, timestamp: "2026-03-05T11:30:00" },
  { id: "n-8", type: "quality_alert", title_ar: "اكتمال تقييم معيار إدارة الجودة", title_en: "Quality Management standard assessment completed", body_ar: "النتيجة: 91% — مستوفى", body_en: "Score: 91% — Met", role_keys: ["college_dean", "vice_dean_quality"], read: true, timestamp: "2026-03-04T15:00:00" },
  { id: "n-9", type: "system", title_ar: "ميزانية التدريب تقترب من الحد", title_en: "Training budget nearing limit", body_ar: "نسبة الصرف: 84% — المتبقي: 70,000 ريال", body_en: "Utilization: 84% — Remaining: SAR 70,000", role_keys: ["college_dean", "vice_dean_quality", "finance_head"], read: false, timestamp: "2026-03-04T09:00:00" },
  { id: "n-10", type: "meeting_reminder", title_ar: "اجتماع لجنة الجودة الأسبوع القادم", title_en: "Quality Committee meeting next week", body_ar: "الأحد 15 مارس — الساعة 11:00 صباحاً", body_en: "Sunday Mar 15 — 11:00 AM", role_keys: ["college_dean", "vice_dean_quality"], read: true, timestamp: "2026-03-03T08:00:00" },
  { id: "n-11", type: "task_due", title_ar: "تذكير: إعداد جدول الاختبارات النهائية", title_en: "Reminder: Prepare final exam schedule", body_ar: "الموعد النهائي: 5 أبريل", body_en: "Deadline: April 5", role_keys: ["vice_dean_training", "department_head"], read: true, timestamp: "2026-03-02T10:00:00" },
  { id: "n-12", type: "leave_approval", title_ar: "طلب إجازة جديد — م. فيصل الدوسري", title_en: "New leave request — Faisal Al-Dosari", body_ar: "إجازة سنوية — 15 إلى 25 أبريل (10 أيام)", body_en: "Annual Leave — Apr 15 to 25 (10 days)", role_keys: ["college_dean", "vice_dean_training", "department_head"], read: false, timestamp: "2026-03-06T11:00:00" },
  { id: "n-13", type: "system", title_ar: "طلب قبول جديد بانتظار المراجعة", title_en: "New admission application pending review", body_ar: "فيصل العنزي — أمن المعلومات — المعدل 3.50", body_en: "Faisal Al-Anazi — Cybersecurity — GPA 3.50", role_keys: ["vice_dean_trainees", "registrar"], read: false, timestamp: "2026-03-06T08:30:00" },
  { id: "n-14", type: "meeting_reminder", title_ar: "تذكير: موعد التنسيق الوظيفي مع STC", title_en: "Reminder: Employment coordination meeting with STC", body_ar: "الخميس 12 مارس — الساعة 10:00", body_en: "Thursday Mar 12 — 10:00 AM", role_keys: ["vice_dean_trainees"], read: false, timestamp: "2026-03-06T07:30:00" },
];

// ─── Institution Info (بيانات المؤسسة) ──────────────────
export const MOCK_INSTITUTION = {
  name_ar: "الكلية التقنية بالرياض",
  name_en: "Riyadh Technical College",
  category: "A",
  city_ar: "الرياض",
  city_en: "Riyadh",
  address_ar: "طريق الملك عبدالعزيز، حي العليا، الرياض 12345",
  address_en: "King Abdulaziz Road, Al Olaya, Riyadh 12345",
  phone: "+966-11-000-0000",
  email: "info@rtc.edu.sa",
  website: "https://rtc.edu.sa",
  license_number: "TVTC-A-2024-001",
  license_date: "1445-07-01",
  accreditation_status_ar: "معتمد مؤسسياً",
  accreditation_status_en: "Institutionally Accredited",
  departments_count: 6,
  specializations_count: 15,
  total_trainers: 50,
  total_trainees: 598, // sum of MOCK_DEPARTMENTS.trainees
};

// ─── Recent Activity ────────────────────────────────────
export const MOCK_ACTIVITIES = [
  { id: "act-1", type: "approval", title_ar: "اعتماد إجازة أ. محمد الدوسري", title_en: "Approved Mohammed Al-Dosari's leave", timestamp: "2026-03-06T09:30:00", user_ar: "أ. فهد العتيبي", user_en: "Fahd Al-Otaibi" },
  { id: "act-2", type: "task", title_ar: "تحديث حالة مهمة: تقرير الجودة", title_en: "Task updated: Quality Report", timestamp: "2026-03-06T08:45:00", user_ar: "د. سارة المطيري", user_en: "Dr. Sarah Al-Mutairi" },
  { id: "act-3", type: "plan", title_ar: "إضافة مهمة جديدة للخطة التشغيلية", title_en: "New task added to operational plan", timestamp: "2026-03-05T14:20:00", user_ar: "د. عبدالله الشمري", user_en: "Dr. Abdullah Al-Shamri" },
  { id: "act-4", type: "trainee", title_ar: "قبول طلب التحاق: أحمد الحربي", title_en: "Application accepted: Ahmed Al-Harbi", timestamp: "2026-03-05T11:00:00", user_ar: "أ. فهد العتيبي", user_en: "Fahd Al-Otaibi" },
  { id: "act-5", type: "chat", title_ar: "محادثة جديدة مع المساعد الذكي", title_en: "New AI Assistant conversation", timestamp: "2026-03-05T10:15:00", user_ar: "أ. نورة الحربي", user_en: "Noura Al-Harbi" },
  { id: "act-6", type: "maintenance", title_ar: "اكتمال إصلاح تسرب المياه — المبنى C", title_en: "Water leak repair completed — Building C", timestamp: "2026-03-04T16:00:00", user_ar: "م. ناصر العتيبي", user_en: "Nasser Al-Otaibi" },
  { id: "act-7", type: "quality", title_ar: "رفع تقرير تقييم معيار NCAAA-5", title_en: "NCAAA-5 assessment report submitted", timestamp: "2026-03-04T13:30:00", user_ar: "د. سارة المطيري", user_en: "Dr. Sarah Al-Mutairi" },
  { id: "act-8", type: "finance", title_ar: "اعتماد أمر شراء أجهزة حاسب محمول", title_en: "Laptop purchase order approved", timestamp: "2026-03-03T10:45:00", user_ar: "د. عبدالله الشمري", user_en: "Dr. Abdullah Al-Shamri" },
  { id: "act-9", type: "research", title_ar: "بدء مشروع بحثي: أثر التعلم المدمج", title_en: "Research project started: Blended Learning Impact", timestamp: "2026-03-02T09:00:00", user_ar: "د. سارة المطيري", user_en: "Dr. Sarah Al-Mutairi" },
  { id: "act-10", type: "innovation", title_ar: "اعتماد مقترح نظام الحضور الذكي", title_en: "Smart attendance system proposal approved", timestamp: "2026-03-01T14:15:00", user_ar: "م. خالد القحطاني", user_en: "Khalid Al-Qahtani" },
];

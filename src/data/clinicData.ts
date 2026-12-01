export interface ClinicLocation {
  id: string;
  name: string;
  shortName: string;
  address: string;
  cityStateZip: string;
  phone: string;
  hours: string;
  labHours: string;
  parkingNote: string;
}

export interface Practitioner {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  specialty: string;
  subspecialties: string[];
  gender: 'Female' | 'Male';
  languages: string[];
  locations: string[]; // matches ClinicLocation.id + 'telehealth'
  acceptingNewPatients: boolean;
  telehealthEnabled: boolean;
  npi: string;
  boardCertifications: string[];
  education: {
    medicalSchool: string;
    residency: string;
    fellowship?: string;
  };
  hospitalAffiliations: string[];
  clinicDays: number[]; // 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri
  telehealthDays: number[];
  slotDurationDefault: number;
  bio: string;
  clinicalApproach: string;
  initials: string;
  accentColor: string;
}

export interface AppointmentType {
  id: string;
  name: string;
  category: 'Preventive' | 'Primary & Acute' | 'Specialty & Chronic' | 'Virtual Care';
  durationMinutes: number;
  telehealthEligible: boolean;
  copayEstimate: string;
  description: string;
  prepInstructions: string;
}

export interface InsurancePlan {
  id: string;
  payerName: string;
  planTypes: string[];
  inNetworkStatus: 'In-Network (Tier 1)' | 'In-Network (Standard)' | 'Medicare Participating';
  referralRequired: boolean;
  telehealthParity: boolean;
  typicalPrimaryCopay: string;
  typicalSpecialistCopay: string;
  notes: string;
}

export const CLINIC_INFO = {
  name: 'Preston Hollow Medical Group',
  tagline: 'Multidisciplinary Primary & Specialty Care â€¢ Dallasâ€“Fort Worth',
  mainPhone: '(214) 555-0188',
  nurseLinePhone: '(214) 555-0199',
  billingPhone: '(214) 555-0174',
  email: 'care@prestonhollowmedical.example.com',
  established: 2012,
  accreditation: 'NCQA Patient-Centered Medical Home (PCMH) Recognized',
  ehrSystem: 'FHIR R4 / HL7 Interoperable Clinical Platform',
};

export const LOCATIONS: ClinicLocation[] = [
  {
    id: 'preston-hollow',
    name: 'Preston Hollow Flagship Clinic',
    shortName: 'Preston Hollow (Dallas)',
    address: '8220 Walnut Hill Ln, Suite 400',
    cityStateZip: 'Dallas, TX 75231',
    phone: '(214) 555-0188',
    hours: 'Monâ€“Fri: 7:30 AM â€“ 6:00 PM | Sat: 8:30 AM â€“ 1:00 PM',
    labHours: 'Monâ€“Fri: 7:00 AM â€“ 4:30 PM (On-Site Quest / CLIA Lab)',
    parkingNote: 'Complimentary covered garage parking on Level P1 with direct elevator access to Suite 400.',
  },
  {
    id: 'plano-legacy',
    name: 'Plano / Legacy West Medical Center',
    shortName: 'Plano (Legacy)',
    address: '5800 Tennyson Pkwy, Suite 210',
    cityStateZip: 'Plano, TX 75024',
    phone: '(972) 555-0142',
    hours: 'Monâ€“Fri: 8:00 AM â€“ 5:30 PM',
    labHours: 'Monâ€“Fri: 7:30 AM â€“ 4:00 PM (On-Site Phlebotomy & EKG)',
    parkingNote: 'Surface patient drop-off and reserved clinical parking directly outside the West Atrium.',
  },
];

export const PRACTITIONERS: Practitioner[] = [
  {
    slug: 'elena-vance-md',
    name: 'Dr. Elena Vance',
    credentials: 'MD, FAAFP',
    role: 'Medical Director & Senior Family Physician',
    specialty: 'Family Medicine',
    subspecialties: ['Preventive Longevity Medicine', 'Cardiometabolic Risk Reduction', 'Executive Physicals'],
    gender: 'Female',
    languages: ['English', 'Spanish'],
    locations: ['preston-hollow', 'telehealth'],
    acceptingNewPatients: true,
    telehealthEnabled: true,
    npi: '1487920341',
    boardCertifications: ['American Board of Family Medicine (ABFM)', 'Fellow, American Academy of Family Physicians'],
    education: {
      medicalSchool: 'UT Southwestern Medical School, Dallas, TX',
      residency: 'Baylor Family Medicine Residency at Garland, TX',
    },
    hospitalAffiliations: ['Texas Health Presbyterian Hospital Dallas', 'Baylor University Medical Center'],
    clinicDays: [1, 3, 5],
    telehealthDays: [2, 4],
    slotDurationDefault: 30,
    bio: 'Dr. Elena Vance leads clinical governance at Preston Hollow Medical Group, combining evidence-based primary care with proactive cardiovascular and metabolic screening for multi-generational DFW families.',
    clinicalApproach: 'Every preventive exam starts with unhurried diagnostic listening, longitudinal biomarker tracking, and shared decision-making rather than rushed ten-minute checklists.',
    initials: 'EV',
    accentColor: 'bg-teal-700',
  },
  {
    slug: 'david-okafor-md',
    name: 'Dr. David Okafor',
    credentials: 'MD, FACP',
    role: 'Lead Internal Medicine Specialist',
    specialty: 'Internal Medicine',
    subspecialties: ['Complex Hypertension & Lipidology', 'Multimorbidity Management', 'Pre-Operative Clearance'],
    gender: 'Male',
    languages: ['English'],
    locations: ['preston-hollow', 'plano-legacy', 'telehealth'],
    acceptingNewPatients: true,
    telehealthEnabled: true,
    npi: '1922408156',
    boardCertifications: ['American Board of Internal Medicine (ABIM)', 'Fellow, American College of Physicians'],
    education: {
      medicalSchool: 'Baylor College of Medicine, Houston, TX',
      residency: 'UT Southwestern / Parkland Health Internal Medicine Residency',
    },
    hospitalAffiliations: ['UT Southwestern William P. Clements Jr. University Hospital', 'Texas Health Plano'],
    clinicDays: [1, 2, 4, 5],
    telehealthDays: [3],
    slotDurationDefault: 30,
    bio: 'Dr. David Okafor specializes in adult internal medicine and complex chronic disease coordination, partnering closely with subspecialists across Dallas and Plano to eliminate fragmented care.',
    clinicalApproach: 'Patients managing multiple medications or overlapping conditions deserve a single physician quarterbacking every lab, specialist consult, and prescription adjustment.',
    initials: 'DO',
    accentColor: 'bg-slate-800',
  },
  {
    slug: 'priya-nair-md',
    name: 'Dr. Priya Nair',
    credentials: 'MD, FACE',
    role: 'Consultant Endocrinologist',
    specialty: 'Endocrinology',
    subspecialties: ['Type 1 & Type 2 Diabetes Technology (CGM/Pump)', 'Thyroid & Parathyroid Disorders', 'PCOS & Metabolic Health'],
    gender: 'Female',
    languages: ['English', 'Hindi', 'Malayalam'],
    locations: ['preston-hollow', 'telehealth'],
    acceptingNewPatients: true,
    telehealthEnabled: true,
    npi: '1659834120',
    boardCertifications: ['ABIM â€” Endocrinology, Diabetes & Metabolism', 'Fellow, American Association of Clinical Endocrinology'],
    education: {
      medicalSchool: 'Johns Hopkins University School of Medicine',
      residency: 'Duke University Hospital â€” Internal Medicine',
      fellowship: 'UT Southwestern Medical Center â€” Endocrinology Fellowship',
    },
    hospitalAffiliations: ['Texas Health Presbyterian Hospital Dallas'],
    clinicDays: [2, 4],
    telehealthDays: [1, 3, 5],
    slotDurationDefault: 45,
    bio: 'Dr. Priya Nair directs our endocrine and metabolic clinic, utilizing continuous glucose monitoring analytics and targeted hormone diagnostics to personalize treatment plans.',
    clinicalApproach: 'By reviewing real-time CGM trends and full thyroid panels ahead of your visit, we spend appointment time fine-tuning outcomes instead of chasing paperwork.',
    initials: 'PN',
    accentColor: 'bg-cyan-800',
  },
  {
    slug: 'marcus-chen-md',
    name: 'Dr. Marcus Chen',
    credentials: 'MD, FAAP',
    role: 'Director of Pediatrics & Adolescent Care',
    specialty: 'Pediatrics',
    subspecialties: ['Newborn & Infant Development', 'Pediatric Asthma & Allergy Management', 'Adolescent Sports Physicals'],
    gender: 'Male',
    languages: ['English', 'Mandarin'],
    locations: ['plano-legacy', 'preston-hollow', 'telehealth'],
    acceptingNewPatients: true,
    telehealthEnabled: true,
    npi: '1306512894',
    boardCertifications: ['American Board of Pediatrics (ABP)', 'Fellow, American Academy of Pediatrics'],
    education: {
      medicalSchool: 'Texas A&M Health Science Center College of Medicine',
      residency: 'Childrenâ€™s Medical Center Dallas / UT Southwestern Pediatrics',
    },
    hospitalAffiliations: ['Childrenâ€™s Medical Center Dallas', 'Childrenâ€™s Medical Center Plano'],
    clinicDays: [1, 2, 3, 5],
    telehealthDays: [4],
    slotDurationDefault: 30,
    bio: 'Dr. Marcus Chen provides comprehensive pediatric care from newborn wellness checks through college-bound adolescent medicine, with same-day acute sick slots reserved daily.',
    clinicalApproach: 'Parents shouldnâ€™t have to choose between an urgent care clinic that doesnâ€™t know their child and waiting weeks for a pediatrician. We reserve morning triage blocks every day.',
    initials: 'MC',
    accentColor: 'bg-emerald-800',
  },
  {
    slug: 'claire-beaumont-md',
    name: 'Dr. Claire Beaumont',
    credentials: 'MD, FACOG',
    role: 'Womenâ€™s Health & Preventive Gynecology Lead',
    specialty: 'Womenâ€™s Health',
    subspecialties: ['Comprehensive Well-Woman Care', 'Perimenopause & Menopause Management', 'Contraceptive & Preconception Counseling'],
    gender: 'Female',
    languages: ['English', 'French'],
    locations: ['preston-hollow', 'telehealth'],
    acceptingNewPatients: false,
    telehealthEnabled: true,
    npi: '1770498213',
    boardCertifications: ['American Board of Obstetrics and Gynecology (ABOG)'],
    education: {
      medicalSchool: 'Vanderbilt University School of Medicine',
      residency: 'UT Southwestern / Parkland Obstetrics & Gynecology',
    },
    hospitalAffiliations: ['Texas Health Presbyterian Hospital Dallas'],
    clinicDays: [1, 3, 4],
    telehealthDays: [2],
    slotDurationDefault: 30,
    bio: 'Dr. Claire Beaumont integrates preventive gynecology, midlife hormone optimization, and bone/cardiovascular health within our multidisciplinary primary care model.',
    clinicalApproach: 'Womenâ€™s health shouldnâ€™t be siloed from overall internal medicine. Coordinating preventive screenings and metabolic care under one roof saves time and catches subtle changes early.',
    initials: 'CB',
    accentColor: 'bg-indigo-900',
  },
  {
    slug: 'hannah-alvarez-fnp',
    name: 'Hannah Alvarez',
    credentials: 'MSN, APRN, FNP-C',
    role: 'Lead Family Nurse Practitioner â€” Acute & Telehealth',
    specialty: 'Family Medicine',
    subspecialties: ['Same-Day Acute & Urgent Primary Care', 'Telehealth Triage & Follow-Ups', 'Travel Medicine & Immunizations'],
    gender: 'Female',
    languages: ['English', 'Spanish'],
    locations: ['plano-legacy', 'preston-hollow', 'telehealth'],
    acceptingNewPatients: true,
    telehealthEnabled: true,
    npi: '1548290765',
    boardCertifications: ['American Academy of Nurse Practitioners (AANP) â€” Family Nurse Practitioner'],
    education: {
      medicalSchool: 'Texas Womanâ€™s University â€” Master of Science in Nursing (FNP)',
      residency: 'Baylor Scott & White Primary Care Clinical Fellowship',
    },
    hospitalAffiliations: ['Texas Health Plano'],
    clinicDays: [1, 2, 3, 4, 5],
    telehealthDays: [1, 2, 3, 4, 5],
    slotDurationDefault: 20,
    bio: 'Hannah Alvarez anchors our same-day acute care and rapid Texas telehealth program, helping established and new patients resolve respiratory infections, minor injuries, and medication renewals promptly.',
    clinicalApproach: 'Fast access never means cut cornersâ€”every virtual or same-day acute visit is documented directly into your unified clinical chart for seamless physician continuity.',
    initials: 'HA',
    accentColor: 'bg-teal-800',
  },
];

export const APPOINTMENT_TYPES: AppointmentType[] = [
  {
    id: 'annual-wellness',
    name: 'Annual Preventive Wellness & Longevity Exam',
    category: 'Preventive',
    durationMinutes: 45,
    telehealthEligible: false,
    copayEstimate: '$0 (100% Covered under ACA Preventive Plans)',
    description: 'Comprehensive physical exam, cardiovascular risk stratification, age-appropriate cancer screenings, and full fasting metabolic/lipid lab panel.',
    prepInstructions: 'Fast (water and black coffee only) for 8â€“10 hours prior to your appointment if completing same-day morning bloodwork.',
  },
  {
    id: 'new-patient-consult',
    name: 'New Patient Comprehensive Consultation',
    category: 'Primary & Acute',
    durationMinutes: 45,
    telehealthEligible: true,
    copayEstimate: '$25 â€“ $45 (Standard Primary Care Copay)',
    description: 'In-depth medical history intake, medication reconciliation, outside record review, and baseline care plan creation with your chosen clinician.',
    prepInstructions: 'Complete Digital Intake at least 2 hours prior and bring current prescription bottles or a digital medication list.',
  },
  {
    id: 'acute-sick-visit',
    name: 'Same-Day Acute Illness / Urgent Primary Visit',
    category: 'Primary & Acute',
    durationMinutes: 20,
    telehealthEligible: true,
    copayEstimate: '$25 â€“ $45 (Standard Office / Virtual Copay)',
    description: 'Targeted evaluation for upper respiratory symptoms, sinusitis, fever, rash, UTI, GI symptoms, or minor musculoskeletal strains.',
    prepInstructions: 'If booking via Telehealth, have a home thermometer and blood pressure cuff or pulse oximeter handy if available.',
  },
  {
    id: 'chronic-care-followup',
    name: 'Chronic Care & Lab Review Follow-Up',
    category: 'Specialty & Chronic',
    durationMinutes: 30,
    telehealthEligible: true,
    copayEstimate: '$25 â€“ $60 (Primary or Specialist Copay)',
    description: 'Structured review of HbA1c, CGM trends, blood pressure logs, thyroid panels, or lipid therapy adjustments.',
    prepInstructions: 'Ensure fasting bloodwork is completed at our on-site lab 48 hours prior so results are ready for review.',
  },
  {
    id: 'pediatric-well-child',
    name: 'Pediatric Well-Child & Immunization Visit',
    category: 'Preventive',
    durationMinutes: 30,
    telehealthEligible: false,
    copayEstimate: '$0 (Covered Preventive Pediatric Benefit)',
    description: 'Growth curve tracking, developmental milestone screening, vision/hearing checks, school/sports forms, and CDC-recommended immunizations.',
    prepInstructions: 'Bring prior immunization records if transferring from another practice, plus any school or UIL sports physical forms.',
  },
  {
    id: 'telehealth-rapid-consult',
    name: 'Texas Video Telehealth Express Visit',
    category: 'Virtual Care',
    durationMinutes: 20,
    telehealthEligible: true,
    copayEstimate: '$0 â€“ $35 (Texas Telehealth Parity Benefit)',
    description: 'Encrypted HIPAA-compliant HD video consultation from anywhere in Texas for acute symptoms, medication management, or lab review.',
    prepInstructions: 'Patient must be physically located within the State of Texas at the time of the video visit per TMB regulations.',
  },
];

export const INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: 'bcbstx',
    payerName: 'BlueCross BlueShield of Texas (BCBSTX)',
    planTypes: ['Blue Choice PPO', 'Blue Essentials HMO', 'HealthSelect of Texas', 'Blue Advantage HMO'],
    inNetworkStatus: 'In-Network (Tier 1)',
    referralRequired: false,
    telehealthParity: true,
    typicalPrimaryCopay: '$25',
    typicalSpecialistCopay: '$50',
    notes: 'HMO plans require selecting a Preston Hollow Medical Group PCP on your BCBSTX member portal prior to your first visit.',
  },
  {
    id: 'aetna',
    payerName: 'Aetna Health Plans',
    planTypes: ['Aetna Choice POS II', 'Open Access Elect Choice EPO', 'Aetna Select HMO', 'Aetna Medicare Advantage'],
    inNetworkStatus: 'In-Network (Tier 1)',
    referralRequired: false,
    telehealthParity: true,
    typicalPrimaryCopay: '$25',
    typicalSpecialistCopay: '$55',
    notes: 'Includes full in-network coverage for on-site phlebotomy and preventive annual wellness exams.',
  },
  {
    id: 'uhc',
    payerName: 'UnitedHealthcare (UHC)',
    planTypes: ['Choice Plus PPO', 'Options PPO', 'Navigate HMO', 'UHC Dual Complete / Medicare Advantage'],
    inNetworkStatus: 'In-Network (Standard)',
    referralRequired: false,
    telehealthParity: true,
    typicalPrimaryCopay: '$30',
    typicalSpecialistCopay: '$60',
    notes: 'Navigate HMO members must designate one of our board-certified primary care physicians as PCP.',
  },
  {
    id: 'cigna',
    payerName: 'Cigna Healthcare',
    planTypes: ['Open Access Plus (OAP)', 'Cigna PPO', 'LocalPlus IN', 'SureFit'],
    inNetworkStatus: 'In-Network (Tier 1)',
    referralRequired: false,
    telehealthParity: true,
    typicalPrimaryCopay: '$25',
    typicalSpecialistCopay: '$50',
    notes: 'Zero-dollar preventive wellness exams and full virtual care parity across Texas employer plans.',
  },
  {
    id: 'medicare',
    payerName: 'Original Medicare (Part B) & Medigap',
    planTypes: ['Traditional Medicare Part B', 'AARP / UHC Medigap', 'BCBSTX Medicare Supplement'],
    inNetworkStatus: 'Medicare Participating',
    referralRequired: false,
    telehealthParity: true,
    typicalPrimaryCopay: '$0 Annual Wellness / 20% Coinsurance',
    typicalSpecialistCopay: '20% Part B Coinsurance (Covered by Medigap)',
    notes: 'Accepting Medicare assignment for established and new senior patients across Dallas and Plano.',
  },
  {
    id: 'tricare',
    payerName: 'TRICARE West / Select & Humana Military',
    planTypes: ['TRICARE Select', 'TRICARE Prime (with PCM Referral)', 'TRICARE For Life'],
    inNetworkStatus: 'In-Network (Standard)',
    referralRequired: true,
    telehealthParity: true,
    typicalPrimaryCopay: '$0 â€“ $28',
    typicalSpecialistCopay: '$38',
    notes: 'TRICARE Prime beneficiaries require an active referral authorization from their assigned Primary Care Manager.',
  },
];

export const PORTAL_DEMO_PATIENT = {
  fullName: 'Sarah Jenkins',
  mrn: 'PHMG-884210',
  dob: '04/14/1984 (42y, F)',
  pcp: 'Dr. Elena Vance, MD, FAAFP',
  insurance: 'BlueCross BlueShield of Texas â€” Blue Choice PPO',
  allergies: ['Penicillin (Hives)', 'Latex (Mild Contact Dermatitis)'],
  upcomingAppointment: {
    date: 'Thursday, December 10, 2026',
    time: '9:30 AM CST',
    type: 'Chronic Care & Lab Review Follow-Up',
    provider: 'Dr. Elena Vance, MD, FAAFP',
    mode: 'Video Telehealth (Texas Virtual Care)',
    reminderStatus: 'SMS & Email Reminders Active (72h, 24h, 2h)',
  },
  labResults: [
    {
      testName: 'Hemoglobin A1c (HbA1c)',
      date: 'Nov 24, 2026',
      value: '5.4',
      unit: '%',
      referenceRange: '4.8 â€“ 5.6 %',
      status: 'Optimal',
      clinicianNote: 'Improved from 5.8% six months ago. Continue current nutrition and aerobic routine.',
    },
    {
      testName: 'LDL Cholesterol (Calculated)',
      date: 'Nov 24, 2026',
      value: '94',
      unit: 'mg/dL',
      referenceRange: '< 100 mg/dL',
      status: 'Optimal',
      clinicianNote: 'Within target cardiometabolic range. No statin dose adjustment needed.',
    },
    {
      testName: 'Thyroid-Stimulating Hormone (TSH)',
      date: 'Nov 24, 2026',
      value: '2.18',
      unit: 'mIU/L',
      referenceRange: '0.45 â€“ 4.50 mIU/L',
      status: 'Normal',
      clinicianNote: 'Euthyroid on current Levothyroxine 50 mcg daily regimen.',
    },
    {
      testName: '25-Hydroxy Vitamin D',
      date: 'Nov 24, 2026',
      value: '27',
      unit: 'ng/mL',
      referenceRange: '30 â€“ 100 ng/mL',
      status: 'Borderline Low',
      clinicianNote: 'Recommend Vitamin D3 2,000 IU daily with food; recheck at spring wellness panel.',
    },
  ],
  medications: [
    {
      name: 'Levothyroxine Sodium 50 mcg Oral Tablet',
      sig: 'Take 1 tablet by mouth every morning on an empty stomach, 45 minutes before breakfast.',
      prescriber: 'Dr. Elena Vance, MD',
      refillsRemaining: 3,
      lastFilled: 'Nov 02, 2026',
      pharmacy: 'CVS Pharmacy #07412 â€” Preston Rd, Dallas',
    },
    {
      name: 'Rosuvastatin Calcium 10 mg Oral Tablet',
      sig: 'Take 1 tablet by mouth once daily in the evening.',
      prescriber: 'Dr. David Okafor, MD',
      refillsRemaining: 2,
      lastFilled: 'Oct 18, 2026',
      pharmacy: 'CVS Pharmacy #07412 â€” Preston Rd, Dallas',
    },
  ],
  messages: [
    {
      id: 'msg-1',
      from: 'Dr. Elena Vance, MD, FAAFP',
      role: 'Medical Director',
      timestamp: 'Nov 25, 2026 â€¢ 2:14 PM',
      subject: 'Your November 24 Fasting Lab Results',
      body: 'Hi Sarah â€” Your metabolic and lipid panels look very encouraging. Your HbA1c dropped to 5.4% and LDL is right at 94 mg/dL. Only minor note is Vitamin D at 27 ng/mL, so letâ€™s add 2,000 IU D3 daily. Looking forward to reviewing everything during our Dec 10 telehealth follow-up.',
      unread: false,
    },
    {
      id: 'msg-2',
      from: 'Preston Hollow Care Coordination',
      role: 'Clinical Triage RN',
      timestamp: 'Nov 28, 2026 â€¢ 10:05 AM',
      subject: 'Pre-Visit Telehealth Check & Prescription Sync',
      body: 'Hello Sarah, we confirmed your CVS Pharmacy sync for your Levothyroxine refill. Please complete your 2-minute digital symptom check-in 24 hours prior to your December 10 video visit.',
      unread: true,
    },
  ],
};
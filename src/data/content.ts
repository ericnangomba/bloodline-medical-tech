/**
 * Bloodline Medical Tech — verified content module.
 * Every string traces to DESIGN_SPEC.md §3/§5 or to the supplied brief.
 * Photographs are genuine, licensed reference images tied to their
 * subject; the original site's generated images are excluded entirely.
 */

export type NavItemId = 'home' | 'solutions' | 'innovation' | 'mobile-healthcare' | 'our-story' | 'request-demo'

export interface NavItem {
  id: NavItemId
  label: string
  href: string
  note: string
}

export const CONTACT = {
  phoneDisplay: '0827142837',
  phoneHref: 'tel:0827142837',
  email: 'info@bloodlinemedicaltech.com',
  emailHref: 'mailto:info@bloodlinemedicaltech.com',
  address: '6059 Mzayifant Street, 6600 Kwanokuthula',
  website: 'bloodlinemedicaltech.com',
  websiteHref: 'https://bloodlinemedicaltech.com',
} as const

export const LEGAL = {
  legalNotice: {
    label: 'Legal Notice',
    href: 'https://bloodlinemedicaltech.com/legal-notice',
  },
  privacyPolicy: {
    label: 'Privacy Policy',
    href: 'https://bloodlinemedicaltech.com/privacy',
  },
  popiaNote:
    'South African privacy law (POPIA) applies to personal information handled through this site. See our Privacy Policy.',
} as const

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '/', note: 'Home page' },
  { id: 'solutions', label: 'Solutions', href: '/?page=solutions', note: 'Solutions page' },
  { id: 'innovation', label: 'Innovation', href: '/?page=innovation', note: 'Innovation page' },
  {
    id: 'mobile-healthcare',
    label: 'Mobile Healthcare',
    href: '/?page=mobile-healthcare',
    note: 'Mobile Healthcare page',
  },
  {
    id: 'our-story',
    label: 'Our Story',
    href: '/?page=our-story',
    note: 'Our Story page',
  },
  {
    id: 'request-demo',
    label: 'Request Demo',
    href: '/#contact',
    note: 'Verified phone/email; no form in M1',
  },
] as const

export const HERO = {
  title: 'Healthcare Information When It Matters Most',
  paragraph:
    'Bloodline Medical Tech is developing secure QR-accessible medical profiles to help healthcare professionals find critical patient information quickly during emergencies. Our goal is to improve patient safety, reduce treatment delays and support better healthcare outcomes.',
  ctaLabel: 'Learn More',
  ctaHref: '#mission',
} as const

export const MISSION = {
  title: 'Connecting Patients, Healthcare Providers, and Life-Saving Information',
  paragraph:
    'At Bloodline Medical Tech, we believe that access to accurate medical information can save lives. Our mission is to transform emergency healthcare through innovative digital solutions that provide instant access to critical patient information. By combining technology, security, and accessibility, we are building a future where healthcare professionals can make faster, safer, and more informed decisions during emergencies.',
  ctaLabel: 'Learn More',
  ctaHref: '#solutions',
} as const

export interface EmergencyStep {
  title: string
}

export const EMERGENCY_STEPS: readonly EmergencyStep[] = [
  { title: 'Patient / QR profile' },
  { title: 'Healthcare professional / instant access' },
  { title: 'Critical information / during emergencies' },
] as const

export interface Solution {
  title: string
  blurb: string
}

export const SOLUTIONS: readonly Solution[] = [
  {
    title: 'QR Medical Profile System',
    blurb: 'Secure digital medical profiles accessible through QR technology, providing instant access to critical patient information during emergencies.',
  },
  {
    title: 'Medical App Concept',
    blurb: 'An intuitive mobile platform designed to streamline communication between patients and healthcare professionals, offering appointment scheduling and secure messaging.',
  },
  {
    title: 'Smart Emergency Bracelet',
    blurb: 'A life-saving wearable device that alerts emergency services with crucial medical information and location data, ensuring timely assistance.',
  },
  {
    title: 'Patient Safety Features',
    blurb: 'Advanced safety protocols integrated into our products, including real-time monitoring and alerts to enhance patient safety across all scenarios.',
  },
  {
    title: 'Mobile Emergency Unit',
    blurb: 'A fully equipped, rapid-response unit designed to provide immediate medical care in emergency situations, especially in remote locations.',
  },
  {
    title: 'Telemedicine Services',
    blurb: 'Bringing healthcare to your home with virtual consultations, allowing patients to connect with doctors anytime, anywhere.',
  },
] as const

export const SOLUTIONS_SECTION = {
  eyebrow: 'EXPLORE SOLUTIONS',
  title: 'Our Solutions',
  caption: 'Digital healthcare solutions built around the needs of patients and responders.',
} as const

export const SOLUTIONS_HERO = {
  eyebrow: 'EXPLORE SOLUTIONS',
  title: 'Fast access. Better decisions. Better outcomes.',
  paragraph:
    'Bloodline Medical Tech is committed to improving patient safety through innovative digital healthcare solutions. Our QR Medical Profile System connects patients, healthcare providers, and life-saving information, ensuring that critical medical data is available when and where it is needed most.',
  ctaLabel: 'Our Solutions',
  ctaHref: '#solutions-list',
} as const

export interface FaqItem {
  question: string
  answer: string
}

export const SOLUTIONS_FAQS: readonly FaqItem[] = [
  {
    question: 'What is the QR Medical Profile System?',
    answer:
      "It's a secure digital profile that stores essential medical information, making it easily accessible during emergencies.",
  },
  {
    question: 'How does the Smart Emergency Bracelet work?',
    answer:
      'The bracelet connects to emergency services to provide instant access to vital health data and location during a crisis.',
  },
  {
    question: 'What features are included in the Medical App?',
    answer:
      'Our app includes appointment scheduling, secure messaging, and access to medical records to facilitate communication.',
  },
  {
    question: 'What services do you offer for telemedicine?',
    answer:
      'We provide virtual consultations, health screenings, and follow-up care through our dedicated telemedicine platform.',
  },
  {
    question: 'Is my data secure with your solutions?',
    answer:
      'Absolutely. We prioritize data security and use encryption protocols to protect all patient information.',
  },
  {
    question: 'Can I access your services from anywhere?',
    answer:
      'Yes, our solutions are designed to be accessible from various devices, ensuring you can reach outstanding care wherever you are.',
  },
] as const

export const FAQ_SECTION = {
  title: 'FAQs',
} as const

export const INNOVATION = {
  title: 'Innovation for better care',
  statement:
    'Bloodline Medical Tech is developing secure digital healthcare solutions that provide instant access to critical medical information during emergencies. Our technologies are designed to improve patient safety, support healthcare professionals, and enhance healthcare delivery across South Africa and beyond.',
  note: 'Photographs are licensed reference imagery chosen for their direct subject tie to each concept. They do not depict Bloodline products or staff unless expressly identified.',
} as const

export const INNOVATION_HERO = {
  title: 'Innovating the Future of Emergency Healthcare',
  paragraph:
    'At Bloodline Medical Tech, we are committed to developing innovative healthcare solutions that improve patient safety, emergency response, and access to critical medical information. From our QR Medical Profile System to future technologies such as smart wearables and medical drone support, our mission is to create healthcare solutions that save lives and improve outcomes.',
  ctaLabel: 'REQUEST DEMO',
  ctaHref: '/#contact',
} as const

export interface RoadmapItem {
  title: string
  blurb: string
}

export const INNOVATION_ROADMAP_SECTION = {
  title: 'Future Innovation Roadmap',
} as const

export const INNOVATION_ROADMAP: readonly RoadmapItem[] = [
  {
    title: 'Medical Drone Technology',
    blurb: 'Exploring advanced drone solutions for the rapid delivery of blood, medication, and emergency medical supplies.',
  },
  {
    title: 'Emergency Blood Delivery Systems',
    blurb: 'Developing technologies that support faster access to life-saving blood products during critical emergencies.',
  },
  {
    title: 'Rural Healthcare Support Solutions',
    blurb: 'Creating innovative healthcare technologies that improve access to medical information and emergency services in underserved communities.',
  },
  {
    title: 'AI-Driven Patient Safety Features',
    blurb: 'Integrating AI into our medical solutions to enhance patient safety and improve healthcare delivery.',
  },
] as const

export const FUTURE_TECHNOLOGY_ROADMAP = {
  title: 'Future Technology Roadmap',
  paragraph: 'We are committed to pioneering future technologies that address evolving healthcare challenges and needs.',
} as const

export const DIGITAL_HEALTH_INNOVATION = {
  title: 'Digital Health Innovation',
  paragraph: 'Developing secure digital healthcare solutions that improve patient safety, emergency response, and access to critical medical information.',
} as const

export const INNOVATION_CLOSING = {
  eyebrow: 'Transforming Healthcare Through Innovation',
  title: 'Innovation. Precision. Life',
  paragraph:
    'Bloodline Medical Tech is developing secure digital healthcare solutions that provide instant access to critical medical information during emergencies. Our technologies are designed to improve patient safety, support healthcare professionals, and enhance healthcare delivery across South Africa and beyond.',
} as const

export const MOBILE_HEALTHCARE_HERO = {
  eyebrow: 'Mobile healthcare',
  title: 'Mobile Healthcare Without Boundaries',
  paragraph:
    'Bloodline Medical Tech provides secure mobile access to critical patient information through innovative digital healthcare solutions. Our platform enables healthcare professionals and emergency responders to access essential medical details quickly and securely, helping improve patient safety and emergency care outcomes.',
  ctaLabel: 'View Medical Profile System',
  ctaHref: '/?page=solutions',
} as const

export const MOBILE_HEALTHCARE_SECTION = {
  title: 'Transforming Healthcare Through Technology',
} as const

export const MOBILE_HEALTHCARE_ITEMS: readonly Solution[] = [
  {
    title: 'Mobile Emergency Unit',
    blurb: 'Deploying quick-response medical units that deliver life-saving services right where you need them.',
  },
  {
    title: 'Telemedicine Services',
    blurb: 'Utilizing advanced technology to provide remote consultations, ensuring patients receive care when they need it most.',
  },
  {
    title: 'Community Healthcare',
    blurb: 'Connecting local healthcare providers with communities to enhance access and support for everyone.',
  },
  {
    title: 'Smart Emergency Bracelet',
    blurb: 'A wearable device that keeps track of your health metrics and connects you to emergency services seamlessly.',
  },
  {
    title: 'Patient Safety Monitoring',
    blurb: 'Implementing cutting-edge solutions to monitor and ensure patient safety in real-time.',
  },
  {
    title: 'QR Medical Profile System',
    blurb: "An innovative system that allows quick access to patient's medical history via QR codes.",
  },
] as const

export const WHY_BLOODLINE = {
  title: 'Why Bloodline Matters',
  visionTitle: 'Our Vision',
  visionParagraph:
    'Every second counts in a medical emergency. Bloodline Medical Tech is developing innovative healthcare technologies designed to provide secure, instant access to critical patient information when it matters most. Our vision is to improve emergency response, patient safety, and healthcare accessibility across South Africa and beyond.',
} as const

export const OUR_STORY_HERO = {
  eyebrow: 'Our story',
  title: 'Our Story – Inspired by a Need to Save Lives',
  paragraphs: [
    'Bloodline Medical Tech was born from a simple but powerful question: What if critical medical information could be available instantly during an emergency?',
    'We recognized the challenges faced by patients, families, healthcare professionals, and emergency responders when vital medical information is not immediately accessible.',
    'Our mission is to develop innovative healthcare technologies that improve patient safety, support emergency response, and connect people to life-saving information when every second counts.',
    'Bloodline is more than a technology company—it is a vision for a safer, smarter, and more connected healthcare future.',
  ],
} as const

export const OUR_JOURNEY = {
  title: 'OUR JOURNEY',
  items: ['Why Bloodline Exists', 'Vision'],
} as const

export const CONTACT_INTRO = {
  title: 'Get in Touch with Us',
  paragraph:
    "We'd love to hear from you! For inquiries, partnerships, or feedback, please contact us by phone or email. Our team is here to assist you with any questions or details you may need about our innovative solutions.",
} as const

export const CTA_BAND = {
  title: 'Transforming Healthcare Today',
  paragraph: 'Join us in leading the way in medical innovation.',
  ctaLabel: 'Get Started',
  ctaHref: '#contact',
} as const

export const CONTACT_SECTION = {
  title: 'Get in Touch with Us',
  onThisPageHeading: 'Explore Bloodline',
  legalHeading: 'Legal & privacy',
  bottomBar: 'bloodlinemedicaltech.com · South Africa',
  previewLabel: 'Preview · not release-approved',
} as const

export interface GenuinePhoto {
  id: string
  src: string
  width: number
  height: number
  alt: string
  subject: string
  credit: string
  licence: string
  creditUrl: string
}

export const PHOTOS = {
  logo: {
    src: '/logo.png',
    width: 108,
    height: 72,
    alt: 'Bloodline Medical Tech',
  },
  emergencyCareHero: {
    id: 'P10',
    src: '/photos/emergency-care-hero.jpg',
    width: 1600,
    height: 1067,
    alt: 'A paramedic in navy medical scrubs attending to a patient in red inside an ambulance',
    subject: 'Emergency patient care · illustrative photograph',
    credit: 'RDNE Stock project (resized)',
    licence: 'Pexels License',
    creditUrl: 'https://www.pexels.com/photo/paramedic-helping-a-man-6520081/',
  },
  heroParamedics: {
    id: 'P1',
    src: '/photos/sa-pretoria-paramedics.jpg',
    width: 1280,
    height: 857,
    alt: 'Paramedics loading a patient into an air ambulance in Pretoria, South Africa',
    subject: 'Emergency medical response (South Africa)',
    credit: 'ER24 EMS (Pty) Ltd.',
    licence: 'CC BY-SA 2.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Pretoria_paramedics.jpg',
  },
  emergencyResponse: {
    id: 'P3',
    src: '/photos/sa-er24-ambulance.jpg',
    width: 1280,
    height: 853,
    alt: 'ER24 private ambulance on a South African road',
    subject: 'Emergency ambulance (South Africa)',
    credit: 'Bob Adams (Flickr)',
    licence: 'CC BY-SA 2.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:ER24_Toyota_Quantum_private_ambulance_(16407243221).jpg',
  },
  smartHealthWristband: {
    id: 'P4',
    src: '/photos/smart-health-wristband.jpg',
    width: 1280,
    height: 894,
    alt: 'A modern electronic health-monitoring wristband worn on the wrist',
    subject: 'Smart health wristband · reference photograph',
    credit: 'Peterhcharlton (resized)',
    licence: 'CC BY 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Max_Health_Band.jpg',
  },
  medicalDrone: {
    id: 'P5',
    src: '/photos/medical-delivery-drone.jpg',
    width: 1280,
    height: 1024,
    alt: 'A Zipline medical logistics aircraft releasing a delivery package by parachute in Muhanga, Rwanda',
    subject: 'Medical logistics drone · Rwanda reference',
    credit: 'Roksenhorn (resized)',
    licence: 'CC BY-SA 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Zipline-Muhanga-Robin-Dropping-Package.jpg',
  },
  pharmacistPhone: {
    id: 'P6',
    src: '/photos/pharmacist-phone.jpg',
    width: 1280,
    height: 853,
    alt: 'A pharmacist in a white coat taking a phone call at a pharmacy counter, with medicine shelves and a colleague',
    subject: 'Pharmacy phone consultation · illustrative photograph',
    credit: 'cottonbro studio',
    licence: 'Pexels License',
    creditUrl: 'https://www.pexels.com/photo/man-and-woman-working-together-in-a-pharmacy-8657290/',
  },
  emergencyDepartment: {
    id: 'P7',
    src: '/photos/sa-edumbe-ambulance-bay.jpg',
    width: 600,
    height: 350,
    alt: 'Ambulance bay at eDumbe Community Health Centre in KwaZulu-Natal, South Africa',
    subject: 'Emergency care setting (South Africa)',
    credit: 'Sanelerhoo (Wikimedia Commons)',
    licence: 'CC0 1.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Ambulance_bay_of_edumbe_community_health_centre.jpg',
  },
  vitalSignsMonitor: {
    id: 'P8',
    src: '/photos/vital-signs-monitor.jpg',
    width: 1280,
    height: 853,
    alt: 'Clinical vital signs monitor displaying simulated patient readings',
    subject: 'Vital signs monitoring (simulation)',
    credit: 'James Stenberg / U.S. Navy (resized)',
    licence: 'Public domain',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Vital_signs_monitor_display.jpg',
  },
  bloodTransport: {
    id: 'P9',
    src: '/photos/blood-transport.jpg',
    width: 1280,
    height: 960,
    alt: 'Specialised insulated transport boxes used to carry blood bags',
    subject: 'Blood transport equipment',
    credit: '고려 (Wikimedia Commons; resized)',
    licence: 'CC BY 4.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Blood_transportation_box.jpg',
  },
  patientCareSA: {
    id: 'P2',
    src: '/photos/sa-patient-care.jpg',
    width: 640,
    height: 480,
    alt: 'A paramedic preparing an intravenous infusion for a patient in South Africa',
    subject: 'Patient care (South Africa)',
    credit: 'Werner Vermaak',
    licence: 'CC BY 2.0',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Patient_Care.jpg',
  },
} as const satisfies Record<string, GenuinePhoto | { src: string; width: number; height: number; alt: string }>

export const PHOTO_CREDITS: readonly GenuinePhoto[] = [
  PHOTOS.emergencyCareHero,
  PHOTOS.heroParamedics,
  PHOTOS.patientCareSA,
  PHOTOS.emergencyResponse,
  PHOTOS.smartHealthWristband,
  PHOTOS.pharmacistPhone,
  PHOTOS.emergencyDepartment,
  PHOTOS.medicalDrone,
  PHOTOS.vitalSignsMonitor,
  PHOTOS.bloodTransport,
]

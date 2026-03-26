import { Project, HeroSlide, TeamMember, Testimonial } from '../types';

/**
 * =====================================================================
 * 🚨 CONTROL CENTER
 * =====================================================================
 */

// STEP 1: Once you know your WordPress Media Library URL, paste it here.
const WORDPRESS_BASE_URL = "https://rubiconconstruct.com.au/wp-admin/upload.php";

// STEP 2: Toggle this to TRUE when you are ready to switch from Stock Photos to Real Photos.
const USE_REAL_IMAGES = true;

// STEP 3: PASTE THE URL FOR THE ORANGE PLUS ICON HERE (From your CSV)
export const RUBICON_PLUS_URL = "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/RUBICON_PLUS.png"; // Placeholder - replace with real URL from CSV

/**
 * Helper function to switch between Real and Placeholder images automatically.
 */
const getAsset = (filename: string, fallbackUrl: string) => {
  if (USE_REAL_IMAGES && WORDPRESS_BASE_URL && !fallbackUrl.includes('unsplash') && !fallbackUrl.includes('rubiconconstruct')) {
    if (WORDPRESS_BASE_URL.includes('wp-admin')) {
      return fallbackUrl;
    }
    return `${WORDPRESS_BASE_URL}${filename}`;
  }
  return fallbackUrl;
};

// 1. HERO SLIDESHOW IMAGES
export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    name: "Club Southside",
    url: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-001.webp",
    alt: "Club Southside Exterior"
  },
  {
    id: 2,
    name: "Bribie RSL",
    url: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-09-scaled.webp",
    alt: "Bribie RSL Interior"
  },
  {
    id: 3,
    name: "Gympie RSL",
    url: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-01-1-scaled.webp",
    alt: "Gympie RSL Details"
  },
  {
    id: 4,
    name: "Longbeach RSL",
    url: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-02-scaled.webp",
    alt: "Longbeach RSL Exterior"
  }
];

// 2. TEAM MEMBERS
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Richard Butler",
    role: "Chief Executive",
    bio: "Drawing on decades of leadership experience, Richard combines deep commercial understanding with genuine connection. He guides organisations through complex decisions, keeps attention on what truly drives relevance, and helps build partnerships that feel steady, trusted, and built for success.",
    quote: "Integrity guides every decision and strengthens every partnership we build.",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Richard_Butler.webp"
  },
  {
    id: 2,
    name: "Steve Harvey",
    role: "Managing Director",
    bio: "Steve brings a clear understanding of how environments shape behaviour, connection, and long term community value. His ability to align vision, operations, and member experience makes him a trusted advisor to boards seeking spaces that captivate, inspire, and drive meaningful growth.",
    quote: "Great environments inspire connection and strengthen the communities they serve.",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Steve_Harvey.webp"
  }
];

// 3. PROJECT PORTFOLIO
export const projectsData: Project[] = [
  {
    id: 1,
    title: "Club Southside",
    category: "Hospitality",
    location: "Upper Mt Gravatt, QLD",
    year: "2023",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-001.webp",
    size: "col-span-1 md:col-span-2 row-span-2",
    description: "A flagship redevelopment transforming the venue into a modern social hub.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-07-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-14-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-12-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-10-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-13-scaled.webp"
    ]
  },
  {
    id: 2,
    title: "Longbeach RSL",
    category: "RSL & Community",
    location: "Chelsea, VIC",
    year: "2024",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-02-scaled.webp",
    size: "col-span-1 row-span-1",
    description: "Contemporary renovation focusing on member comfort and operational flow.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-16-Victors-MacBook-Pro-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-12-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-14-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-18-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-09-scaled.webp"
    ]
  },
  {
    id: 3,
    title: "Gympie RSL",
    category: "RSL & Community",
    location: "Gympie, QLD",
    year: "2022",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-01-1-scaled.webp",
    size: "col-span-1 row-span-1",
    description: "Award-winning renovation blending heritage with modern hospitality.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-05-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-12-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-10-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-07-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-09-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-08-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-16-scaled.webp"
    ]
  },
  {
    id: 4,
    title: "Bribie RSL",
    category: "RSL & Community",
    location: "Bongaree, QLD",
    year: "2023",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-09-scaled.webp",
    size: "col-span-1 md:col-span-2 row-span-1",
    description: "Extensive refurbishment of gaming, dining, and outdoor areas.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-16-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-10-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-11-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-23-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-06-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-001-scaled.webp"
    ]
  },
  {
    id: 5,
    title: "Club Mulwala",
    category: "Hospitality",
    location: "Mulwala, NSW",
    year: "2021",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-01-scaled.webp",
    size: "col-span-1 row-span-1",
    description: "Strategic master plan and construction for this Murray River icon.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-03-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-05-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-18-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-17-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-13-scaled.webp"
    ]
  },
  {
    id: 6,
    title: "Brothers Leagues Club Cairns",
    category: "Hospitality",
    location: "Manunda, QLD",
    year: "2022",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Brothers_Leagues_Club_Cairns-01.webp",
    size: "col-span-1 row-span-1",
    description: "Tropical-inspired renovation maximizing natural light and open spaces.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Brothers_Leagues_Club_Cairns-02.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Brothers_Leagues_Club_Cairns-03.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Brothers_Leagues_Club_Cairns-04.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Brothers_Leagues_Club_Cairns-05.webp"
    ]
  },
  {
    id: 7,
    title: "Caloundra RSL",
    category: "RSL & Community",
    location: "Caloundra, QLD",
    year: "2023",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Caloundra_RSL-01.webp",
    size: "col-span-1 row-span-1",
    description: "Modernization of the Sunshine Coast's premier entertainment venue.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Caloundra_RSL-02.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Caloundra_RSL-03.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Caloundra_RSL-04.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Caloundra_RSL-05.webp"
    ]
  },
  {
    id: 8,
    title: "Cheltenham Moorabbin RSL",
    category: "RSL & Community",
    location: "Cheltenham, VIC",
    year: "2024",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Cheltanham_Moorabin_RSL-01.webp",
    size: "col-span-1 row-span-1",
    description: "Boutique renovation focused on creating intimate dining spaces.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Cheltanham_Moorabin_RSL-02.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Cheltanham_Moorabin_RSL-03.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Cheltanham_Moorabin_RSL-04.webp"
    ]
  },
  {
    id: 9,
    title: "Fuller Sports Club",
    category: "Sporting Club",
    location: "Edmonton, QLD",
    year: "2021",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Fuller_Sports_Club-01-1.webp",
    size: "col-span-1 row-span-1",
    description: "Dynamic sports bar and bistro upgrade.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Fuller_Sports_Club-02-1.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Fuller_Sports_Club-03-1.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Fuller_Sports_Club-04-1.webp"
    ]
  },
  {
    id: 10,
    title: "SSA Albury",
    category: "Sporting Club",
    location: "Albury, NSW",
    year: "2022",
    imageUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_SSA_Social_Club-01-1-scaled.webp",
    size: "col-span-1 row-span-1",
    description: "Comprehensive refurbishment of member facilities.",
    gallery: [
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_SSA_Social_Club-03-1-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_SSA_Social_Club-04-1-scaled.webp",
      "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_SSA_Social_Club-02-1-scaled.webp"
    ]
  }
];

// 4. STAKES SECTION IMAGES (Collage)
export const stakesImages = [
  "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/TheStakeAreHigh.webp"
];

// 5. PARTNERS
export const partners = [
  { name: "Club Southside", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Club-Southside.png" },
  { name: "Sunbury", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/club-sunbury.png" },
  { name: "Darebin RSL", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Darebin-RSL.png" },
  { name: "Diggers Services Club", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Diggers-Services.png" },
  { name: "Fuller Sports", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/FULLER-SPORTS-scaled.png" },
  { name: "Geelong RSL", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Geelong-RSL.png" },
  { name: "Gympie RSL", logoUrl: "https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Gympie-RSL.png" }
];

// 6. TESTIMONIALS
export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Thoughtfully created with every detail at every turn to make every experience welcoming and exceptional.",
    author: "John McCallum OAM",
    role: "Group Executive Manager",
    location: "Brothers Leagues Club"
  },
  {
    id: 2,
    quote: "The renovation has changed the way we do everything... it has redefined club life for our Members.",
    author: "Martin Muller",
    role: "Group Manager",
    location: "Gympie RSL Sub Branch"
  },
  {
    id: 3,
    quote: "Rubicon didn't just build a venue; they built a sustainable business model for our future.",
    author: "Sarah Jenkins",
    role: "CEO",
    location: "Coastal Community Club"
  },
  {
    id: 4,
    quote: "Their ability to work in a live environment without disrupting our members was impressive.",
    author: "Michael Ross",
    role: "Operations Director",
    location: "The Grand View"
  },
  {
    id: 5,
    quote: "The strategic master plan provided by Rubicon allowed us to secure funding and board approval in record time.",
    author: "David O'Connor",
    role: "General Manager",
    location: "Southport Sharks"
  },
  {
    id: 6,
    quote: "Exceptional attention to detail. The transition from the old layout to the new precinct was seamless.",
    author: "Elena Rossi",
    role: "Operations Manager",
    location: "Veneto Club"
  }
];
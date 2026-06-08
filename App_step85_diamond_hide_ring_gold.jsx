import { useEffect, useRef, useState } from "react"
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom"

const DEFAULT_LOGO = "/logo.png.png"

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80"

const categories = ["Engagement Rings", "Rings", "Earrings", "Bracelets", "Necklaces", "Diamonds", "Gifts"]
const headerCategories = ["Rings", "Earrings", "Bracelets", "Necklaces", "Diamonds", "Gifts"]

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function titleFromSlug(slug) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function getCategoryProductCategories(category) {
  if (category === "Rings") {
    return ["Rings", "Engagement Rings", "Lab-Grown Diamond Rings", "Moissanite Rings"]
  }

  return [category]
}

const categoryMegaMenus = {
  "Engagement Rings": [
    { title: "Design Your Own Ring", links: ["Start With A Setting", "Start With A Diamond", "Start With A Gemstone", "Ready To Ship Engagement Rings"] },
    { title: "Shop By Style", links: ["Solitaire", "Halo", "Vintage", "Sidestone", "Three-Stone", "Men's Engagement"] },
    { title: "Shop By Shape", links: ["Round", "Oval", "Pear", "Emerald", "Cushion", "Marquise", "Princess", "Radiant"] },
    { title: "Education", links: ["Engagement Ring Guide", "Find Your Ring Size", "Lab Diamond Guide"] },
  ],
  "Rings": [
    { title: "Engagement Rings", links: ["Engagement Rings", "Lab-Grown Diamond Engagement Rings", "Moissanite Engagement Rings", "Ready To Ship Engagement Rings"] },
    { title: "Wedding Rings", links: ["Women's Wedding Rings", "Men's Wedding Bands", "Eternity Rings", "Anniversary Rings"] },
    { title: "Shop All Rings", links: ["Best Selling Rings", "Diamond Rings", "Moissanite Rings", "Gemstone Rings", "Stackable Rings", "Fashion Rings"] },
    { title: "Metal Options", links: ["9K Gold Rings", "14K Gold Rings", "18K Gold Rings", "Yellow Gold", "White Gold", "Rose Gold"] },
  ],
  "Earrings": [
    { title: "Shop All Earrings", links: ["Best Selling Earrings", "Diamond Earrings", "Moissanite Earrings", "Hoop Earrings", "Drop Earrings", "Stud Earrings"] },
    { title: "Diamond Essentials", links: ["Diamond Stud Earrings", "Diamond Hoop Earrings", "Halo Earrings", "Pearl Earrings"] },
    { title: "Design Your Own Earrings", links: ["Start With A Setting", "Start With Diamonds", "Custom Earrings"] },
    { title: "Education", links: ["Earring Guide", "Gift Guide", "Custom Order Help"] },
  ],
  "Bracelets": [
    { title: "Shop All Bracelets", links: ["Best Selling Bracelets", "Diamond Bracelets", "Moissanite Bracelets", "Tennis Bracelets", "Bangle Bracelets", "Cuff Bracelets"] },
    { title: "Diamond Essentials", links: ["Tennis Bracelets", "Mini Tennis Bracelets", "Station Bracelets", "Personalized Bracelets"] },
    { title: "Metal Options", links: ["9K Gold Bracelets", "14K Gold Bracelets", "18K Gold Bracelets", "White Gold", "Rose Gold"] },
    { title: "Education", links: ["Bracelet Size Guide", "Care Guide", "Bulk Inquiry"] },
  ],
  "Necklaces": [
    { title: "Shop All Necklaces", links: ["Best Selling Necklaces", "Diamond Necklaces", "Moissanite Necklaces", "Pendant Necklaces", "Chain Necklaces", "Initial Necklaces"] },
    { title: "Diamond Essentials", links: ["Diamond Pendants", "Tennis Necklaces", "Solitaire Pendants", "Halo Pendants"] },
    { title: "Design Your Own Necklace", links: ["Start With A Diamond", "Start With A Setting", "Custom Pendant Quote"] },
    { title: "Education", links: ["Necklace Guide", "Chain Length Guide", "Gift Guide"] },
  ],
  "Diamonds": [
    { title: "Shop Diamonds By Shape", links: ["Round", "Oval", "Princess", "Radiant", "Cushion", "Emerald", "Pear", "Marquise"] },
    { title: "Lab Diamond Essentials", links: ["Lab-Grown Diamonds", "Moissanite Stones", "Colored Stones", "Certified Diamonds"] },
    { title: "Design Your Own", links: ["Start With A Diamond", "Choose A Setting", "Request Stone Quote"] },
    { title: "Education", links: ["Diamond Guide", "4Cs Guide", "IGI Certificate Guide"] },
  ],
  "Gifts": [
    { title: "Shop Curated Gifts", links: ["Gift Guide", "Gifts For Her", "Gifts For Him", "Anniversary Gifts", "Wedding Gifts", "Birthday Gifts"] },
    { title: "Collections", links: ["Best Sellers", "Personalized Jewelry", "Minimal Jewelry", "Luxury Gifts", "Ready To Ship"] },
    { title: "Diamond Essentials", links: ["Diamond Rings", "Diamond Earrings", "Diamond Bracelets", "Diamond Necklaces"] },
    { title: "Sale", links: ["Today's Deals", "Custom Gift Quote", "Bulk Gift Inquiry"] },
  ],
}

const homeCollections = [
  {
    title: "Engagement Rings",
    subtitle: "Build your perfect proposal ring",
    filterCategory: "Engagement Rings",
    image: DEFAULT_IMAGE,
  },
  {
    title: "Lab-Grown Diamond Rings",
    subtitle: "Certified brilliance for modern luxury",
    filterCategory: "Lab-Grown Diamond Rings",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Moissanite Rings",
    subtitle: "High sparkle with exceptional value",
    filterCategory: "Moissanite Rings",
    image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Earrings",
    subtitle: "Everyday shine and gift-ready pairs",
    filterCategory: "Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Bracelets",
    subtitle: "Tennis bracelets and custom designs",
    filterCategory: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Necklaces",
    subtitle: "Pendants, chains and fine necklaces",
    filterCategory: "Necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Diamonds",
    subtitle: "Lab diamonds and moissanite stones",
    filterCategory: "Diamonds",
    image: "https://images.unsplash.com/photo-1615655114865-4cc7bda7fd0d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Gifts",
    subtitle: "Luxury jewellery for every occasion",
    filterCategory: "Gifts",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
  },
]

const houseOfArthCards = [
  {
    title: "Origin of the ARTH",
    eyebrow: "Our Beginning",
    description:
      "A fine jewellery house built on Indian craftsmanship, modern design thinking, and lab-grown diamond expertise.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=90",
  },
  {
    title: "Our Duties to Our Clients",
    eyebrow: "Client Promise",
    description:
      "Clear guidance, careful customization, quality checks, and honest communication from design to delivery.",
    image:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1000&q=90",
  },
  {
    title: "Our Trusted Certificate Partners",
    eyebrow: "Certification",
    description:
      "Certified lab-grown diamonds, trusted documentation, and transparent stone details for every premium order.",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=90",
  },
  {
    title: "The Best Chosen Diamonds",
    eyebrow: "Selection",
    description:
      "Carefully selected lab-grown diamonds and moissanite for brilliance, value, durability, and luxury finishing.",
    image:
      "https://images.unsplash.com/photo-1615655114865-4cc7bda7fd0d?auto=format&fit=crop&w=1000&q=90",
  },
]

const reviewCards = [
  {
    name: "Sophia M.",
    location: "USA",
    rating: "★★★★★",
    title: "Beautiful craftsmanship",
    review:
      "The ring looked elegant, finished beautifully, and the team guided me clearly through customization.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Emma R.",
    location: "United Kingdom",
    rating: "★★★★★",
    title: "Very smooth experience",
    review:
      "The communication was professional, the packaging felt premium, and the jewellery looked exactly as promised.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Aisha K.",
    location: "UAE",
    rating: "★★★★★",
    title: "Premium and trustworthy",
    review:
      "Loved the sparkle and finishing. The certificate details and updates made the order feel very trustworthy.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Olivia T.",
    location: "Australia",
    rating: "★★★★★",
    title: "Perfect gift-ready jewellery",
    review:
      "The piece arrived beautifully packed and looked luxurious. A perfect gift experience from start to finish.",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=90",
  },
]

const adminCategories = ["Engagement Rings", "Lab-Grown Diamond Rings", "Moissanite Rings", "Rings", "Earrings", "Bracelets", "Necklaces", "Diamonds", "Gifts", "Custom Jewellery"]
const shapes = ["Round", "Oval", "Pear", "Emerald", "Cushion", "Marquise", "Princess", "Radiant"]
const metalOptions = ["9K Gold", "14K Gold", "18K Gold"]
const goldColors = ["Yellow Gold", "White Gold", "Rose Gold"]

const jewelleryStyleOptions = {
  ring: [
    "All",
    "Band",
    "Diamond",
    "Classic",
    "Eternity",
    "Anniversary",
    "Fashion",
    "Insert",
    "Halo",
    "Hidden Halo",
    "Cocktail",
    "Solitaire",
    "Signet",
    "Side Stone",
    "Letters",
    "Infinity",
    "Oval",
    "Alternative",
    "Composite",
    "Vintage",
    "Six Prong",
    "Four Prong",
    "Three Stone",
    "Pavé",
    "Unique",
    "Designer",
    "Petite",
    "Milgrain",
    "Channel Set",
    "Bezel",
    "Dainty",
    "Tension",
    "East-West",
    "Simple",
    "Comfort Fit",
    "Men's Engagement",
  ],
  earring: [
    "All",
    "Stud",
    "Hoop",
    "Solitaire",
    "Dainty",
    "Fashion",
    "Drop/Dangle",
    "Plain Metal",
    "Statement",
    "Floral",
    "Zodiac",
    "Mismatched",
    "Composite",
    "Petite",
    "Knot",
    "Bar",
    "Jacket",
    "Religious",
    "Threader",
    "Cross",
    "Paperclip",
  ],
  bracelet: [
    "All",
    "Tennis",
    "Classic",
    "Chain",
    "Bezel",
    "Plain Metal",
    "Dainty",
    "Stackable",
    "Strand",
    "Paperclip",
    "Station",
    "Petite",
    "Cuff",
    "Floral",
    "Rope",
    "Modern",
    "Bead",
    "Mixed Metal",
    "Infinity",
    "Knot",
  ],
  necklace: [
    "All",
    "Pendant",
    "Fashion",
    "Letters",
    "Solitaire",
    "Bezel",
    "Dainty",
    "Rope",
    "Heart",
    "Bar",
    "Medallion",
    "Religious",
    "Cross",
    "Composite",
    "Zodiac",
    "Wrap",
    "Asymmetrical",
    "Mixed Metal",
    "Floral",
    "Bead",
    "Three Stone",
  ],
}

const allJewelleryStyleOptions = [
  "All",
  ...Array.from(new Set(Object.values(jewelleryStyleOptions).flat().filter((item) => item !== "All"))),
]

function styleToArray(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter((item) => item && item !== "All")
  }
  if (!value) return []
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item && item !== "All")
}

function formatStyles(value) {
  const styles = styleToArray(value)
  return styles.length ? styles.join(", ") : "Not selected"
}

function getJewelleryStyleKey(product) {
  const productType = String(product?.productType || "").toLowerCase().trim()
  const category = String(product?.category || "").toLowerCase().trim()

  if (productType === "diamond" || category === "diamonds") return "none"
  if (productType === "gift" || category === "gifts") return "none"
  if (productType.includes("earring") || category.includes("earring")) return "earring"
  if (productType.includes("bracelet") || category.includes("bracelet")) return "bracelet"
  if (productType.includes("necklace") || productType.includes("pendant") || category.includes("necklace") || category.includes("pendant")) return "necklace"
  return "ring"
}

function shouldShowJewelleryStyle(product) {
  return getJewelleryStyleKey(product) !== "none"
}

function getJewelleryStyleLabel(product) {
  const key = getJewelleryStyleKey(product)
  if (key === "none") return "Jewellery Style"
  if (key === "earring") return "Earring Style"
  if (key === "bracelet") return "Bracelet Style"
  if (key === "necklace") return "Necklace Style"
  return "Ring Style"
}

function getJewelleryStyleOptions(product) {
  const key = getJewelleryStyleKey(product)
  if (key === "none") return []
  return (jewelleryStyleOptions[key] || jewelleryStyleOptions.ring).filter((item) => item !== "All")
}
const countries = ["USA", "United Kingdom", "Germany", "France", "Australia", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Other"]
const paymentMethods = ["Bank Transfer", "PayPal", "Stripe / Card", "Razorpay", "Manual Quote / Pay Later"]
const paymentStatuses = ["Pending", "Paid", "Failed", "Refunded"]
const orderStatuses = ["Request Received", "Payment Pending", "CAD Review", "In Production", "Quality Check", "Ready to Ship", "Dispatched", "Delivered"]
const currencies = [
  { code: "USD", label: "USD $", symbol: "$", rate: 1 },
  { code: "EUR", label: "EUR €", symbol: "€", rate: 0.92 },
  { code: "GBP", label: "GBP £", symbol: "£", rate: 0.79 },
  { code: "AUD", label: "AUD A$", symbol: "A$", rate: 1.52 },
  { code: "AED", label: "AED د.إ", symbol: "AED", rate: 3.67 },
]

const defaultBrandContent = {
  brandName: "ARTH GEMS&JEWELLERY",
  tagline: "LAB DIAMOND & MOISSANITE",
  announcement: "NEW SEASON FINE JEWELRY EVENT • CUSTOM LAB DIAMOND & MOISSANITE",
  consultationButton: "BOOK CONSULTATION",
  heroEyebrow: "CRAFTED IN INDIA FOR THE WORLD",
  heroTitle: "GROWN DIAMOND & MOISSANITE JEWELLERY",
  heroDescription:
    "Create your perfect engagement ring, fine jewellery, or custom design in sterling silver, 9K, 14K, and 18K gold. Made for USA, Europe, Australia, and Middle East customers.",
  primaryButton: "BUILD YOUR RING",
  secondaryButton: "SHOP JEWELLERY",
  heroButtonColor: "#071032",
  heroImage: DEFAULT_IMAGE,
  heroHeight: "560",
  heroOverlayOpacity: "90",
  footerText: "Premium Lab-Grown Diamond & Moissanite Jewellery",
  buildRingBannerImage: "/build-ring-banner.png",
  homeBanners: [
    {
      id: "build-ring",
      eyebrow: "Luxury Custom Ring Builder",
      title: "Build Your Own Dream Ring",
      description:
        "Choose your diamond, setting, metal and gold color to create a ring made only for you.",
      buttonText: "Create Ring",
      image: "/build-ring-banner.png",
      action: "ringBuilder",
      buttonColor: "#b88a55",
      imageVisibility: "100",
      tone: "dark",
    },
    {
      id: "find-diamond",
      eyebrow: "Diamond Finder",
      title: "Find Your Right Diamond",
      description:
        "Explore lab-grown diamond and moissanite options by shape, carat, style and budget.",
      buttonText: "Find Diamond",
      image:
        "https://images.unsplash.com/photo-1615655114865-4cc7bda7fd0d?auto=format&fit=crop&w=1400&q=90",
      action: "diamondSearch",
      buttonColor: "#071032",
      imageVisibility: "92",
      tone: "cream",
    },
    {
      id: "diamond-essentials",
      eyebrow: "Diamond Essentials",
      title: "Learn Before You Choose",
      description:
        "Understand diamond shapes, carat, color, clarity, certification and metal options before creating your jewellery.",
      buttonText: "Explore Essentials",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=90",
      action: "essentialsSearch",
      buttonColor: "#071032",
      imageVisibility: "100",
      tone: "navy",
    },
    {
      id: "special-ones",
      eyebrow: "For Your Special Ones",
      title: "Gifts Made to Remember",
      description:
        "Discover meaningful lab-grown diamond and moissanite jewellery for birthdays, anniversaries and weddings.",
      buttonText: "Gift Guide",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=90",
      action: "giftSearch",
      buttonColor: "#071032",
      imageVisibility: "92",
      tone: "gift",
    },
  ],
  categoryBanners: {
    "engagement-rings": {
      eyebrow: "Engagement Rings",
      title: "Engagement Rings",
      description:
        "Explore engagement rings crafted with lab-grown diamonds, moissanite, and custom gold options for your forever moment.",
      buttonText: "Shop Engagement Rings",
      buttonColor: "#071032",
      image: DEFAULT_IMAGE,
      imageVisibility: "92",
    },
    rings: {
      eyebrow: "Fine Rings",
      title: "Rings",
      description:
        "Discover wedding bands, fashion rings, stackable rings, and custom fine jewellery rings in 9K, 14K, and 18K gold.",
      buttonText: "Shop Rings",
      buttonColor: "#071032",
      image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=1400&q=90",
      imageVisibility: "92",
    },
    earrings: {
      eyebrow: "Diamond Earrings",
      title: "Earrings",
      description:
        "Shop studs, hoops, drops, and custom earrings with premium lab-grown diamonds and moissanite brilliance.",
      buttonText: "Shop Earrings",
      buttonColor: "#071032",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=90",
      imageVisibility: "92",
    },
    bracelets: {
      eyebrow: "Luxury Bracelets",
      title: "Bracelets",
      description:
        "Explore tennis bracelets, bangles, cuffs, and personalized bracelet designs for everyday luxury and gifting.",
      buttonText: "Shop Bracelets",
      buttonColor: "#071032",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1400&q=90",
      imageVisibility: "92",
    },
    necklaces: {
      eyebrow: "Fine Necklaces",
      title: "Necklaces",
      description:
        "Discover pendants, chains, solitaire necklaces, and custom necklace designs with luxury finishing.",
      buttonText: "Shop Necklaces",
      buttonColor: "#071032",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=90",
      imageVisibility: "92",
    },
    diamonds: {
      eyebrow: "Diamond Finder",
      title: "Diamonds",
      description:
        "Find the right lab-grown diamond or moissanite by shape, size, brilliance, certification, and budget.",
      buttonText: "Find Diamonds",
      buttonColor: "#071032",
      image: "https://images.unsplash.com/photo-1615655114865-4cc7bda7fd0d?auto=format&fit=crop&w=1400&q=90",
      imageVisibility: "92",
    },
    gifts: {
      eyebrow: "Luxury Gifts",
      title: "Gifts",
      description:
        "Choose meaningful jewellery gifts for birthdays, anniversaries, weddings, and special celebrations.",
      buttonText: "Gift Guide",
      buttonColor: "#071032",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=90",
      imageVisibility: "92",
    },
  },
}

const starterProducts = [
  {
    id: 1,
    title: "Oval Lab-Grown Diamond Hidden Halo Ring",
    category: "Engagement Rings",
    stone: "Lab-Grown Diamond",
    shape: "Oval",
    productStyle: "Hidden Halo",
    carat: "1.00 CT",
    goldColor: "Rose Gold",
    status: "Active",
    description: "Premium oval lab-grown diamond hidden halo ring crafted for engagement, wedding and luxury gifting.",
    metalPrices: { "9K Gold": 1290, "14K Gold": 1580, "18K Gold": 1890 },
    image: DEFAULT_IMAGE,
    images: [DEFAULT_IMAGE],
    videoUrl: "",
  },
  {
    id: 2,
    title: "Round Moissanite Solitaire Ring",
    category: "Moissanite Rings",
    stone: "Moissanite",
    shape: "Round",
    productStyle: ["Solitaire"],
    carat: "2 CT Look",
    goldColor: "White Gold",
    status: "Active",
    description: "Classic round moissanite solitaire ring with premium brilliance and everyday elegance.",
    metalPrices: { "9K Gold": 390, "14K Gold": 520, "18K Gold": 680 },
    image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=80",
    images: ["https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=80"],
    videoUrl: "",
  },
]

const defaultShippingRates = [
  { id: 1, country: "USA", chargeUsd: 45, deliveryTime: "7-12 business days", status: "Active" },
  { id: 2, country: "United Kingdom", chargeUsd: 45, deliveryTime: "7-12 business days", status: "Active" },
  { id: 3, country: "Germany", chargeUsd: 50, deliveryTime: "8-14 business days", status: "Active" },
  { id: 4, country: "Australia", chargeUsd: 55, deliveryTime: "8-14 business days", status: "Active" },
  { id: 5, country: "UAE", chargeUsd: 30, deliveryTime: "5-8 business days", status: "Active" },
  { id: 6, country: "Other", chargeUsd: 65, deliveryTime: "10-18 business days", status: "Active" },
]

const labCaratPrices = { "0.50 CT": 450, "1.00 CT": 850, "1.50 CT": 1250, "2.00 CT": 1800, "3.00 CT": 3100 }
const moissanitePrices = { "1 CT Look": 130, "2 CT Look": 230, "3 CT Look": 350 }
const settingPrices = { Solitaire: 260, Halo: 430, "Hidden Halo": 520, "Three Stone": 610, Pave: 480, Vintage: 560, Bezel: 390 }
const builderMetalPrices = { "9K Gold": 260, "14K Gold": 520, "18K Gold": 740 }

function getSavedData(key, fallbackValue) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallbackValue
  } catch {
    return fallbackValue
  }
}

function priceToNumber(price) {
  return Number(String(price || "").replace(/[^0-9.]/g, "")) || 0
}

function getProductMetalPrice(product, metal) {
  return Number(product?.metalPrices?.[metal]) || 0
}

function getFromPrice(product) {
  const prices = metalOptions.map((metal) => getProductMetalPrice(product, metal)).filter(Boolean)
  return prices.length ? Math.min(...prices) : 0
}

function normalizeProduct(product) {
  const images = Array.isArray(product.images) && product.images.length ? product.images : [product.image || DEFAULT_IMAGE]
  const baseProduct = {
    category: "Engagement Rings",
    stone: "Lab-Grown Diamond",
    shape: "Oval",
    productStyle: ["Solitaire"],
    carat: "1.00 CT",
    goldColor: "Rose Gold",
    description: "",
    status: "Active",
    metalPrices: {
      "9K Gold": priceToNumber(product.price) || 0,
      "14K Gold": priceToNumber(product.price) || 0,
      "18K Gold": priceToNumber(product.price) || 0,
      ...(product.metalPrices || {}),
    },
    ...product,
    image: images[0] || DEFAULT_IMAGE,
    images,
    videoUrl: product.videoUrl || "",
  }

  return {
    ...baseProduct,
    productStyle: shouldShowJewelleryStyle(baseProduct) ? styleToArray(baseProduct.productStyle) : [],
  }
}

function normalizeProducts(products) {
  return products.map(normalizeProduct)
}

function SelectBox({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-neutral-700">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-600">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

function CheckboxMultiSelect({ label, values, onChange, options }) {
  const selectedValues = styleToArray(values)

  function toggleOption(option) {
    if (selectedValues.includes(option)) {
      onChange(selectedValues.filter((item) => item !== option))
    } else {
      onChange([...selectedValues, option])
    }
  }

  return (
    <div className="block md:col-span-2">
      <span className="mb-2 block text-sm font-semibold text-neutral-700">{label}</span>
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="grid max-h-72 gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
          {options.map((option) => (
            <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-100 px-3 py-2 text-sm hover:border-amber-300 hover:bg-amber-50">
              <input
                type="checkbox"
                checked={selectedValues.includes(option)}
                onChange={() => toggleOption(option)}
                className="h-4 w-4 accent-[#071032]"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs text-neutral-500">
          Selected: {selectedValues.length ? selectedValues.join(", ") : "No style selected"}
        </p>
      </div>
    </div>
  )
}

function TextInput({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-neutral-700">{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-600" />
    </label>
  )
}

function TextArea({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-neutral-700">{label}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows} className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-600" />
    </label>
  )
}

function compressImage(file, maxWidth = 1100, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement("canvas")
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL("image/jpeg", quality))
      }
      img.onerror = reject
      img.src = reader.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function ImageUpload({ label, value, onChange }) {
  const [processing, setProcessing] = useState(false)
  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("image/")) return alert("Please select image file only.")
    setProcessing(true)
    try {
      const compressed = await compressImage(file)
      onChange(compressed)
    } catch {
      alert("Could not process image.")
    } finally {
      setProcessing(false)
    }
  }
  return (
    <div>
      <span className="mb-2 block text-sm font-semibold text-neutral-700">{label}</span>
      {value && <img src={value} alt={label} className="mb-3 h-40 w-full rounded-2xl border border-neutral-200 object-cover" />}
      <input type="file" accept="image/*" onChange={handleFileChange} className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm" />
      <p className="mt-2 text-xs text-neutral-500">{processing ? "Compressing image..." : "Select image from computer."}</p>
    </div>
  )
}

function VideoUpload({ label, value, onChange }) {
  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("video/")) return alert("Please select video file only.")
    const url = URL.createObjectURL(file)
    onChange(url, file.name)
  }
  return (
    <div>
      <span className="mb-2 block text-sm font-semibold text-neutral-700">{label}</span>
      {value?.videoUrl && <video src={value.videoUrl} className="mb-3 h-40 w-full rounded-2xl border border-neutral-200 object-cover" muted playsInline />}
      <input type="file" accept="video/*" onChange={handleFileChange} className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm" />
      <p className="mt-2 text-xs text-neutral-500">Video preview is session-only. Permanent video needs backend/cloud upload.</p>
    </div>
  )
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-2xl bg-neutral-50 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</p>
      <p className="mt-1 font-bold">{value}</p>
    </div>
  )
}

function PlayTriangle({ size = "large" }) {
  const cfg = size === "small" ? { top: 10, bottom: 10, left: 16 } : { top: 18, bottom: 18, left: 28 }
  return <div className="drop-shadow-lg" style={{ width: 0, height: 0, borderTop: `${cfg.top}px solid transparent`, borderBottom: `${cfg.bottom}px solid transparent`, borderLeft: `${cfg.left}px solid black` }} />
}

function ProductMediaViewer({ product }) {
  const productImages = Array.isArray(product.images) && product.images.length ? product.images : [DEFAULT_IMAGE]
  const videoUrl = product.videoUrl || ""
  const mediaItems = [
    ...productImages.map((src, index) => ({ type: "image", src, label: `Image ${index + 1}` })),
    ...(videoUrl ? [{ type: "video", src: videoUrl, label: "Video" }] : []),
  ]

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [autoPlayVideo, setAutoPlayVideo] = useState(false)
  const videoRef = useRef(null)
  const selected = mediaItems[selectedIndex] || mediaItems[0]

  useEffect(() => {
    setIsVideoPlaying(false)
    if (!videoRef.current) return
    videoRef.current.pause()
    videoRef.current.currentTime = 0
    if (selected?.type === "video" && autoPlayVideo) {
      setTimeout(() => videoRef.current?.play().catch(() => setIsVideoPlaying(false)), 60)
    }
  }, [selectedIndex, autoPlayVideo, selected?.type])

  function handleMediaSelect(index) {
    const item = mediaItems[index]
    setSelectedIndex(index)
    setIsVideoPlaying(false)
    setAutoPlayVideo(item?.type === "video")
  }

  function handleMainVideoClick() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play()
    else video.pause()
  }

  return (
    <div>
      <div className="overflow-hidden rounded-[1.5rem] bg-neutral-100">
        {selected?.type === "video" ? (
          <button type="button" onClick={handleMainVideoClick} className="relative h-[420px] w-full overflow-hidden bg-neutral-100">
            <video ref={videoRef} src={selected.src} className="h-full w-full object-cover" muted loop playsInline preload="metadata" onPlay={() => setIsVideoPlaying(true)} onPause={() => setIsVideoPlaying(false)} onEnded={() => setIsVideoPlaying(false)} />
            {!isVideoPlaying && <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><PlayTriangle /></div>}
          </button>
        ) : (
          <img src={selected?.src || DEFAULT_IMAGE} alt={product.title} className="h-[420px] w-full object-cover" />
        )}
      </div>

      <div className="mt-4 grid grid-cols-5 gap-3">
        {mediaItems.map((item, index) => (
          <button key={`${item.type}-${index}`} onClick={() => handleMediaSelect(index)} className={`overflow-hidden rounded-2xl border bg-white ${selectedIndex === index ? "border-amber-600" : "border-neutral-200"}`}>
            {item.type === "video" ? (
              <div className="relative h-20 w-full overflow-hidden bg-neutral-100">
                <video src={item.src} className="h-full w-full object-cover" muted playsInline preload="metadata" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><PlayTriangle size="small" /></div>
              </div>
            ) : (
              <img src={item.src} alt={item.label} className="h-20 w-full object-cover" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

function ProductDetailModal({ product, onClose, onAddToCart, onRequestQuote, formatMoney }) {
  const [selectedMetal, setSelectedMetal] = useState("9K Gold")
  const [selectedGoldColor, setSelectedGoldColor] = useState(product.goldColor || "Rose Gold")
  const selectedPrice = getProductMetalPrice(product, selectedMetal)

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Product Page</p>
            <h2 className="mt-2 text-3xl font-bold uppercase">{product.title}</h2>
          </div>
          <button onClick={onClose} className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white">Close</button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          <ProductMediaViewer product={product} />
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-neutral-950 px-4 py-2 text-xs font-bold text-white">{product.category}</span>
              <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-800">{product.stone}</span>
              <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">{product.status}</span>
            </div>
            <p className="text-4xl font-bold">{formatMoney(selectedPrice)}</p>
            <p className="mt-5 text-base leading-8 text-neutral-600">{product.description}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <SelectBox label="Select Metal" value={selectedMetal} onChange={setSelectedMetal} options={metalOptions} />
              <SelectBox label="Gold Color" value={selectedGoldColor} onChange={setSelectedGoldColor} options={goldColors} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <InfoBox label="Shape" value={product.shape} />
              <InfoBox label="Carat / Look" value={product.carat} />
              <InfoBox label="Style" value={formatStyles(product.productStyle)} />
              <InfoBox label="Selected Metal" value={selectedMetal} />
              <InfoBox label="Gold Color" value={selectedGoldColor} />
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button onClick={() => onAddToCart(product, { selectedMetal, selectedGoldColor, selectedPrice })} className="rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white">Add Product to Cart</button>
              <button onClick={() => onRequestQuote(product)} className="rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold text-neutral-950">Request Quote</button>
            </div>
            <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              Metal-wise prices are manually added from Admin/Backend. No automatic price formula is used.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


function LandingPageSection({ page, products, formatMoney, onBack, onOpenProduct, onPrimaryAction }) {
  if (!page) return null

  const search = (page.query || page.title || "").toLowerCase()
  const category = page.category || ""
  const categoryProductFilters = Array.isArray(page.productCategories)
    ? page.productCategories
    : category && category !== "All"
      ? [category]
      : []

  const relatedProducts = products.filter((product) => {
    const haystack = `${product.title || ""} ${product.category || ""} ${product.stone || ""} ${product.shape || ""} ${product.description || ""}`.toLowerCase()

    if (categoryProductFilters.length > 0) {
      return categoryProductFilters.includes(product.category)
    }

    return !search || haystack.includes(search) || search.split(" ").some((word) => word.length > 3 && haystack.includes(word))
  })

  const displayProducts = relatedProducts.slice(0, 12)
  const imageOpacity = Math.max(0, Math.min(100, Number(page.imageVisibility || 100))) / 100

  const productGrid = (
    <div className="mt-14">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">Curated Selection</p>
          <h2 className="mt-3 text-4xl font-bold text-[#071032]">{page.isCategoryBannerOnly ? `${page.title} Products` : "Related Jewellery"}</h2>
        </div>
        <button
          onClick={() => onPrimaryAction({ ...page, action: "search" })}
          className="w-fit rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-bold text-[#071032] hover:border-[#071032]"
        >
          Search More
        </button>
      </div>

      {displayProducts.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-neutral-300 p-10 text-center text-neutral-600">
          Products will appear here after you add them from Admin.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onOpenProduct(product)}
              className="group overflow-hidden rounded-[2rem] bg-white text-left shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="h-72 overflow-hidden bg-neutral-100">
                <img src={product.image || DEFAULT_IMAGE} alt={product.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700">{product.category}</p>
                <h3 className="mt-3 text-lg font-bold leading-7 text-[#071032]">{product.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{product.stone} · {product.shape} · {product.carat}</p>
                <p className="mt-4 text-xl font-bold text-[#071032]">From {formatMoney(getFromPrice(product))}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )

  if (page.isCategoryBannerOnly) {
    return (
      <section id="landing-page" className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-[2.25rem] bg-neutral-100 shadow-2xl ring-1 ring-neutral-200">
            <img
              src={page.image || DEFAULT_IMAGE}
              alt={page.title || "Category banner"}
              className="h-[430px] w-full object-cover max-md:h-[260px]"
              style={{ opacity: imageOpacity }}
            />
          </div>
          {productGrid}
        </div>
      </section>
    )
  }

  const featurePoints = page.points || [
    "Premium lab-grown diamond and moissanite jewellery",
    "Custom 9K, 14K and 18K gold options",
    "Made in India for USA, Europe, Australia and Middle East clients",
  ]

  return (
    <section id="landing-page" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative min-h-[460px] overflow-hidden rounded-[2.25rem] bg-[#071032] text-white shadow-2xl">
          <img
            src={page.image || DEFAULT_IMAGE}
            alt={page.title}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: imageOpacity }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071032]/90 via-[#071032]/55 to-black/20" />

          <div className="relative z-10 flex min-h-[460px] items-center p-8 md:p-12 lg:p-16">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-300">
                {page.eyebrow || "ARTH Landing Page"}
              </p>
              <h1 className="mt-5 font-serif text-4xl font-bold uppercase tracking-[0.12em] md:text-6xl">
                {page.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                {page.description || "Explore a dedicated ARTH Gems&Jewellery landing page with curated products, buying guidance, and luxury service details."}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {featurePoints.slice(0, 3).map((point) => (
                  <div key={point} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm leading-6 text-white/85 backdrop-blur">
                    {point}
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  onClick={() => onPrimaryAction(page)}
                  style={{ backgroundColor: page.buttonColor || "#d97706" }}
                  className="rounded-full px-8 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-white shadow-xl transition hover:opacity-90"
                >
                  {page.buttonText || "Explore Now"}
                </button>
                <button
                  onClick={onBack}
                  className="rounded-full border border-white/25 px-8 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#071032]"
                >
                  Back Home
                </button>
              </div>
            </div>
          </div>
        </div>
        {productGrid}
      </div>
    </section>
  )
}

function AppContent() {
  const [currencyCode, setCurrencyCode] = useState(() => getSavedData("luxvia_currency", "USD"))
  const selectedCurrency = currencies.find((c) => c.code === currencyCode) || currencies[0]
  const navigate = useNavigate()
  const location = useLocation()

  const [stoneType, setStoneType] = useState("Lab-Grown Diamond")
  const [shape, setShape] = useState("Oval")
  const [carat, setCarat] = useState("1.00 CT")
  const [setting, setSetting] = useState("Hidden Halo")
  const [metal, setMetal] = useState("14K Gold")
  const [goldColor, setGoldColor] = useState("Rose Gold")
  const [ringSize, setRingSize] = useState("US 7")

  const [cartItems, setCartItems] = useState(() => getSavedData("luxvia_cart", []))
  const [orders, setOrders] = useState(() => getSavedData("luxvia_orders", []))
  const [quoteRequests, setQuoteRequests] = useState(() => getSavedData("luxvia_quote_requests", []))
  const [productList, setProductList] = useState(() => normalizeProducts(getSavedData("luxvia_products", starterProducts)))
  const [brandContent, setBrandContent] = useState(() => ({ ...defaultBrandContent, ...getSavedData("luxvia_brand_content", {}) }))
  const [shippingRates, setShippingRates] = useState(() => getSavedData("luxvia_shipping_rates", defaultShippingRates))

  const [orderMessage, setOrderMessage] = useState("")
  const [productMessage, setProductMessage] = useState("")
  const [brandMessage, setBrandMessage] = useState("")
  const [shippingMessage, setShippingMessage] = useState("")
  const [quoteMessage, setQuoteMessage] = useState("")
  const [editingProductId, setEditingProductId] = useState(null)
  const [editingShippingId, setEditingShippingId] = useState(null)

  const [searchText, setSearchText] = useState("")
  const [filterCategory, setFilterCategory] = useState("All")
  const [filterStone, setFilterStone] = useState("All")
  const [productAdminSearch, setProductAdminSearch] = useState("")
  const [productAdminStatus, setProductAdminStatus] = useState("All")
  const [productAdminCategory, setProductAdminCategory] = useState("All")
  const [productAdminStone, setProductAdminStone] = useState("All")
  const [productAdminShape, setProductAdminShape] = useState("All")
  const [productAdminStyle, setProductAdminStyle] = useState("All")
  const [productAdminGoldColor, setProductAdminGoldColor] = useState("All")
  const [productAdminMetal, setProductAdminMetal] = useState("All")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [openCategory, setOpenCategory] = useState(null)
  const [suppressMegaMenu, setSuppressMegaMenu] = useState(false)
  const [quoteProduct, setQuoteProduct] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [showRingBuilderPage, setShowRingBuilderPage] = useState(false)
  const [landingPage, setLandingPage] = useState(null)
  const [selectedBannerEditor, setSelectedBannerEditor] = useState("hero")
  const [selectedCategoryBannerEditor, setSelectedCategoryBannerEditor] = useState("engagement-rings")
  const [activeAdminSection, setActiveAdminSection] = useState("")
  const [productSectionMode, setProductSectionMode] = useState("")
  const [addProductMode, setAddProductMode] = useState("")
  const [selectedAdminProductId, setSelectedAdminProductId] = useState(null)
  const [bulkProductsText, setBulkProductsText] = useState("")
  const collectionScrollerRef = useRef(null)
  const houseScrollerRef = useRef(null)

  function scrollCollections(direction) {
    const scroller = collectionScrollerRef.current
    if (!scroller) return

    const scrollAmount = Math.min(scroller.clientWidth * 0.85, 520)
    scroller.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    })
  }

  function scrollHouseStories(direction) {
    const scroller = houseScrollerRef.current
    if (!scroller) return

    const scrollAmount = Math.min(scroller.clientWidth * 0.85, 520)
    scroller.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    })
  }

  const emptyProduct = {
    title: "",
    sku: "",
    productType: "Ring",
    collection: "",
    category: "Engagement Rings",
    stone: "Lab-Grown Diamond",
    shape: "Oval",
    productStyle: ["Solitaire"],
    carat: "1.00 CT",
    ringSize: "US 7 Customizable",
    dimensions: "",
    diamondCount: "",
    certification: "IGI Certified",
    goldColor: "Rose Gold",
    status: "Active",
    tags: "",
    seoTitle: "",
    metaDescription: "",
    description: "",
    metalPrices: { "9K Gold": "", "14K Gold": "", "18K Gold": "" },
    image: DEFAULT_IMAGE,
    images: [DEFAULT_IMAGE],
    videoUrl: "",
    videoName: "",
  }
  const emptyShipping = { country: "USA", chargeUsd: "", deliveryTime: "7-12 business days", status: "Active" }

  const [newProduct, setNewProduct] = useState(emptyProduct)
  const [shippingForm, setShippingForm] = useState(emptyShipping)
  const [customer, setCustomer] = useState({ fullName: "", email: "", phone: "", country: "USA", address: "", notes: "", paymentMethod: "Manual Quote / Pay Later" })
  const [quoteForm, setQuoteForm] = useState({ fullName: "", email: "", phone: "", country: "USA", message: "" })

  useEffect(() => localStorage.setItem("luxvia_currency", JSON.stringify(currencyCode)), [currencyCode])
  useEffect(() => localStorage.setItem("luxvia_cart", JSON.stringify(cartItems)), [cartItems])
  useEffect(() => localStorage.setItem("luxvia_orders", JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem("luxvia_products", JSON.stringify(productList)), [productList])
  useEffect(() => localStorage.setItem("luxvia_quote_requests", JSON.stringify(quoteRequests)), [quoteRequests])
  useEffect(() => localStorage.setItem("luxvia_brand_content", JSON.stringify(brandContent)), [brandContent])
  useEffect(() => localStorage.setItem("luxvia_shipping_rates", JSON.stringify(shippingRates)), [shippingRates])

  const caratOptions = stoneType === "Lab-Grown Diamond" ? Object.keys(labCaratPrices) : Object.keys(moissanitePrices)
  const activeProducts = productList.filter((p) => p.status !== "Inactive")
  const filteredProducts = activeProducts.filter((p) => {
    const search = searchText.toLowerCase()
    const matchesSearch = p.title.toLowerCase().includes(search) || p.category.toLowerCase().includes(search) || p.stone.toLowerCase().includes(search) || p.shape.toLowerCase().includes(search)
    const matchesCategory = filterCategory === "All" || p.category === filterCategory
    const matchesStone = filterStone === "All" || p.stone === filterStone
    return matchesSearch && matchesCategory && matchesStone
  })

  const searchSuggestions = ["Tennis bracelet", "Engagement ring", "Moissanite ring", "Lab diamond ring", "Diamond earrings", "Pendant necklace"]
  const searchChips = ["Personalized Jewelry", "Cross Necklace", "Eternity Ring", "Pearl Jewelry", "Ready To Ship Engagement"]
  const searchPopupProducts = (searchText.trim() ? filteredProducts : activeProducts).slice(0, 4)

  const shippingRate = shippingRates.find((r) => r.country === customer.country && r.status === "Active")
  const shippingUsd = Number(shippingRate?.chargeUsd) || 0
  const deliveryTime = shippingRate?.deliveryTime || "Shipping will be confirmed by admin."
  const stonePrice = stoneType === "Lab-Grown Diamond" ? labCaratPrices[carat] || 0 : moissanitePrices[carat] || 0
  const builderPriceUsd = stonePrice + settingPrices[setting] + builderMetalPrices[metal] + 180 + 65
  const subtotalUsd = cartItems.reduce((total, item) => total + (Number(item.priceUsd) || 0), 0)
  const finalTotalUsd = subtotalUsd + shippingUsd
  const inactiveProducts = productList.length - activeProducts.length
  const productAdminFilteredProducts = productList.filter((product) => {
    const search = productAdminSearch.toLowerCase().trim()
    const priceForMetal = productAdminMetal === "All" ? null : getProductMetalPrice(product, productAdminMetal)

    const matchesSearch =
      !search ||
      String(product.title || "").toLowerCase().includes(search) ||
      String(product.sku || "").toLowerCase().includes(search) ||
      String(product.category || "").toLowerCase().includes(search) ||
      String(product.stone || "").toLowerCase().includes(search) ||
      String(product.shape || "").toLowerCase().includes(search) ||
      String(product.productStyle || "").toLowerCase().includes(search) ||
      String(product.collection || "").toLowerCase().includes(search)

    const matchesStatus = productAdminStatus === "All" || (product.status || "Active") === productAdminStatus
    const matchesCategory = productAdminCategory === "All" || product.category === productAdminCategory
    const matchesStone = productAdminStone === "All" || product.stone === productAdminStone
    const matchesShape = productAdminShape === "All" || product.shape === productAdminShape
    const matchesStyle = productAdminStyle === "All" || styleToArray(product.productStyle).includes(productAdminStyle)
    const matchesGoldColor = productAdminGoldColor === "All" || product.goldColor === productAdminGoldColor
    const matchesMetal = productAdminMetal === "All" || Number(priceForMetal) > 0

    return matchesSearch && matchesStatus && matchesCategory && matchesStone && matchesShape && matchesStyle && matchesGoldColor && matchesMetal
  })
  const selectedAdminProduct = productList.find((product) => product.id === selectedAdminProductId) || null
  const estimatedRevenue = orders.reduce((total, order) => total + (Number(order.finalTotalUsd) || 0), 0)

  const dashboardCards = [
    { title: "Total Products", value: productList.length, note: "All products" },
    { title: "Active Products", value: activeProducts.length, note: "Visible" },
    { title: "Inactive", value: inactiveProducts, note: "Hidden" },
    { title: "Cart Items", value: cartItems.length, note: "Current cart" },
    { title: "Orders", value: orders.length, note: "Order requests" },
    { title: "Quotes", value: quoteRequests.length, note: "Quote leads" },
    { title: "Shipping Zones", value: shippingRates.length, note: "Rates" },
    { title: "Revenue", value: formatMoney(estimatedRevenue), note: "Order total" },
  ]

  const managedHomeBanners =
    (Array.isArray(brandContent.homeBanners) && brandContent.homeBanners.length
      ? brandContent.homeBanners
      : defaultBrandContent.homeBanners
    ).map((banner, index) => ({
      ...banner,
      imageVisibility:
        banner.imageVisibility || defaultBrandContent.homeBanners[index]?.imageVisibility || "90",
    }))

  const selectedPromoBannerIndex = selectedBannerEditor === "hero" ? 0 : Number(selectedBannerEditor) || 0
  const selectedPromoBanner = managedHomeBanners[selectedPromoBannerIndex] || managedHomeBanners[0] || defaultBrandContent.homeBanners[0]

  const managedCategoryBanners = {
    ...(defaultBrandContent.categoryBanners || {}),
    ...(brandContent.categoryBanners || {}),
  }
  const selectedCategoryBanner =
    managedCategoryBanners[selectedCategoryBannerEditor] ||
    managedCategoryBanners["engagement-rings"] ||
    defaultBrandContent.categoryBanners["engagement-rings"]

  function getVisibilityPercent(value, fallback = 90) {
    const parsed = Number(value)
    if (!Number.isFinite(parsed)) return fallback
    return Math.max(0, Math.min(100, parsed))
  }

  function getBannerOverlayStyle(visibilityValue, isDark) {
    const visibility = getVisibilityPercent(visibilityValue, 90)
    const hiddenAmount = (100 - visibility) / 100
    const rgb = isDark ? "0,0,0" : "255,255,255"
    const startOpacity = isDark
      ? 0.1 + hiddenAmount * 0.78
      : 0.06 + hiddenAmount * 0.82
    const middleOpacity = isDark
      ? 0.04 + hiddenAmount * 0.55
      : 0.02 + hiddenAmount * 0.62
    const endOpacity = isDark
      ? hiddenAmount * 0.18
      : hiddenAmount * 0.25

    return {
      background: `linear-gradient(to right, rgba(${rgb}, ${startOpacity}), rgba(${rgb}, ${middleOpacity}), rgba(${rgb}, ${endOpacity}))`,
    }
  }

  function formatMoney(amountUsd) {
    const converted = (Number(amountUsd) || 0) * selectedCurrency.rate
    if (selectedCurrency.code === "AED") return `AED ${Math.round(converted).toLocaleString()}`
    if (selectedCurrency.code === "AUD") return `A$${Math.round(converted).toLocaleString()}`
    return `${selectedCurrency.symbol}${Math.round(converted).toLocaleString()}`
  }

  function clearProductFilters() { setSearchText(""); setFilterCategory("All"); setFilterStone("All") }

  function clearAdminProductFilters() {
    setProductAdminSearch("")
    setProductAdminStatus("All")
    setProductAdminCategory("All")
    setProductAdminStone("All")
    setProductAdminShape("All")
    setProductAdminStyle("All")
    setProductAdminGoldColor("All")
    setProductAdminMetal("All")
  }

  function openLandingPage(page) {
    const safePage = page || { title: "ARTH Gems&Jewellery", eyebrow: "ARTH", description: "Explore ARTH Gems&Jewellery.", image: DEFAULT_IMAGE }
    setLandingPage(safePage)
    setOpenCategory(null)
    setIsSearchOpen(false)
    setShowRingBuilderPage(false)
    navigate(safePage.route || `/page/${slugify(safePage.title || "details")}`, { state: { page: safePage } })
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 80)
  }

  function closeLandingPage() {
    setLandingPage(null)
    setShowRingBuilderPage(false)
    navigate("/")
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 80)
  }

  function openCategoryLanding(category) {
    openLandingPage(getCategoryRoutePage(category))
  }

  function handleHeaderCategoryClick(event, category) {
    event.preventDefault()
    setOpenCategory(null)
    setSuppressMegaMenu(true)
    openCategoryLanding(category)
    setTimeout(() => setSuppressMegaMenu(false), 700)
  }

  function openCollectionLanding(collection) {
    openLandingPage({
      eyebrow: "Featured Collection",
      title: collection.title,
      category: collection.filterCategory,
      query: collection.title,
      image: collection.image,
      buttonText: "Shop Collection",
      action: "search",
      route: `/collection/${slugify(collection.title)}`,
      description: collection.subtitle,
    })
  }

  function openHouseLanding(card) {
    openLandingPage({
      eyebrow: card.eyebrow,
      title: card.title,
      query: card.title,
      image: card.image,
      buttonText: "Explore ARTH",
      action: "search",
      route: `/house/${slugify(card.title)}`,
      description: card.description,
      points: ["Premium service standards", "Transparent custom jewellery process", "Trusted ARTH craftsmanship"],
    })
  }

  function handleLandingPrimaryAction(page) {
    if (page.action === "ringBuilder") {
      openRingBuilderPage()
      return
    }

    setSearchText(page.query || page.title || "")
    setFilterCategory(page.category || "All")
    setFilterStone("All")
    setIsSearchOpen(true)
  }

  function openRingBuilderPage() {
    setLandingPage(null)
    setShowRingBuilderPage(true)
    navigate("/build-ring")
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 80)
  }
  function handleStoneChange(value) { setStoneType(value); setCarat(value === "Lab-Grown Diamond" ? "1.00 CT" : "2 CT Look") }
  function handleProductChange(field, value) {
    const updatedProduct = { ...newProduct, [field]: value }

    if (field === "productType" || field === "category") {
      if (!shouldShowJewelleryStyle(updatedProduct)) {
        updatedProduct.productStyle = []
      } else {
        const styleOptions = getJewelleryStyleOptions(updatedProduct)
        const existingStyles = styleToArray(updatedProduct.productStyle).filter((style) => styleOptions.includes(style))
        updatedProduct.productStyle = existingStyles.length ? existingStyles : []
      }
    }

    setNewProduct(updatedProduct)
  }
  function handleMetalPriceChange(metalName, value) { setNewProduct({ ...newProduct, metalPrices: { ...newProduct.metalPrices, [metalName]: value } }) }
  function handleCustomerChange(field, value) { setCustomer({ ...customer, [field]: value }) }
  function handleQuoteChange(field, value) { setQuoteForm({ ...quoteForm, [field]: value }) }
  function handleBrandChange(field, value) { setBrandContent({ ...brandContent, [field]: value }) }

  function handleHomeBannerChange(index, field, value) {
    const updatedBanners = managedHomeBanners.map((banner, bannerIndex) =>
      bannerIndex === index ? { ...banner, [field]: value } : banner
    )
    setBrandContent({ ...brandContent, homeBanners: updatedBanners })
  }

  function resetHomeBanners() {
    setBrandContent({ ...brandContent, homeBanners: defaultBrandContent.homeBanners })
    setBrandMessage("All homepage banners reset to default.")
  }

  function handleCategoryBannerChange(slug, field, value) {
    setBrandContent({
      ...brandContent,
      categoryBanners: {
        ...managedCategoryBanners,
        [slug]: {
          ...managedCategoryBanners[slug],
          [field]: value,
        },
      },
    })
  }

  function resetCategoryBanners() {
    setBrandContent({
      ...brandContent,
      categoryBanners: defaultBrandContent.categoryBanners,
    })
    setBrandMessage("All category page banners reset to default.")
  }

  function handleHomeBannerAction(action, banner = null) {
    const page = {
      eyebrow: banner?.eyebrow || "ARTH Experience",
      title: banner?.title || "ARTH Gems&Jewellery",
      description: banner?.description || "Explore a dedicated ARTH Gems&Jewellery page.",
      image: banner?.image || DEFAULT_IMAGE,
      buttonText: banner?.buttonText || "Explore Now",
      action: action || "search",
      query: banner?.title || "",
      category: "All",
    }

    if (action === "ringBuilder") {
      openLandingPage({
        ...page,
        eyebrow: "Custom Ring Builder",
        title: banner?.title || "Build Your Own Ring",
        buttonText: banner?.buttonText || "Create Ring",
        action: "ringBuilder",
        points: ["Choose your diamond", "Select setting and metal", "Create a ring made only for you"],
      })
      return
    }

    if (action === "diamondSearch") {
      openLandingPage({
        ...page,
        eyebrow: "Diamond Finder",
        title: banner?.title || "Find Your Right Diamond",
        query: "diamond",
        category: "Diamonds",
        buttonText: banner?.buttonText || "Find Diamond",
        points: ["Search by shape", "Compare carat and style", "Choose lab-grown diamond or moissanite"],
      })
      return
    }

    if (action === "essentialsSearch") {
      openLandingPage({
        ...page,
        eyebrow: "Diamond Education",
        title: banner?.title || "Diamond Essentials",
        query: "diamond essentials",
        category: "Diamonds",
        buttonText: banner?.buttonText || "Explore Essentials",
        points: ["Learn diamond shapes", "Understand 4Cs", "Choose certified jewellery confidently"],
      })
      return
    }

    if (action === "giftSearch") {
      openLandingPage({
        ...page,
        eyebrow: "Gift Guide",
        title: banner?.title || "For Your Special Ones",
        query: "gift",
        category: "Gifts",
        buttonText: banner?.buttonText || "Gift Guide",
        points: ["Anniversary gifts", "Wedding gifts", "Luxury everyday jewellery"],
      })
      return
    }

    openLandingPage(page)
  }

  function saveBrandContent() { localStorage.setItem("luxvia_brand_content", JSON.stringify(brandContent)); setBrandMessage("Website banner content saved successfully.") }
  function saveCategoryBannerContent() { localStorage.setItem("luxvia_brand_content", JSON.stringify({ ...brandContent, categoryBanners: managedCategoryBanners })); setBrandMessage("Category banner saved successfully.") }
  function resetBrandContent() { setBrandContent(defaultBrandContent); setBrandMessage("All banner content reset to default.") }
  function handleShippingChange(field, value) { setShippingForm({ ...shippingForm, [field]: value }) }

  function handleProductImageChange(index, value) {
    const images = Array.isArray(newProduct.images) ? [...newProduct.images] : []
    images[index] = value
    setNewProduct({ ...newProduct, images: images.filter(Boolean), image: index === 0 ? value : newProduct.image || value })
  }
  function handleProductVideoChange(videoUrl, videoName) { setNewProduct({ ...newProduct, videoUrl, videoName }) }

  function addCustomRingToCart() {
    setCartItems([{ id: Date.now(), title: `${carat} ${shape} ${stoneType} ${setting} Ring`, metal, goldColor, ringSize, priceUsd: builderPriceUsd, image: brandContent.heroImage }, ...cartItems])
    setOrderMessage("")
    setIsCartOpen(true)
  }
  function addProductToCart(product, options) {
    setCartItems([{ id: Date.now(), title: product.title, metal: options.selectedMetal, goldColor: options.selectedGoldColor, ringSize: "Ready Product", priceUsd: options.selectedPrice, image: product.image || DEFAULT_IMAGE }, ...cartItems])
    setSelectedProduct(null)
    setOrderMessage("")
    setIsCartOpen(true)
  }
  function removeCartItem(id) { setCartItems(cartItems.filter((item) => item.id !== id)); setOrderMessage("") }
  function clearCart() { setCartItems([]); setOrderMessage("") }

  function placeOrder() {
    if (!cartItems.length) return setOrderMessage("Please add at least one item to cart.")
    if (!customer.fullName || !customer.email || !customer.phone || !customer.address) return setOrderMessage("Please fill name, email, phone and shipping address.")
    const newOrder = { id: `ORD-${Date.now()}`, customerName: customer.fullName, email: customer.email, phone: customer.phone, country: customer.country, address: customer.address, notes: customer.notes, paymentMethod: customer.paymentMethod, paymentStatus: "Pending", subtotalUsd, shippingUsd, finalTotalUsd, deliveryTime, status: "Request Received", items: [...cartItems], createdAt: new Date().toLocaleString() }
    setOrders([newOrder, ...orders])
    setOrderMessage(`Order placed successfully. Order ID: ${newOrder.id}. Final total: ${formatMoney(finalTotalUsd)}.`)
  }
  function updateOrderStatus(orderId, status) { setOrders(orders.map((o) => o.id === orderId ? { ...o, status } : o)) }
  function updatePaymentStatus(orderId, paymentStatus) { setOrders(orders.map((o) => o.id === orderId ? { ...o, paymentStatus } : o)) }
  function deleteOrder(orderId) { setOrders(orders.filter((o) => o.id !== orderId)) }
  function clearAllOrders() { setOrders([]) }

  function openQuoteForm(product) {
    setQuoteProduct(product); setQuoteMessage("")
    setQuoteForm({ fullName: "", email: "", phone: "", country: "USA", message: `I want a quote for ${product.title}. Please share price, customization options, and delivery details.` })
  }
  function submitQuoteRequest() {
    if (!quoteForm.fullName || !quoteForm.email || !quoteForm.phone || !quoteForm.message) return setQuoteMessage("Please fill name, email, phone and message.")
    const newQuote = { id: `QTE-${Date.now()}`, productTitle: quoteProduct.title, productPrice: formatMoney(getFromPrice(quoteProduct)), productImage: quoteProduct.image, customerName: quoteForm.fullName, email: quoteForm.email, phone: quoteForm.phone, country: quoteForm.country, message: quoteForm.message, status: "New Quote Request", createdAt: new Date().toLocaleString() }
    setQuoteRequests([newQuote, ...quoteRequests])
    setQuoteMessage(`Quote request submitted successfully. Quote ID: ${newQuote.id}`)
  }
  function deleteQuoteRequest(id) { setQuoteRequests(quoteRequests.filter((q) => q.id !== id)) }
  function clearAllQuoteRequests() { setQuoteRequests([]) }

  function addBulkProducts() {
    const lines = bulkProductsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)

    if (!lines.length) {
      setProductMessage("Please add at least one bulk product line.")
      return
    }

    const bulkItems = lines.map((line, index) => {
      const parts = line.split("|").map((part) => part.trim())
      const [title, category, stone, shapeName, price9, price14, price18, productStyle] = parts
      return normalizeProduct({
        ...emptyProduct,
        id: Date.now() + index,
        title: title || `Bulk Product ${index + 1}`,
        category: category || "Engagement Rings",
        stone: stone || "Lab-Grown Diamond",
        shape: shapeName || "Round",
        productStyle: productStyle || "Solitaire",
        metalPrices: {
          "9K Gold": Number(price9) || 0,
          "14K Gold": Number(price14) || 0,
          "18K Gold": Number(price18) || 0,
        },
        image: DEFAULT_IMAGE,
        images: [DEFAULT_IMAGE],
      })
    })

    setProductList([...bulkItems, ...productList])
    setBulkProductsText("")
    setProductMessage(`${bulkItems.length} bulk products added successfully.`)
    setProductSectionMode("showAll")
  }

  function resetProductForm() { setEditingProductId(null); setNewProduct(emptyProduct) }
  function saveProduct() {
    if (!newProduct.title) return setProductMessage("Please fill product title.")
    const images = Array.isArray(newProduct.images) && newProduct.images.length ? newProduct.images : [newProduct.image || DEFAULT_IMAGE]
    const productData = normalizeProduct({ ...newProduct, id: editingProductId || Date.now(), image: images[0], images, metalPrices: { "9K Gold": Number(newProduct.metalPrices?.["9K Gold"]) || 0, "14K Gold": Number(newProduct.metalPrices?.["14K Gold"]) || 0, "18K Gold": Number(newProduct.metalPrices?.["18K Gold"]) || 0 } })
    if (editingProductId) { setProductList(productList.map((p) => p.id === editingProductId ? productData : p)); setProductMessage("Product updated successfully.") }
    else { setProductList([productData, ...productList]); setProductMessage("Product added successfully.") }
    resetProductForm()
  }
  function editProduct(product) {
    setEditingProductId(product.id)
    setNewProduct(normalizeProduct(product))
    setProductSectionMode("add")
    setAddProductMode("single")
    setProductMessage("Editing product. Update details and click Update Product.")
    document.getElementById("admin")?.scrollIntoView({ behavior: "smooth" })
  }
  function deleteProduct(productId) { setProductList(productList.filter((p) => p.id !== productId)); if (editingProductId === productId) resetProductForm(); setProductMessage("Product deleted.") }
  function clearAllProducts() { setProductList([]); resetProductForm(); setProductMessage("All products cleared.") }
  function resetStarterProducts() { setProductList(starterProducts); resetProductForm(); setProductMessage("Starter products restored.") }

  function saveShippingRate() {
    if (!shippingForm.country || !shippingForm.chargeUsd) return setShippingMessage("Please fill country and shipping charge.")
    const rateData = { id: editingShippingId || Date.now(), country: shippingForm.country, chargeUsd: Number(shippingForm.chargeUsd) || 0, deliveryTime: shippingForm.deliveryTime, status: shippingForm.status }
    const filtered = shippingRates.filter((rate) => rate.country !== rateData.country)
    setShippingRates([rateData, ...filtered]); setEditingShippingId(null); setShippingForm(emptyShipping); setShippingMessage("Shipping rate saved.")
  }
  function editShippingRate(rate) { setEditingShippingId(rate.id); setShippingForm({ country: rate.country, chargeUsd: String(rate.chargeUsd), deliveryTime: rate.deliveryTime, status: rate.status }) }
  function deleteShippingRate(id) { setShippingRates(shippingRates.filter((rate) => rate.id !== id)); setShippingMessage("Shipping rate deleted.") }
  function restoreShippingRates() { setShippingRates(defaultShippingRates); setEditingShippingId(null); setShippingForm(emptyShipping); setShippingMessage("Default shipping rates restored.") }
  function clearSavedBrowserData() { localStorage.clear(); setCartItems([]); setOrders([]); setQuoteRequests([]); setProductList(starterProducts); setShippingRates(defaultShippingRates); setBrandContent(defaultBrandContent); resetProductForm(); setProductMessage("Saved browser data cleared.") }

  function getCategoryRoutePage(category) {
    const cleanCategory = category === "Rings" ? "All" : category
    const categorySlug = slugify(category)
    const categoryBanner = managedCategoryBanners[categorySlug] || {}
    const fallbackImage =
      homeCollections.find(
        (collection) =>
          collection.title === category || collection.filterCategory === cleanCategory
      )?.image || DEFAULT_IMAGE

    return {
      eyebrow: categoryBanner.eyebrow || "Shop by Category",
      title: categoryBanner.title || category,
      category: cleanCategory,
      productCategories: getCategoryProductCategories(category),
      query: category,
      buttonText: "",
      buttonColor: categoryBanner.buttonColor || "#071032",
      imageVisibility: categoryBanner.imageVisibility || "100",
      action: "search",
      isCategoryBannerOnly: true,
      route: `/category/${categorySlug}`,
      image: categoryBanner.image || fallbackImage,
      description:
        categoryBanner.description ||
        `Explore ${category.toLowerCase()} from ARTH Gems&Jewellery with lab-grown diamond, moissanite, and custom gold options.`,
      points: [
        "Admin-managed category banner",
        "Dedicated landing page experience",
        "Curated ARTH jewellery selection",
      ],
    }
  }

  function getRouteLandingPage() {
    const path = location.pathname

    if (path.startsWith("/category/")) {
      const slug = path.split("/").filter(Boolean).pop()
      const category = categories.find((item) => slugify(item) === slug) || titleFromSlug(slug)
      return getCategoryRoutePage(category)
    }

    if (path.startsWith("/collection/")) {
      const slug = path.split("/").filter(Boolean).pop()
      const collection = homeCollections.find((item) => slugify(item.title) === slug)
      if (collection) {
        return {
          eyebrow: "Featured Collection",
          title: collection.title,
          category: collection.filterCategory,
          query: collection.title,
          image: collection.image,
          buttonText: "Shop Collection",
          action: "search",
          route: `/collection/${slugify(collection.title)}`,
          description: collection.subtitle,
        }
      }
    }

    if (path.startsWith("/house/")) {
      const slug = path.split("/").filter(Boolean).pop()
      const card = houseOfArthCards.find((item) => slugify(item.title) === slug)
      if (card) {
        return {
          eyebrow: card.eyebrow,
          title: card.title,
          query: card.title,
          image: card.image,
          buttonText: "Explore ARTH",
          action: "search",
          route: `/house/${slugify(card.title)}`,
          description: card.description,
          points: ["Premium service standards", "Transparent custom jewellery process", "Trusted ARTH craftsmanship"],
        }
      }
    }

    if (path.startsWith("/page/") && location.state?.page) return location.state.page

    return null
  }

  const currentPath = location.pathname
  const isHomePage = currentPath === "/" || currentPath === "/home"
  const isAdminRoute = currentPath === "/admin"
  const isBuildRingRoute = currentPath === "/build-ring"
  const activeLandingPage = landingPage || getRouteLandingPage()

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="bg-[#071032] px-5 py-2 text-center text-xs font-bold uppercase tracking-[0.25em] text-white">
          <span>{brandContent.announcement}</span><a href="#contact" className="ml-8 hidden md:inline">{brandContent.consultationButton}</a>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center gap-4 px-6 py-3">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="inline-flex w-fit items-center gap-2 bg-transparent px-1 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#071032] transition hover:text-amber-700"
          >
            <span className="text-xl leading-none">⌕</span>
            <span>Search</span>
          </button>
          <div className="flex justify-center"><a href="/" onClick={(event) => { event.preventDefault(); closeLandingPage() }}><img src={DEFAULT_LOGO} alt="ARTH GEMS&JEWELLERY" className="h-20 w-auto max-w-[180px] object-contain" /></a></div>
          <div className="flex items-center justify-end gap-3">
            <select
              value={currencyCode}
              onChange={(e) => setCurrencyCode(e.target.value)}
              className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold outline-none"
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>

            <button
              type="button"
              aria-label="Login"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#071032] transition hover:border-[#071032]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.8-4.2 5-6 8-6s6.2 1.8 8 6" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#071032] transition hover:border-[#071032]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Cart"
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#071032] transition hover:border-[#071032]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 8h12l-1 12H7L6 8Z" />
                <path d="M9 8a3 3 0 0 1 6 0" />
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#071032] px-1 text-[10px] font-bold text-white">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="relative" onMouseLeave={() => setOpenCategory(null)}>
          <nav className="border-t border-neutral-200 bg-white px-4 py-3">
            <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-center gap-6 overflow-x-auto whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] text-[#071032]">
              {headerCategories.map((cat) => (
                <a
                  key={cat}
                  href="#shop"
                  onMouseEnter={() => { if (!suppressMegaMenu) setOpenCategory(cat) }}
                  onFocus={() => { if (!suppressMegaMenu) setOpenCategory(cat) }}
                  onClick={(event) => handleHeaderCategoryClick(event, cat)}
                  className="shrink-0 border-b-2 border-transparent py-1 hover:border-[#071032] hover:text-amber-700"
                >
                  {cat}
                </a>
              ))}
              <a
                href="/admin"
                onMouseEnter={() => setOpenCategory(null)}
                onClick={(event) => { event.preventDefault(); setLandingPage(null); setShowRingBuilderPage(false); navigate("/admin") }}
                className="shrink-0 border-b-2 border-transparent py-1 hover:border-[#071032] hover:text-amber-700"
              >
                Admin
              </a>
            </div>
          </nav>

          {!suppressMegaMenu && openCategory && categoryMegaMenus[openCategory] && (
            <div className="absolute left-0 right-0 top-full z-[80] border-t border-neutral-200 bg-white shadow-2xl">
              <div className="mx-auto grid max-w-7xl gap-10 px-10 py-8 md:grid-cols-4">
                {categoryMegaMenus[openCategory].map((section) => (
                  <div key={section.title}>
                    <h4 className="mb-4 text-sm font-extrabold uppercase tracking-[0.08em] text-[#071032]">
                      {section.title}
                    </h4>
                    <div className="space-y-3">
                      {section.links.map((link) => (
                        <a
                          key={link}
                          href="#landing-page"
                          onClick={(event) => {
                            event.preventDefault()
                            const currentCategory = openCategory
                            setOpenCategory(null)
                            setSuppressMegaMenu(true)
                            openLandingPage({
                              eyebrow: currentCategory,
                              title: link,
                              query: link,
                              category: currentCategory === "Rings" ? "All" : currentCategory,
                              buttonText: "Explore",
                              action: "search",
                              image: homeCollections.find((collection) => collection.title === currentCategory || collection.filterCategory === currentCategory)?.image || DEFAULT_IMAGE,
                              description: `Explore ${link.toLowerCase()} in our ${currentCategory.toLowerCase()} collection.`,
                            })
                            setTimeout(() => setSuppressMegaMenu(false), 700)
                          }}
                          className="block text-sm font-medium capitalize tracking-normal text-neutral-700 transition hover:text-amber-700"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {isHomePage && (
        <>
      <section
        id="home"
        className="relative flex items-center justify-center overflow-hidden bg-[#e8f1f6] text-center"
        style={{ minHeight: `${Number(brandContent.heroHeight) || 560}px` }}
      >
        <img
          src={brandContent.heroImage}
          alt={brandContent.heroTitle}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            opacity: getVisibilityPercent(brandContent.heroOverlayOpacity, 90) / 100,
          }}
        />

        <div className="absolute inset-0 bg-white/5" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-28 pt-16 max-md:pb-36">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.45em] text-[#071032]">
            {brandContent.heroEyebrow}
          </p>
          <h1 className="font-serif text-5xl font-bold uppercase leading-tight tracking-[0.15em] text-[#071032] md:text-7xl">
            {brandContent.heroTitle}
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#071032]">
            {brandContent.heroDescription}
          </p>
        </div>

        <div className="absolute bottom-[64px] left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-20 max-md:bottom-8 max-md:flex-col max-md:gap-3 max-md:px-6">
          <a
            href="#landing-page"
            onClick={(event) => {
              event.preventDefault()
              openLandingPage({
                eyebrow: "Custom Ring Builder",
                title: brandContent.primaryButton || "Build Your Own Ring",
                description: "Start with a diamond, select the perfect setting, choose gold color and create your custom ARTH ring.",
                image: brandContent.heroImage,
                buttonText: "Create Ring",
                action: "ringBuilder",
                points: ["Choose your diamond", "Select setting and metal", "Create your forever ring"],
              })
            }}
            style={{ backgroundColor: brandContent.heroButtonColor || "#071032" }}
            className="rounded-full w-[280px] px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-white shadow-xl transition hover:opacity-90"
          >
            {brandContent.primaryButton}
          </a>

          <a
            href="#landing-page"
            onClick={(event) => {
              event.preventDefault()
              openLandingPage({
                eyebrow: "Shop Jewellery",
                title: brandContent.secondaryButton || "Shop Jewellery",
                description: "Explore ARTH lab-grown diamond and moissanite jewellery collections for weddings, gifting and everyday luxury.",
                image: brandContent.heroImage,
                buttonText: "View Collections",
                action: "search",
                query: "jewellery",
                category: "All",
              })
            }}
            style={{ backgroundColor: brandContent.heroButtonColor || "#071032" }}
            className="rounded-full w-[280px] px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-white shadow-xl transition hover:opacity-90"
          >
            {brandContent.secondaryButton}
          </a>
        </div>
      </section>

      {activeLandingPage && (
        <LandingPageSection
          page={activeLandingPage}
          products={activeProducts}
          formatMoney={formatMoney}
          onBack={closeLandingPage}
          onOpenProduct={setSelectedProduct}
          onPrimaryAction={handleLandingPrimaryAction}
        />
      )}

      <section id="shop" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-5xl font-bold uppercase tracking-[0.18em] text-[#071032] max-md:text-3xl">
              Featured Collection
            </h2>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => scrollCollections("left")}
              aria-label="Scroll collections left"
              className="absolute left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-2xl font-bold text-[#071032] shadow-xl ring-1 ring-neutral-200 transition hover:bg-[#071032] hover:text-white max-md:left-1"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={() => scrollCollections("right")}
              aria-label="Scroll collections right"
              className="absolute right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-2xl font-bold text-[#071032] shadow-xl ring-1 ring-neutral-200 transition hover:bg-[#071032] hover:text-white max-md:right-1"
            >
              ›
            </button>

            <div
              ref={collectionScrollerRef}
              className="flex snap-x gap-6 overflow-x-auto pb-4 px-16 max-md:px-10 [&::-webkit-scrollbar]:hidden"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {homeCollections.map((collection) => (
                <button
                  key={collection.title}
                  onClick={() => openCollectionLanding(collection)}
                  className="group relative min-w-[300px] snap-start overflow-hidden rounded-[2rem] bg-white text-left shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-2xl md:min-w-[380px]"
                >
                  <div className="relative h-[390px] overflow-hidden bg-neutral-100">
                    <img
                      src={collection.image}
                      alt={collection.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                      <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-200">
                        Collection
                      </p>
                      <h3 className="mt-3 font-serif text-3xl font-bold uppercase tracking-[0.12em]">
                        {collection.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-white/85">
                        {collection.subtitle}
                      </p>
                      <span className="mt-6 inline-block border-b border-white pb-1 text-xs font-bold uppercase tracking-[0.25em]">
                        Shop Collection
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="builder" className="bg-white py-8">
        <div className="mx-auto max-w-7xl space-y-8 px-6">
          {managedHomeBanners.map((banner, index) => {
            const isDark = banner.tone === "dark" || banner.tone === "navy"
            const isImageOnly = banner.tone === "dark" && banner.image === "/build-ring-banner.png"

            return (
              <div
                key={banner.id || banner.title}
                className="relative min-h-[380px] overflow-hidden rounded-[2.25rem] shadow-2xl shadow-neutral-900/10"
              >
                <img
                  src={banner.image || DEFAULT_IMAGE}
                  alt={banner.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ opacity: 1 }}
                />
                <div
                  className="absolute inset-0"
                  style={getBannerOverlayStyle(banner.imageVisibility, isDark)}
                />

                <div className="relative z-10 flex min-h-[380px] items-center px-8 py-14 md:px-14">
                  <div className="max-w-2xl text-left">
                    <p
                      className={`text-sm font-bold uppercase tracking-[0.35em] ${
                        isDark ? "text-amber-300" : "text-amber-700"
                      }`}
                    >
                      {banner.eyebrow}
                    </p>

                    <h2
                      className={`mt-5 font-serif text-4xl font-bold uppercase tracking-[0.14em] md:text-5xl ${
                        isDark ? "text-[#f5dcc0]" : "text-[#071032]"
                      }`}
                    >
                      {banner.title}
                    </h2>

                    <p
                      className={`mt-5 max-w-2xl text-base leading-8 ${
                        isDark ? "text-white/85" : "text-neutral-700"
                      }`}
                    >
                      {banner.description}
                    </p>

                    <button
                      onClick={() => handleHomeBannerAction(banner.action, banner)}
                      style={{
                        backgroundColor: banner.buttonColor || (isDark ? "#b88a55" : "#071032"),
                        color: (banner.buttonColor || "").toLowerCase() === "#ffffff" ? "#071032" : "#ffffff",
                      }}
                      className="mt-8 rounded-full px-10 py-4 text-sm font-extrabold uppercase tracking-[0.22em] shadow-xl transition hover:opacity-90"
                    >
                      {banner.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">
                At the House of ARTH Gems&Jewellery
              </p>
              <h2 className="mt-4 font-serif text-4xl font-bold uppercase tracking-[0.14em] text-[#071032] md:text-5xl">
                Our House Values
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600">
                Discover the story, service standards, certificate trust and diamond selection behind every ARTH piece.
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => scrollHouseStories("left")}
              aria-label="Scroll house section left"
              className="absolute left-3 top-[150px] z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-3xl font-bold text-[#071032] shadow-xl ring-1 ring-black/10 backdrop-blur transition hover:bg-[#071032] hover:text-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollHouseStories("right")}
              aria-label="Scroll house section right"
              className="absolute right-3 top-[150px] z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-3xl font-bold text-[#071032] shadow-xl ring-1 ring-black/10 backdrop-blur transition hover:bg-[#071032] hover:text-white"
            >
              ›
            </button>

            <div
              ref={houseScrollerRef}
              className="flex snap-x gap-6 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {houseOfArthCards.map((card) => (
                <article
                  key={card.title}
                  onClick={() => openHouseLanding(card)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => { if (event.key === "Enter") openHouseLanding(card) }}
                  className="min-w-[310px] cursor-pointer snap-start overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-2xl md:min-w-[410px]"
                >
                <div className="relative h-[320px] overflow-hidden bg-neutral-100">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.32em] text-amber-200">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold uppercase tracking-[0.08em]">
                      {card.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-7 text-neutral-700">
                    {card.description}
                  </p>
                </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5ef] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">
              Customer Reviews
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold uppercase tracking-[0.14em] text-[#071032] md:text-5xl">
              Loved by Our Clients
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-600">
              Real-style testimonials designed to build trust for international lab diamond and moissanite buyers.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviewCards.map((review) => (
              <article
                key={review.name}
                className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="h-56 overflow-hidden bg-neutral-100">
                  <img
                    src={review.image}
                    alt={review.title}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="text-lg tracking-[0.18em] text-amber-600">
                    {review.rating}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-[#071032]">
                    {review.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-700">
                    “{review.review}”
                  </p>
                  <div className="mt-5 border-t border-neutral-100 pt-4">
                    <p className="text-sm font-bold text-[#071032]">
                      {review.name}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                      {review.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


        </>
      )}

      {!isHomePage && !isAdminRoute && !isBuildRingRoute && activeLandingPage && (
        <LandingPageSection
          page={activeLandingPage}
          products={activeProducts}
          formatMoney={formatMoney}
          onBack={closeLandingPage}
          onOpenProduct={setSelectedProduct}
          onPrimaryAction={handleLandingPrimaryAction}
        />
      )}

      {(showRingBuilderPage || isBuildRingRoute) && (
      <section id="ring-builder-page" className="bg-neutral-950 py-20 text-white"><div className="mx-auto max-w-7xl px-6"><div className="mb-12 text-center"><p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-300">Build Your Own Ring</p><h2 className="mt-4 text-4xl font-bold">Create Your Ring in Simple Steps</h2><p className="mt-4 text-neutral-300">Select stone, shape, setting, metal, color and ring size.</p></div><div className="grid gap-8 lg:grid-cols-[1fr_420px]"><div className="rounded-[2rem] bg-white p-6 text-neutral-950"><div className="grid gap-5 md:grid-cols-2"><SelectBox label="Stone Type" value={stoneType} onChange={handleStoneChange} options={["Lab-Grown Diamond", "Moissanite"]} /><SelectBox label="Stone Shape" value={shape} onChange={setShape} options={shapes} /><SelectBox label="Carat / Look" value={carat} onChange={setCarat} options={caratOptions} /><SelectBox label="Ring Setting" value={setting} onChange={setSetting} options={Object.keys(settingPrices)} /><SelectBox label="Metal" value={metal} onChange={setMetal} options={metalOptions} /><SelectBox label="Gold Color" value={goldColor} onChange={setGoldColor} options={goldColors} /><SelectBox label="Ring Size" value={ringSize} onChange={setRingSize} options={["US 4", "US 5", "US 6", "US 7", "US 8", "US 9", "US 10", "Custom Size"]} /></div></div><div className="rounded-[2rem] border border-white/10 bg-white/5 p-6"><div className="rounded-[1.5rem] bg-gradient-to-br from-amber-700 to-neutral-900 p-8 text-center"><p className="text-6xl">💍</p><h3 className="mt-5 text-2xl font-bold">Your Custom Ring</h3></div><div className="mt-6 border-t border-white/10 pt-6"><p className="text-sm uppercase tracking-[0.2em] text-neutral-400">Estimated Price</p><p className="mt-2 text-4xl font-bold">{formatMoney(builderPriceUsd)}</p><button onClick={addCustomRingToCart} className="mt-6 w-full rounded-full bg-amber-600 px-6 py-4 text-sm font-bold text-white">Add Custom Ring to Cart</button>{cartItems.length > 0 && <div className="mt-6 rounded-3xl bg-white p-5 text-neutral-950"><h4 className="text-lg font-bold">Checkout Details</h4><div className="mt-4 space-y-2 rounded-2xl bg-neutral-50 p-4"><div className="flex justify-between"><span>Subtotal</span><b>{formatMoney(subtotalUsd)}</b></div><div className="flex justify-between"><span>Shipping</span><b>{formatMoney(shippingUsd)}</b></div><div className="flex justify-between border-t border-neutral-200 pt-2 text-lg"><span>Final Total</span><b>{formatMoney(finalTotalUsd)}</b></div><p className="text-xs text-neutral-500">Delivery: {deliveryTime}</p></div><div className="mt-5 grid gap-4"><TextInput label="Full Name" value={customer.fullName} onChange={(v) => handleCustomerChange("fullName", v)} placeholder="Enter full name" /><TextInput label="Email" value={customer.email} onChange={(v) => handleCustomerChange("email", v)} placeholder="Enter email" /><TextInput label="Phone / WhatsApp" value={customer.phone} onChange={(v) => handleCustomerChange("phone", v)} placeholder="Enter phone" /><SelectBox label="Country" value={customer.country} onChange={(v) => handleCustomerChange("country", v)} options={countries} /><SelectBox label="Payment Method" value={customer.paymentMethod} onChange={(v) => handleCustomerChange("paymentMethod", v)} options={paymentMethods} /><TextArea label="Shipping Address" value={customer.address} onChange={(v) => handleCustomerChange("address", v)} placeholder="Address" /><TextArea label="Order Notes" value={customer.notes} onChange={(v) => handleCustomerChange("notes", v)} placeholder="Notes" rows={2} /></div><button onClick={placeOrder} className="mt-5 w-full rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white">Place Order Request</button>{orderMessage && <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{orderMessage}</div>}{orders.length > 0 && <div className="mt-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-5"><h4 className="text-lg font-bold">Order Request History</h4><div className="mt-4 space-y-4">{orders.map((order) => <div key={order.id} className="rounded-2xl border border-neutral-200 bg-white p-4"><div className="flex justify-between"><p className="font-bold">{order.id}</p><button onClick={() => deleteOrder(order.id)} className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">Delete</button></div><div className="mt-4 grid gap-3"><SelectBox label="Order Status" value={order.status} onChange={(v) => updateOrderStatus(order.id, v)} options={orderStatuses} /><SelectBox label="Payment Status" value={order.paymentStatus || "Pending"} onChange={(v) => updatePaymentStatus(order.id, v)} options={paymentStatuses} /></div><p className="mt-3 text-sm"><b>Customer:</b> {order.customerName}</p><p className="text-sm"><b>Total:</b> {formatMoney(order.finalTotalUsd)}</p></div>)}</div></div>}</div>}</div></div></div></div></section>
      )}
      {isAdminRoute && (
      <section id="admin" className="bg-white py-20"><div className="mx-auto max-w-7xl px-6"><div className="mb-12 text-center"><p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">Admin Product Management</p><h2 className="mt-4 text-4xl font-bold">Manage Your Jewellery Website</h2></div>
<div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
  {[
    { id: "overview", title: "Business Overview", note: "Dashboard summary, revenue, orders and quick stats", icon: "📊" },
    { id: "websiteBanners", title: "Website Banners", note: "Edit homepage banners, images, text and button color", icon: "🖼️" },
    { id: "categoryBanners", title: "Category Banners", note: "Upload and manage category page banners", icon: "🏷️" },
    { id: "shipping", title: "Shipping Settings", note: "Add, edit and delete country-wise shipping rates", icon: "🚚" },
    { id: "products", title: "Products", note: "Add, edit, delete products, prices, images and video", icon: "💍" },
    { id: "quotes", title: "Quote Requests", note: "Manage customer quote requests separately", icon: "📝" },
  ].map((section) => (
    <button
      key={section.id}
      onClick={() => setActiveAdminSection(section.id)}
      className={`rounded-[2rem] border p-6 text-left transition hover:-translate-y-1 hover:shadow-xl ${
        activeAdminSection === section.id
          ? "border-amber-400 bg-amber-50"
          : "border-neutral-200 bg-white"
      }`}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-950 text-xl text-white">
        {section.icon}
      </div>
      <h3 className="text-xl font-bold text-[#071032]">{section.title}</h3>
      <p className="mt-3 text-sm leading-6 text-neutral-600">{section.note}</p>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Open Section</p>
    </button>
  ))}
</div>

{activeAdminSection && (
  <div className="mb-6 flex items-center justify-between rounded-[2rem] border border-neutral-200 bg-neutral-50 p-4">
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-600">
      Current Admin Section
    </p>
    <button
      onClick={() => setActiveAdminSection("")}
      className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-neutral-950"
    >
      Back To Section Grid
    </button>
  </div>
)}

{activeAdminSection === "overview" && (
  <>
<div className="mb-10 rounded-[2rem] border border-neutral-200 bg-neutral-950 p-6 text-white shadow-xl"><div className="mb-6 flex items-center justify-between"><h3 className="text-3xl font-bold">Business Overview</h3><button onClick={() => setIsCartOpen(true)} className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white">Open Cart</button></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{dashboardCards.map((card) => <div key={card.title} className="rounded-3xl border border-white/10 bg-white/10 p-5"><p className="text-sm text-neutral-300">{card.title}</p><p className="mt-2 text-3xl font-bold text-white">{card.value}</p><p className="mt-2 text-xs text-neutral-400">{card.note}</p></div>)}</div></div>
  </>
)}
{activeAdminSection === "websiteBanners" && (
  <>
<div className="mb-10 rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-700">Website Banner Manager</p>
              <h3 className="mt-2 text-3xl font-bold text-[#071032]">Manage Banners From One Dropdown</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Select which banner you want to edit, then update image, text content, button text and button color from one backend-ready panel.
              </p>
            </div>

            <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-neutral-700">Select Banner To Edit</span>
                <select
                  value={selectedBannerEditor}
                  onChange={(e) => setSelectedBannerEditor(e.target.value)}
                  className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-4 text-sm font-bold outline-none focus:border-amber-600"
                >
                  <option value="hero">Main Hero Banner</option>
                  {managedHomeBanners.map((banner, index) => (
                    <option key={banner.id || index} value={String(index)}>
                      {`Homepage Banner ${index + 1}: ${banner.title}`}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {selectedBannerEditor === "hero" ? (
              <div className="mt-6 rounded-[2rem] border border-neutral-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-700">Editing</p>
                    <h4 className="mt-1 text-xl font-bold text-[#071032]">Main Hero Banner</h4>
                  </div>
                  <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-bold text-white">Hero</span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <TextInput label="Hero Banner Height (px)" value={brandContent.heroHeight || "560"} onChange={(v) => handleBrandChange("heroHeight", v)} placeholder="Example: 560" type="number" />
                  <TextInput label="Hero Image Visibility (%) - 0 to 100" value={brandContent.heroOverlayOpacity || "90"} onChange={(v) => handleBrandChange("heroOverlayOpacity", v)} placeholder="0 to 100" type="number" />
                  <TextInput label="Small Heading / Eyebrow" value={brandContent.heroEyebrow} onChange={(v) => handleBrandChange("heroEyebrow", v)} placeholder="Small hero text" />
                  <TextInput label="Main Title" value={brandContent.heroTitle} onChange={(v) => handleBrandChange("heroTitle", v)} placeholder="Hero title" />
                  <TextInput label="Primary Button Text" value={brandContent.primaryButton} onChange={(v) => handleBrandChange("primaryButton", v)} placeholder="Primary button text" />
                  <TextInput label="Secondary Button Text" value={brandContent.secondaryButton} onChange={(v) => handleBrandChange("secondaryButton", v)} placeholder="Secondary button text" />
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-[1fr_220px]">
                  <TextArea label="Hero Description" value={brandContent.heroDescription} onChange={(v) => handleBrandChange("heroDescription", v)} placeholder="Hero description" rows={3} />
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-neutral-700">Hero Button Color</span>
                    <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3">
                      <input
                        type="color"
                        value={brandContent.heroButtonColor || "#071032"}
                        onChange={(e) => handleBrandChange("heroButtonColor", e.target.value)}
                        className="h-10 w-14 cursor-pointer rounded-lg border border-neutral-200 bg-white"
                      />
                      <span className="text-sm font-bold text-neutral-700">{brandContent.heroButtonColor || "#071032"}</span>
                    </div>
                  </label>
                </div>

                <div className="mt-4">
                  <ImageUpload label="Hero Banner Image Upload" value={brandContent.heroImage} onChange={(v) => handleBrandChange("heroImage", v)} />
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-[2rem] border border-neutral-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-700">Editing</p>
                    <h4 className="mt-1 text-xl font-bold text-[#071032]">{selectedPromoBanner?.title}</h4>
                  </div>
                  <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-bold text-white">{selectedPromoBanner?.action}</span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <TextInput label="Small Heading / Eyebrow" value={selectedPromoBanner?.eyebrow || ""} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "eyebrow", v)} placeholder="Small heading" />
                  <TextInput label="Main Title" value={selectedPromoBanner?.title || ""} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "title", v)} placeholder="Banner title" />
                  <TextInput label="Button Text" value={selectedPromoBanner?.buttonText || ""} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "buttonText", v)} placeholder="Button text" />
                  <SelectBox label="Button Action" value={selectedPromoBanner?.action || "openSearch"} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "action", v)} options={["ringBuilder", "diamondSearch", "essentialsSearch", "giftSearch", "openSearch"]} />
                  <TextInput label="Banner Image Visibility (%) - 0 to 100" value={selectedPromoBanner?.imageVisibility || "90"} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "imageVisibility", v)} placeholder="0 to 100" type="number" />
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-[1fr_220px]">
                  <TextArea label="Text Content / Description" value={selectedPromoBanner?.description || ""} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "description", v)} placeholder="Banner description" rows={3} />
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-neutral-700">Button Color</span>
                    <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3">
                      <input
                        type="color"
                        value={selectedPromoBanner?.buttonColor || "#071032"}
                        onChange={(e) => handleHomeBannerChange(selectedPromoBannerIndex, "buttonColor", e.target.value)}
                        className="h-10 w-14 cursor-pointer rounded-lg border border-neutral-200 bg-white"
                      />
                      <span className="text-sm font-bold text-neutral-700">{selectedPromoBanner?.buttonColor || "#071032"}</span>
                    </div>
                  </label>
                </div>

                <div className="mt-4">
                  <ImageUpload label="Banner Image Upload" value={selectedPromoBanner?.image || ""} onChange={(v) => handleHomeBannerChange(selectedPromoBannerIndex, "image", v)} />
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={saveBrandContent} className="rounded-full bg-[#071032] px-6 py-4 text-sm font-bold text-white">Save Banner Settings</button>
              <button onClick={resetBrandContent} className="rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold text-neutral-950">Reset All Banner Defaults</button>
              <button onClick={resetHomeBanners} className="rounded-full border border-amber-300 bg-amber-50 px-6 py-4 text-sm font-bold text-amber-900">Reset Promo Banners Only</button>
            </div>

            {brandMessage && <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{brandMessage}</div>}
          </div>
  </>
)}
{activeAdminSection === "categoryBanners" && (
  <>
<div className="mb-10 rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-700">Category Page Banner Manager</p>
              <h3 className="mt-2 text-3xl font-bold text-[#071032]">Manage Category Page Banner Images</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Select category, upload a banner image, and adjust visibility. Category landing pages will show only the uploaded banner image.
              </p>
            </div>

            <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-neutral-700">Select Category Banner To Edit</span>
                <select
                  value={selectedCategoryBannerEditor}
                  onChange={(e) => setSelectedCategoryBannerEditor(e.target.value)}
                  className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-4 text-sm font-bold outline-none focus:border-amber-600"
                >
                  {categories.map((category) => (
                    <option key={category} value={slugify(category)}>{category}</option>
                  ))}
                </select>
              </label>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Banner Image Visibility (%) - 0 to 100"
                  value={selectedCategoryBanner?.imageVisibility || "100"}
                  onChange={(v) => handleCategoryBannerChange(selectedCategoryBannerEditor, "imageVisibility", v)}
                  placeholder="100"
                  type="number"
                />
              </div>

              <div className="mt-5">
                <ImageUpload
                  label="Category Banner Image Upload"
                  value={selectedCategoryBanner?.image || ""}
                  onChange={(v) => handleCategoryBannerChange(selectedCategoryBannerEditor, "image", v)}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={saveCategoryBannerContent} className="rounded-full bg-[#071032] px-6 py-4 text-sm font-bold text-white">Save Category Banner</button>
              <button onClick={resetCategoryBanners} className="rounded-full border border-amber-300 bg-amber-50 px-6 py-4 text-sm font-bold text-amber-900">Reset Category Banners</button>
            </div>

            {brandMessage && <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{brandMessage}</div>}
          </div>
  </>
)}
{activeAdminSection === "shipping" && (
  <>
<div className="mb-10 grid gap-8 lg:grid-cols-[420px_1fr]"><div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-6"><h3 className="text-2xl font-bold">{editingShippingId ? "Edit Shipping Rate" : "Add Shipping Rate"}</h3><div className="mt-6 grid gap-4"><SelectBox label="Country" value={shippingForm.country} onChange={(v) => handleShippingChange("country", v)} options={countries} /><TextInput label="Shipping Charge in USD" value={shippingForm.chargeUsd} onChange={(v) => handleShippingChange("chargeUsd", v)} placeholder="Example: 45" /><TextInput label="Delivery Time" value={shippingForm.deliveryTime} onChange={(v) => handleShippingChange("deliveryTime", v)} placeholder="7-12 business days" /><SelectBox label="Status" value={shippingForm.status} onChange={(v) => handleShippingChange("status", v)} options={["Active", "Inactive"]} /></div><button onClick={saveShippingRate} className="mt-6 w-full rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white">Save Shipping Rate</button><button onClick={restoreShippingRates} className="mt-3 w-full rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold text-neutral-950">Restore Default Shipping Rates</button>{shippingMessage && <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{shippingMessage}</div>}</div><div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm"><h3 className="text-2xl font-bold">Shipping Rate List</h3><div className="mt-5 space-y-4">{shippingRates.map((rate) => <div key={rate.id} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-4"><div className="flex items-center justify-between"><div><span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-bold text-white">{rate.country}</span><p className="mt-3 text-xl font-bold">Shipping: {formatMoney(rate.chargeUsd)}</p><p className="text-sm text-neutral-600">Delivery: {rate.deliveryTime}</p></div><div className="flex gap-2"><button onClick={() => editShippingRate(rate)} className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">Edit</button><button onClick={() => deleteShippingRate(rate.id)} className="rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-700">Delete</button></div></div></div>)}</div></div></div>
  </>
)}
{activeAdminSection === "products" && (
  <>
    <div className="mb-6 rounded-[2rem] border border-amber-200 bg-amber-50 p-5">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-800">Product Management</p>
      <h3 className="mt-2 text-2xl font-bold text-[#071032]">Products Control Center</h3>
      <p className="mt-2 text-sm leading-6 text-neutral-700">
        First choose what you want to manage. Show all products opens a product grid with search and filters. Add Product opens single add or bulk add options.
      </p>
    </div>

    {!productSectionMode && (
      <>
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-neutral-500">Total Uploaded Products</p>
            <p className="mt-2 text-3xl font-bold text-[#071032]">{productList.length}</p>
          </div>
          <div className="rounded-3xl border border-green-200 bg-green-50 p-5 shadow-sm">
            <p className="text-sm text-green-700">Active Products</p>
            <p className="mt-2 text-3xl font-bold text-green-700">{activeProducts.length}</p>
          </div>
          <div className="rounded-3xl border border-red-200 bg-red-50 p-5 shadow-sm">
            <p className="text-sm text-red-700">Inactive Products</p>
            <p className="mt-2 text-3xl font-bold text-red-700">{inactiveProducts}</p>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
            <p className="text-sm text-amber-800">Quote Requests</p>
            <p className="mt-2 text-3xl font-bold text-amber-800">{quoteRequests.length}</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <button
            onClick={() => {
              setProductSectionMode("showAll")
              setSelectedAdminProductId(null)
            }}
            className="rounded-[2rem] border border-neutral-200 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071032] text-3xl text-white">▦</div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-700">Product Grid</p>
            <h3 className="mt-3 text-3xl font-bold text-[#071032]">Show All Products</h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-600">
              View every uploaded product in a clean grid. Search, filter, select product, then edit or delete only after selection.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#071032]">Open Product Grid →</p>
          </button>

          <button
            onClick={() => {
              setProductSectionMode("add")
              setAddProductMode("")
              resetProductForm()
            }}
            className="rounded-[2rem] border border-neutral-200 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071032] text-3xl text-white">＋</div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-700">Add Products</p>
            <h3 className="mt-3 text-3xl font-bold text-[#071032]">Add Product</h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-600">
              Choose Single Add for one detailed product or Bulk Add for quickly adding multiple products.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#071032]">Open Add Options →</p>
          </button>
        </div>
      </>
    )}

    {productSectionMode && (
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-[2rem] border border-neutral-200 bg-neutral-50 p-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">Current Product Section</p>
          <h3 className="mt-1 text-xl font-bold text-[#071032]">
            {productSectionMode === "showAll" ? "Show All Products" : "Add Product"}
            {addProductMode ? ` / ${addProductMode === "single" ? (editingProductId ? "Edit Product" : "Single Add") : "Bulk Add"}` : ""}
          </h3>
        </div>
        <button
          onClick={() => {
            setProductSectionMode("")
            setAddProductMode("")
            setSelectedAdminProductId(null)
            resetProductForm()
          }}
          className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-[#071032]"
        >
          Back To Product Menu
        </button>
      </div>
    )}

    {productSectionMode === "showAll" && (
      <>
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-neutral-500">Total Uploaded Products</p>
            <p className="mt-2 text-3xl font-bold text-[#071032]">{productList.length}</p>
          </div>
          <div className="rounded-3xl border border-green-200 bg-green-50 p-5 shadow-sm">
            <p className="text-sm text-green-700">Active Products</p>
            <p className="mt-2 text-3xl font-bold text-green-700">{activeProducts.length}</p>
          </div>
          <div className="rounded-3xl border border-red-200 bg-red-50 p-5 shadow-sm">
            <p className="text-sm text-red-700">Inactive Products</p>
            <p className="mt-2 text-3xl font-bold text-red-700">{inactiveProducts}</p>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
            <p className="text-sm text-amber-800">Showing After Filters</p>
            <p className="mt-2 text-3xl font-bold text-amber-800">{productAdminFilteredProducts.length}</p>
          </div>
        </div>

        <div className="mb-6 rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700">Search & Filter Products</p>
              <h3 className="mt-2 text-2xl font-bold text-[#071032]">All Uploaded Products</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setProductSectionMode("add")
                  setAddProductMode("single")
                  resetProductForm()
                }}
                className="rounded-full bg-[#071032] px-5 py-3 text-sm font-bold text-white"
              >
                Add New Product
              </button>
              <button onClick={clearAllProducts} className="rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white">
                Clear All Products
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <TextInput label="Search Product" value={productAdminSearch} onChange={setProductAdminSearch} placeholder="Search by title, SKU, category, collection..." />
            <SelectBox label="Status" value={productAdminStatus} onChange={setProductAdminStatus} options={["All", "Active", "Inactive"]} />
            <SelectBox label="Category" value={productAdminCategory} onChange={setProductAdminCategory} options={["All", ...adminCategories]} />
            <SelectBox label="Stone Type" value={productAdminStone} onChange={setProductAdminStone} options={["All", "Lab-Grown Diamond", "Moissanite"]} />
            <SelectBox label="Shape" value={productAdminShape} onChange={setProductAdminShape} options={["All", ...shapes]} />
            <SelectBox label="Jewellery Style" value={productAdminStyle} onChange={setProductAdminStyle} options={allJewelleryStyleOptions} />
            <SelectBox label="Gold Color" value={productAdminGoldColor} onChange={setProductAdminGoldColor} options={["All", ...goldColors]} />
            <SelectBox label="Metal Price Available" value={productAdminMetal} onChange={setProductAdminMetal} options={["All", ...metalOptions]} />
            <div className="flex items-end">
              <button onClick={clearAdminProductFilters} className="w-full rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-[#071032]">
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {selectedAdminProduct && (
          <div className="mb-6 rounded-[2rem] border border-amber-300 bg-amber-50 p-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <img src={selectedAdminProduct.image || DEFAULT_IMAGE} alt={selectedAdminProduct.title} className="h-20 w-20 rounded-2xl object-cover" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">Selected Product</p>
                  <h4 className="mt-1 text-xl font-bold text-[#071032]">{selectedAdminProduct.title}</h4>
                  <p className="mt-1 text-sm text-neutral-700">{selectedAdminProduct.category} · {formatStyles(selectedAdminProduct.productStyle)} · {selectedAdminProduct.status || "Active"}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => editProduct(selectedAdminProduct)}
                  className="rounded-full bg-amber-600 px-5 py-3 text-sm font-bold text-white"
                >
                  Edit Selected
                </button>
                <button
                  onClick={() => {
                    deleteProduct(selectedAdminProduct.id)
                    setSelectedAdminProductId(null)
                  }}
                  className="rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white"
                >
                  Delete Selected
                </button>
                <button
                  onClick={() => setSelectedAdminProductId(null)}
                  className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-[#071032]"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          </div>
        )}

        {productAdminFilteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
            <p className="font-bold">No products found.</p>
            <p className="mt-2 text-sm text-neutral-600">Add a product or clear filters.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productAdminFilteredProducts.map((product) => {
              const isSelected = selectedAdminProductId === product.id
              return (
                <button
                  key={product.id}
                  onClick={() => setSelectedAdminProductId(isSelected ? null : product.id)}
                  className={`overflow-hidden rounded-[2rem] border bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                    isSelected ? "border-amber-500 ring-4 ring-amber-100" : "border-neutral-200"
                  }`}
                >
                  <div className="relative h-56 overflow-hidden bg-neutral-100">
                    <img src={product.image || DEFAULT_IMAGE} alt={product.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#071032]">{product.status || "Active"}</span>
                      {isSelected && <span className="rounded-full bg-amber-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">Selected</span>}
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">{product.category}</p>
                    <h4 className="mt-2 line-clamp-2 text-lg font-bold text-[#071032]">{product.title}</h4>
                    <p className="mt-2 text-sm text-neutral-600">{product.stone} · {product.shape} · {product.carat}</p>
                    <p className="mt-1 text-sm text-neutral-600">Style: {formatStyles(product.productStyle)}</p>
                    <p className="mt-2 text-sm text-neutral-600">SKU: {product.sku || "Not added"}</p>
                    <p className="mt-3 text-sm font-bold text-[#071032]">From {formatMoney(getFromPrice(product))}</p>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </>
    )}

    {productSectionMode === "add" && (
      <>
        {!addProductMode && (
          <div className="grid gap-6 md:grid-cols-2">
            <button
              onClick={() => {
                resetProductForm()
                setAddProductMode("single")
              }}
              className="rounded-[2rem] border border-neutral-200 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071032] text-3xl text-white">＋</div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-700">Single Add</p>
              <h3 className="mt-3 text-3xl font-bold text-[#071032]">Add Single Product</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-600">Open the full product form for one detailed product with images, video, SEO and metal-wise prices.</p>
            </button>

            <button
              onClick={() => {
                setAddProductMode("bulk")
                setEditingProductId(null)
              }}
              className="rounded-[2rem] border border-neutral-200 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071032] text-3xl text-white">▤</div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-700">Bulk Add</p>
              <h3 className="mt-3 text-3xl font-bold text-[#071032]">Bulk Add Products</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-600">Quickly add multiple products using line format. Detailed images/video can be added later from edit mode.</p>
            </button>
          </div>
        )}

        {addProductMode && (
          <div className="mb-6 flex justify-end">
            <button
              onClick={() => {
                setAddProductMode("")
                resetProductForm()
              }}
              className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-[#071032]"
            >
              Back To Add Options
            </button>
          </div>
        )}

        {addProductMode === "bulk" && (
          <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700">Bulk Add Products</p>
            <h3 className="mt-2 text-2xl font-bold text-[#071032]">Paste Multiple Products</h3>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Use one product per line. Format: Title | Category | Stone | Shape | 9K Price | 14K Price | 18K Price
            </p>
            <div className="mt-5">
              <TextArea
                label="Bulk Product Lines"
                value={bulkProductsText}
                onChange={setBulkProductsText}
                rows={10}
                placeholder={`2 CT Oval Ring | Engagement Rings | Lab-Grown Diamond | Oval | 2400 | 2800 | 3300\nRound Moissanite Ring | Moissanite Rings | Moissanite | Round | 350 | 450 | 650`}
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={addBulkProducts} className="rounded-full bg-[#071032] px-6 py-4 text-sm font-bold text-white">
                Add Bulk Products
              </button>
              <button onClick={() => setBulkProductsText("")} className="rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold text-[#071032]">
                Clear Bulk Text
              </button>
            </div>
            {productMessage && <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{productMessage}</div>}
          </div>
        )}

        {addProductMode === "single" && (
          <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700">Product Form</p>
                <h3 className="mt-2 text-2xl font-bold text-[#071032]">{editingProductId ? "Edit Product" : "Add Single Product"}</h3>
              </div>
              <span className="rounded-full bg-[#071032] px-4 py-2 text-xs font-bold text-white">
                {editingProductId ? "Edit Mode" : "New Product"}
              </span>
            </div>

            {editingProductId && (
              <div className="mt-4 rounded-2xl bg-amber-100 p-3 text-sm font-semibold text-amber-900">
                Editing product. Update details and click Update Product.
              </div>
            )}

            <div className="mt-6 space-y-6">
              <div className="rounded-3xl border border-neutral-200 bg-white p-5">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#071032]">Basic Product Details</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextInput label="Product Title" value={newProduct.title} onChange={(v) => handleProductChange("title", v)} placeholder="Example: 2 CT Oval Lab Diamond Ring" />
                  <TextInput label="SKU / Product Code" value={newProduct.sku || ""} onChange={(v) => handleProductChange("sku", v)} placeholder="Example: ARTH-RG-001" />
                  <SelectBox label="Product Type" value={newProduct.productType || "Ring"} onChange={(v) => handleProductChange("productType", v)} options={["Ring", "Earrings", "Bracelet", "Necklace", "Pendant", "Diamond", "Gift"]} />
                  <SelectBox label="Category" value={newProduct.category} onChange={(v) => handleProductChange("category", v)} options={adminCategories} />
                  {shouldShowJewelleryStyle(newProduct) && (
                    <CheckboxMultiSelect
                      label={getJewelleryStyleLabel(newProduct)}
                      values={newProduct.productStyle}
                      onChange={(values) => handleProductChange("productStyle", values)}
                      options={getJewelleryStyleOptions(newProduct)}
                    />
                  )}
                  <TextInput label="Collection Name" value={newProduct.collection || ""} onChange={(v) => handleProductChange("collection", v)} placeholder="Example: Bridal Classics" />
                  <SelectBox label="Stock Status" value={newProduct.status} onChange={(v) => handleProductChange("status", v)} options={["Active", "Inactive"]} />
                </div>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-5">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#071032]">Diamond / Stone Details</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <SelectBox label="Stone Type" value={newProduct.stone} onChange={(v) => handleProductChange("stone", v)} options={["Lab-Grown Diamond", "Moissanite"]} />
                  <SelectBox label="Shape" value={newProduct.shape} onChange={(v) => handleProductChange("shape", v)} options={shapes} />
                  <TextInput label="Carat / Look" value={newProduct.carat} onChange={(v) => handleProductChange("carat", v)} placeholder="Example: 1.50 CT" />
                  <TextInput label="Diamond Count" value={newProduct.diamondCount || ""} onChange={(v) => handleProductChange("diamondCount", v)} placeholder="Example: 21" />
                  <TextInput label="Certification" value={newProduct.certification || ""} onChange={(v) => handleProductChange("certification", v)} placeholder="Example: IGI Certified" />
                  {String(newProduct.productType || "").toLowerCase() !== "diamond" && (
                    <TextInput label="Ring Size / Size Detail" value={newProduct.ringSize || ""} onChange={(v) => handleProductChange("ringSize", v)} placeholder="Example: US 7 Customizable" />
                  )}
                  <TextInput label="Dimensions" value={newProduct.dimensions || ""} onChange={(v) => handleProductChange("dimensions", v)} placeholder="Example: 12 × 8 × 4 mm" />
                  {String(newProduct.productType || "").toLowerCase() !== "diamond" && (
                    <SelectBox label="Default Gold Color" value={newProduct.goldColor} onChange={(v) => handleProductChange("goldColor", v)} options={goldColors} />
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-amber-900">Manual Metal Prices in USD</p>
                <p className="mb-4 text-xs text-amber-800">No formula. Enter backend/admin prices manually for each metal.</p>
                <div className="grid gap-4 md:grid-cols-3">
                  {metalOptions.map((metalName) => (
                    <TextInput key={metalName} label={`${metalName} Price`} value={newProduct.metalPrices?.[metalName] ?? ""} onChange={(v) => handleMetalPriceChange(metalName, v)} placeholder="Enter price" type="number" />
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-5">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#071032]">Description & SEO</p>
                <div className="grid gap-4">
                  <TextArea label="Product Description" value={newProduct.description} onChange={(v) => handleProductChange("description", v)} placeholder="Write premium product description" rows={5} />
                  <TextInput label="SEO Title" value={newProduct.seoTitle || ""} onChange={(v) => handleProductChange("seoTitle", v)} placeholder="SEO title for product page" />
                  <TextInput label="Meta Description" value={newProduct.metaDescription || ""} onChange={(v) => handleProductChange("metaDescription", v)} placeholder="Short meta description" />
                  <TextInput label="Tags / Keywords" value={newProduct.tags || ""} onChange={(v) => handleProductChange("tags", v)} placeholder="ring, lab diamond, engagement, gift" />
                </div>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-5">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#071032]">Product Gallery & Video</p>
                <div className="grid gap-4">
                  {[0, 1, 2, 3].map((index) => (
                    <ImageUpload key={index} label={`Product Image ${index + 1}`} value={newProduct.images?.[index] || ""} onChange={(v) => handleProductImageChange(index, v)} />
                  ))}
                  <VideoUpload label="Product Video Upload" value={newProduct} onChange={handleProductVideoChange} />
                </div>
              </div>
            </div>

            <button onClick={saveProduct} className="mt-6 w-full rounded-full bg-[#071032] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white">
              {editingProductId ? "Update Product" : "Add Product"}
            </button>
            {editingProductId && (
              <button onClick={resetProductForm} className="mt-3 w-full rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold text-neutral-950">
                Cancel Edit
              </button>
            )}
            <button onClick={resetStarterProducts} className="mt-3 w-full rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold text-neutral-950">
              Restore Starter Products
            </button>
            <button onClick={clearSavedBrowserData} className="mt-3 w-full rounded-full bg-red-600 px-6 py-4 text-sm font-bold text-white">
              Clear Saved Browser Data
            </button>
            {productMessage && <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{productMessage}</div>}
          </div>
        )}
      </>
    )}
  </>
)}

{activeAdminSection === "quotes" && (
  <>
    <div className="mb-6 rounded-[2rem] border border-amber-200 bg-amber-50 p-5">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-800">Quote Requests</p>
      <h3 className="mt-2 text-2xl font-bold text-[#071032]">Manage Customer Quote Requests</h3>
      <p className="mt-2 text-sm leading-6 text-neutral-700">
        This section is separate from products. All quote requests from product pages will appear here.
      </p>
    </div>

    <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-bold">Quote Request List</h3>
          <p className="mt-1 text-sm text-neutral-600">Total quote requests: {quoteRequests.length}</p>
        </div>
        {quoteRequests.length > 0 && (
          <button onClick={clearAllQuoteRequests} className="rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white">
            Clear All Quotes
          </button>
        )}
      </div>

      {quoteRequests.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
          <p className="font-bold">No quote requests yet.</p>
          <p className="mt-2 text-sm text-neutral-600">When customers click Request Quote on a product, their requests will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {quoteRequests.map((quote) => (
            <div key={quote.id} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start">
                {quote.productImage && <img src={quote.productImage} alt={quote.productTitle} className="h-24 w-24 rounded-2xl object-cover" />}
                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-bold text-white">{quote.id}</span>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{quote.status || "New Quote Request"}</span>
                  </div>
                  <p className="font-bold text-[#071032]">{quote.productTitle}</p>
                  {quote.productPrice && <p className="mt-1 text-sm font-bold text-neutral-700">{quote.productPrice}</p>}
                  <div className="mt-4 grid gap-1 text-sm text-neutral-700">
                    <p><b>Customer:</b> {quote.customerName}</p>
                    <p><b>Email:</b> {quote.email}</p>
                    <p><b>Phone:</b> {quote.phone}</p>
                    <p><b>Country:</b> {quote.country}</p>
                    <p><b>Date:</b> {quote.createdAt}</p>
                    <p><b>Message:</b> {quote.message}</p>
                  </div>
                </div>
                <button onClick={() => deleteQuoteRequest(quote.id)} className="rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-700">
                  Delete Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </>
)}</div></section>
      )}

      <section id="custom" className="py-20"><div className="mx-auto max-w-7xl px-6"><div className="mb-12 text-center"><p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">Buyer Trust</p><h2 className="mt-4 text-4xl font-bold">Why Customers Trust Us</h2></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{["Lab-Grown Diamond & Moissanite Only", "Manual Metal-wise Pricing", "Worldwide Shipping", "Secure Payment", "Customization Available", "Admin Managed Products"].map((item) => <div key={item} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"><p className="text-lg font-semibold">✓ {item}</p></div>)}</div></div></section>

      {isSearchOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center bg-black/45 px-4 py-12 backdrop-blur-sm">
          <div className="max-h-[86vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 px-7 py-5">
              <h3 className="font-serif text-2xl font-bold text-[#071032]">Search</h3>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-3xl leading-none text-[#071032]"
              >
                ×
              </button>
            </div>

            <div className="border-b border-neutral-200 px-7 py-5">
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-neutral-400">⌕</span>
                <input
                  autoFocus
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search jewelry, rings, earrings, bracelets..."
                  className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-4 pl-14 pr-5 text-base outline-none focus:border-[#071032] focus:bg-white"
                />
              </div>
            </div>

            <div className="grid gap-8 px-7 py-7 lg:grid-cols-[240px_1fr]">
              <div>
                <div className="space-y-1">
                  {searchSuggestions.map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchText(term)}
                      className="flex w-full items-center justify-between border-b border-neutral-200 py-3 text-left text-sm text-neutral-700 hover:text-[#071032]"
                    >
                      <span>{term}</span>
                      <span>↗</span>
                    </button>
                  ))}
                </div>

                <div className="mt-10">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-500">Suggestions</p>
                  <div className="flex flex-wrap gap-2">
                    {searchChips.map((chip) => (
                      <button
                        key={chip}
                        onClick={() => setSearchText(chip)}
                        className="rounded-full bg-neutral-100 px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-[#071032] hover:text-white"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-bold uppercase tracking-wide text-neutral-600">Top Picks</p>
                  <a href="#shop" onClick={() => setIsSearchOpen(false)} className="text-sm font-bold text-[#071032]">View All ›</a>
                </div>

                {searchPopupProducts.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-neutral-300 p-8 text-center text-neutral-600">No products found.</div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {searchPopupProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => {
                          setSelectedProduct(product)
                          setIsSearchOpen(false)
                        }}
                        className="group text-left"
                      >
                        <div className="overflow-hidden bg-neutral-100">
                          <img
                            src={product.image || DEFAULT_IMAGE}
                            alt={product.title}
                            className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-4 line-clamp-2 font-serif text-base font-bold leading-6 text-[#071032]">{product.title}</p>
                        <p className="mt-1 text-sm text-neutral-600">{product.stone} · {product.shape}</p>
                        <p className="mt-2 text-sm font-bold text-[#071032]">From {formatMoney(getFromPrice(product))}</p>
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-7 border-t border-neutral-200 pt-6">
                  <button
                    onClick={() => {
                      setIsSearchOpen(false)
                      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="rounded-full bg-[#071032] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white"
                  >
                    Search All Products
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCartOpen && <div className="fixed inset-0 z-[90] bg-black/50"><div className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl"><div className="flex items-center justify-between border-b border-neutral-200 p-5"><div><h3 className="text-2xl font-bold">Your Cart</h3><p className="mt-1 text-sm text-neutral-500">{cartItems.length} item in cart</p></div><button onClick={() => setIsCartOpen(false)} className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white">Close</button></div><div className="flex-1 overflow-y-auto p-5">{cartItems.length === 0 ? <div className="rounded-3xl border border-dashed border-neutral-300 p-8 text-center"><p className="text-lg font-bold">Your cart is empty.</p></div> : <div className="space-y-4">{cartItems.map((item) => <div key={item.id} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-4"><div className="flex items-start gap-4"><img src={item.image || DEFAULT_IMAGE} alt={item.title} className="h-24 w-24 rounded-2xl object-cover" /><div className="flex-1"><p className="font-bold">{item.title}</p><p className="mt-2 text-sm text-neutral-600">{item.metal} · {item.goldColor} · {item.ringSize}</p><p className="mt-3 text-lg font-bold">{formatMoney(item.priceUsd)}</p></div><button onClick={() => removeCartItem(item.id)} className="rounded-full bg-red-100 px-3 py-2 text-xs font-bold text-red-700">Remove</button></div></div>)}</div>}</div><div className="border-t border-neutral-200 p-5"><div className="mb-3 flex items-center justify-between"><span>Subtotal</span><span className="font-bold">{formatMoney(subtotalUsd)}</span></div><div className="mb-3 flex items-center justify-between"><span>Shipping</span><span className="font-bold">{formatMoney(shippingUsd)}</span></div><div className="mb-5 flex items-center justify-between border-t border-neutral-200 pt-3"><span className="text-lg font-bold">Final Total</span><span className="text-2xl font-bold">{formatMoney(finalTotalUsd)}</span></div><button onClick={() => { setIsCartOpen(false); openRingBuilderPage() }} className="w-full rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white">Go to Checkout</button>{cartItems.length > 0 && <button onClick={clearCart} className="mt-3 w-full rounded-full bg-red-600 px-6 py-4 text-sm font-bold text-white">Clear Cart</button>}</div></div></div>}
      {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={addProductToCart} onRequestQuote={openQuoteForm} formatMoney={formatMoney} />}
      {quoteProduct && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-4"><div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Request Quote</p><h2 className="mt-2 text-3xl font-bold">{quoteProduct.title}</h2></div><button onClick={() => { setQuoteProduct(null); setQuoteMessage("") }} className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white">Close</button></div><div className="grid gap-4"><TextInput label="Full Name" value={quoteForm.fullName} onChange={(v) => handleQuoteChange("fullName", v)} placeholder="Full name" /><TextInput label="Email" value={quoteForm.email} onChange={(v) => handleQuoteChange("email", v)} placeholder="Email" /><TextInput label="Phone / WhatsApp" value={quoteForm.phone} onChange={(v) => handleQuoteChange("phone", v)} placeholder="Phone" /><SelectBox label="Country" value={quoteForm.country} onChange={(v) => handleQuoteChange("country", v)} options={countries} /><TextArea label="Quote Message" value={quoteForm.message} onChange={(v) => handleQuoteChange("message", v)} placeholder="Message" rows={4} /><button onClick={submitQuoteRequest} className="rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white">Submit Quote Request</button>{quoteMessage && <div className="rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">{quoteMessage}</div>}</div></div></div>}
      <footer id="contact" className="bg-neutral-950 py-10 text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center"><div><h3 className="text-xl font-bold">{brandContent.brandName}</h3><p className="mt-2 text-neutral-400">{brandContent.footerText || "Premium Lab-Grown Diamond & Moissanite Jewellery"}</p></div><div className="text-sm text-neutral-400">Shipping Policy · Return Policy · Warranty · Privacy · Terms</div></div></footer>
    </div>
  )
}


export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

/* eslint-disable no-mixed-spaces-and-tabs */
const navLinks = [
 {
	id: "cocktails",
	title: "Cocktails",
 },
 {
	id: "about",
	title: "About Us",
 },
 {
	id: "work",
	title: "The Art",
 },
 {
	id: "contact",
	title: "Contact",
 },
];

const cocktailLists = [
 {
	name: "Chapel Hill Shiraz",
	country: "AU",
	detail: "Battle",
	price: "$10",
 },
 {
	name: "Caten Malbee",
	country: "AU",
	detail: "Battle",
	price: "$49",
 },
 {
	name: "Rhino Pale Ale",
	country: "CA",
	detail: "750 ml",
	price: "$20",
 },
 {
	name: "Irish Guinness",
	country: "IE",
	detail: "600 ml",
	price: "$29",
 },
];

const mockTailLists = [
 {
	name: "Tropical Bloom",
	country: "US",
	detail: "Battle",
	price: "$10",
 },
 {
	name: "Passionfruit Mint",
	country: "US",
	detail: "Battle",
	price: "$49",
 },
 {
	name: "Citrus Glow",
	country: "CA",
	detail: "750 ml",
	price: "$20",
 },
 {
	name: "Lavender Fizz",
	country: "IE",
	detail: "600 ml",
	price: "$29",
 },
];

const profileLists = [
 {
	imgPath: "/images/profile1.png",
 },
 {
	imgPath: "/images/profile2.png",
 },
 {
	imgPath: "/images/profile3.png",
 },
 {
	imgPath: "/images/profile4.png",
 },
];

const featureLists = [
 "Perfectly balanced blends",
 "Garnished to perfection",
 "Ice-cold every time",
 "Expertly shaken & stirred",
];

const goodLists = [
 "Handpicked ingredients",
 "Signature techniques",
 "Bartending artistry in action",
 "Freshly muddled flavors",
];

const storeInfo = {
 heading: "Where to Find Us",
 address: "456, Raq Blvd. #404, Los Angeles, CA 90210",
 contact: {
	phone: "(555) 987-6543",
	email: "hello@jsmcocktail.com",
 },
};

const openingHours = [
 { day: "Mon–Thu", time: "11:00am – 12am" },
 { day: "Fri", time: "11:00am – 2am" },
 { day: "Sat", time: "9:00am – 2am" },
 { day: "Sun", time: "9:00am – 1am" },
];

const socials = [
 {
	name: "Instagram",
	icon: "/images/insta.png",
	url: "#",
 },
 {
	name: "X (Twitter)",
	icon: "/images/x.png",
	url: "#",
 },
 {
	name: "Facebook",
	icon: "/images/fb.png",
	url: "#",
 },
];

const sliderLists = [
 {
	id: 1,
	name: "Classic Mojito",
	image: "/images/drink1.png",
	title: "Simple Ingredients, Bold Flavor",
	description:
	 "Made with tequila, lime juice, and orange liqueur, the Margarita is easy to make and full of character. Add a salted rim for the perfect drink on summer nights.",
 },
 {
	id: 2,
	name: "Raspberry Mojito",
	image: "/images/drink2.png",
	title: "A Zesty Classic That Never Fails",
	description:
	 "The Margarita is a classic that balances tangy lime, smooth tequila, and a touch of sweetness. Shaken, frozen, or on the rocks—it’s always crisp & refreshing.",
 },
 {
	id: 3,
	name: "Violet Breeze",
	image: "/images/drink3.png",
	title: "Simple Ingredients, Bold Flavor",
	description:
	 "Made with tequila, lime juice, and orange liqueur, the Margarita is easy to make and full of character. Add a salted rim for the perfect drink on summer nights.",
 },
 {
	id: 4,
	name: "Curacao Mojito",
	image: "/images/drink4.png",
	title: "Crafted With Care, Poured With Love",
	description:
	 "Each cocktail is made with fresh ingredients and a passion for perfecting every pour, whether you're celebrating or simply relaxing.",
 },
];

// Hero text (change only this to update hero copy — hero layout stays the same)
const heroCopy = {
  tagline: "Cool . Crisp . Classic",
  subtitle: "Embrace the Vibe. Sip the Spirit.",
  description:
    "Every cocktail on our bar menu has handcrafted ingredients, made with fresh and flawless ingredients — designed to delight your senses.",
  cta: "View Cocktails",
};

// New sections (below hero) — copy
const section3DCopy = {
  title: "Craft in Motion",
  subtitle: "Where every pour tells a story.",
};

const sectionVideoCopy = {
  title: "Behind the Bar",
  subtitle: "See the craft in action.",
};

const sectionGalleryCopy = {
  title: "Moments",
  subtitle: "Fresh ingredients. Perfect pours.",
};

// The ART section (cocktail glass cutout + under-img)
const artSectionCopy = {
  title: "The ART",
  tagline: "Sip-Worthy Perfection",
  leftLines: [
    "Fresh ingredients",
    "Cream of the crop",
    "Distinctive follow-through",
    "As it pours.",
  ],
  bullets: ["Fork", "Clean", "Hard", "Room"],
};

// Signature pours (horizontal scroll)
const signaturePoursCopy = {
  title: "Signature Pours",
  subtitle: "Scroll to explore.",
};

// About Us section
const aboutSectionCopy = {
  headline: "Our Story",
  story:
    "We believe the best drinks start with the finest ingredients and a passion for craft. Every pour is a moment worth savoring.",
};

// Asset paths for new sections (from public/readme, public/images, public/videos)
const galleryImages = [
  "/images/abt1.png",
  "/images/abt2.png",
  "/images/abt3.png",
  "/images/abt4.png",
  "/images/abt5.png",
  "/images/under-img.jpg",
  "/images/abt3.png",
  "/images/abt4.png",
];

export {
  navLinks,
  cocktailLists,
  mockTailLists,
  profileLists,
  featureLists,
  goodLists,
  openingHours,
  storeInfo,
  socials,
  sliderLists,
  heroCopy,
  section3DCopy,
  sectionVideoCopy,
  sectionGalleryCopy,
  artSectionCopy,
  aboutSectionCopy,
  signaturePoursCopy,
  galleryImages,
};
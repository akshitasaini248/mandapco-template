export const content = {
  businessName: "MandapCo",
  tagline: "Hum shaadiyon ko yaadon mein badalte hain",
  city: "Jaipur",

  gallery: [
    { image: "/gallery/1.png", caption: "Floral Mandap" },
    { image: "/gallery/2.png", caption: "Entrance Décor" },
    { image: "/gallery/3.png", caption: "Mehndi Setup" },
    { image: "/gallery/4.png", caption: "Garden Entrance" },
    { image: "/gallery/5.png", caption: "Palace Mandap" },
    { image: "/gallery/6.png", caption: "Haldi & Mehndi" },
  ],

  // WhatsApp: 91 ke saath number, bina + aur space ke. Example: "919876543210"
  whatsappNumber: "91xxxxxxxxxx",
  whatsappMessage: "Namaste! Mujhe apni shaadi ke décor ke liye free quote chahiye.",

  services: [
    { title: "Mandap & Stage", desc: "Royal mandap aur stage designs aapki theme ke hisaab se." },
    { title: "Floral Décor", desc: "Taaza phoolon se entrance, pathway aur table setup." },
    { title: "Sangeet & Mehndi", desc: "Rangeen aur fun setups jo photos mein khoob jachte hain." },
    { title: "Lighting", desc: "Warm fairy lights se lekar grand chandeliers tak." },
  ],

  // SAMPLE DATA: apni asli prices se badal lein
  packages: [
    { name: "Silver", price: "₹1.5L", items: ["Mandap setup", "Basic floral", "Entrance décor"] },
    { name: "Gold", price: "₹3L", items: ["Premium mandap", "Full floral", "Lighting", "Sangeet stage"] },
    { name: "Royal", price: "₹6L+", items: ["Custom design", "Destination setup", "Full event décor", "Dedicated team"] },
  ],

  // SAMPLE DATA: apne asli customers ke reviews se badal lein
  testimonials: [
    { name: "Priya & Rohan", text: "Humari shaadi ka mandap bilkul sapne jaisa tha." },
    { name: "Anjali Sharma", text: "Time pe setup, budget mein, team bahut professional thi." },
    { name: "Vikram Singh", text: "Destination wedding Jaipur mein tha, sab smooth raha." },
  ],

  faqs: [
    { q: "Kya aap destination weddings karte hain?", a: "Haan, Rajasthan ke baahar bhi." },
    { q: "Booking kitne din pehle karni chahiye?", a: "Kam se kam 3-4 mahine pehle." },
    { q: "Kya design customize ho sakta hai?", a: "Bilkul, aapki theme aur budget ke hisaab se." },
  ],
};

export const whatsappLink = () =>
  `https://wa.me/${content.whatsappNumber}?text=${encodeURIComponent(content.whatsappMessage)}`;
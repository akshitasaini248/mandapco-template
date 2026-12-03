export const content = {
  businessName: "MandapCo",
  tagline: "Hum shaadiyon ko yaadon mein badalte hain",
  city: "Jaipur",
   gallery: [
    { image: "/gallery/1.jpg", caption: "Royal mandap, Jaipur" },
    { image: "/gallery/2.jpg", caption: "Floral entrance" },
    { image: "/gallery/3.jpg", caption: "Sangeet stage" },
    { image: "/gallery/4.jpg", caption: "Mehndi setup" },
    { image: "/gallery/5.jpg", caption: "Lighting décor" },
    { image: "/gallery/6.jpg", caption: "Destination wedding" },
  ],
  whatsappNumber: "918955604950",
  whatsappMessage: "Namaste! Mujhe apni shaadi ke décor ke liye free quote chahiye.",

  services: [
    { title: "Mandap & Stage", desc: "Royal mandap aur stage designs aapki theme ke hisaab se." },
    { title: "Floral Décor", desc: "Taaza phoolon se entrance, pathway aur table setup." },
    { title: "Sangeet & Mehndi", desc: "Rangeen aur fun setups jo photos mein khoob jachte hain." },
    { title: "Lighting", desc: "Warm fairy lights se lekar grand chandeliers tak." },
  ],

  packages: [
    { name: "Silver", price: "₹1.5L", items: ["Mandap setup", "Basic floral", "Entrance décor"] },
    { name: "Gold", price: "₹3L", items: ["Premium mandap", "Full floral", "Lighting", "Sangeet stage"] },
    { name: "Royal", price: "₹6L+", items: ["Custom design", "Destination setup", "Full event décor", "Dedicated team"] },
  ],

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
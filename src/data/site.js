const address = 'Shop No. 04, Vaibhav Laxmi Crown 83, Shiv Smruti Society, Tagore Nagar Rd, Ashok Nagar, Vikhroli East, Mumbai, Maharashtra 400083'
export const site = {
  name: 'Mumbai Juice House',
  nameMr: 'मुंबई ज्यूस हाऊस',
  headline: "Mumbai's Juiciest Secret",
  tagline: 'Come taste the freshness of Mumbai!', // painted on the shop counter
  intro: 'Fresh juices, loaded milkshakes, sizzling fast food and more, right in the heart of Vikhroli.',
  about: [
    'Mumbai Juice House brings together the best of Mumbai\'s street food culture at one counter on Tagore Nagar Road.',
    'Fresh fruit juices and creamy milkshakes on one side, pizza, sandwiches and burgers on the other. Stop by between classes, after work or with the family.',
  ],
  address,
  phoneDisplay: '086929 89239',
  phoneE164: '+918692989239',
  hours: '', // e.g. '10 am to 11 pm, every day'. Hidden while empty.
  swiggy: 'https://www.swiggy.com/restaurants/mumbai/vikhroli-east/mumbai-juice-house-1433071/dineout',
  directions: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Mumbai Juice House, ' + address),
  mapEmbed: '', // paste the verified Google Maps embed URL
  socials: [], // { label: 'Instagram', url: '' }
  reviews: [], // { name, rating, date, source, text } - section hidden while empty
  highlights: [
    { name: 'Mumbai Juice House Special Pizza', price: '₹200 / ₹240', tag: 'house special' },
    { name: 'MJH Special Burger', price: '₹150', tag: 'house special' },
    { name: 'Mango Milkshake', price: '₹130', tag: 'thick and fruity' },
    { name: 'Peri Peri Fries', price: '₹120', tag: 'with a kick' },
    { name: 'Kesar Vanilla Milkshake', price: '₹80', tag: 'saffron sweet' },
    { name: 'Special Platter', price: '₹270', tag: 'full combo' },
  ],
  platter: { price: 270, includes: ['Veg Cheese Toast Sandwich', 'Garlic Bread', 'Fries', 'Lemon or Mint Mojito'] },
  gallery: [
    { src: 'storefront', w: 840, h: 792, alt: 'Shop front with the red and yellow signboard and order counter' },
    { src: 'signboard', w: 838, h: 304, alt: 'The yellow Marathi signboard reading Mumbai Juice House' },
    { src: 'interior', w: 458, h: 235, alt: 'Orange kitchen interior with hanging lamps' },
    { src: 'counter', w: 450, h: 252, alt: 'Counter board listing juices, milkshakes, pizza, sandwiches and burgers' },
  ],
}

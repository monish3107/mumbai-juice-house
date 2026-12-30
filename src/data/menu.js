// Every price below is from PRD section 4 (menu boards). Edit here only.
// Format: "Name|price" or "Name|first|second" ("-" = not offered).
const list = (s) => s.trim().split('\n').map((l) => {
  const [name, ...p] = l.split('|')
  return { name, prices: p.map((x) => (x === '-' ? null : Number(x))) }
})

const pizzaNames = ['Tomato','Plain Cheese','Veg','Corn Cheese','Bell Pepper','Schezwan','Paneer Veg Cheese','Pasta','Paneer Makhani Cheese','Paneer Tikka','Cheese Burst','Mumbai Juice House Special']
const pizzaPrices = [[100,140],[120,160],[120,160],[130,170],[140,180],[140,180],[150,190],[160,200],[160,200],[170,210],[180,220],[200,240]]

export const categories = [
  { id: 'juice', tab: 'Juice', title: 'Juice', items: list(`
Aamla|40
ABC (Apple Beetroot Carrot)|120
All India|70
Apple|80
Blackberry|150
Beetroot|50
Carrot|50
Cocktail|80
Chiku|70
Dragon|130
Fresh Lemon|20
Ganga Jamuna|90
Ginger Lemon|50
Guava|60
Grapes|120
Kiwi|120
Kokam|50
Maramari|80
Muskmelon|60
Sweet Lemon|70
Orange|90
Pineapple|70
Pineapple Anar|100
Pomegranate|100
Sikandar Sarbat|50
Watermelon|60
Watermelon Anar|100`) },
  { id: 'shakes', tab: 'Milkshakes', title: 'Milkshakes', items: list(`
Anjeer Milkshake|140
Apple Milkshake|100
Avocado Milkshake|170
Badam Milkshake|180
Banana Milkshake|60
Chiku Milkshake|80
Chocolate Milkshake|90
Cocktail Milkshake|100
Coconut Crunch|120
Coconut Punch|120
Cold Coffee|80
Custard Apple Milkshake|150
Cashew Anjeer Milkshake|180
Cashew Milkshake|180
Dates Milkshake|140
Dragon Milkshake|180
Dry Fruits Milkshake|180
Grapes Milkshake|140
Guava Milkshake|100
Kit Kat Milkshake|140
Kiwi Milkshake|150
Mango Milkshake|130
Muskmelon Milkshake|80
Oreo Chocolate Milkshake|80
Papaya Milkshake|80
Peach Milkshake|150
Pineapple Milkshake|100
Strawberry Milkshake|130
Watermelon Milkshake|80`) },
  { id: 'choco', tab: 'Chocolate Milkshakes', title: 'Chocolate milkshakes', items: list(`
Banana Chocolate Milkshake|100
Cashew Anjeer Chocolate Milkshake|200
Chiku Chocolate Milkshake|130
Chiku Oreo Chocolate Milkshake|100
Chocolate Crush Chocolate Milkshake|100
Coffee Crush Chocolate Milkshake|100
Custard Apple Chocolate Milkshake|160
Custard Apple Dry Chocolate Milkshake|220
Dry Fruit Chocolate Milkshake|200
Go Green Chocolate Milkshake|130
Kiwi Crush Chocolate Milkshake|130
Strawberry Dry Chocolate Milkshake|200
Vanilla Chocolate Milkshake|150`) },
  { id: 'vanilla', tab: 'Vanilla Milkshakes', title: 'Vanilla milkshakes', items: list(`
Anjeer Vanilla Milkshake|170
Apple Vanilla Milkshake|120
Avocado Vanilla Milkshake|200
Banana Vanilla Milkshake|90
Butterscotch Vanilla Milkshake|80
Cashew Anjeer Vanilla Milkshake|220
Cashew Vanilla Milkshake|220
Chiku Vanilla Milkshake|120
Coffee Vanilla Milkshake|100
Custard Apple Vanilla Milkshake|160
Dates Vanilla Milkshake|160
Dry Fruits Vanilla Milkshake|220
Guava Vanilla Milkshake|110
Kesar Vanilla Milkshake|80
Kiwi Vanilla Milkshake|180
Mango Vanilla Milkshake|160
Oreo Vanilla Milkshake|120
Peach Vanilla Milkshake|180
Rose Vanilla Milkshake|80
Strawberry Vanilla Milkshake|160
Vanilla Milkshake|120`) },
  { id: 'cream', tab: 'Cream & Blossom', title: 'Cream milkshakes and blossoms', items: list(`
Custard Apple Cream|200
Strawberry Cream|200
Anjeer Cream|200
Mango Cream|200
Summer Blossom|120
Pineapple Blossom|100
Watermelon Blossom|100`) },
  { id: 'mojito', tab: 'Mojito', title: 'Mojitos and sodas', note: 'Non-alcoholic', items: list(`
Black Coraco|70
Fresh Lemon Soda|30
Fresh Lemon Mint|30
Guava|80
Jeera Masala Soda|70
Kairi Panna|70
Lichi|80
Masala Kacchi Kairi|70
Masala Kala Khatta|70
Orange Mojito|100
Watermelon Mojito|100`) },
  { id: 'pizza', tab: 'Pizza', title: 'Pizza', columns: ['Regular', 'Big size'], items: pizzaNames.map((n, i) => ({ name: `${n} Pizza`, prices: pizzaPrices[i] })) },
  { id: 'burger', tab: 'Burger', title: 'Burgers', items: list(`
Veg Burger|90
Tandoor Mayo Veg Cheese|110
Mexican Burger|120
Smoky Peri Peri Burger|130
Double Cheese Tikki Burger|150
Paneer Tikki Burger|150
MJH Special Burger|150`) },
  { id: 'fries', tab: 'Fries', title: 'French fries', items: list(`
Plain Fries|100
Peri Peri Fries|120
Cheese Fries|130
Tandoori Chilli Fries|130
Chipotle Fries|130
Peri Peri With Cheese Fries|150
Peri Peri With Chipotle|150
Smoky Peri Peri Fries|150
Pizza Fries|150`) },
  { id: 'sandwich', tab: 'Sandwich', title: 'Sandwiches', columns: ['Regular', 'Toast'], items: list(`
Chutney Sandwich|30|40
Aloo Sandwich|30|40
Veg Sandwich|30|40
Masala Sandwich|30|40
Jam Sandwich|30|40
Chocolate Sandwich|-|60
Bread Butter|30|35`) },
  { id: 'cheese', tab: 'Sandwich', title: 'Cheese sandwiches', columns: ['Regular', 'Toast'], items: list(`
Veg Cheese Sandwich|60|75
Aloo Cheese Sandwich|60|75
Plain Cheese Sandwich|60|75
Masala Cheese Sandwich|60|85
Chilli Cheese Sandwich|-|80
Mayo Veg Cheese Sandwich|-|90
Paneer Veg Cheese|-|110
Paneer Makhni Cheese|-|125
Corn Cheese Sandwich|-|125
Paneer Corn Cheese|-|140
Melting Cheese Sandwich|-|160
Open Cheese Sandwich|-|140
Paneer Bhurji Cheese Sandwich|-|150`) },
  { id: 'grill', tab: 'Grill Sandwich', title: 'Grill sandwiches', note: '3 layer', items: list(`
Plain Cheese Grill|110
Aloo Cheese Grill|110
Veg Cheese Grill|120
Chilli Cheese Grill|120
Masala Cheese Grill|140
Paneer Makhni Grill|150
Mayo Veg Cheese Grill|150
Corn Cheese Grill|150
Peri Peri Cheese Grill|150
Tandoor Cheese Grill|150
Pahadi Cheese Grill|180
Melting Cheese Grill|220`) },
  { id: 'kulcha', tab: 'Kulcha', title: 'Kulcha sandwiches', items: list(`
Plain Kulcha|90
Cheese Garlic Kulcha|110
Veg Corn Cheese Kulcha|120
Paneer Veg Cheese Kulcha|130
Masala Cheese Kulcha|130
Paneer Makhni Cheese Kulcha|140`) },
  { id: 'other', tab: 'Other Special', title: 'Other specials', items: list(`
Mayo Wafer Pav|20
Tandoor Mayo Wafer Pav|30
Cheese Wafer Pav|40
Melting Cheese Wafer Pav|80
Garlic Bread|90
Garlic Pizza Bread|120
Veg Cheese Panini|90
Paneer Panini|100
Cheese Garlic Panini|110
Masala Cheese Panini|120
Cheese Nuggets|150
Special Platter|270`) },
  { id: 'hot', tab: 'Beverages', title: 'Hot beverages', items: list(`
Elaichi Tea|20
Coffee|30
Tea & Ban Maska Combo|50`) },
]

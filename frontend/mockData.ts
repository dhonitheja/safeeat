import { Restaurant, User, UserRole, LogStatus } from './types';

export const users: User[] = [
  {
    id: 'u1',
    name: 'Sarah (Worker)',
    role: UserRole.WORKER,
    assignedStoreId: '1',
    avatar: 'https://i.pravatar.cc/150?u=1'
  },
  {
    id: 'u2',
    name: 'Mike (Manager)',
    role: UserRole.MANAGER,
    assignedStoreId: '1',
    avatar: 'https://i.pravatar.cc/150?u=2'
  },
  {
    id: 'u3',
    name: 'Lisa (Regional GM)',
    role: UserRole.GENERAL_MANAGER,
    assignedRegion: 'Northeast',
    avatar: 'https://i.pravatar.cc/150?u=3'
  },
  {
    id: 'u4',
    name: 'John (Owner)',
    role: UserRole.OWNER,
    avatar: 'https://i.pravatar.cc/150?u=4'
  }
];

export const initialRestaurants: Restaurant[] = [
  {
    id: '1',
    name: "Dunkin' Donuts - Boston Central",
    type: "Coffee & Bakery",
    region: "Northeast",
    description: "Long-running chain serving signature breakfast items & a variety of coffee drinks.",
    image: "https://picsum.photos/400/300?random=1",
    rating: 4.5,
    safetyScore: 98,
    safetyGrade: 'A',
    address: "123 Main St, Boston, MA",
    managerName: "Mike Anderson",
    managerImage: "https://i.pravatar.cc/150?u=2",
    menu: [
      { id: 'm1', name: 'Iced Coffee', description: 'Freshly brewed and full of flavor.', price: 3.49, calories: 15, image: 'https://picsum.photos/200/200?random=10' },
      { id: 'm2', name: 'Bacon Egg & Cheese', description: 'On a toasted bagel of your choice.', price: 5.29, calories: 520, image: 'https://picsum.photos/200/200?random=11' },
      { id: 'm3', name: 'Munchkins', description: 'Assorted donut hole treats.', price: 6.99, calories: 350, image: 'https://picsum.photos/200/200?random=12' },
      { id: 'm4', name: 'Hash Browns', description: 'Lightly seasoned and golden brown.', price: 1.99, calories: 140, image: 'https://picsum.photos/200/200?random=13' }
    ],
    awards: [
      { id: 'a1', title: 'Gold Standard Safety', organization: 'SafeEats Global', year: '2025', type: 'safety' },
      { id: 'a2', title: 'Best Morning Coffee', organization: 'Boston Weekly', year: '2024', type: 'quality' },
      { id: 'a3', title: 'Community Hero', organization: 'Local Chamber', year: '2023', type: 'service' }
    ],
    reviews: [
      { id: 'r1', author: 'Alice M.', rating: 5, date: '2026-02-10', text: 'Always fresh and the staff is super friendly. Love seeing the safety grade!', verified: true },
      { id: 'r2', author: 'Bob D.', rating: 4, date: '2026-02-12', text: 'Good coffee, but the line can be long in the morning.', verified: false }
    ],
    deliveryOptions: [
      { name: 'DoorDash', url: '#' },
      { name: 'UberEats', url: '#' },
      { name: 'Grubhub', url: '#' },
      { name: 'DunkinDonuts.com', url: '#' }
    ],
    receivingLogs: [
      { id: '1', date: '2/2', time: '10:00 AM', vendor: 'DCP', products: 'Sourdough, Mini Bagels', temp: -6, observations: 'Frozen solid', correctiveAction: '', initials: 'JD', status: LogStatus.APPROVED },
      { id: '2', date: '2/5', time: '6:00 AM', vendor: 'DCP', products: 'Cheese, Croissants', temp: 35, observations: 'Good condition', correctiveAction: '', initials: 'JD', status: LogStatus.APPROVED },
      { id: '3', date: '2/9', time: '9:30 AM', vendor: 'DCP', products: 'Egg, Sausage', temp: 38, observations: '', correctiveAction: '', initials: 'SJ', status: LogStatus.PENDING },
    ],
    coldHoldingLogs: [
      { 
        id: 'c1', 
        unitName: 'Pepsi Cooler', 
        product: 'Milk', 
        timeChecks: { '6am': 36, '10am': 38, '2pm': 37, '6pm': 39 }, 
        initials: 'JD',
        status: LogStatus.APPROVED
      },
      { 
        id: 'c4', 
        unitName: 'Sandwich Station', 
        product: 'Sausage', 
        timeChecks: { '6am': 38, '10am': 39, '2pm': 40, '6pm': 42 }, 
        initials: 'SJ',
        status: LogStatus.PENDING
      }
    ],
    hotHoldingLogs: [
      { id: 'h1', time: '5:30 AM', product: 'Bacon', temp: 160, initials: 'An', correctiveAction: '', status: LogStatus.APPROVED },
      { id: 'h5', time: '8:00 AM', product: 'Hash Browns', temp: 120, initials: 'An', correctiveAction: 'Reheated to 165', status: LogStatus.PENDING }, 
    ]
  },
  {
    id: '2',
    name: "Subway - NYC Times Sq",
    type: "Sandwiches",
    region: "Northeast",
    description: "Casual counter-serve chain for build-your-own sandwiches & salads.",
    image: "https://picsum.photos/400/300?random=2",
    rating: 4.2,
    safetyScore: 85,
    safetyGrade: 'B',
    address: "456 Oak Ave, New York, NY",
    managerName: "Sarah Jenkins",
    managerImage: "https://i.pravatar.cc/150?u=20",
    menu: [
      { id: 'm1', name: 'Footlong B.M.T.', description: 'Salami, pepperoni, and ham.', price: 9.99, calories: 820, image: 'https://picsum.photos/200/200?random=21' },
      { id: 'm2', name: 'Tuna Sub', description: 'Classic tuna salad with your choice of veggies.', price: 8.49, calories: 750, image: 'https://picsum.photos/200/200?random=22' }
    ],
    awards: [
      { id: 'a1', title: 'Healthy Choice Award', organization: 'Health Magazine', year: '2024', type: 'quality' }
    ],
    reviews: [
      { id: 'r1', author: 'Charlie', rating: 4, date: '2026-02-14', text: 'Clean place and fresh veggies.', verified: true },
      { id: 'r2', author: 'Dana', rating: 4, date: '2026-02-11', text: 'Fast service.', verified: true }
    ],
    deliveryOptions: [
      { name: 'DoorDash', url: '#' },
      { name: 'UberEats', url: '#' },
      { name: 'Subway.com', url: '#' }
    ],
    receivingLogs: [],
    coldHoldingLogs: [],
    hotHoldingLogs: []
  },
  {
    id: '3',
    name: "Burger King - Chicago Loop",
    type: "Fast Food",
    region: "Midwest",
    description: "Well-known fast-food chain serving grilled burgers, fries & shakes.",
    image: "https://picsum.photos/400/300?random=3",
    rating: 3.8,
    safetyScore: 92,
    safetyGrade: 'A',
    address: "789 Pine Ln, Chicago, IL",
    managerName: "David Miller",
    managerImage: "https://i.pravatar.cc/150?u=30",
    menu: [
      { id: 'm1', name: 'Whopper', description: 'Flame-grilled beef patty with fresh toppings.', price: 6.49, calories: 660, image: 'https://picsum.photos/200/200?random=31' },
      { id: 'm2', name: 'Chicken Fries', description: 'Breaded chicken in the shape of fries.', price: 4.29, calories: 280, image: 'https://picsum.photos/200/200?random=32' }
    ],
    awards: [
      { id: 'a1', title: 'Fastest Drive-Thru', organization: 'QSR Magazine', year: '2025', type: 'service' },
      { id: 'a2', title: 'Clean Eats Certified', organization: 'Chicago Health Dept', year: '2024', type: 'safety' }
    ],
    reviews: [
      { id: 'r1', author: 'Eve', rating: 3, date: '2026-02-01', text: 'Fries were a bit cold.', verified: false },
      { id: 'r2', author: 'Frank', rating: 5, date: '2026-01-28', text: 'Best Whopper I have had in years!', verified: true }
    ],
    deliveryOptions: [
      { name: 'DoorDash', url: '#' },
      { name: 'Grubhub', url: '#' },
      { name: 'BK.com', url: '#' }
    ],
    receivingLogs: [],
    coldHoldingLogs: [],
    hotHoldingLogs: []
  }
];
import type { Property } from '../types';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Studio Apartment in Tashkent Center',
    description: 'Beautiful studio apartment with modern amenities, perfect for students. Located in the heart of Tashkent with easy access to universities and public transport.',
    price: 800,
    location: 'Tashkent Center, Uzbekistan',
    type: 'apartment',
    size: 'small',
    status: 'available',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
    ],
    features: ['WiFi', 'Kitchen', 'Air Conditioning', 'Laundry', 'Security'],
    ownerId: 'owner1',
    ownerName: 'Aziz Karimov',
    ownerAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    ownerRating: 4.8,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Cozy Dorm Room near TATU',
    description: 'Comfortable dorm room in a modern building close to Tashkent University of Information Technologies.',
    price: 400,
    location: 'Yunusabad, Tashkent',
    type: 'dorm',
    size: 'small',
    status: 'available',
    images: [
      'https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg',
      'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg'
    ],
    features: ['WiFi', 'Shared Kitchen', 'Study Area', 'Security', '24/7 Access'],
    ownerId: 'owner2',
    ownerName: 'Malika Uzbekova',
    ownerAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
    ownerRating: 4.5,
    createdAt: '2024-01-14'
  },
  {
    id: '3',
    title: 'Spacious 2-Bedroom House in Samarkand',
    description: 'Traditional Uzbek house with modern updates, perfect for students studying in Samarkand. Garden included.',
    price: 1200,
    location: 'Samarkand, Uzbekistan',
    type: 'house',
    size: 'large',
    status: 'available',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg'
    ],
    features: ['Garden', 'WiFi', 'Kitchen', 'Parking', 'Traditional Architecture'],
    ownerId: 'owner3',
    ownerName: 'Bobur Mirzaev',
    ownerAvatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    ownerRating: 4.9,
    createdAt: '2024-01-13'
  },
  {
    id: '4',
    title: 'Premium Apartment with City View',
    description: 'Luxury apartment with panoramic city views, perfect for international students. All amenities included.',
    price: 1500,
    location: 'Mirabad, Tashkent',
    type: 'apartment',
    size: 'large',
    status: 'available',
    images: [
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg',
      'https://images.pexels.com/photos/1571467/pexels-photo-1571467.jpeg'
    ],
    features: ['City View', 'Gym', 'Pool', 'Concierge', 'High-Speed WiFi'],
    ownerId: 'owner4',
    ownerName: 'Nilufar Rahimova',
    ownerAvatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
    ownerRating: 4.7,
    createdAt: '2024-01-12'
  },
  {
    id: '5',
    title: 'Affordable Student Room in Chilanzar',
    description: 'Budget-friendly room perfect for students, with all basic amenities and good transport connections.',
    price: 350,
    location: 'Chilanzar, Tashkent',
    type: 'dorm',
    size: 'small',
    status: 'rented',
    images: [
      'https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg'
    ],
    features: ['WiFi', 'Shared Kitchen', 'Laundry', 'Study Desk'],
    ownerId: 'owner5',
    ownerName: 'Jamshid Tursunov',
    ownerAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
    ownerRating: 4.3,
    createdAt: '2024-01-11'
  }
];

// Generate additional properties to reach 40+
const propertyTypes = ['apartment', 'dorm', 'house', 'cottage', 'land'] as const;
const sizes = ['small', 'medium', 'large'] as const;
const locations = [
  'Tashkent Center', 'Yunusabad', 'Chilanzar', 'Mirabad', 'Shaykhantakhur',
  'Samarkand', 'Bukhara', 'Fergana', 'Namangan', 'Andijan'
];

const additionalProperties: Property[] = Array.from({ length: 35 }, (_, i) => {
  const id = String(i + 6);
  const type = propertyTypes[Math.floor(Math.random() * propertyTypes.length)];
  const size = sizes[Math.floor(Math.random() * sizes.length)];
  const location = locations[Math.floor(Math.random() * locations.length)];
  const price = Math.floor(Math.random() * 1500) + 300;
  const status = Math.random() > 0.7 ? 'rented' : 'available';
  
  return {
    id,
    title: `${type === 'apartment' ? 'Modern Apartment' : type === 'dorm' ? 'Student Dorm' : type === 'house' ? 'Cozy House' : type === 'cottage' ? 'Charming Cottage' : 'Land Plot'} in ${location}`,
    description: `Beautiful ${type} with excellent amenities for students. Located in ${location} with easy access to universities.`,
    price,
    location: `${location}, Uzbekistan`,
    type,
    size,
    status,
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg'
    ],
    features: ['WiFi', 'Kitchen', 'Security', 'Parking'],
    ownerId: `owner${i + 6}`,
    ownerName: `Owner ${i + 6}`,
    ownerAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    ownerRating: Math.round((Math.random() * 2 + 3) * 10) / 10,
    createdAt: `2024-01-${Math.floor(Math.random() * 30) + 1}`
  };
});

export const allMockProperties: Property[] = [...mockProperties, ...additionalProperties];
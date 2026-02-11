
import { Service, Design } from './types';

export const BOUTIQUE_INFO = {
  name: "Bhawna Boutique",
  location: "Ludhiana, Punjab",
  address: "Model Town, Ludhiana, Punjab 141002",
  whatsapp: "9682524865",
  email: "info@bhawnaboutique.com",
  hours: "Mon - Sat: 10:00 AM - 8:00 PM, Sunday: Closed"
};

export const SERVICES: Service[] = [
  {
    id: 'suits',
    title: 'Designer Suits Stitching',
    description: 'Perfectly tailored Punjabi, Anarkali, and Straight suits with premium finishing.',
    startingPrice: 800,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800'
  },
  {
    id: 'bridal',
    title: 'Bridal Wear',
    description: 'Custom bridal lehengas and wedding suits that make your special day unforgettable.',
    startingPrice: 5000,
    image: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?q=80&w=800'
  },
  {
    id: 'blouse',
    title: 'Blouse Stitching',
    description: 'Designer blouses with padded, backless, or traditional patterns.',
    startingPrice: 500,
    image: 'https://images.unsplash.com/photo-1610030469915-9a08eb72517a?q=80&w=800'
  },
  {
    id: 'lehenga',
    title: 'Lehenga Stitching',
    description: 'Flared lehengas for bridesmaids and festive occasions.',
    startingPrice: 2500,
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800'
  }
];

export const GALLERY_DESIGNS: Design[] = [
  { id: '1', category: 'Bridal', title: 'Royal Maroon Lehenga', imageUrl: 'https://images.unsplash.com/photo-1621285853634-713b8dd6b5ee?q=80&w=600' },
  { id: '2', category: 'Festive', title: 'Pastel Anarkali', imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600' },
  { id: '3', category: 'Casual', title: 'Cotton Summer Suit', imageUrl: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600' },
  { id: '4', category: 'Blouse', title: 'Hand-embroidered Blouse', imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600' },
  { id: '5', category: 'Bridal', title: 'Gold Tissue Saree Blouse', imageUrl: 'https://images.unsplash.com/photo-1610030469668-925187119124?q=80&w=600' },
  { id: '6', category: 'Festive', title: 'Sharara Set', imageUrl: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600' }
];


export interface Service {
  id: string;
  title: string;
  description: string;
  startingPrice: number;
  image: string;
}

export interface Design {
  id: string;
  category: 'Bridal' | 'Festive' | 'Casual' | 'Blouse';
  imageUrl: string;
  title: string;
}

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  date: string;
  service: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

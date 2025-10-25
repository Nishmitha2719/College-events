export type EventCategory = 
  | "Academic" 
  | "Sports" 
  | "Career Services" 
  | "Social" 
  | "Arts & Culture" 
  | "Technical";

export type EventLocation = 
  | "Library" 
  | "Sambhram Hall" 
  | "BC Alva" 
  | "Shambavi hall" 
  | "ADL 03 & 04" 
  | "College campus"
  | "Sac Oath";

export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  location: EventLocation;
  date: Date;
  startTime: string;
  endTime: string;
  organizer: string;
  organizerContact: string;
  capacity?: number;
  registered?: number;
  accessibility: string[];
  prerequisites?: string[];
  imageUrl?: string;
  clubId?: string;
  isRsvped?: boolean;
}

export interface Club {
  id: string;
  name: string;
  rating: number;
  totalReviews: number;
  eventsHosted: number;
  category: EventCategory;
}

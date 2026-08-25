export enum TransportMode {
  FLIGHT = 'Flight',
  CAR = 'Car',
  TRAIN = 'Train',
  BUS = 'Bus',
  WALK = 'Walk',
}

export enum TravelStyle {
  RELAXED = 'Relaxed',
  ADVENTURE = 'Adventure',
  CULTURE = 'Culture',
  NIGHTLIFE = 'Nightlife',
  NATURE = 'Nature',
  FOOD = 'Food',
}

export interface TripFormData {
  origin: string;
  destination: string;
  days: number;
  budget: string;
  travelers: string;
  transportMode: TransportMode;
  style: TravelStyle[];
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Activity {
  title: string;
  time: string;
  description: string;
  location?: string;
  estimatedCost?: string;
}

export interface DayPlan {
  dayNumber: number;
  theme: string;
  dailyQuote: string;
  summary: string;
  activities: Activity[];
}

export interface Itinerary {
  destinationName: string;
  overview: string;
  totalEstimatedCost: string;
  durationDays: number;
  transportMode: TransportMode;
  coordinates: Coordinates;
  originCoordinates?: Coordinates;
  bookingSuggestions: {
    hotelArea: string;
    transportType: string;
  };
  secretTips: string[];
  exchangeRateInfo: string;
  precautions: string[];
  youtubeSearchTerms: string[];
  days: DayPlan[];
  packingTips: string[];
}

export interface User {
  email: string;
  name: string;
  profilePic?: string;
  dob?: string;
  bio?: string;
}

export interface SavedTrip {
  id: string;
  destination: string;
  data: Itinerary;
  date: string;
}

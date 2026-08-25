import { User, SavedTrip, Itinerary } from '../types';

let currentUser: User | null = null;

export const userService = {
  getCurrentUser: (): User | null => currentUser,
  login: (email: string, password: string): User => {
    if (!email || !password) throw new Error('Email and password required');
    const user = { email, name: email.split('@')[0], profilePic: '' };
    currentUser = user;
    return user;
  },
  signup: (email: string, password: string, name: string): User => {
    if (!email || !password || !name) throw new Error('All fields required');
    const user = { email, name, profilePic: '' };
    currentUser = user;
    return user;
  },
  updateProfile: (updatedUser: User): User => {
    currentUser = updatedUser;
    return currentUser;
  },
  logout: () => {
    currentUser = null;
  },
  getHistory: (email: string): SavedTrip[] => {
    try {
      const history = localStorage.getItem(`history_${email}`);
      return history ? JSON.parse(history) : [];
    } catch {
      return [];
    }
  },
  saveTrip: (email: string, itinerary: Itinerary) => {
    const history = userService.getHistory(email);
    const newTrip: SavedTrip = {
      id: Math.random().toString(36).substr(2, 9),
      destination: itinerary.destinationName,
      data: itinerary,
      date: new Date().toLocaleDateString(),
    };
    history.push(newTrip);
    localStorage.setItem(`history_${email}`, JSON.stringify(history));
  }
};

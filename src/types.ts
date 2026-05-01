export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  budget: number;
  dietType: 'veg' | 'non-veg' | 'gym' | 'student' | 'general';
  familySize: number;
}

export interface GroceryItem {
  id?: string;
  name: string;
  quantity: string;
  category: string;
  checked: boolean;
  bestPrice?: number;
  bestStore?: string;
  estimatedPrice?: number;
  priority?: 'essential' | 'optional';
  prices?: Record<string, number>;
}

export interface GroceryList {
  id?: string;
  ownerId: string;
  name: string;
  status: 'active' | 'completed' | 'archived';
  totalEstimatedCost: number;
  createdAt: number;
}

export interface Expense {
  id?: string;
  userId: string;
  amount: number;
  category: string;
  date: number;
  items: string[];
}

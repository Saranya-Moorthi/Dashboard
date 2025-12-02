export interface User {
  id: string;
  name: string;
  email: string;
  subdomain: string;
  isActiveTenant: boolean;
  message?: string;
  role: string;
  //role: 'Admin' | 'Waiter' | 'Customer';
  //avatar: string;
}

export interface Dish {
  id: string; 
  name: string;
  description: string;
  price: number;
  categoryId: number;
  categoryName : string;
  imageUrl: string;
  isAvailable: boolean;
  preparationTime: number;
  //createdDate: string;
 // updatedDate: string;
}


export interface Dishnew {
  id: string; 
  name: string;
  description: string;
  basePrice: number;
  gstRate:number;
  finalPrice:number;
  //categoryId: number;
  category : string;
  image: string;
  isAvailable: boolean;
  preparationTime: number;
  createdAt: string;
 updatedAt: string;
}
export interface Ingredient {
  id: string;
  name: string;
  unit: string;
  stockQuantity: number;
  minimumStock: number;
  costPerUnit: number;
  supplier: string;
}

export interface Recipe {
  id: string;
  dishId: string;
  dishName: string;
  ingredients: RecipeIngredient[];
  instructions: string;
  servingSize: number;
  totalCost: number;
}

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface HotelTable {
  id: string;
  tableNumber: string;
  capacity: number;
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance';
  location: string;
  reservedBy?: string;
  reservationTime?: string;
}

export interface Order {
  id: string;
  tableId: string;
  tableNumber: string;
  dishes: OrderDish[];
  totalAmount: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Served' | 'Completed';
  orderTime: string;
  waiterName: string;
}

export interface OrderDish {
  dishId: string;
  dishName: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
}

export interface DashboardStats {
  totalDishes: number;
  totalTables: number;
  totalRevenue: number;
  totalOrders: number;
  occupancyRate: number;
  averageOrderValue: number;
}

export interface MenuItem {
  icon: React.ComponentType;
  label: string;
  path: string;
  roles: string[];
}
import { Dishnew, Recipe, Ingredient, HotelTable, Order, DashboardStats } from '../types';

export const getDishes = (): Dishnew[] => {
  return [
    {
      id: '1',
      name: 'Butter Chicken',
      description: 'Creamy tomato-based curry with tender chicken pieces, served with basmati rice',
      basePrice: 16.10,
      gstRate: 18,
      finalPrice: 19.00,
      category: 'Main Course',
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
      isAvailable: true,
      preparationTime: 25,
      createdAt: '2025-01-15',
      updatedAt: '2025-01-15'
    },
    {
      id: '2',
      name: 'Margherita Pizza',
      description: 'Classic pizza with fresh mozzarella, tomatoes, and basil on crispy thin crust',
      basePrice: 13.98,
      gstRate: 18,
      finalPrice: 16.50,
      category: 'Main Course',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
      isAvailable: true,
      preparationTime: 20,
      createdAt: '2025-01-15',
      updatedAt: '2025-01-15'
    },
    {
      id: '3',
      name: 'Caesar Salad',
      description: 'Fresh romaine lettuce with parmesan cheese, croutons, and classic Caesar dressing',
      basePrice: 10.99,
      gstRate: 18,
      finalPrice: 12.97,
      category: 'Appetizers',
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400',
      isAvailable: true,
      preparationTime: 10,
      createdAt: '2025-01-15',
      updatedAt: '2025-01-15'
    },
    {
      id: '4',
      name: 'Chocolate Brownie',
      description: 'Rich chocolate brownie with vanilla ice cream and chocolate sauce',
      basePrice: 7.62,
      gstRate: 18,
      finalPrice: 8.99,
      category: 'Desserts',
      image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=400',
      isAvailable: true,
      preparationTime: 15,
      createdAt: '2025-01-15',
      updatedAt: '2025-01-15'
    },
    {
      id: '5',
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon grilled to perfection with lemon herb seasoning',
      basePrice: 22.03,
      gstRate: 18,
      finalPrice: 26.00,
      category: 'Main Course',
      image: 'https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=400',
      isAvailable: false,
      preparationTime: 30,
      createdAt: '2025-01-15',
      updatedAt: '2025-01-15'
    },
    {
      id: '6',
      name: 'Fresh Orange Juice',
      description: 'Freshly squeezed orange juice served chilled',
      basePrice: 4.23,
      gstRate: 18,
      finalPrice: 4.99,
      category: 'Beverages',
      image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400',
      isAvailable: true,
      preparationTime: 5,
      createdAt: '2025-01-15',
      updatedAt: '2025-01-15'
    }
  ];
};

export const getIngredients = (): Ingredient[] => {
  return [
    {
      id: '1',
      name: 'Chicken Breast',
      unit: 'kg',
      stockQuantity: 25,
      minimumStock: 10,
      costPerUnit: 8.50,
      supplier: 'Fresh Meat Co.'
    },
    {
      id: '2',
      name: 'Tomatoes',
      unit: 'kg',
      stockQuantity: 15,
      minimumStock: 20,
      costPerUnit: 3.20,
      supplier: 'Local Farm'
    },
    {
      id: '3',
      name: 'Mozzarella Cheese',
      unit: 'kg',
      stockQuantity: 8,
      minimumStock: 5,
      costPerUnit: 12.00,
      supplier: 'Dairy Fresh'
    },
    {
      id: '4',
      name: 'Romaine Lettuce',
      unit: 'heads',
      stockQuantity: 30,
      minimumStock: 15,
      costPerUnit: 2.50,
      supplier: 'Green Gardens'
    },
    {
      id: '5',
      name: 'Dark Chocolate',
      unit: 'kg',
      stockQuantity: 5,
      minimumStock: 3,
      costPerUnit: 15.00,
      supplier: 'Premium Chocolates'
    },
    {
      id: '6',
      name: 'Fresh Salmon',
      unit: 'kg',
      stockQuantity: 2,
      minimumStock: 5,
      costPerUnit: 25.00,
      supplier: 'Ocean Fresh'
    }
  ];
};

export const getRecipes = (): Recipe[] => {
  return [
    {
      id: '1',
      dishId: '1',
      dishName: 'Butter Chicken',
      ingredients: [
        { ingredientId: '1', ingredientName: 'Chicken Breast', quantity: 0.5, unit: 'kg' },
        { ingredientId: '2', ingredientName: 'Tomatoes', quantity: 0.3, unit: 'kg' },
        { ingredientId: '7', ingredientName: 'Heavy Cream', quantity: 200, unit: 'ml' },
        { ingredientId: '8', ingredientName: 'Butter', quantity: 50, unit: 'g' }
      ],
      instructions: 'Marinate chicken in yogurt and spices for 2 hours. Cook in butter until golden. Add tomato sauce and cream. Simmer for 15 minutes.',
      servingSize: 2,
      totalCost: 8.75
    },
    {
      id: '2',
      dishId: '2',
      dishName: 'Margherita Pizza',
      ingredients: [
        { ingredientId: '3', ingredientName: 'Mozzarella Cheese', quantity: 0.2, unit: 'kg' },
        { ingredientId: '2', ingredientName: 'Tomatoes', quantity: 0.1, unit: 'kg' },
        { ingredientId: '9', ingredientName: 'Pizza Dough', quantity: 1, unit: 'piece' },
        { ingredientId: '10', ingredientName: 'Fresh Basil', quantity: 10, unit: 'leaves' }
      ],
      instructions: 'Roll out pizza dough. Spread tomato sauce. Add mozzarella and fresh basil. Bake at 450°F for 12-15 minutes.',
      servingSize: 1,
      totalCost: 5.20
    },
    {
      id: '3',
      dishId: '3',
      dishName: 'Caesar Salad',
      ingredients: [
        { ingredientId: '4', ingredientName: 'Romaine Lettuce', quantity: 1, unit: 'head' },
        { ingredientId: '11', ingredientName: 'Parmesan Cheese', quantity: 50, unit: 'g' },
        { ingredientId: '12', ingredientName: 'Croutons', quantity: 30, unit: 'g' },
        { ingredientId: '13', ingredientName: 'Caesar Dressing', quantity: 60, unit: 'ml' }
      ],
      instructions: 'Wash and chop romaine lettuce. Toss with Caesar dressing. Top with parmesan cheese and croutons.',
      servingSize: 1,
      totalCost: 4.50
    }
  ];
};

export const getTables = (): HotelTable[] => {
  return [
    {
      id: '1',
      tableNumber: '01',
      capacity: 4,
      status: 'Occupied',
      location: 'Main Dining',
      reservedBy: 'Johnson Family',
      reservationTime: '7:30 PM'
    },
    {
      id: '2',
      tableNumber: '02',
      capacity: 2,
      status: 'Available',
      location: 'Main Dining'
    },
    {
      id: '3',
      tableNumber: '03',
      capacity: 6,
      status: 'Reserved',
      location: 'Private Room',
      reservedBy: 'Smith Party',
      reservationTime: '8:00 PM'
    },
    {
      id: '4',
      tableNumber: '04',
      capacity: 4,
      status: 'Available',
      location: 'Main Dining'
    },
    {
      id: '5',
      tableNumber: '05',
      capacity: 8,
      status: 'Occupied',
      location: 'Private Room',
      reservedBy: 'Corporate Event',
      reservationTime: '6:00 PM'
    },
    {
      id: '6',
      tableNumber: '06',
      capacity: 2,
      status: 'Maintenance',
      location: 'Outdoor Patio'
    }
  ];
};

export const getRecentOrders = (): Order[] => {
  return [
    {
      id: '1',
      tableId: '1',
      tableNumber: '01',
      dishes: [
        { dishId: '1', dishName: 'Butter Chicken', quantity: 2, price: 19.00 },
        { dishId: '6', dishName: 'Fresh Orange Juice', quantity: 2, price: 4.99 }
      ],
      totalAmount: 47.98,
      status: 'Preparing',
      orderTime: '7:45 PM',
      waiterName: 'John Waiter'
    },
    {
      id: '2',
      tableId: '3',
      tableNumber: '03',
      dishes: [
        { dishId: '2', dishName: 'Margherita Pizza', quantity: 1, price: 16.50 },
        { dishId: '3', dishName: 'Caesar Salad', quantity: 2, price: 12.97 }
      ],
      totalAmount: 42.44,
      status: 'Ready',
      orderTime: '8:15 PM',
      waiterName: 'Sarah Server'
    },
    {
      id: '3',
      tableId: '5',
      tableNumber: '05',
      dishes: [
        { dishId: '5', dishName: 'Grilled Salmon', quantity: 3, price: 26.00 },
        { dishId: '4', dishName: 'Chocolate Brownie', quantity: 3, price: 8.99 }
      ],
      totalAmount: 104.97,
      status: 'Served',
      orderTime: '6:30 PM',
      waiterName: 'Mike Service'
    }
  ];
};

export const getPopularDishes = () => {
  return [
    { id: '1', name: 'Butter Chicken', price: 19.00, rating: 4.8, orders: 156, category: 'Main Course' },
    { id: '2', name: 'Margherita Pizza', price: 16.50, rating: 4.6, orders: 134, category: 'Main Course' },
    { id: '3', name: 'Caesar Salad', price: 12.97, rating: 4.3, orders: 98, category: 'Appetizers' },
    { id: '4', name: 'Chocolate Brownie', price: 8.99, rating: 4.9, orders: 87, category: 'Desserts' }
  ];
};

export const getDashboardStats = (): DashboardStats => {
  return {
    totalDishes: 24,
    totalTables: 15,
    totalRevenue: 87430,
    totalOrders: 342,
    occupancyRate: 73,
    averageOrderValue: 45.50
  };
};
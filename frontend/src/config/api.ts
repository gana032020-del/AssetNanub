export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const STRIPE_PUBLIC_KEY = process.env.REACT_APP_STRIPE_PUBLIC_KEY || '';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  
  // Products
  GET_PRODUCTS: '/products',
  GET_PRODUCT: '/products/:id',
  CREATE_PRODUCT: '/products',
  UPDATE_PRODUCT: '/products/:id',
  DELETE_PRODUCT: '/products/:id',
  
  // Cart
  GET_CART: '/cart',
  ADD_TO_CART: '/cart/add',
  REMOVE_FROM_CART: '/cart/remove',
  
  // Orders
  CREATE_ORDER: '/orders',
  GET_ORDERS: '/orders',
  GET_ORDER: '/orders/:id',
  
  // Users
  GET_USER: '/users/:id',
  UPDATE_USER: '/users/:id',
};

export const API_CONFIG = {
  baseUrl: '/api', // Redirigido por proxy.conf.json hacia http://localhost:8080/api
  endpoints: {
    auth: '/auth',
    users: '/users',
    categories: '/categories',
    warehouses: '/warehouses',
    types: '/types',
    unitMeasurements: '/unit',
    products: '/product',
    discounts: '/discount',
    movements: '/movement',
    audit: '/audit',
  },
} as const;

export const API_CONFIG = {
  baseUrl: '', // Usa proxy.conf.json en desarrollo (http://localhost:8080)
  endpoints: {
    auth: '/auth',
    users: '/users',
    categories: '/categories',
    warehouses: '/warehouses',
    types: '/types',
    unitMeasurements: '/unit',
    products: '/products',
  },
} as const;

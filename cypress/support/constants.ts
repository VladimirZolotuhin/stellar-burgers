export const SELECTORS = {
  ingredientCard: '[data-cy="ingredient-card"]',
  ingredientLink: '[data-cy="ingredient-link"]',
  constructor: '[data-cy="constructor"]',
  modal: '[data-cy="modal"]',
  modalClose: '[data-cy="modal-close"]',
  modalOverlay: '[data-cy="modal-overlay"]',
  orderNumber: '[data-cy="order-number"]'
} as const;

export const API_PATTERNS = {
  ingredients: '**/ingredients',
  allOrders: '**/orders/all',
  orderByNumber: '**/orders/*',
  refreshToken: '**/auth/token',
  user: '**/auth/user',
  createOrder: '**/orders'
} as const;

export const ALIASES = {
  getIngredients: '@getIngredients',
  getAllOrders: '@getAllOrders',
  getOrderByNumber: '@getOrderByNumber',
  refreshToken: '@refreshToken',
  getUser: '@getUser',
  createOrder: '@createOrder'
} as const;

export const INGREDIENTS = {
  bun: 'Краторная булка N-200i',
  main: 'Биокотлета из марсианской Магнолии',
  sauce: 'Соус Spicy-X'
} as const;

export const TEXTS = {
  addButton: 'Добавить',
  orderButton: 'Оформить заказ',
  emptyBuns: 'Выберите булки',
  emptyMain: 'Выберите начинку'
} as const;

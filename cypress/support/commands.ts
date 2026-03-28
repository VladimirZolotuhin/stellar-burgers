import { ALIASES, API_PATTERNS, SELECTORS, TEXTS } from './constants';

Cypress.Commands.add('mockBaseApi', () => {
  cy.intercept('GET', API_PATTERNS.ingredients, {
    fixture: 'ingredients.json'
  }).as(ALIASES.getIngredients.slice(1));

  cy.intercept('GET', API_PATTERNS.allOrders, {
    success: true,
    orders: [],
    total: 0,
    totalToday: 0
  }).as(ALIASES.getAllOrders.slice(1));

  cy.intercept('GET', API_PATTERNS.orderByNumber, {
    success: true,
    orders: []
  }).as(ALIASES.getOrderByNumber.slice(1));

  cy.intercept('POST', API_PATTERNS.refreshToken, {
    success: true,
    accessToken: 'Bearer mocked-access-token',
    refreshToken: 'mocked-refresh-token'
  }).as(ALIASES.refreshToken.slice(1));
});

Cypress.Commands.add('visitConstructorPage', () => {
  cy.visit('/');
  cy.wait(ALIASES.getIngredients);
});

Cypress.Commands.add('setAuthTokens', () => {
  cy.visit('/', {
    onBeforeLoad(win) {
      win.localStorage.setItem('refreshToken', 'mocked-refresh-token');
      win.document.cookie = 'accessToken=Bearer mocked-access-token';
    }
  });
  cy.wait(ALIASES.getIngredients);
});

Cypress.Commands.add('clearAuthTokens', () => {
  cy.clearCookie('accessToken');
  cy.clearLocalStorage('refreshToken');
});

Cypress.Commands.add('addIngredientToConstructor', (ingredientName: string) => {
  cy.contains(SELECTORS.ingredientCard, ingredientName)
    .contains('button', TEXTS.addButton)
    .click();
});

Cypress.Commands.add('openIngredientModal', (ingredientName: string) => {
  cy.contains(SELECTORS.ingredientCard, ingredientName)
    .find(SELECTORS.ingredientLink)
    .click();
});

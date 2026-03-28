/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      mockBaseApi(): Chainable<void>;
      visitConstructorPage(): Chainable<void>;
      setAuthTokens(): Chainable<void>;
      clearAuthTokens(): Chainable<void>;
      addIngredientToConstructor(ingredientName: string): Chainable<void>;
      openIngredientModal(ingredientName: string): Chainable<void>;
    }
  }
}

export {};

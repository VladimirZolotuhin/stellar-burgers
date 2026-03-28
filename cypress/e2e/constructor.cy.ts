import {
  ALIASES,
  API_PATTERNS,
  INGREDIENTS,
  SELECTORS,
  TEXTS
} from '../support/constants';

describe('Страница конструктора бургера', () => {
  beforeEach(() => {
    cy.mockBaseApi();
  });

  it('добавляет булку и начинку в конструктор', () => {
    cy.visitConstructorPage();

    cy.addIngredientToConstructor(INGREDIENTS.bun);
    cy.addIngredientToConstructor(INGREDIENTS.main);

    cy.get(SELECTORS.constructor).within(() => {
      cy.contains(`${INGREDIENTS.bun} (верх)`).should('exist');
      cy.contains(`${INGREDIENTS.bun} (низ)`).should('exist');
      cy.contains(INGREDIENTS.main).should('exist');
    });
  });

  it('открывает модальное окно ингредиента и закрывает крестиком/оверлеем', () => {
    cy.visitConstructorPage();

    cy.openIngredientModal(INGREDIENTS.sauce);

    cy.url().should('include', '/ingredients/sauce-1');
    cy.get(SELECTORS.modal).should('be.visible');
    cy.get(SELECTORS.modal).contains(INGREDIENTS.sauce).should('exist');

    cy.get(SELECTORS.modalClose).click();
    cy.get(SELECTORS.modal).should('not.exist');

    cy.openIngredientModal(INGREDIENTS.sauce);
    cy.get(SELECTORS.modal).should('be.visible');
    cy.get(SELECTORS.modalOverlay).click({ force: true });
    cy.get(SELECTORS.modal).should('not.exist');
  });

  it('создаёт заказ, показывает номер и очищает конструктор', () => {
    cy.intercept('GET', API_PATTERNS.user, {
      fixture: 'user.json'
    }).as(ALIASES.getUser.slice(1));
    cy.intercept('POST', API_PATTERNS.createOrder, {
      fixture: 'order.json'
    }).as(ALIASES.createOrder.slice(1));

    cy.setAuthTokens();
    cy.wait(ALIASES.getUser);

    cy.addIngredientToConstructor(INGREDIENTS.bun);
    cy.addIngredientToConstructor(INGREDIENTS.main);

    cy.get(SELECTORS.constructor).contains('button', TEXTS.orderButton).click();
    cy.wait(ALIASES.createOrder);

    cy.get(SELECTORS.modal).should('be.visible');
    cy.get(SELECTORS.orderNumber).should('contain', '12345');

    cy.get(SELECTORS.modalClose).click();
    cy.get(SELECTORS.modal).should('not.exist');

    cy.get(SELECTORS.constructor).within(() => {
      cy.contains(TEXTS.emptyBuns).should('exist');
      cy.contains(TEXTS.emptyMain).should('exist');
    });

    cy.clearAuthTokens();
  });
});

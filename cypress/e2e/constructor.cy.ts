describe('Страница конструктора бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');

    cy.intercept('GET', '**/orders/all', {
      success: true,
      orders: [],
      total: 0,
      totalToday: 0
    }).as('getAllOrders');

    cy.intercept('GET', '**/orders/*', {
      success: true,
      orders: []
    }).as('getOrderByNumber');

    cy.intercept('POST', '**/auth/token', {
      success: true,
      accessToken: 'Bearer mocked-access-token',
      refreshToken: 'mocked-refresh-token'
    }).as('refreshToken');
  });

  it('добавляет булку и начинку в конструктор', () => {
    cy.visit('/');
    cy.wait('@getIngredients');

    cy.contains('[data-cy="ingredient-card"]', 'Краторная булка N-200i')
      .contains('button', 'Добавить')
      .click();

    cy.contains('[data-cy="ingredient-card"]', 'Биокотлета из марсианской Магнолии')
      .contains('button', 'Добавить')
      .click();

    cy.get('[data-cy="constructor"]').within(() => {
      cy.contains('Краторная булка N-200i (верх)').should('exist');
      cy.contains('Краторная булка N-200i (низ)').should('exist');
      cy.contains('Биокотлета из марсианской Магнолии').should('exist');
    });
  });

  it('открывает модальное окно ингредиента и закрывает крестиком/оверлеем', () => {
    cy.visit('/');
    cy.wait('@getIngredients');

    cy.contains('[data-cy="ingredient-card"]', 'Соус Spicy-X')
      .find('[data-cy="ingredient-link"]')
      .click();

    cy.url().should('include', '/ingredients/sauce-1');
    cy.get('[data-cy="modal"]').should('be.visible');
    cy.get('[data-cy="modal"]').contains('Соус Spicy-X').should('exist');

    cy.get('[data-cy="modal-close"]').click();
    cy.get('[data-cy="modal"]').should('not.exist');

    cy.contains('[data-cy="ingredient-card"]', 'Соус Spicy-X')
      .find('[data-cy="ingredient-link"]')
      .click();
    cy.get('[data-cy="modal"]').should('be.visible');
    cy.get('[data-cy="modal-overlay"]').click({ force: true });
    cy.get('[data-cy="modal"]').should('not.exist');
  });

  it('создаёт заказ, показывает номер и очищает конструктор', () => {
    cy.intercept('GET', '**/auth/user', {
      fixture: 'user.json'
    }).as('getUser');
    cy.intercept('POST', '**/orders', {
      fixture: 'order.json'
    }).as('createOrder');

    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.setItem('refreshToken', 'mocked-refresh-token');
        win.document.cookie = 'accessToken=Bearer mocked-access-token';
      }
    });
    cy.wait('@getIngredients');
    cy.wait('@getUser');

    cy.contains('[data-cy="ingredient-card"]', 'Краторная булка N-200i')
      .contains('button', 'Добавить')
      .click();
    cy.contains('[data-cy="ingredient-card"]', 'Биокотлета из марсианской Магнолии')
      .contains('button', 'Добавить')
      .click();

    cy.get('[data-cy="constructor"]').contains('button', 'Оформить заказ').click();
    cy.wait('@createOrder');

    cy.get('[data-cy="modal"]').should('be.visible');
    cy.get('[data-cy="order-number"]').should('contain', '12345');

    cy.get('[data-cy="modal-close"]').click();
    cy.get('[data-cy="modal"]').should('not.exist');

    cy.get('[data-cy="constructor"]').within(() => {
      cy.contains('Выберите булки').should('exist');
      cy.contains('Выберите начинку').should('exist');
    });

    cy.clearCookie('accessToken');
    cy.clearLocalStorage('refreshToken');
  });
});

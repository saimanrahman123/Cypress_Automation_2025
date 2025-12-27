// Example TypeScript test file for Cypress

describe('Example Test Suite', () => {
  it('should visit the Cypress website', () => {
    cy.visit('https://www.cypress.io');
    cy.contains('JavaScript End to End Testing Framework');
  });
});
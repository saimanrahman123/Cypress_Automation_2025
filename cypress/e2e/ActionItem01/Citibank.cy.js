describe  ('Citibank homepage links verification', () => {

    it ('verify Citibank homepage links', () => {

    //visit Citibank homepage
    cy.visit('https://www.citibank.com/');
    cy.wait(3000);

    //click on personal loan 
    cy.get('[id="lob-pos-4"]').click();

    cy.wait(3000);

    //scroll into view by text other needs and click on it
    cy.contains('OTHER NEEDS').scrollIntoView().click();
    cy.wait(2000);

    //scroll into view by text personal loans are unsecured and click on it
    cy.contains('personal loans are unsecured').scrollIntoView().click();
    cy.wait(2000);

    //capture the url and verify it contains unsecured-personal-loan
    cy.url().should('contain', 'unsecured-personal-loan');

    cy.wait(2000);

    })  //end of test

})//end of describe


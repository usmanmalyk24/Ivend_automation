import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given(`go to the website`, () => {
    cy.visit('/');
});

When(`click on the consultation form button`, () => {
    cy.get('a[href="/request-a-consultation/"]:visible').invoke('removeAttr', 'target').click();
    cy.wait(6000);
   
   
});


When(`form is open and fill the from details`, () => {
    cy.getIframeBody('iframe[src*="forms.ivend.com"]').within(() => {
    cy.get('input[elname="First"]').type('Muhammad',{delay:0});
    cy.get('input[elname="Last"]').type('Abu Zar',{delay:0});
    cy.get('input[name="SingleLine"]').type('QA Automation',{delay:0});
    cy.get('input[name="Email"]').type('abuzar@example.com',{delay:0});
    cy.get('input[name="PhoneNumber"]').type('3012345678',{delay:0});
    cy.get('[id="select2-Dropdown1-arialabel-container"]').click();
    cy.get('input[type="search"]').type('Pakistan',{delay:0});
    cy.get('li').contains('Pakistan').click();
     cy.get('[id="Number-arialabel"]').type(1,{delay:0});
    cy.get('button[elname="submit"]').click();
    cy.wait(5000);
    })
});

Then(`submit the form`, () => {
  cy.get('.fusion-row').contains('Partners').click();

cy.get('#btn-shadow')
  .invoke('removeAttr', 'target')
  .click();
cy.wait(10000);

// Wait for form to be ready
cy.frameLoaded('iframe[src*="forms.ivend.com"]:visible').find('input[elname="First"]', { timeout: 20000 })
    .type('Usman', { delay: 50 ,force: true});

cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('input[elname="Last"]').should('be.visible').type('Malik', { delay: 50 });
cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('input[name="SingleLine"]').should('be.visible').type('QA Manual');
cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('input[name="Email"]').should('be.visible').type('Usman@example.com');
cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('input[name="PhoneNumber"]').should('be.visible').type('3012345687');

cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('[id="select2-Dropdown1-arialabel-container"]').should('be.visible').click();
cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('input[type="search"]').should('be.visible').type('Pakistan');
cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('li').contains('Pakistan').click();

cy.frameLoaded('iframe[src*="forms.ivend.com"]').find('button[elname="submit"]').should('be.visible').click();
});
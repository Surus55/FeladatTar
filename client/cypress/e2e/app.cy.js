describe("FeladatTár E2E tesztek", () => {

  const testUser = {
    username: "CypressUser",
    email: "cypress@test.com",
    password: "123456",
  };


  before(() => {
    cy.request({
      method: "POST",
      url: "http://localhost:5000/api/auth/register",
      body: testUser,
      failOnStatusCode: false, 
    });
  });

  beforeEach(() => {
    cy.visit("http://localhost:5173/login");
  });

  it("Bejelentkezés és Dashboard elérés", () => {
    cy.get('input[placeholder="Email"]').type(testUser.email);
    cy.get('input[placeholder="Jelszó"]').type(testUser.password);
    cy.contains("Belépés").click();

   
    cy.url().should("include", "/dashboard");
    cy.contains("Feladatlista").should("exist");
    cy.contains(`Üdv ${testUser.username}`).should("exist");
  });

  it("Új feladat létrehozása", () => {
    
    cy.get('input[placeholder="Email"]').type(testUser.email);
    cy.get('input[placeholder="Jelszó"]').type(testUser.password);
    cy.contains("Belépés").click();
    cy.url().should("include", "/dashboard");

    
    cy.get('input[placeholder="Feladat neve"]').type("Cypress teszt task");
    cy.get('textarea[placeholder="Leírás (max 500 karakter)"]').type(
      "Ez egy E2E teszt feladat"
    );
    cy.get('select').first().select("közepes"); 
    cy.get('select').eq(1).select("folyamatban"); 

    const today = new Date().toISOString().split("T")[0];
    cy.get('input[type="date"]').type(today);

    cy.contains("Hozzáadás").click();

   
    cy.contains("Cypress teszt task").should("exist");
  });

  it("Kilépés működik", () => {
    cy.get('input[placeholder="Email"]').type(testUser.email);
    cy.get('input[placeholder="Jelszó"]').type(testUser.password);
    cy.contains("Belépés").click();

    cy.url().should("include", "/dashboard");
    cy.contains("Kilépés").click();
    cy.url().should("include", "/login");
  });

  it("Hibás adatok kezelése", () => {
 
    cy.contains("Belépés").click();
    cy.get('div.h-6.text-red-600.text-center.mb-2').should(
      "contain",
      "Add meg az email címet és a jelszót!"
    );

 
    cy.get('input[placeholder="Email"]').type(testUser.email);
    cy.contains("Belépés").click();
    cy.get('div.h-6.text-red-600.text-center.mb-2').should(
      "contain",
      "A jelszó mező kitöltése kötelező!"
    );

  
    cy.get('input[placeholder="Email"]').clear().type("rossz@test.com");
    cy.get('input[placeholder="Jelszó"]').clear().type("rossz123");
    cy.contains("Belépés").click();

    cy.wait(500); 
    cy.get('div.h-6.text-red-600.text-center.mb-2').should(($div) => {
      expect($div.text().trim()).to.match(/Nincs (ilyen|regisztrált) felhasználó!/);
    });
  });

});
describe('Login Page validations', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('should display required errors when submitting empty fields', () => {
    cy.get('button[type="submit"]').should('not.be.disabled').click()
    cy.findByLabelText('Email').focus().blur()
    cy.findByText('Email is required').should('be.visible')
    cy.findByLabelText('Password').focus().blur()
    cy.findByText('Password is required').should('be.visible')
  })

  it('should show and clear email format error', () => {
    cy.findByLabelText('Email').type('user')
    cy.findByLabelText('Password').type('Test123!.')
    cy.get('button[type="submit"]').click()
    cy.findByText('Invalid email address').should('be.visible')

    cy.findByLabelText('Email').clear().type('user@example.com')
    cy.get('button[type="submit"]').click()
    cy.findByText('Invalid email address').should('not.exist')
  })

  it('should show and clear minimum length error on password', () => {
    cy.findByLabelText('Email').type('user@example.com')
    cy.findByLabelText('Password').type('123')
    cy.get('button[type="submit"]').click()
    cy.findByText('Minimum 6 characters required').should('be.visible')

    cy.findByLabelText('Password').clear().type('123456')
    cy.findByText('Minimum 6 characters required').should('not.exist')
  })

  it('should show and clear complexity error on password', () => {
    cy.findByLabelText('Email').type('user@example.com')
    cy.findByLabelText('Password').type('123456')
    cy.get('button[type="submit"]').click()
    cy.findByText('Must include uppercase, lowercase, number & special char')
      .should('be.visible')

    cy.findByLabelText('Password').clear().type('Test123!.')
    cy.get('button[type="submit"]').click()
    cy.findByText('Must include uppercase, lowercase, number & special char')
      .should('not.exist')
  })

  it('should enable submit and log in when credentials are valid', () => {
    cy.findByLabelText('Email').type('user@example.com')
    cy.findByLabelText('Password').type('Test123!.')
    cy.findByRole('button', { name: /login/i }).should('not.be.disabled').click()
  })
})

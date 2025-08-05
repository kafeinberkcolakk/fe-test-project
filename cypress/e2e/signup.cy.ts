describe('Sign Up Page validations', () => {
  beforeEach(() => {
    cy.visit('/signup')
  })

  it('shows required errors on empty submit', () => {
    cy.get('button[type="submit"]').click()
    cy.findByLabelText('Name').focus().blur()
    cy.findByText('Name is required').should('be.visible')
    cy.findByLabelText('Email').focus().blur()
    cy.findByText('Email is required').should('be.visible')
    cy.findByLabelText('Password').focus().blur()
    cy.findByText('Password is required').should('be.visible')
    cy.findByLabelText('Confirm Password').focus().blur()
    cy.findByText('Passwords must match').should('be.visible')
  })

  it('validates email format', () => {
    cy.findByLabelText('Email').type('foo')
    cy.get('button[type="submit"]').click()
    cy.findByText('Invalid email address').should('be.visible')

    cy.findByLabelText('Email').clear().type('foo@example.com')
    cy.get('button[type="submit"]').click()
    cy.findByText('Invalid email address').should('not.exist')
  })

  it('validates password length', () => {
    cy.findByLabelText('Password').type('123')
    cy.get('button[type="submit"]').click()
    cy.findByText('Minimum 6 characters required').should('be.visible')

    cy.findByLabelText('Password').clear().type('123456')
    cy.findByText('Minimum 6 characters required').should('not.exist')
  })

  it('validates password complexity', () => {
    cy.findByLabelText('Password').type('abcdef')
    cy.get('button[type="submit"]').click()
    cy.findByText('Must include uppercase, lowercase, number & special char').should('be.visible')

    cy.findByLabelText('Password').clear().type('Test123!.')
    cy.get('button[type="submit"]').click()
    cy.findByText('Must include uppercase, lowercase, number & special char').should('not.exist')
  })

  it('validates password confirmation match', () => {
    cy.findByLabelText('Password').type('Test123!.')
    cy.findByLabelText('Confirm Password').type('Mismatch1!')
    cy.get('button[type="submit"]').click()
    cy.findByText('Passwords must match').should('be.visible')

    cy.findByLabelText('Confirm Password').clear().type('Test123!.')
    cy.findByText('Passwords must match').should('not.exist')
  })

  it('enables submit and registers when all fields valid', () => {
    cy.findByLabelText('Name').type('John Doe')
    cy.findByLabelText('Email').type('john@example.com')
    cy.findByLabelText('Password').type('Test123!.')
    cy.findByLabelText('Confirm Password').type('Test123!.')
    cy.findByRole('button', { name: /sign up|register/i })
      .should('not.be.disabled')
      .click()
  })
})

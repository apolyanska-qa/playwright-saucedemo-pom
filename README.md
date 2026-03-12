# Playwright Automation Practice - SauceDemo

This repository contains a professional End-to-End (E2E) automation framework for the SauceDemo website. The project is built using Playwright and follows the Page Object Model (POM) design pattern to ensure scalability, maintainability, and clean code.

## Project Overview

The goal of this project is to demonstrate best practices in test automation, including:
- **Happy Path Testing:** A complete flow from login to order confirmation.
- **Negative Testing:** Validation of error messages for locked users, invalid credentials, and missing form data.
- **Modular Architecture:** Separation of concerns using Page Objects.
- **Robust Assertions:** Using web-first assertions to ensure stable test execution.

## Tech Stack

- **Framework:** Playwright
- **Language:** JavaScript (Node.js)
- **Pattern:** Page Object Model (POM)
- **Reporter:** Built-in Playwright HTML Reporter

## Project Structure

```text
├── pages/               # Page Object classes
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── OverviewPage.js
├── tests/               # Test suites
│   ├── purchase.spec.js        # Success scenarios (Happy Path)
│   └── login_negative.spec.js  # Error handling & validation
├── playwright.config.js # Framework configuration
└── package.json         # Project dependencies

## Installation and Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
   cd your-repo-name

2. **Install dependencies:**
   ```bash
    npm install

3. **Install Playwright Browsers:**
   ```bash
    npx playwright install

4. **Running Tests**

    **-Run all tests:**
    ```bash
    npx playwright test
    
   **- Run tests in Headed mode (UI):**
   ```bash
    npx playwright test --headed

5. **View Test Report:**
   ```bash
    npx playwright show-report

 **Key Features**
**Dynamic Locators:** Strategic use of first(), nth(), and nested locators to handle dynamic elements.

**Wait Strategies:** Leveraging Playwright's auto-waiting and web-first assertions to eliminate flakiness.

**Data-Driven Approach:** Structured to easily handle different user types and credentials.

**Clean Code:** Meaningful variable naming and comprehensive technical comments in English.

Created by Anfelina Polyanska as part of my QA Automation Portfolio.
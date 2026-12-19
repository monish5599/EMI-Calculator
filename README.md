# Loan EMI Calculator

A responsive web application that calculates the Equated Monthly
Instalment (EMI), total interest and total repayment amount based on
the loan amount, annual interest rate and repayment tenure.

## Features

- Real-time EMI calculation
- Loan amount, interest rate and tenure input validation
- Principal and interest breakdown
- Visual representation of the interest share
- Indian currency formatting
- Zero-interest loan support
- Responsive user interface
- Reset functionality

## Tech Stack

- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- Vite

## Installation

Clone the repository

```bash
git clone https://github.com/monish5599/EMI-Calculator.git
```

Navigate to the project directory

```bash
cd EMI-Calculator
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

## EMI Calculation

The monthly EMI is calculated using the reducing balance formula.

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

- P = Principal loan amount
- R = Monthly interest rate (annual interest rate / 1200)
- N = Loan tenure in months

For zero-interest loans, EMI is calculated by dividing the
principal amount by the loan tenure.

## Example

| Parameter | Value |
|-----------|-------|
| Loan Amount | ₹5,00,000 |
| Annual Interest Rate | 10% |
| Loan Tenure | 60 months |
| Monthly EMI | ₹10,623.52 |
| Total Interest | ₹1,37,411.34 |
| Total Repayment | ₹6,37,411.34 |

## Testing

```bash
npm test
```

## Production Build

```bash
npm run build
```

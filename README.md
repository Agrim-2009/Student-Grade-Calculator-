# Student Grade Calculator

A simple beginner-friendly web app that calculates a student's total marks, percentage, grade, and pass/fail status from marks entered for five subjects.

## Features

- Enter marks for Mathematics, Science, Coding, English, and Chemistry
- Validate marks so each value is between 0 and 100
- Calculate the total out of 500
- Calculate the percentage
- Assign a grade from A to F
- Display PASS or FAIL based on individual subject marks

## Grading Scale

| Percentage | Grade |
|---|---|
| 90% or higher | A |
| 80% to 89.99% | B |
| 70% to 79.99% | C |
| 60% to 69.99% | D |
| Below 60% | F |

## Pass and Fail Rules

A student passes when all five subjects have marks of 35 or higher. If any subject has less than 35 marks, the status is FAIL.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in a web browser.
3. Enter marks for all five subjects.
4. Click **Calculate Grade** to view the result.

You can also serve the project with a local web server:

```bash
npx serve .
```

## Project Files

- `index.html` - Page structure and input container
- `style.css` - Styling for the calculator interface
- `script.js` - Mark validation and grade calculation logic
- `README.md` - Project documentation

## Example

For the following marks:

- Mathematics: 85
- Science: 78
- Coding: 92
- English: 74
- Chemistry: 88

The calculator returns:

- Total: 417 / 500
- Percentage: 83.40%
- Grade: B
- Status: PASS

## Author

Agrim Johri
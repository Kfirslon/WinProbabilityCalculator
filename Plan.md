# Plan: Win Percentage Probability Calculator

## Goal
The goal of this project is to develop a web-based calculator that estimates a user's win probability in a game. The calculator will take into account several factors, including the user's rating, opponent's rating, who starts the game, and the result of the previous game. The output will be a percentage representing the likelihood of winning the current game.

## Technology Implementation
The calculator will be implemented using standard web technologies to ensure accessibility and ease of deployment.

### Step 1: Frontend Structure (HTML)
- Create an `index.html` file to define the basic structure of the web application.
- Include input fields for:
    - User's Rating
    - Opponent's Rating
    - Who Starts (e.g., a dropdown with "Player" and "Opponent" options)
    - Previous Game Result (e.g., a dropdown with "Win", "Loss", "Tie" options)
- Include a button to trigger the calculation.
- Display an area to show the calculated win percentage.

### Step 2: Styling (CSS)
- Create a `style.css` file to style the calculator's user interface.
- Ensure a clean, intuitive, and responsive design.
- Use CSS to enhance the user experience and visual appeal.

### Step 3: Logic and Interactivity (JavaScript)
- Create a `script.js` file to implement the core logic of the calculator.
- Capture input values from the HTML form.
- Develop a formula or algorithm to calculate the win probability based on the provided factors. This will involve:
    - Assigning weights or values to each factor (ratings, starter, previous result).
    - Implementing a simple probabilistic model.
- Display the calculated win percentage dynamically on the `index.html` page.
- Implement input validation to ensure correct data entry.

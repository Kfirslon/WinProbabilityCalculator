document.getElementById('calculateBtn').addEventListener('click', calculateWinProbability);

function calculateWinProbability() {
    const userRating = parseInt(document.getElementById('userRating').value);
    const opponentRating = parseInt(document.getElementById('opponentRating').value);
    const whoStarts = document.getElementById('whoStarts').value;
    const previousGameResult = document.getElementById('previousGameResult').value;

    // Basic validation
    if (isNaN(userRating) || isNaN(opponentRating)) {
        alert('Please enter valid numbers for ratings.');
        return;
    }

    let winProbability = 50; // Start with a base 50% chance

    // Factor in rating difference (using a simplified Elo-like system for demonstration)
    const ratingDifference = userRating - opponentRating;
    winProbability += ratingDifference * 0.05; // Each point difference adds/subtracts 0.05% (can be adjusted)

    // Factor in who starts
    if (whoStarts === 'player') {
        winProbability += 2; // Slight advantage for starting (can be adjusted)
    } else if (whoStarts === 'opponent') {
        winProbability -= 2; // Slight disadvantage for not starting (can be adjusted)
    }

    // Factor in previous game result
    if (previousGameResult === 'win') {
        winProbability += 3; // Boost for a recent win (can be adjusted)
    } else if (previousGameResult === 'loss') {
        winProbability -= 3; // Penalty for a recent loss (can be adjusted)
    } // 'tie' has no effect

    // Ensure probability stays within 0-100%
    winProbability = Math.max(0, Math.min(100, winProbability));

    document.getElementById('winProbability').textContent = winProbability.toFixed(2);
}

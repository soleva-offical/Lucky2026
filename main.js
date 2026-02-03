const generateBtn = document.getElementById('generate-btn');
const numbersContainer = document.getElementById('numbers-container');

const ballColors = [
    '#ff6b6b', '#f06595', '#cc5de8', '#845ef7', '#5c7cfa', '#339af0',
    '#22b8cf', '#20c997', '#51cf66', '#94d82d', '#fcc419', '#ff922b'
];

function generateLottoNumbers() {
    numbersContainer.innerHTML = ''; 
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    sortedNumbers.forEach((number, index) => {
        setTimeout(() => {
            const ball = document.createElement('div');
            ball.classList.add('number-ball');
            ball.textContent = number;

            const color = ballColors[Math.floor(Math.random() * ballColors.length)];
            ball.style.backgroundColor = color;
            ball.style.boxShadow = `0 0 15px ${color}`;

            numbersContainer.appendChild(ball);
        }, index * 200); 
    });
}

generateBtn.addEventListener('click', generateLottoNumbers);
const container = document.querySelector('#container');
const resetBtn = document.querySelector('#reset-btn');

function createGrid(size) {
    container.innerHTML = '';
    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener('mouseover', handleHover);

        container.appendChild(square);
    }
}

function handleHover(event) {
    const square = event.target;

    if (!square.dataset.touched) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        square.style.opacity = '0';
        square.dataset.touched = 'true';
    }

    const currentOpacity = parseFloat(square.style.opacity) || 0;
    square.style.opacity = Math.min(currentOpacity + 0.1, 1);
}

resetBtn.addEventListener('click', () => {
    let newSize = prompt('How many squares per side? (1-100)');
    newSize = Number(newSize);

    if (!Number.isInteger(newSize) || newSize > 100) {
        alert('Please enter a whole number between 1 and 100.');
        return;
    }
    createGrid(newSize);
});

createGrid(16);

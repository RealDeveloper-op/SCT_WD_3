const board = document.querySelector('.board')
const winnerText = document.querySelector('.winner')
let current = 'X'
let cells = Array(9).fill(null)

function createBoard() {
    board.innerHTML = ''
    cells.forEach((_, i) => {
        const cell = document.createElement('div')
        cell.classList.add('cell')
        cell.addEventListener('click', () => handleClick(i, cell))
        board.appendChild(cell)
    })
}

function handleClick(index, cell) {
    if (!cells[index]) {
        cells[index] = current
        cell.textContent = current
        cell.classList.add('taken')
        if (checkWinner()) {
            winnerText.textContent = `${current} Wins!`
            document.querySelectorAll('.cell').forEach(c => c.classList.add('taken'))
        } else if (!cells.includes(null)) {
            winnerText.textContent = 'Draw!'
        } else {
            current = current === 'X' ? 'O' : 'X'
        }
    }
}

function checkWinner() {
    const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ]
    return wins.some(pattern => {
        const [a, b, c] = pattern
        return cells[a] && cells[a] === cells[b] && cells[a] === cells[c]
    })
}

function restart() {
    cells = Array(9).fill(null)
    current = 'X'
    winnerText.textContent = ''
    createBoard()
}

createBoard()

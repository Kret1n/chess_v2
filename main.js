const figuresMap = [
    [2,3,4,5,6,4,3,2],
    [1,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,1],
    [2,3,4,5,6,4,3,2] 
];

const shapes = {1:'1',2:'2',3:'3',4:'4',5:'5',6:'6', black:{1:'1',2:'2',3:'3',4:'4',5:'5',6:'6'}};

document.querySelectorAll('.game-cell').forEach(cell => {
    const x = +cell.getAttribute('data-x');
    const y = +cell.getAttribute('data-y');
    const code = figuresMap[8-y][x-1];
    
    cell.setAttribute('data-piece-code', code);
    cell.textContent = code === 0 ? '' : (y <= 2 ? shapes[code] : shapes.black[code]);
});

document.querySelectorAll('.game-cell').forEach(cell => {
    cell.addEventListener('click', () => {
        const x = cell.getAttribute('data-x');
        const y = cell.getAttribute('data-y');
        const code = cell.getAttribute('data-piece-code');
        const names = {0:'пусто',1:'пешка',2:'ладья',3:'конь',4:'слон',5:'король',6:'ферзь'};
        
        console.log(`x=${x}, y=${y} ${code} (${names[code]})`);
        cell.style.backgroundColor = '#ffe0a3';
        setTimeout(() => cell.style.backgroundColor = '', 150);
    });
});

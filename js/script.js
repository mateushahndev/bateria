const cont = document.querySelectorAll('.drum').length;

for(let i = 0; i < cont; i++) {
    document.querySelectorAll('.drum')[i].addEventListener('click', function() {
    
        tocarSom(this.innerHTML);
    });
}

document.addEventListener('keydown', (e) => {
    
    tocarSom(e.key);
});


function tocarSom(key) {

    switch(key) {
    
        case 'w':
            const audio0 = new Audio('../mp3/tom-1.mp3');
            audio0.play();
            animacao(key);
            break;
    
        case 'a':
            const audio1 = new Audio('../mp3/tom-2.mp3');
            audio1.play();
            animacao(key);
            break;
    
        case 's':
            const audio2 = new Audio('../mp3/tom-3.mp3');
            audio2.play();
            animacao(key);
            break;
    
        case 'd':
            const audio3 = new Audio('../mp3/tom-4.mp3');
            audio3.play();
            animacao(key);
            break;
    
        case 'j':
            const audio4 = new Audio('../mp3/snare.mp3');
            audio4.play();
            animacao(key);
            break;
    
        case 'k':
            const audio5 = new Audio('../mp3/crash.mp3');
            audio5.play();
            animacao(key);
            break;
    
        case 'l':
            const audio6 = new Audio('../mp3/kick-bass.mp3');
            audio6.play();
            animacao(key);
            break;
    
        default:
            console.log("erro");
            break;
    }

}

function animacao(classe) {

    const btn = document.getElementsByClassName(classe)[0];
    btn.style.borderColor = '#adc3ff';

    setTimeout(() => btn.style.borderColor = '#404B69', 500);
}

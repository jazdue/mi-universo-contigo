let intervaloCorazones;

function abrirPortal() {
    const portal = document.querySelector('.portal');
    const body = document.body;
    const introduccion = document.getElementById('introduccion');
    const contenido = document.getElementById('contenido');
    const btn = document.getElementById('btn-reiniciar');

    body.classList.add('amor-dimension');
    portal.classList.add('abierto');
    introduccion.style.display = 'none';
    contenido.style.display = 'block';
    btn.style.display = 'block';
    
    intervaloCorazones = setInterval(crearCorazon, 300);
}

function reiniciarMultiverso() {

    clearInterval(intervaloCorazones);
    document.body.classList.remove('amor-dimension');
    const portal = document.querySelector('.portal');
    portal.classList.remove('abierto');
    
    document.getElementById('introduccion').style.display = 'block';
    document.getElementById('contenido').style.display = 'none';
    document.getElementById('btn-reiniciar').style.display = 'none';

    const corazones = document.querySelectorAll('div');
    corazones.forEach(c => {
        if(c.innerHTML === "❤️") c.remove();
    });
}

function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.innerHTML = "❤️";
    corazon.style.position = "absolute";
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.top = "-20px";
    corazon.style.fontSize = Math.random() * 20 + 10 + "px";
    corazon.style.zIndex = "10";
    document.body.appendChild(corazon);

    corazon.animate([
        { transform: 'translateY(0)' },
        { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)` }
    ], {
        duration: Math.random() * 3000 + 3000,
        easing: 'linear'
    });

    setTimeout(() => corazon.remove(), 6000);
}
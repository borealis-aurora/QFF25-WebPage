//Este es un comentario
//console.log("Hola mundo! desde la consola");

var app = document.getElementById('app');

var typewriter = new Typewriter(app, {
    loop: true
});

typewriter.typeString('2025 International Year of Quantum Science and Technology')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Century-long history')
    .pauseFor(1500)
    .deleteChars(24)
    .typeString('<strong>Of quantum science and innovation</strong>')
    .pauseFor(1500)
    .start();
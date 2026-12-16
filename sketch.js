

// arreglo de las diapos
let diapos = [];

// variable que indica
// la diapo actual
let actual = 0;

// variable que indica
// el momento en que empieza
// la diapo actual
let momentoDiapoActual = 0;


function setup() {
  // lienzo pantalla completa
  createCanvas(windowWidth, windowHeight);

  diapos = [
    {
        draw(t) {
            background(0);
            fill(255);
            textAlign(CENTER, CENTER);
            textSize(48);
            text('popusintesíntesis', width/2, height/2);
        }
    },
    {
        draw(t) {
            background(0, 20);
            noStroke();
            fill(255);
            circle(width/2, height/2, 100 + 50 * sin(t));
        }
    }
  ];

    // saltar a diapo desde url
  const h = parseInt(location.hash.slice(1));
  if (!isNaN(h)) {
        ir(h);
    }


}

function draw() {
  const t = (millis() - momentoDiapoActual) / 1000;
  diapos[actual].draw(t);
}

// funcion que va
// a la diapo i
function ir(i) {
    
    // limitar el valor de i a las diapos existentes
    actual = constrain(i, 0, diapos.length - 1);
    
    // guardar momento
    // en que se cambio la diapo 
    momentoDiapoActual = millis();

    location.hash = actual;

    if (diapos[actual].entrar) {
        diapos[actual].entrar();
    }
}

// funcion llamada cuando
// se presiona una tecla
function keyPressed() {
    if (keyCode === RIGHT_ARROW || key === ' ') {
        ir(actual + 1);
    }
    else if (keyCode === LEFT_ARROW) {
        ir(actual - 1);
    }
    else if (key === 'f') {
        fullscreen(!fullscreen());
    }
}

// funcion llamada cuando
// se redimensiona la ventana
function windowResized() {
    resizeCanvas(windowWidth, windowHeight)
}

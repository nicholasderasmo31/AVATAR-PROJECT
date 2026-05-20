let particles = [];

function setup() {
    

    let canvas = createCanvas(400, 250);

    canvas.parent("earth-animation");

    for (let i = 0; i < 20; i++) {

        particles.push({

            x: random(width),

            y: random(height),

            size: random(15, 40),

            speed: random(0.5, 2)

        });
    }
}




function draw() {

    background(0);

    noStroke();

    for (let p of particles) {

       fill(

    random(70, 110),
    random(40, 70),
    random(20, 40),
    220

);

        square(p.x, p.y, p.size);

        p.y -= p.speed;

        if (p.y < 0) {

            p.y = height;

            p.x = random(width);
        }
    }
}
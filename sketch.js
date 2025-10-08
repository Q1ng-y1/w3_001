let angle1, angle2, angle3; // global variables

function setup() {
createCanvas(400,400);
angleMode(DEGREES);
rectMode(CENTER);
angle1 = 30;
angle2 = 75;
angle3 = 10;
}

function draw() {
background(150,210,110,10);

push();
translate(width/2,height/2);
rotate(angle1);
rect(0,0,100);
rotate(angle2);
rect(100,100,100);
pop();

translate(50,50);
rotate(angle3);
rect(0,0,70);

angle1 += 1;
angle2 -= 2;
angle3 += 7;

}
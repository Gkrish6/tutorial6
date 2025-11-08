function Point(x, y) {
    this.x = x;
    this.y = y;

    this.print = function() {
        console.log("(" + this.x + ", " + this.y + ")");
    };

    this.midpoint = function(p2) {
        let mx = (this.x + p2.x) / 2;
        let my = (this.y + p2.y) / 2;
        return new Point(mx, my);
    };

    this.scaleTo = function(p2, t) {
        let tx = this.x + (p2.x - this.x) * t;
        let ty = this.y + (p2.y - this.y) * t;
        return new Point(tx, ty);
    };
}

/* Do not change the lines below */
let p1 = new Point(1,5);
let p2 = new Point(5,7);

console.log("---- midpoint tests ----");
p1.midpoint(p2).print(); // expect (3, 6)
p2.midpoint(p1).print(); // expect (3, 6)

console.log("---- scaleTo tests ----");
let p3 = new Point(0,0);
let p4 = new Point(4,8);
p3.scaleTo(p4,0.25).print(1,2); // expect (1, 2)
p4.scaleTo(p3,0.75).print(); // expect (1, 2)

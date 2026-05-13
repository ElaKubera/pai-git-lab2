const rectangle = { height: 15, width: 20, position_x: 30, position_y: 20, showArea: function () { return this.height * this.width; } };
const circle = {radius: 7, showArea: function () { return Math.PI*(this.radius*this.radius); }};
console.log(`Pole prostokąta: ${rectangle.showArea()}`);
console.log(`Pole koła: ${circle.showArea()}`);
console.log(`Prostokąt ma szerokość ${rectangle.width} i wysokość ${rectangle.height}`);
console.log(`Koło ma promień ${circle.radius}`);

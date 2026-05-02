function  Celular(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
}

function Iphone(marca, modelo, valor) {
    Celular.call(this, marca, modelo, valor);
    this.valor = valor;
}

function Samsung(marca, modelo, valor) {
    Celular.call(this, marca, modelo, valor);
    this.valor = valor;
}

function Xiaomi(marca, modelo, valor) {
    Celular.call(this, marca, modelo, valor);
    this.valor = valor;
}

const galaxy = new Samsung("Samsung", "gran prime", "2.300");
const proMax = new Iphone("Apple", "14", "7.800");
const redmi = new Xiaomi("Xiaomi", "redmi note", "2.500");

console.log(galaxy);
console.log(proMax);
console.log(redmi);
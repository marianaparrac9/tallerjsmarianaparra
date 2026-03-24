// ejercicio 1.1
var nombre = "mariana";
console.log("nombre var", nombre);
nombre = "mariana otra";
console.log("nombre var luego", nombre);

// ejercicio 1.2
console.log("const intento reasignar y mirar que pasa");
try {
  const nombreConst = "nombre const";
  console.log("nombre const", nombreConst);
  nombreConst = "nuevo nombre const";
} catch (e) {
  console.log("falla porque const no se puede reasignar");
}

// ejercicio 1.3
if (false) {
  let edad = 20;
}
console.log("edad esta dentro del if, por eso no existe aqui afuera");
try {
  console.log("edad let fuera", edad);
} catch (e) {
  console.log("fuera del bloque no existe la variable");
}

// ejercicio 2.1
var texto = "hola";
var numero = 123;
var bandera = true;
var valorNull = null;
var valorUndef = undefined;

console.log("tipo string", typeof texto);
console.log("tipo number", typeof numero);
console.log("tipo boolean", typeof bandera);
// typeof null da object aunque el valor sea null
console.log("tipo null", typeof valorNull);
console.log("tipo undefined", typeof valorUndef);

// ejercicio 2.2
var persona = { nombre: "ana", edad: 25 };
var hobbies = ["leer", "correr", "musica"];
console.log("persona es un objeto");
console.log("typeof persona", typeof persona);
console.log("hobbies es un array");
console.log("typeof hobbies", typeof hobbies);

// ejercicio 3.1
var numero1 = 10;
var numero2 = "5";
console.log("10 + 5", numero1 + numero2);
console.log("10 * 5", numero1 * numero2);

// ejercicio 3.2
console.log("String 25", String(25));
console.log("Number 100", Number("100"));
console.log("Boolean vacio", Boolean(""));
console.log("Boolean hola", Boolean("hola"));

// ejercicio 4.1
console.log("10 === 10", 10 === "10");
console.log("10 == 10", 10 == "10");
console.log("=== no convierte");
console.log("== si convierte");

// ejercicio 4.2
var numero = 7;
console.log("con % revisamos si sobra 0");
if (numero % 2 === 0) {
  console.log("numero es par");
} else {
  console.log("numero es impar");
}

// ejercicio 4.3
for (var i = 1; i <= 5; i++) {
  console.log("numero", i);
}

// ejercicio 4.4
try {
  throw new Error("Este es un error.");
} catch (err) {
  console.log("paso un error pero estamos bien");
  console.log("mensaje", err.message);
}

// ejercicio 5.1
function multiplicar(a, b) {
  return a * b;
}
console.log("producto", multiplicar(3, 4));

// ejercicio 5.2
var multiplicarArrow = (a, b) => a * b;
console.log("producto arrow", multiplicarArrow(3, 4));

// ejercicio 5.3
var saludar = () => "¡Hola a todos!";
console.log(saludar());

// ejercicio 6.1
var globalNombre = "soy global";
function mostrar() {
  var localNombre = "soy local";
  console.log("dentro global", globalNombre);
  console.log("dentro local", localNombre);
}
mostrar();
console.log("fuera global", globalNombre);
console.log("ahora intento con la local fuera");
try {
  console.log("fuera local", localNombre);
} catch (e) {
  console.log("local no existe fuera de la funcion");
}

// ejercicio 6.2
var coche = {
  marca: "toyota",
  mostrarMarca: function () {
    console.log("marca", this.marca);
  },
};
coche.mostrarMarca();
console.log("this es el objeto coche");

// ejercicio 7.1
var frutas = ["Manzana", "Banana"];
console.log("frutas inicial", frutas);
frutas.push("Naranja");
console.log("despues push", frutas);
frutas.pop();
console.log("despues pop", frutas);

// ejercicio 7.2
var numeros = [1, 2, 3];
console.log("map y filter crean arreglos nuevos");
var dobles = numeros.map((n) => n * 2);
console.log("map dobles", dobles);
var mayoresA1 = numeros.filter((n) => n > 1);
console.log("filter mayores", mayoresA1);
console.log("numeros siguen igual", numeros);

// ejercicio 7.3
frutas.forEach((f) => console.log("fruta", f));
console.log(
  "find banana",
  frutas.find((f) => f === "Banana"),
);
console.log(
  "findIndex manzana",
  frutas.findIndex((f) => f === "Manzana"),
);

// ejercicio 8.1
var libro = {
  titulo: "cien años",
  autor: "gabriel",
  mostrarInfo: function () {
    console.log("titulo", this.titulo);
    console.log("autor", this.autor);
  },
};
console.log("ahora muestro info del libro con this");
libro.mostrarInfo();

// ejercicio 8.2
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }
  saludar() {
    return "hola soy " + this.nombre;
  }
}
var animal = new Animal("luna");
console.log(animal.saludar());

// ejercicio 8.3
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}
var perro = new Perro("rocky", "labrador");
console.log(perro.saludar());
console.log("raza", perro.raza);

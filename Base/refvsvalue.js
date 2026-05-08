// une variable en js c'est une adresse mémoire qui peut contenir une valeur

// stack et heap son stocker dans la ram

// stack (primitive) : number, string, boolean, null, undefined, symbol
// heap (object) : object, array, function

// les variables de type primitive sont stocker dans la stack et les variables de type object sont stocker dans la heap

let a = {b: 1}
let c = a
c.b = 2
console.log(a, c)

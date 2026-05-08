// comparateur
let a = 1,
  b

console.log("************** comparaison **************")
//implique qu'il ya de la comparaison
console.log(a == b) // true

console.log(a === b) // true

console.log(3 < 2 < 1) // true 3 < 2 => false => 0 < 1 => true
console.log("************** operateur de négation **************")
//  ! est un opérateur de négation
console.log(!a) // true

// !! est un opérateur de double négation
console.log(!!a) // true
console.log("************** && **************")
// && est un opérateur de conjonction logique elle retourne true si les deux opérandes sont vrais
console.log(false && true)
console.log(true && false)
console.log(true && true)

if (a && b) {
  console.log("ok")
} else {
  console.log("pas ok")
}
console.log("**************  ou **************")

// || est un opérateur de disjonction logique elle retourne true si au moins un des opérandes est vrai
console.log(false || true)
console.log(true || false)
console.log(true || true)

if (a || b) {
  console.log("ok")
} else {
  console.log("pas ok")
}

// operateur de coalescence nulle

const user = {}
let username = user.name || "Guest"
console.log(username) // Guest

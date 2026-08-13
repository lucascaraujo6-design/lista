function calcularSalario(salario, bonus) {
    let salarioFinal = salario + ((bonus / 100) * salario)
    return salarioFinal
}

let salario = 3000
let bonus = 10
console.log(calcularSalario(salario, bonus))
function calcularDesconto(preco, percentual) {
    let preçoComDesconto = preco - (preco * (percentual / 100));
    return preçoComDesconto;
}  
let preço=200
let percentual=10
console.log(calcularDesconto(preço, percentual));

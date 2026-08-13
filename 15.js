function classificarNota(nota) {
    if (nota ==9 || nota ==10) {
        return "Exelente";

    } else if (nota ==7 || nota ==8) {
        return "Bom";

    } else if (nota ==6) {
        return "aprovado";

    } else if (nota <6) {
        return "Reprovado";
    }
}

console.log(classificarNota(9));
let frase = "paralelogramo";
let vocales = ["a", "e", "i", "o", "u"];
let contadorVocales = 0;


function contarVocales(palabra) {
        frase = palabra.toLowerCase();
        for (let i = 0; i < frase.length; i++) {
                for (let v = 0; v < vocales.length; v++) {
                        if (frase[i] === vocales[v]) {
                                contadorVocales++;
                        }//if anidado
                }//for anidado
        }//for    
return contadorVocales;
}

console.log (`Palabra : ${frase}`);
console.log(`Total de vocales en la palabra: ${contarVocales(frase)}`);
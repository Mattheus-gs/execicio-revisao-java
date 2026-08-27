function exer10(){

    let texto = "aplicativos"

    const tamanho = texto.length;
    let categoria = "";

        if (tamanho <= 5) {

         categoria = "pequena";

        } else if (tamanho <= 10) {

         categoria = "média";

        } else {

         categoria = "grande";

        }

    console.log(`A string ${texto} é ${categoria}.`);


}


export default exer10;
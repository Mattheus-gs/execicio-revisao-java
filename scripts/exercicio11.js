function exer11(){

    let carro = {

        marca:"volkswagen",
        modelo:"g2",
        ano:"1996"
    }
    console.log(carro);
    
    carro.cor = "grafite"

    console.log(carro);

    delete carro.ano;
    console.log(carro);

}


export default exer11;
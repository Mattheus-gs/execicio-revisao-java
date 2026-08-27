function exer19(){

    const numeros = [18, 7, 15, 19, 53, 12, 40, 30, 34, 66];

    const numerosD = []
    for(let i = 0 ;i<= numeros.length; i++){
        if((numeros[i] % 3 == 0) && (numeros[i] % 5 == 0)){

            numerosD.push("FizzBuzz")
        }else if(numeros[i] % 3 == 0){

            numerosD.push("Fizz")
        }else if(numeros[i] % 5 == 0){

            numerosD.push("Buzz")
        }else{

            numerosD.push(numeros[i])
        }
        
    }
    
    console.log(numerosD);
    

}


export default exer19;
import usuarios from "../variaveis.js";
function exer17(){
   

    for(let i = 0 ;i<= 5; i++){
        if( usuarios[i].idade >= 18 && usuarios[i].temAnimalEstimacao == true){
            console.log(usuarios[i]);
            
        }
        
    }

}


export default exer17;
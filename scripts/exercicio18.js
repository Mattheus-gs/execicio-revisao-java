import usuarios from "../variaveis.js";
function exer18(){
   
let lista = []
    for(let i = 0 ;i<= 5; i++){
    lista.push(usuarios[i].nome + " " + usuarios[i].sobrenome)
        
    }
    console.log(lista);

}





export default exer18;
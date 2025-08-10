

let nomes = ["Adriano Ngola", "José Manuel", "Thomas Zaila"];
let Exp = [7669, 3998, 4566];
let i = 0;

while(nomes.length != null)
{
    if(Exp[i] < 1000)
    {

         console.log("O herói de nome " + nomes[i] + " está no nível " + "Ferro");
        
    }
    else if(Exp[i] > 1000 && Exp[i] <= 2000)
    {
         console.log("O herói de nome " + nomes[i] + " está no nível " + "Bronze");
        
    }
    else if(Exp[i] > 2000 && Exp[i] <= 5000)
    {
         console.log("O herói de nome " + nomes[i] + " está no nível " + "Prata");
        
    }
    else if(Exp[i] > 6000 && Exp[i] <= 7000)
    {
         console.log("O herói de nome " + nomes[i] + " está no nível " + "Ouro");
        
    }
    else if(Exp[i] > 7000 && Exp[i] <= 8000)
    {
         console.log("O herói de nome " + nomes[i] + " está no nível " + "Platina Diamante");
        
    }
    else if(Exp[i] > 8000 && Exp[i] <= 9000)
    {
        console.log("O herói de nome " + nomes[i] + " está no nível " + "Ascendente");
    }
    else if(Exp[i] > 9000 && Exp[i] <= 10000)
    {
         console.log("O herói de nome " + nomes[i] + " está no nível " + "Imortal");
       
    }
    else if(Exp[i] > 1000)
    {
         console.log("O herói de nome " + nomes[i] + " está no nível " + "Radiante");
    
    }

    i = i +1;
}

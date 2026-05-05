class Personagem{

    protected nome: string;
    protected planeta: string;
    protected energia: number;
    

    constructor(nome: string, planeta: string, energia: number){
        this.nome = nome;
        this.planeta = planeta;
        this.energia = energia;
    }

    apresentar(): void{}

    usarHabilidade(): void{
        console.log(`${this.nome} usou a habilidade`)
    }
}


class Jedi extends Personagem{
    private corSabre: string;

    constructor(nome: string, planeta: string, energia: number, corSabre:string){
        super(nome, planeta, energia);
        this.corSabre = corSabre;
    }

    apresentar(): void{
        console.log("### JEDI ###\n")
        console.log("Nome: " + this.nome)
        console.log("Planeta: " + this.planeta)
        console.log("Energia: " + this.energia)
        this.usarHabilidade();
        console.log(`Cor do sabre: ${this.corSabre}`)
    }

    usarHabilidade(): void{
        console.log(`O Jedi ${this.nome} usou a Força para proteger a galáxia`)
    }

    
}

class Sith extends Personagem{
    private nivelRaiva: number;
    constructor(nome: string, planeta: string, energia: number, corSabre:string,nivelRaiva: number){
        super(nome, planeta, energia);
        this.nivelRaiva = nivelRaiva;
    }


    apresentar(): void{
        console.log("### SITH ###")
        console.log("Nome: " + this.nome)
        console.log("Planeta: " + this.planeta)
        console.log("Energia: " + this.energia)
        this.usarHabilidade();
        console.log(`Nivel de raiva: ${this.nivelRaiva}`)

    }

    usarHabilidade(): void{
        console.log(`O Sith ${this.nome} usou o lado sombrio da força`)
    }
}

class Droide extends Personagem{
    private funcao : string;

    constructor(nome: string, planeta: string, energia: number, corSabre:string,funcao:string){
        super(nome, planeta, energia);
        this.funcao = funcao;

    }


    apresentar(): void{
        console.log("### DRÓIDE ###")
        console.log("Nome: " + this.nome)
        console.log("Planeta: " + this.planeta)
        console.log("Energia: " + this.energia)
        this.usarHabilidade();

    }

    usarHabilidade(): void{
        console.log(`O Droide ${this.nome} executou sua função: ${this.funcao}`)
    }

}




    const jedi1 = new Jedi("Luke","Terra",90,"Azul");
    jedi1.apresentar();
const personagens = [

    {
        nome: "Tony Stark",
        codinome: "Homem de Ferro",
        armaPrincipal: "Armadura",
        armaSecundaria: "Repulsores de energia",
        forca: 80,
        velocidade: 85,
        resistencia: 85,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Steve Rogers",
        codinome: "Capitão América",
        armaPrincipal: "Escudo",
        armaSecundaria: "Soro do Super Soldado",
        forca: 75,
        velocidade: 70,
        resistencia: 90,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Thor Odinson",
        codinome: "Thor",
        armaPrincipal: "Mjolnir",
        armaSecundaria: "Stormbreaker",
        forca: 98,
        velocidade: 80,
        resistencia: 98,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Bruce Banner",
        codinome: "Hulk",
        armaPrincipal: "Força física",
        armaSecundaria: "Fator de regeneração",
        forca: 100, // 1460482521031
        velocidade: 70,
        resistencia: 100,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Natasha Romanoff",
        codinome: "Viúva Negra",
        armaPrincipal: "Pistolas",
        armaSecundaria: "Bastões eletricos",
        forca: 65,
        velocidade: 80,
        resistencia: 65,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Clint Barton",
        codinome: "Gavião Arqueiro",
        armaPrincipal: "Arco e flechas",
        armaSecundaria: "Adaga",
        forca: 65,
        velocidade: 75,
        resistencia: 65,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Peter Parker",
        codinome: "Homem-Aranha",
        armaPrincipal: "Teias",
        armaSecundaria: "Sentido aranha",
        forca: 75,
        velocidade: 90,
        resistencia: 80,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Stephen Strange",
        codinome: "Doutor Estranho",
        armaPrincipal: "Magia",
        armaSecundaria: "Olho de Agamotto",
        forca: 85,
        velocidade: 65,
        resistencia: 85,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    },


    {
        nome: "Thanos",
        codinome: "Thanos",
        armaPrincipal: "Manopla do Infinito",
        armaSecundaria: "Pedras do Infinito",
        forca: 95,
        velocidade: 70,
        resistencia: 95,

        descricao: function () {
            return "Nome: " + this.nome + "\n" +
                "Codinome: " + this.codinome + "\n" +
                "Arma principal: " + this.armaPrincipal + "\n" +
                "Arma secundária: " + this.armaSecundaria + "\n" +
                "Força: " + this.forca + "\n" +
                "Velocidade: " + this.velocidade + "\n" +
                "Resistência: " + this.resistencia;
        }
    }
];


for (let i = 0; i < personagens.length; i++) {
    console.log(personagens[i].descricao());
    console.log("-------------------------");
}


let vencedor = personagens[0];
let maiorPontuacao = vencedor.forca + vencedor.velocidade + vencedor.resistencia;

for (let i = 1; i < personagens.length; i++) {

    let pontuacao = personagens[i].forca +
                    personagens[i].velocidade +
                    personagens[i].resistencia;

    if (pontuacao > maiorPontuacao) {
        maiorPontuacao = pontuacao;
        vencedor = personagens[i];
    }
}

console.log("================================");
console.log("VENCEDOR GERAL");
console.log("================================");
console.log(vencedor.codinome);
console.log("Pontuação: " + maiorPontuacao);


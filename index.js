function ataqueDoHeroi(ataqueDoHeroi) {
  if (ataqueDoHeroi.toUpperCase() === "GUERREIRO") {
    return "espada";
  }
  if (ataqueDoHeroi.toUpperCase() === "MAGO") {
    return "magia";
  }
  if (ataqueDoHeroi.toUpperCase() === "MONGE") {
    return "artes marciais";
  }
  if (ataqueDoHeroi.toUpperCase() === "NINJA") {
    return "shuriken";
  }

  throw new Error(
    'Você deve informar um dos seguintes tipo: "GUERREIRO", "MAGO", "MONGE", "NINJA"',
  );
}

class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }
  atacar() {
    try {
      console.log(`O ${this.tipo} atacou usando ${ataqueDoHeroi(this.tipo)} `);
    } catch (error) {
      console.log(error.message);
    }
  }
}

const heroi1 = new Heroi("Merlin", 10, "MAGO");
heroi1.atacar();
const heroi2 = new Heroi("Arthas", 20, "GUERREIRO");
heroi2.atacar();
const heroi3 = new Heroi("Lee", 30, "MONGE");
heroi3.atacar();
const heroi4 = new Heroi("Hanzo", 40, "NINJA");
heroi4.atacar();

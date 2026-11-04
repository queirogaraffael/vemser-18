package exercicio3;

public class Arqueiro extends Personagem {
    private double chanceCritico;

    public Arqueiro(String nome, int vida, int nivel, double chanceCritico) {
        super(nome, vida, nivel);
        if (chanceCritico < 0.0 || chanceCritico > 100.0) {
            throw new IllegalArgumentException("Chance de critico deve estar entre 0.0 e 100.0: " + chanceCritico);
        }
        this.chanceCritico = chanceCritico;
    }

    public double getChanceCritico() {
        return chanceCritico;
    }

    @Override
    public void atacar(Personagem alvo) {
        int danoBase = 12 + (getNivel() * 3);
        double sorteio = Math.random() * 100.0;

        if (sorteio <= chanceCritico) {
            int danoCritico = danoBase * 2;
            System.out.println(getNome() + " acertou um ataque critico em " + alvo.getNome() + ".");
            alvo.receberDano(danoCritico);
        } else {
            System.out.println(getNome() + " atirou uma flecha em " + alvo.getNome() + ".");
            alvo.receberDano(danoBase);
        }
    }
}

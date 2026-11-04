package exercicio3;

public class Mago extends Personagem {
    private int mana;
    private int custoMagia;

    public Mago(String nome, int vida, int nivel, int mana, int custoMagia) {
        super(nome, vida, nivel);
        if (mana < 0) {
            throw new IllegalArgumentException("Mana nao pode ser negativa: " + mana);
        }
        if (custoMagia < 0) {
            throw new IllegalArgumentException("Custo de magia nao pode ser negativo: " + custoMagia);
        }
        this.mana = mana;
        this.custoMagia = custoMagia;
    }

    public int getMana() {
        return mana;
    }

    public int getCustoMagia() {
        return custoMagia;
    }

    @Override
    public void atacar(Personagem alvo) {
        if (mana >= custoMagia) {
            mana -= custoMagia;
            int danoMagico = 25 + (getNivel() * 4);
            System.out.println(getNome() + " usou ataque especial em " + alvo.getNome() + ". Mana restante: " + this.mana);
            alvo.receberDano(danoMagico);
        } else {
            int danoBasico = 8 + getNivel();
            System.out.println(getNome() + " esta sem mana suficiente e usou ataque basico em " + alvo.getNome() + ".");
            alvo.receberDano(danoBasico);
        }
    }
}

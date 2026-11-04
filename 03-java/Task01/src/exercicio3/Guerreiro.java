package exercicio3;

public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        if (armadura < 0) {
            throw new IllegalArgumentException("Armadura nao pode ser negativa: " + armadura);
        }
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    @Override
    public void receberDano(int dano) {
        int danoLiquido = dano - armadura;
        if (danoLiquido <= 0) {
            System.out.println(getNome() + " bloqueou o dano com a armadura.");
        } else {
            System.out.println(getNome() + " absorveu " + armadura + " de dano com a armadura.");
            super.receberDano(danoLiquido);
        }
    }

    @Override
    public void atacar(Personagem alvo) {
        int danoEspada = 15 + (getNivel() * 3);
        System.out.println(getNome() + " atacou " + alvo.getNome() + " com a espada.");
        alvo.receberDano(danoEspada);
    }
}

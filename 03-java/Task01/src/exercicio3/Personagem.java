package exercicio3;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("Nome do personagem nao pode ser nulo ou vazio.");
        }
        if (vida < 0) {
            throw new IllegalArgumentException("Vida inicial nao pode ser negativa: " + vida);
        }
        if (nivel < 1) {
            throw new IllegalArgumentException("Nivel deve ser no minimo 1: " + nivel);
        }
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void receberDano(int dano) {
        if (dano <= 0) {
            return;
        }

        if (this.vida - dano <= 0) {
            this.vida = 0;
            System.out.println(this.nome + " recebeu " + dano + " de dano e foi derrotado. Vida: 0");
        } else {
            this.vida -= dano;
            System.out.println(this.nome + " recebeu " + dano + " de dano. Vida restante: " + this.vida);
        }
    }

    public void atacar(Personagem alvo) {
        int danoBase = 10 + (this.nivel * 2);
        System.out.println(this.nome + " atacou " + alvo.getNome() + " causando " + danoBase + " de dano.");
        alvo.receberDano(danoBase);
    }
}

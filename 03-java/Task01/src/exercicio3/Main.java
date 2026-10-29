package exercicio3;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Thorin", 100, 5, 12);
        Mago mago = new Mago("Gandalf", 70, 5, 30, 20);
        Arqueiro arqueiro = new Arqueiro("Legolas", 80, 5, 50.0);

        System.out.println("Turno 1:");
        mago.atacar(guerreiro);
        arqueiro.atacar(mago);
        guerreiro.atacar(arqueiro);

        System.out.println("\nTurno 2:");
        mago.atacar(guerreiro);
        arqueiro.atacar(mago);
        guerreiro.atacar(mago);

        System.out.println("\nStatus final:");
        Personagem[] grupo = {guerreiro, mago, arqueiro};
        for (Personagem p : grupo) {
            System.out.printf("Nome: %s | Nivel: %d | Vida: %d%n",
                    p.getNome(), p.getNivel(), p.getVida());
        }
    }
}

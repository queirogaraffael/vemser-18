package exercicio6;

public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal() {
        return precoBase;
    }

    public void exibirResumo() {
        System.out.printf("Evento: %s | Preco base: R$ %.2f%n", getNomeEvento(), getPrecoBase());
    }
}

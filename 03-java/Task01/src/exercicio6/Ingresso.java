package exercicio6;

public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        if (nomeEvento == null || nomeEvento.isBlank()) {
            throw new IllegalArgumentException("Nome do evento nao pode ser nulo ou vazio.");
        }
        if (precoBase < 0) {
            throw new IllegalArgumentException("Preco base nao pode ser negativo: " + precoBase);
        }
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

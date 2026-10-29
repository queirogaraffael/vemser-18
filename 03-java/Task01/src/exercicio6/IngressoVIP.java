package exercicio6;

public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        double total = getPrecoBase() + valorCamarote;
        if (temOpenBar) {
            total += 120.00;
        }
        return total;
    }

    @Override
    public void exibirResumo() {
        System.out.printf("Ingresso VIP - Evento: %s | Preco base: R$ %.2f | Camarote: R$ %.2f | Open Bar: %b%n",
                getNomeEvento(), getPrecoBase(), valorCamarote, temOpenBar);
    }
}

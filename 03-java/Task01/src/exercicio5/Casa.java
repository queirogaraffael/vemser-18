package exercicio5;

public class Casa extends Imovel {
    private double tamanhoQuintal;
    private boolean possuiPiscina;
    private static final double TAXA_PISCINA = 250.00;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel,
            double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        if (tamanhoQuintal < 0) {
            throw new IllegalArgumentException("Tamanho do quintal nao pode ser negativo: " + tamanhoQuintal);
        }
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        double valorTotal = getValorBaseAluguel();
        if (isPossuiPiscina()) {
            valorTotal += TAXA_PISCINA;
        }
        return valorTotal;
    }

    @Override
    public void exibirDados() {
        System.out.printf(
                "Casa - Endereco: %s | Area: %.2f m2 | Quintal: %.2f m2 | Piscina: %s | Aluguel Base: R$ %.2f%n",
                getEndereco(), getAreaTotal(), getTamanhoQuintal(),
                isPossuiPiscina() ? "Sim" : "Nao", getValorBaseAluguel());
    }
}

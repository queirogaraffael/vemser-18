package exercicio5;

public class Apartamento extends Imovel {
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel,
            int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        if (valorCondominio < 0) {
            throw new IllegalArgumentException("Valor do condominio nao pode ser negativo: " + valorCondominio);
        }
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return getValorBaseAluguel() + getValorCondominio();
    }

    @Override
    public void exibirDados() {
        System.out.printf(
                "Apartamento - Endereco: %s | Area: %.2f m2 | Andar: %do | Aluguel Base: R$ %.2f | Condominio: R$ %.2f%n",
                getEndereco(), getAreaTotal(), getNumeroAndar(), getValorBaseAluguel(), getValorCondominio());
    }
}

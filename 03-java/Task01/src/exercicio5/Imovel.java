package exercicio5;

public class Imovel {
    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(String endereco, double areaTotal, double valorBaseAluguel) {
        if (endereco == null || endereco.isBlank()) {
            throw new IllegalArgumentException("Endereco nao pode ser nulo ou vazio.");
        }
        if (areaTotal <= 0) {
            throw new IllegalArgumentException("Area total deve ser maior que zero: " + areaTotal);
        }
        if (valorBaseAluguel < 0) {
            throw new IllegalArgumentException("Valor base do aluguel nao pode ser negativo: " + valorBaseAluguel);
        }
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public String getEndereco() {
        return endereco;
    }

    public double getAreaTotal() {
        return areaTotal;
    }

    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }

    public double calcularValorTotalLocacao() {
        return valorBaseAluguel;
    }

    public void exibirDados() {
        System.out.printf("Endereco: %s | Area Total: %.2f m2 | Aluguel Base: R$ %.2f%n",
                getEndereco(), getAreaTotal(), getValorBaseAluguel());
    }
}

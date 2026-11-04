package exercicio2;

public class Carro extends Veiculo {
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase,
                 int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        if (quantidadePortas <= 0) {
            throw new IllegalArgumentException("Quantidade de portas deve ser positiva: " + quantidadePortas);
        }
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.04;
        if (temArCondicionado) {
            imposto += getPrecoBase() * 0.005;
        }
        return imposto;
    }

    @Override
    public void exibirDados() {
        System.out.printf("Carro - Marca: %s | Modelo: %s | Ano: %d | Preco base: R$ %.2f | Portas: %d | Ar-condicionado: %b%n",
                getMarca(), getModelo(), getAnoFabricacao(), getPrecoBase(), quantidadePortas, temArCondicionado);
    }
}

package exercicio2;

public class Carro extends Veiculo {
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase,
                 int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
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
        System.out.println("Carro - Marca: " + getMarca() + " | Modelo: " + getModelo()
                + " | Ano: " + getAnoFabricacao() + " | Preco base: R$ " + getPrecoBase()
                + " | Portas: " + quantidadePortas + " | Ar-condicionado: " + temArCondicionado);
    }
}

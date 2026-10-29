package exercicio2;

public class Caminhao extends Veiculo {
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase,
                    double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        double impostoBase = getPrecoBase() * 0.015;
        double taxaPorEixo = quantidadeEixos * 250.0;
        double taxaPorCarga = capacidadeCargaToneladas * 80.0;
        return impostoBase + taxaPorEixo + taxaPorCarga;
    }

    @Override
    public void exibirDados() {
        System.out.println("Caminhao - Marca: " + getMarca() + " | Modelo: " + getModelo()
                + " | Ano: " + getAnoFabricacao() + " | Preco base: R$ " + getPrecoBase()
                + " | Carga: " + capacidadeCargaToneladas + "t | Eixos: " + quantidadeEixos);
    }
}

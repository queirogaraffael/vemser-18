package exercicio2;

public class Caminhao extends Veiculo {
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase,
                    double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        if (capacidadeCargaToneladas < 0) {
            throw new IllegalArgumentException("Capacidade de carga nao pode ser negativa: " + capacidadeCargaToneladas);
        }
        if (quantidadeEixos <= 0) {
            throw new IllegalArgumentException("Quantidade de eixos deve ser maior que zero: " + quantidadeEixos);
        }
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
        System.out.printf("Caminhao - Marca: %s | Modelo: %s | Ano: %d | Preco base: R$ %.2f | Carga: %.1ft | Eixos: %d%n",
                getMarca(), getModelo(), getAnoFabricacao(), getPrecoBase(), capacidadeCargaToneladas, quantidadeEixos);
    }
}

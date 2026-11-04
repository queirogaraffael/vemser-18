package exercicio2;

public class Veiculo {
    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricacao, double precoBase) {
        if (marca == null || marca.isBlank()) {
            throw new IllegalArgumentException("Marca nao pode ser nula ou vazia.");
        }
        if (modelo == null || modelo.isBlank()) {
            throw new IllegalArgumentException("Modelo nao pode ser nulo ou vazio.");
        }
        if (precoBase < 0) {
            throw new IllegalArgumentException("Preco base nao pode ser negativo: " + precoBase);
        }
        if (anoFabricacao <= 1885) {
            throw new IllegalArgumentException("Ano de fabricacao invalido: " + anoFabricacao);
        }
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularImposto() {
        return precoBase * 0.02;
    }

    public void exibirDados() {
        System.out.printf("Marca: %s | Modelo: %s | Ano: %d | Preco base: R$ %.2f%n",
                getMarca(), getModelo(), getAnoFabricacao(), getPrecoBase());
    }
}

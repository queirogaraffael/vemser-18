package exercicio1;

public class Produto {
    private String nome;
    private double precoBase;

    public Produto(String nome, double precoBase) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("Nome do produto nao pode ser nulo ou vazio.");
        }
        if (precoBase < 0) {
            throw new IllegalArgumentException("O preco base nao pode ser negativo: " + precoBase);
        }
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("Nome do produto nao pode ser nulo ou vazio.");
        }
        this.nome = nome;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public void setPrecoBase(double precoBase) {
        if (precoBase < 0) {
            throw new IllegalArgumentException("O preco base nao pode ser negativo: " + precoBase);
        }
        this.precoBase = precoBase;
    }

    public double calcularPrecoFinal() {
        return precoBase;
    }
}

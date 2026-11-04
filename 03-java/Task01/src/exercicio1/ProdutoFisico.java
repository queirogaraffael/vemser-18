package exercicio1;

public class ProdutoFisico extends Produto {
    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        if (peso < 0) {
            throw new IllegalArgumentException("O peso nao pode ser negativo: " + peso);
        }
        if (taxaFrete < 0) {
            throw new IllegalArgumentException("A taxa de frete nao pode ser negativa: " + taxaFrete);
        }
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(double peso) {
        if (peso < 0) {
            throw new IllegalArgumentException("O peso nao pode ser negativo: " + peso);
        }
        this.peso = peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }

    public void setTaxaFrete(double taxaFrete) {
        if (taxaFrete < 0) {
            throw new IllegalArgumentException("A taxa de frete nao pode ser negativa: " + taxaFrete);
        }
        this.taxaFrete = taxaFrete;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (getPeso() * getTaxaFrete());
    }
}

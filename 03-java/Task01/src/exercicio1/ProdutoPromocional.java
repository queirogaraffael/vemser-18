package exercicio1;

public class ProdutoPromocional extends Produto {
    private double percentualDesconto;

    public ProdutoPromocional(String nome, double precoBase, double percentualDesconto) {
        super(nome, precoBase);
        if (percentualDesconto < 0.0 || percentualDesconto > 100.0) {
            throw new IllegalArgumentException("O percentual de desconto deve estar entre 0.0 e 100.0: " + percentualDesconto);
        }
        this.percentualDesconto = percentualDesconto;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    public void setPercentualDesconto(double percentualDesconto) {
        if (percentualDesconto < 0.0 || percentualDesconto > 100.0) {
            throw new IllegalArgumentException("O percentual de desconto deve estar entre 0.0 e 100.0: " + percentualDesconto);
        }
        this.percentualDesconto = percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
        double desconto = getPrecoBase() * (getPercentualDesconto() / 100.0);
        return getPrecoBase() - desconto;
    }
}

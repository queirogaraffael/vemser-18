package exercicio1;

public class ProdutoPromocional extends Produto {
    private double percentualDesconto;

    public ProdutoPromocional(String nome, double precoBase, double percentualDesconto) {
        super(nome, precoBase);
        this.percentualDesconto = percentualDesconto;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    public void setPercentualDesconto(double percentualDesconto) {
        this.percentualDesconto = percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
        double desconto = getPrecoBase() * (getPercentualDesconto() / 100.0);
        return getPrecoBase() - desconto;
    }
}


package exercicio1;

public class ProdutoDigital extends Produto {
    private double tamanhoArquivoMB;
    private double taxaArmazenamentoPorMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaArmazenamentoPorMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaArmazenamentoPorMB = taxaArmazenamentoPorMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTaxaArmazenamentoPorMB() {
        return taxaArmazenamentoPorMB;
    }

    public void setTaxaArmazenamentoPorMB(double taxaArmazenamentoPorMB) {
        this.taxaArmazenamentoPorMB = taxaArmazenamentoPorMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (getTamanhoArquivoMB() * getTaxaArmazenamentoPorMB());
    }
}


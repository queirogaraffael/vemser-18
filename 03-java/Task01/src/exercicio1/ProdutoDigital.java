package exercicio1;

public class ProdutoDigital extends Produto {
    private double tamanhoArquivoMB;
    private double taxaArmazenamentoPorMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaArmazenamentoPorMB) {
        super(nome, precoBase);
        if (tamanhoArquivoMB < 0) {
            throw new IllegalArgumentException("O tamanho do arquivo nao pode ser negativo: " + tamanhoArquivoMB);
        }
        if (taxaArmazenamentoPorMB < 0) {
            throw new IllegalArgumentException("A taxa de armazenamento nao pode ser negativa: " + taxaArmazenamentoPorMB);
        }
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaArmazenamentoPorMB = taxaArmazenamentoPorMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        if (tamanhoArquivoMB < 0) {
            throw new IllegalArgumentException("O tamanho do arquivo nao pode ser negativo: " + tamanhoArquivoMB);
        }
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTaxaArmazenamentoPorMB() {
        return taxaArmazenamentoPorMB;
    }

    public void setTaxaArmazenamentoPorMB(double taxaArmazenamentoPorMB) {
        if (taxaArmazenamentoPorMB < 0) {
            throw new IllegalArgumentException("A taxa de armazenamento nao pode ser negativa: " + taxaArmazenamentoPorMB);
        }
        this.taxaArmazenamentoPorMB = taxaArmazenamentoPorMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (getTamanhoArquivoMB() * getTaxaArmazenamentoPorMB());
    }
}

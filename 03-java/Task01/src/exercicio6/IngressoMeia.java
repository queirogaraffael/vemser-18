package exercicio6;

public class IngressoMeia extends Ingresso {
    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    public String getDocumentoComprobatorio() {
        return documentoComprobatorio;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
        double fatorDesconto;
        if (percentualDesconto > 1.0) {
            fatorDesconto = percentualDesconto / 100.0;
        } else {
            fatorDesconto = percentualDesconto;
        }
        return getPrecoBase() * (1.0 - fatorDesconto);
    }

    @Override
    public void exibirResumo() {
        double percentualExibicao;
        if (percentualDesconto <= 1.0) {
            percentualExibicao = percentualDesconto * 100.0;
        } else {
            percentualExibicao = percentualDesconto;
        }
        System.out.printf("Ingresso Meia - Evento: %s | Preco base: R$ %.2f | Documento: %s | Desconto: %.0f%%%n",
                getNomeEvento(), getPrecoBase(), documentoComprobatorio, percentualExibicao);
    }
}

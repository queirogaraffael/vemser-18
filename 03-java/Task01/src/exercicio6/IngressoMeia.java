package exercicio6;

public class IngressoMeia extends Ingresso {
    private String documentoComprobatorio;
    private double percentualDesconto;

    /**
     * Cria um ingresso de meia-entrada com desconto percentual definido.
     *
     * @param nomeEvento Nome do evento
     * @param precoBase Valor base do ingresso (deve ser >= 0)
     * @param documentoComprobatorio Documento que comprova o beneficio
     * @param percentualDesconto Valor percentual do desconto entre 0.0 e 100.0 (ex: 50.0 para 50%, 1.0 para 1%)
     * @throws IllegalArgumentException se o desconto estiver fora da faixa [0.0, 100.0] ou campos obrigatorios nulos/vazios
     */
    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        if (documentoComprobatorio == null || documentoComprobatorio.isBlank()) {
            throw new IllegalArgumentException("Documento comprobatorio nao pode ser nulo ou vazio.");
        }
        if (percentualDesconto < 0.0 || percentualDesconto > 100.0) {
            throw new IllegalArgumentException("Percentual de desconto deve estar entre 0.0 e 100.0: " + percentualDesconto);
        }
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
        double fatorDesconto = this.percentualDesconto / 100.0;
        return getPrecoBase() * (1.0 - fatorDesconto);
    }

    @Override
    public void exibirResumo() {
        System.out.printf("Ingresso Meia - Evento: %s | Preco base: R$ %.2f | Documento: %s | Desconto: %.1f%%%n",
                getNomeEvento(), getPrecoBase(), documentoComprobatorio, percentualDesconto);
    }
}

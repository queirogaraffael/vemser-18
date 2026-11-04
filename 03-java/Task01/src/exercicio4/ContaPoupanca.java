package exercicio4;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, String numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public boolean sacar(double valor) {
        return super.sacar(valor);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0 && super.getSaldo() > 0) {
            double rendimento = super.getSaldo() * (taxa / 100.0);
            System.out.printf("Rendimento de %.2f%% aplicado.%n", taxa);
            super.depositar(rendimento);
        } else {
            System.out.println("Nao foi possivel aplicar o rendimento.");
        }
    }
}

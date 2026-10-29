package exercicio4;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, String numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public boolean sacar(double valor) {
        if (valor > 0 && valor <= super.getSaldo()) {
            super.sacar(valor);
            System.out.printf("Saque de R$ %.2f realizado. Saldo atual: R$ %.2f%n", valor, super.getSaldo());
            return true;
        } else {
            System.out.printf("Saque de R$ %.2f bloqueado. Saldo insuficiente (Saldo: R$ %.2f)%n", valor, super.getSaldo());
            return false;
        }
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

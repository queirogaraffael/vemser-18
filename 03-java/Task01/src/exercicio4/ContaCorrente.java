package exercicio4;

public class ContaCorrente extends ContaBancaria {
    private double limiteChequeEspecial;

    public ContaCorrente(String titular, String numeroConta, double saldo, double limiteChequeEspecial) {
        super(titular, numeroConta, saldo);
        if (limiteChequeEspecial < 0) {
            throw new IllegalArgumentException("Limite de cheque especial nao pode ser negativo: " + limiteChequeEspecial);
        }
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }

    @Override
    public boolean sacar(double valor) {
        if (valor <= 0) {
            System.out.println("Valor de saque invalido.");
            return false;
        }

        double saldoDisponivel = super.getSaldo() + this.limiteChequeEspecial;

        if (valor <= saldoDisponivel) {
            debitar(valor);
            System.out.printf("Saque de R$ %.2f realizado. Saldo atual: R$ %.2f%n", valor, super.getSaldo());
            return true;
        } else {
            System.out.printf("Saque de R$ %.2f negado. Limite excedido (Saldo: R$ %.2f, Limite: R$ %.2f)%n",
                    valor, super.getSaldo(), this.limiteChequeEspecial);
            return false;
        }
    }
}

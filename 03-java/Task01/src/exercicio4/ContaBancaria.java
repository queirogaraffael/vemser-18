package exercicio4;

public class ContaBancaria {
    private String titular;
    private String numeroConta;
    private double saldo;

    public ContaBancaria(String titular, String numeroConta, double saldo) {
        if (titular == null || titular.isBlank()) {
            throw new IllegalArgumentException("Titular nao pode ser nulo ou vazio.");
        }
        if (numeroConta == null || numeroConta.isBlank()) {
            throw new IllegalArgumentException("Numero da conta nao pode ser nulo ou vazio.");
        }
        if (saldo < 0) {
            throw new IllegalArgumentException("Saldo inicial nao pode ser negativo: " + saldo);
        }
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public String getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
            System.out.printf("Deposito de R$ %.2f realizado. Novo saldo: R$ %.2f%n", valor, this.saldo);
        } else {
            System.out.println("Valor de deposito invalido.");
        }
    }

    public boolean sacar(double valor) {
        if (valor <= 0) {
            System.out.println("Valor de saque invalido.");
            return false;
        }
        if (valor > this.saldo) {
            System.out.printf("Saque de R$ %.2f negado. Saldo insuficiente (Saldo: R$ %.2f)%n", valor, this.saldo);
            return false;
        }
        debitar(valor);
        System.out.printf("Saque de R$ %.2f realizado. Saldo atual: R$ %.2f%n", valor, this.saldo);
        return true;
    }

    protected void debitar(double valor) {
        this.saldo -= valor;
    }
}

package exercicio4;

public class Main {
    public static void main(String[] args) {
        ContaCorrente cc = new ContaCorrente("Raffael", "1001-X", 500.00, 300.00);
        ContaPoupanca cp = new ContaPoupanca("Cris", "2002-P", 1000.00);

        System.out.println("Conta Corrente:");
        cc.depositar(200.00);
        cc.sacar(850.00);
        cc.sacar(200.00);

        System.out.println("\nConta Poupanca:");
        cp.sacar(1200.00);
        cp.sacar(400.00);
        cp.renderRendimento(5.0);

        System.out.println("\nResumo das contas:");
        ContaBancaria[] contas = {cc, cp};
        
        for (ContaBancaria conta : contas) {
            System.out.printf("Conta: %s | Titular: %s | Saldo: R$ %.2f%n",
                    conta.getNumeroConta(), conta.getTitular(), conta.getSaldo());
        }
    }
}

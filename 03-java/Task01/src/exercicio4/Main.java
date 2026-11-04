package exercicio4;

public class Main {
    public static void main(String[] args) {
        System.out.println("--- Teste Conta Bancaria Base (Regra de Seguranca) ---");
        ContaBancaria cb = new ContaBancaria("Cliente Base", "0001-B", 100.00);
        System.out.printf("Saldo inicial: R$ %.2f%n", cb.getSaldo());
        System.out.println("Tentativa de saque de R$ 200.00 (esperado: recusado sem limite):");
        cb.sacar(200.00);
        System.out.printf("Saldo apos tentativa: R$ %.2f%n", cb.getSaldo());
        System.out.println("Tentativa de saque de R$ 50.00 (esperado: autorizado):");
        cb.sacar(50.00);

        System.out.println("\n--- Conta Corrente (com Cheque Especial) ---");
        ContaCorrente cc = new ContaCorrente("Raffael", "1001-X", 500.00, 300.00);
        cc.depositar(200.00);
        cc.sacar(850.00);
        cc.sacar(200.00);

        System.out.println("\n--- Conta Poupanca ---");
        ContaPoupanca cp = new ContaPoupanca("Cris", "2002-P", 1000.00);
        cp.sacar(1200.00);
        cp.sacar(400.00);
        cp.renderRendimento(5.0);

        System.out.println("\n--- Resumo das contas ---");
        ContaBancaria[] contas = {cb, cc, cp};
        
        for (ContaBancaria conta : contas) {
            System.out.printf("Conta: %s | Titular: %s | Saldo: R$ %.2f%n",
                    conta.getNumeroConta(), conta.getTitular(), conta.getSaldo());
        }
    }
}

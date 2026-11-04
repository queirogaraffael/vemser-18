package exercicio6;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        ArrayList<Ingresso> listaIngressos = new ArrayList<>();

        try (Scanner scanner = new Scanner(System.in)) {
            boolean continuar = true;
            while (continuar) {
                System.out.println("\nTipo de ingresso:");
                System.out.println("1 - Ingresso VIP");
                System.out.println("2 - Ingresso Meia");
                System.out.print("Opcao: ");
                int opcao = Integer.parseInt(scanner.nextLine());

                System.out.print("Nome do evento: ");
                String nomeEvento = scanner.nextLine();

                System.out.print("Preco base: ");
                double precoBase = Double.parseDouble(scanner.nextLine().replace(",", "."));

                if (opcao == 1) {
                    System.out.print("Valor do camarote: ");
                    double valorCamarote = Double.parseDouble(scanner.nextLine().replace(",", "."));

                    System.out.print("Tem open bar? (true/false): ");
                    boolean temOpenBar = Boolean.parseBoolean(scanner.nextLine());

                    listaIngressos.add(new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar));
                } else if (opcao == 2) {
                    System.out.print("Documento comprobatorio: ");
                    String documento = scanner.nextLine();

                    System.out.print("Percentual de desconto (em %, ex: 50 para 50%, 1 para 1%): ");
                    double desconto = Double.parseDouble(scanner.nextLine().replace(",", "."));

                    listaIngressos.add(new IngressoMeia(nomeEvento, precoBase, documento, desconto));
                } else {
                    System.out.println("Opcao invalida, cadastrando ingresso comum.");
                    listaIngressos.add(new Ingresso(nomeEvento, precoBase));
                }

                System.out.print("Deseja cadastrar outro ingresso? (s/n): ");
                String resposta = scanner.nextLine();
                if (!resposta.equalsIgnoreCase("s")) {
                    continuar = false;
                }
            }

            System.out.println("\nIngressos cadastrados:");
            for (Ingresso ingresso : listaIngressos) {
                ingresso.exibirResumo();
                System.out.printf("Preco final: R$ %.2f%n%n", ingresso.calcularPrecoFinal());
            }
        }
    }
}

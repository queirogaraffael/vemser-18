package exercicio5;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Imovel[] portfolio = new Imovel[2];

        try (Scanner scanner = new Scanner(System.in)) {
            for (int i = 0; i < portfolio.length; i++) {
                if (i == 0) {
                    System.out.println("Cadastro do Apartamento:");
                } else {
                    System.out.println("\nCadastro da Casa:");
                }

                System.out.print("Endereco: ");
                String endereco = scanner.nextLine();

                System.out.print("Area Total (m2): ");
                double areaTotal = Double.parseDouble(scanner.nextLine().replace(",", "."));

                System.out.print("Valor base do aluguel: ");
                double valorBaseAluguel = Double.parseDouble(scanner.nextLine().replace(",", "."));

                if (i == 0) {
                    System.out.print("Numero do andar: ");
                    int numeroAndar = Integer.parseInt(scanner.nextLine());

                    System.out.print("Valor do condominio: ");
                    double valorCondominio = Double.parseDouble(scanner.nextLine().replace(",", "."));

                    portfolio[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
                } else {
                    System.out.print("Tamanho do Quintal (m2): ");
                    double tamanhoQuintal = Double.parseDouble(scanner.nextLine().replace(",", "."));

                    System.out.print("Possui Piscina? (true/false): ");
                    boolean possuiPiscina = Boolean.parseBoolean(scanner.nextLine());

                    portfolio[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
                }
            }

            System.out.println("\nImoveis cadastrados:");
            for (int i = 0; i < portfolio.length; i++) {
                portfolio[i].exibirDados();
                System.out.printf("Valor Total da Locacao: R$ %.2f%n%n", portfolio[i].calcularValorTotalLocacao());
            }
        }
    }
}

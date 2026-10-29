package exercicio2;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Veiculo[] frota = new Veiculo[2];

        for (int i = 0; i < frota.length; i++) {
            if (i == 0) {
                System.out.println("Cadastro do Carro:");
            } else {
                System.out.println("\nCadastro do Caminhao:");
            }

            System.out.print("Marca: ");
            String marca = scanner.nextLine();

            System.out.print("Modelo: ");
            String modelo = scanner.nextLine();

            System.out.print("Ano de fabricacao: ");
            int ano = Integer.parseInt(scanner.nextLine());

            System.out.print("Preco base: ");
            double precoBase = Double.parseDouble(scanner.nextLine().replace(",", "."));

            if (i == 0) {
                System.out.print("Quantidade de portas: ");
                int portas = Integer.parseInt(scanner.nextLine());

                System.out.print("Tem ar-condicionado? (true/false): ");
                boolean arCondicionado = Boolean.parseBoolean(scanner.nextLine());

                frota[i] = new Carro(marca, modelo, ano, precoBase, portas, arCondicionado);
            } else {
                System.out.print("Capacidade de carga (toneladas): ");
                double carga = Double.parseDouble(scanner.nextLine().replace(",", "."));

                System.out.print("Quantidade de eixos: ");
                int eixos = Integer.parseInt(scanner.nextLine());

                frota[i] = new Caminhao(marca, modelo, ano, precoBase, carga, eixos);
            }
        }

        System.out.println("\nVeiculos cadastrados:");
        for (int i = 0; i < frota.length; i++) {
            frota[i].exibirDados();
            System.out.println("Imposto: R$ " + frota[i].calcularImposto());
            System.out.println();
        }

        scanner.close();
    }
}

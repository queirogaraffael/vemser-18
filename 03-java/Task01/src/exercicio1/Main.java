package exercicio1;

public class Main {
    public static void main(String[] args) {
        System.out.println("--- Produtos no carrinho ---");
        Produto[] carrinho = new Produto[3];

        carrinho[0] = new ProdutoFisico("Notebook", 4500.00, 2.5, 18.00);
        carrinho[1] = new ProdutoDigital("Curso Java", 299.90, 1500.0, 0.02);
        carrinho[2] = new ProdutoPromocional("Mouse", 150.00, 20.0);

        for (Produto produto : carrinho) {
            System.out.printf("Produto: %s | Preco base: R$ %.2f | Preco final: R$ %.2f%n",
                    produto.getNome(), produto.getPrecoBase(), produto.calcularPrecoFinal());
        }

        System.out.println("\n--- Teste de Robustez (Cenario com dados negativos) ---");
        try {
            System.out.println("Tentando criar ProdutoFisico com preco base negativo (-100.00)...");
            new ProdutoFisico("Item Invalido", -100.00, 0.0, 0.0);
        } catch (IllegalArgumentException e) {
            System.out.println("Sucesso: Criacao recusada com excecao: " + e.getMessage());
        }

        try {
            System.out.println("Tentando criar ProdutoPromocional com desconto invalido (150%)...");
            new ProdutoPromocional("Item Invalido", 100.00, 150.0);
        } catch (IllegalArgumentException e) {
            System.out.println("Sucesso: Criacao recusada com excecao: " + e.getMessage());
        }
    }
}

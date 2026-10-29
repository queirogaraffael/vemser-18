package exercicio1;

public class Main {
    public static void main(String[] args) {
        Produto[] carrinho = new Produto[3];

        carrinho[0] = new ProdutoFisico("Notebook Gamer", 4500.00, 2.5, 18.00);
        carrinho[1] = new ProdutoDigital("Curso Java Completo", 299.90, 1500.0, 0.02);
        carrinho[2] = new ProdutoPromocional("Mouse Sem Fio", 150.00, 20.0);

        System.out.println("=== Sistema de E-commerce: Gestão de Produtos e Frete ===");

        for (Produto produto : carrinho) {
            System.out.printf("Produto: %s | Preço Base: R$ %.2f | Preço Final: R$ %.2f%n",
                    produto.getNome(),
                    produto.getPrecoBase(),
                    produto.calcularPrecoFinal());
        }
    }
}

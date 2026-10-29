package exercicio1;

public class Main {
    public static void main(String[] args) {
        Produto[] carrinho = new Produto[3];

        carrinho[0] = new ProdutoFisico("Notebook", 4500.00, 2.5, 18.00);
        carrinho[1] = new ProdutoDigital("Curso Java", 299.90, 1500.0, 0.02);
        carrinho[2] = new ProdutoPromocional("Mouse", 150.00, 20.0);

        System.out.println("Produtos no carrinho:");
        for (Produto produto : carrinho) {
            System.out.printf("Produto: %s | Preco base: R$ %.2f | Preco final: R$ %.2f%n",
                    produto.getNome(), produto.getPrecoBase(), produto.calcularPrecoFinal());
        }
    }
}

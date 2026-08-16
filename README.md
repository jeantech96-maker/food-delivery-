# FastFood Delivery - Plataforma de Pedidos de Comida

Uma plataforma online completa para pedidos de comida de restaurantes locais, desenvolvida com HTML, CSS (Tailwind), JavaScript, PHP e Java.

## Funcionalidades

- **Página Inicial**: Busca, categorias, restaurantes em destaque e pratos populares
- **Restaurantes**: Listagem com filtros por categoria e busca
- **Cardápio**: Visualização de pratos com adição ao carrinho
- **Carrinho**: Gerenciamento de quantidades e remoção de itens
- **Checkout**: Formulário de endereço e seleção de pagamento
- **Pedidos**: Histórico de pedidos com status

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | HTML5, Tailwind CSS, JavaScript Vanilla |
| Backend PHP | PHP 7.4+, MySQL |
| Backend Java | Java 8+ (HttpServer nativo) |

## Estrutura do Projeto

```
food-delivery/
├── index.html              # Página inicial
├── css/
│   └── style.css           # Estilos customizados
├── js/
│   ├── data.js             # Dados mockados
│   └── app.js              # Lógica do frontend
├── pages/
│   ├── restaurants.html    # Lista de restaurantes
│   ├── restaurant.html     # Página do restaurante
│   ├── cart.html           # Carrinho de compras
│   ├── checkout.html       # Finalização de pedido
│   └── orders.html         # Histórico de pedidos
├── php/
│   ├── config.php          # Configuração do banco
│   ├── api.php             # API REST em PHP
│   └── setup.sql           # Script do banco de dados
├── java/
│   ├── FoodDeliveryServer.java  # Servidor Java
│   └── README.md
└── README.md               # Este arquivo
```

## Como Executar

### Opção 1: Frontend Puro (apenas HTML/JS)
Basta abrir o arquivo `index.html` em qualquer navegador moderno. O carrinho e pedidos funcionam com LocalStorage.

### Opção 2: Com PHP + MySQL
1. Crie o banco de dados executando `php/setup.sql` no MySQL
2. Configure as credenciais em `php/config.php`
3. Hospede em um servidor Apache/Nginx com PHP
4. Acesse a URL do projeto

### Opção 3: Com Java
1. Navegue até a pasta `java/`
2. Compile: `javac FoodDeliveryServer.java`
3. Execute: `java FoodDeliveryServer`
4. Acesse: `http://localhost:8080`

## Telas

1. **Início**: Hero com busca, categorias, destaques
2. **Restaurantes**: Grid com filtros e busca
3. **Restaurante**: Banner, info e cardápio com carrinho lateral
4. **Carrinho**: Lista de itens com quantidades e resumo
5. **Checkout**: Dados pessoais, endereço e pagamento
6. **Pedidos**: Histórico com status coloridos

## API Endpoints (PHP)

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `api.php?action=restaurants` | GET | Lista restaurantes |
| `api.php?action=restaurant&id=1` | GET | Detalhes do restaurante |
| `api.php?action=dishes&restaurant=1` | GET | Pratos do restaurante |
| `api.php?action=order` | POST | Criar pedido |
| `api.php?action=orders&user=1` | GET | Pedidos do usuário |

## Licença

Projeto desenvolvido para fins educacionais.

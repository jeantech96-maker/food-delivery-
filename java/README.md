# FastFood Delivery - Java Server

## Como Executar

### Pré-requisitos
- Java 8 ou superior instalado

### Passos

1. Abra o terminal na pasta `java/`
2. Compile o servidor:
   ```bash
   javac FoodDeliveryServer.java
   ```
3. Execute o servidor:
   ```bash
   java FoodDeliveryServer
   ```
4. Acesse no navegador:
   ```
   http://localhost:8080
   ```

### Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/restaurants` | Lista restaurantes |
| GET | `/api/restaurants?category=fastfood` | Filtra por categoria |
| GET | `/api/dishes?restaurant=1` | Lista pratos do restaurante |
| GET | `/api/orders` | Lista pedidos |
| POST | `/api/orders` | Cria novo pedido |

### Estrutura
- O servidor serve arquivos estáticos da pasta raiz do projeto
- API REST para dados dinâmicos
- Dados armazenados em memória (para demonstração)

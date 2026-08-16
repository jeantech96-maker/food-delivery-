// Mock data for FastFood Delivery Platform

const categories = [
    { id: 'brasileira', name: 'Brasileira', icon: 'fa-drumstick-bite', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200&h=200&fit=crop' },
    { id: 'italiana', name: 'Italiana', icon: 'fa-pizza-slice', image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=200&h=200&fit=crop' },
    { id: 'japonesa', name: 'Japonesa', icon: 'fa-fish', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop' },
    { id: 'fastfood', name: 'Fast Food', icon: 'fa-hamburger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
    { id: 'pizza', name: 'Pizza', icon: 'fa-pizza-slice', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop' },
    { id: 'mexicana', name: 'Mexicana', icon: 'fa-pepper-hot', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop' },
    { id: 'sobremesa', name: 'Sobremesa', icon: 'fa-ice-cream', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&h=200&fit=crop' },
    { id: 'bebidas', name: 'Bebidas', icon: 'fa-glass-martini-alt', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&h=200&fit=crop' }
];

const restaurants = [
    {
        id: 1,
        name: 'Burger King',
        category: 'fastfood',
        rating: 4.5,
        deliveryTime: '25-40 min',
        deliveryFee: 5.99,
        minOrder: 15.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop',
        logo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop',
        banner: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=400&fit=crop',
        description: 'Os melhores hambúrgueres grelhados na chama.'
    },
    {
        id: 2,
        name: 'Pizza Hut',
        category: 'pizza',
        rating: 4.3,
        deliveryTime: '35-50 min',
        deliveryFee: 6.99,
        minOrder: 20.00,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop',
        logo: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&h=100&fit=crop',
        banner: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&h=400&fit=crop',
        description: 'Pizzas artesanais com massa fina e ingredientes frescos.'
    },
    {
        id: 3,
        name: 'Sushi Master',
        category: 'japonesa',
        rating: 4.7,
        deliveryTime: '30-45 min',
        deliveryFee: 7.99,
        minOrder: 25.00,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop',
        logo: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=100&h=100&fit=crop',
        banner: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=1200&h=400&fit=crop',
        description: 'Sushi fresco e autêntico direto do Japão.'
    },
    {
        id: 4,
        name: 'Cantina Italiana',
        category: 'italiana',
        rating: 4.4,
        deliveryTime: '40-55 min',
        deliveryFee: 6.50,
        minOrder: 18.00,
        image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=600&h=400&fit=crop',
        logo: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=100&h=100&fit=crop',
        banner: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=1200&h=400&fit=crop',
        description: 'Massas frescas e molhos caseiros italianos.'
    },
    {
        id: 5,
        name: 'Churrascaria Sul',
        category: 'brasileira',
        rating: 4.6,
        deliveryTime: '45-60 min',
        deliveryFee: 8.99,
        minOrder: 30.00,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop',
        logo: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=100&h=100&fit=crop',
        banner: 'https://images.unsplash.com/photo-1544025162-d76690b60944?w=1200&h=400&fit=crop',
        description: 'Carnes nobres grelhadas no ponto certo.'
    },
    {
        id: 6,
        name: 'Taco Loco',
        category: 'mexicana',
        rating: 4.2,
        deliveryTime: '20-35 min',
        deliveryFee: 4.99,
        minOrder: 12.00,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop',
        logo: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=100&h=100&fit=crop',
        banner: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=400&fit=crop',
        description: 'Tacos, burritos e nachos com sabor mexicano autêntico.'
    }
];

const dishes = [
    // Burger King
    { id: 101, restaurantId: 1, name: 'Whopper', description: 'Hambúrguer de carne grelhada, queijo, alface, tomate e maionese.', price: 24.90, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', category: 'Lanches' },
    { id: 102, restaurantId: 1, name: 'Big King', description: 'Dois hambúrgueres, queijo, picles, cebola e molho especial.', price: 29.90, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop', category: 'Lanches' },
    { id: 103, restaurantId: 1, name: 'Batata Frita Grande', description: 'Batatas fritas crocantes e douradas.', price: 12.90, image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop', category: 'Acompanhamentos' },
    { id: 104, restaurantId: 1, name: 'Milk Shake', description: 'Milk shake cremoso de chocolate, morango ou baunilha.', price: 14.90, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop', category: 'Bebidas' },
    
    // Pizza Hut
    { id: 201, restaurantId: 2, name: 'Pizza Pepperoni', description: 'Molho de tomate, mussarela e pepperoni.', price: 49.90, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', category: 'Pizzas' },
    { id: 202, restaurantId: 2, name: 'Pizza Margherita', description: 'Molho de tomate, mussarela de búfala e manjericão fresco.', price: 44.90, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d66c?w=400&h=300&fit=crop', category: 'Pizzas' },
    { id: 203, restaurantId: 2, name: 'Pizza Quatro Queijos', description: 'Mussarela, parmesão, gorgonzola e provolone.', price: 54.90, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop', category: 'Pizzas' },
    { id: 204, restaurantId: 2, name: 'Pizza Calabresa', description: 'Molho de tomate, mussarela e calabresa.', price: 47.90, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', category: 'Pizzas' },
    
    // Sushi Master
    { id: 301, restaurantId: 3, name: 'Combo Sushi 20 peças', description: 'Salmão, atum, peixe branco e camarão.', price: 69.90, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop', category: 'Combinados' },
    { id: 302, restaurantId: 3, name: 'Temaki Salmão', description: 'Cone de alga com arroz e salmão fresco.', price: 22.90, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop', category: 'Temakis' },
    { id: 303, restaurantId: 3, name: 'Sashimi Mix', description: 'Fatias de salmão, atum e peixe branco.', price: 59.90, image: 'https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=400&h=300&fit=crop', category: 'Sashimis' },
    { id: 304, restaurantId: 3, name: 'Hot Roll', description: 'Rolos de salmão empanados e fritos.', price: 34.90, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop', category: 'Hot Rolls' },
    
    // Cantina Italiana
    { id: 401, restaurantId: 4, name: 'Spaghetti Carbonara', description: 'Massa com bacon, ovos, queijo parmesão e pimenta.', price: 39.90, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop', category: 'Massas' },
    { id: 402, restaurantId: 4, name: 'Lasanha Bolonhesa', description: 'Camadas de massa com molho bolonhesa e queijo.', price: 44.90, image: 'https://images.unsplash.com/photo-1574868235872-1663edcb4569?w=400&h=300&fit=crop', category: 'Massas' },
    { id: 403, restaurantId: 4, name: 'Risotto de Funghi', description: 'Arroz arbóreo com cogumelos e parmesão.', price: 42.90, image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop', category: 'Risotos' },
    { id: 404, restaurantId: 4, name: 'Tiramisu', description: 'Sobremesa italiana com café e mascarpone.', price: 19.90, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop', category: 'Sobremesas' },
    
    // Churrascaria Sul
    { id: 501, restaurantId: 5, name: 'Picanha na Brasa', description: '300g de picanha grelhada com sal grosso.', price: 79.90, image: 'https://images.unsplash.com/photo-1544025162-d76690b60944?w=400&h=300&fit=crop', category: 'Carnes' },
    { id: 502, restaurantId: 5, name: 'Costela de Porco', description: 'Costela suína assada com molho barbecue.', price: 54.90, image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop', category: 'Carnes' },
    { id: 503, restaurantId: 5, name: 'Frango à Passarinho', description: 'Frango frito crocante com limão.', price: 34.90, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop', category: 'Aves' },
    { id: 504, restaurantId: 5, name: 'Farofa Especial', description: 'Farofa com bacon, ovos e cebola.', price: 12.90, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop', category: 'Acompanhamentos' },
    
    // Taco Loco
    { id: 601, restaurantId: 6, name: 'Tacos de Carne', description: '3 tacos de carne moída com guacamole e salsa.', price: 29.90, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop', category: 'Tacos' },
    { id: 602, restaurantId: 6, name: 'Burrito de Frango', description: 'Tortilha recheada com frango, feijão e queijo.', price: 32.90, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop', category: 'Burritos' },
    { id: 603, restaurantId: 6, name: 'Nachos Supreme', description: 'Nachos com queijo, jalapeño, carne e sour cream.', price: 27.90, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop', category: 'Nachos' },
    { id: 604, restaurantId: 6, name: 'Margarita', description: 'Drink mexicano de tequila e limão.', price: 19.90, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop', category: 'Bebidas' }
];

const orders = [
    {
        id: 'PED-001',
        restaurant: 'Burger King',
        date: '2024-01-15 19:30',
        total: 52.80,
        status: 'delivered',
        items: [
            { name: 'Whopper', qty: 1, price: 24.90 },
            { name: 'Batata Frita Grande', qty: 1, price: 12.90 },
            { name: 'Milk Shake', qty: 1, price: 14.90 }
        ]
    },
    {
        id: 'PED-002',
        restaurant: 'Sushi Master',
        date: '2024-01-12 20:15',
        total: 92.80,
        status: 'delivered',
        items: [
            { name: 'Combo Sushi 20 peças', qty: 1, price: 69.90 },
            { name: 'Temaki Salmão', qty: 1, price: 22.90 }
        ]
    },
    {
        id: 'PED-003',
        restaurant: 'Pizza Hut',
        date: '2024-01-18 18:45',
        total: 54.90,
        status: 'delivering',
        items: [
            { name: 'Pizza Quatro Queijos', qty: 1, price: 54.90 }
        ]
    }
];

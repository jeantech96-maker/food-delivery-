<?php
/**
 * FastFood Delivery - REST API
 * 
 * Endpoints:
 * GET  /api.php?action=restaurants           - List all restaurants
 * GET  /api.php?action=restaurant&id=1       - Get restaurant by ID
 * GET  /api.php?action=dishes&restaurant=1   - List dishes by restaurant
 * GET  /api.php?action=dish&id=101           - Get dish by ID
 * GET  /api.php?action=categories            - List categories
 * POST /api.php?action=order                 - Create new order
 * GET  /api.php?action=orders&user=1         - List user orders
 * GET  /api.php?action=order&id=PED-001      - Get order by ID
 */

require_once 'config.php';

$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

switch ($action) {
    case 'restaurants':
        getRestaurants();
        break;
    case 'restaurant':
        getRestaurant();
        break;
    case 'dishes':
        getDishes();
        break;
    case 'dish':
        getDish();
        break;
    case 'categories':
        getCategories();
        break;
    case 'order':
        if ($method === 'POST') {
            createOrder();
        } else {
            getOrder();
        }
        break;
    case 'orders':
        getOrders();
        break;
    default:
        jsonResponse(['error' => 'Invalid action'], 400);
}

function getRestaurants() {
    $db = getConnection();
    $cat = $_GET['category'] ?? '';
    $search = $_GET['search'] ?? '';
    
    $sql = "SELECT * FROM restaurants WHERE 1=1";
    $params = [];
    
    if ($cat) {
        $sql .= " AND category = ?";
        $params[] = $cat;
    }
    if ($search) {
        $sql .= " AND name LIKE ?";
        $params[] = "%$search%";
    }
    
    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $restaurants = $stmt->fetchAll();
    
    jsonResponse(['success' => true, 'data' => $restaurants]);
}

function getRestaurant() {
    $db = getConnection();
    $id = intval($_GET['id'] ?? 0);
    
    $stmt = $db->prepare("SELECT * FROM restaurants WHERE id = ?");
    $stmt->execute([$id]);
    $restaurant = $stmt->fetch();
    
    if (!$restaurant) {
        jsonResponse(['error' => 'Restaurant not found'], 404);
    }
    
    jsonResponse(['success' => true, 'data' => $restaurant]);
}

function getDishes() {
    $db = getConnection();
    $restaurantId = intval($_GET['restaurant'] ?? 0);
    
    if ($restaurantId) {
        $stmt = $db->prepare("SELECT * FROM dishes WHERE restaurant_id = ?");
        $stmt->execute([$restaurantId]);
    } else {
        $stmt = $db->query("SELECT * FROM dishes");
    }
    
    $dishes = $stmt->fetchAll();
    jsonResponse(['success' => true, 'data' => $dishes]);
}

function getDish() {
    $db = getConnection();
    $id = intval($_GET['id'] ?? 0);
    
    $stmt = $db->prepare("SELECT * FROM dishes WHERE id = ?");
    $stmt->execute([$id]);
    $dish = $stmt->fetch();
    
    if (!$dish) {
        jsonResponse(['error' => 'Dish not found'], 404);
    }
    
    jsonResponse(['success' => true, 'data' => $dish]);
}

function getCategories() {
    $db = getConnection();
    $stmt = $db->query("SELECT * FROM categories ORDER BY name");
    $categories = $stmt->fetchAll();
    jsonResponse(['success' => true, 'data' => $categories]);
}

function createOrder() {
    $db = getConnection();
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!$data || empty($data['items'])) {
        jsonResponse(['error' => 'Invalid order data'], 400);
    }
    
    $orderId = 'PED-' . strtoupper(substr(uniqid(), -6));
    $userId = intval($data['user_id'] ?? 1);
    $restaurantId = intval($data['restaurant_id'] ?? 0);
    $total = floatval($data['total'] ?? 0);
    $address = $data['address'] ?? '';
    $paymentMethod = $data['payment_method'] ?? 'card';
    
    try {
        $db->beginTransaction();
        
        $stmt = $db->prepare("INSERT INTO orders (order_id, user_id, restaurant_id, total, address, payment_method, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'preparing', NOW())");
        $stmt->execute([$orderId, $userId, $restaurantId, $total, $address, $paymentMethod]);
        
        $orderDbId = $db->lastInsertId();
        
        $stmtItem = $db->prepare("INSERT INTO order_items (order_id, dish_id, name, quantity, price) VALUES (?, ?, ?, ?, ?)");
        foreach ($data['items'] as $item) {
            $stmtItem->execute([$orderDbId, $item['dish_id'] ?? 0, $item['name'], $item['quantity'], $item['price']]);
        }
        
        $db->commit();
        jsonResponse(['success' => true, 'order_id' => $orderId, 'message' => 'Order created successfully'], 201);
        
    } catch (Exception $e) {
        $db->rollBack();
        jsonResponse(['error' => 'Failed to create order: ' . $e->getMessage()], 500);
    }
}

function getOrders() {
    $db = getConnection();
    $userId = intval($_GET['user'] ?? 1);
    
    $stmt = $db->prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC");
    $stmt->execute([$userId]);
    $orders = $stmt->fetchAll();
    
    foreach ($orders as &$order) {
        $stmtItems = $db->prepare("SELECT * FROM order_items WHERE order_id = ?");
        $stmtItems->execute([$order['id']]);
        $order['items'] = $stmtItems->fetchAll();
    }
    
    jsonResponse(['success' => true, 'data' => $orders]);
}

function getOrder() {
    $db = getConnection();
    $orderId = $_GET['id'] ?? '';
    
    $stmt = $db->prepare("SELECT * FROM orders WHERE order_id = ?");
    $stmt->execute([$orderId]);
    $order = $stmt->fetch();
    
    if (!$order) {
        jsonResponse(['error' => 'Order not found'], 404);
    }
    
    $stmtItems = $db->prepare("SELECT * FROM order_items WHERE order_id = ?");
    $stmtItems->execute([$order['id']]);
    $order['items'] = $stmtItems->fetchAll();
    
    jsonResponse(['success' => true, 'data' => $order]);
}
?>
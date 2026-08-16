import com.sun.net.httpserver.*;
import java.io.*;
import java.net.*;
import java.nio.file.*;
import java.util.*;

/**
 * FastFood Delivery - Java HTTP Server
 * 
 * Servidor web simples em Java para servir o frontend e fornecer
 * uma API REST para gerenciamento de pedidos.
 * 
 * Como executar:
 *   javac FoodDeliveryServer.java
 *   java FoodDeliveryServer
 * 
 * O servidor será iniciado na porta 8080 por padrão.
 * Acesse: http://localhost:8080
 */
public class FoodDeliveryServer {
    
    private static final int PORT = 8080;
    private static final String WEB_ROOT = ".."; // Relative to java/ directory
    
    // In-memory data store
    private static final List<Map<String, Object>> orders = new ArrayList<>();
    private static final List<Map<String, Object>> restaurants = new ArrayList<>();
    private static final List<Map<String, Object>> dishes = new ArrayList<>();
    private static int orderCounter = 1;
    
    public static void main(String[] args) throws IOException {
        initData();
        
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        
        // Static file handler
        server.createContext("/", new StaticHandler());
        
        // API handlers
        server.createContext("/api/restaurants", new RestaurantsHandler());
        server.createContext("/api/dishes", new DishesHandler());
        server.createContext("/api/orders", new OrdersHandler());
        
        server.setExecutor(null);
        server.start();
        
        System.out.println("========================================");
        System.out.println("  FastFood Delivery Server");
        System.out.println("  Running on http://localhost:" + PORT);
        System.out.println("========================================");
        System.out.println("Press Ctrl+C to stop the server.");
    }
    
    private static void initData() {
        // Sample restaurants
        restaurants.add(createMap("id", 1, "name", "Burger King", "category", "fastfood", 
            "rating", 4.5, "deliveryTime", "25-40 min", "deliveryFee", 5.99,
            "image", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"));
        restaurants.add(createMap("id", 2, "name", "Pizza Hut", "category", "pizza",
            "rating", 4.3, "deliveryTime", "35-50 min", "deliveryFee", 6.99,
            "image", "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"));
        restaurants.add(createMap("id", 3, "name", "Sushi Master", "category", "japonesa",
            "rating", 4.7, "deliveryTime", "30-45 min", "deliveryFee", 7.99,
            "image", "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600"));
        
        // Sample dishes
        dishes.add(createMap("id", 101, "restaurantId", 1, "name", "Whopper",
            "price", 24.90, "category", "Lanches",
            "image", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"));
        dishes.add(createMap("id", 102, "restaurantId", 1, "name", "Big King",
            "price", 29.90, "category", "Lanches",
            "image", "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400"));
        dishes.add(createMap("id", 201, "restaurantId", 2, "name", "Pizza Pepperoni",
            "price", 49.90, "category", "Pizzas",
            "image", "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400"));
        dishes.add(createMap("id", 301, "restaurantId", 3, "name", "Combo Sushi 20 peças",
            "price", 69.90, "category", "Combinados",
            "image", "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400"));
    }
    
    @SafeVarargs
    @SuppressWarnings("unchecked")
    private static Map<String, Object> createMap(Object... pairs) {
        Map<String, Object> map = new LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) {
            map.put((String) pairs[i], pairs[i + 1]);
        }
        return map;
    }
    
    // ========== STATIC FILE HANDLER ==========
    static class StaticHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            if (path.equals("/")) path = "/index.html";
            
            // API paths are handled separately
            if (path.startsWith("/api/")) {
                exchange.sendResponseHeaders(404, -1);
                return;
            }
            
            File file = new File(WEB_ROOT + path).getCanonicalFile();
            File root = new File(WEB_ROOT).getCanonicalFile();
            
            // Security: prevent directory traversal
            if (!file.getPath().startsWith(root.getPath())) {
                exchange.sendResponseHeaders(403, -1);
                return;
            }
            
            if (!file.exists() || file.isDirectory()) {
                exchange.sendResponseHeaders(404, -1);
                return;
            }
            
            String contentType = getContentType(file.getName());
            exchange.getResponseHeaders().set("Content-Type", contentType);
            exchange.sendResponseHeaders(200, file.length());
            
            try (OutputStream os = exchange.getResponseBody();
                 FileInputStream fis = new FileInputStream(file)) {
                fis.transferTo(os);
            }
        }
        
        private String getContentType(String filename) {
            if (filename.endsWith(".html")) return "text/html; charset=utf-8";
            if (filename.endsWith(".css")) return "text/css; charset=utf-8";
            if (filename.endsWith(".js")) return "application/javascript; charset=utf-8";
            if (filename.endsWith(".json")) return "application/json; charset=utf-8";
            if (filename.endsWith(".png")) return "image/png";
            if (filename.endsWith(".jpg") || filename.endsWith(".jpeg")) return "image/jpeg";
            if (filename.endsWith(".svg")) return "image/svg+xml";
            return "application/octet-stream";
        }
    }
    
    // ========== RESTAURANTS API ==========
    static class RestaurantsHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            String method = exchange.getRequestMethod();
            
            if ("GET".equals(method)) {
                String query = exchange.getRequestURI().getQuery();
                Map<String, String> params = parseQuery(query);
                
                List<Map<String, Object>> result = new ArrayList<>();
                for (Map<String, Object> r : restaurants) {
                    String cat = params.get("category");
                    if (cat == null || cat.equals(r.get("category"))) {
                        result.add(r);
                    }
                }
                sendJson(exchange, 200, createMap("success", true, "data", result));
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }
    
    // ========== DISHES API ==========
    static class DishesHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            String method = exchange.getRequestMethod();
            
            if ("GET".equals(method)) {
                String query = exchange.getRequestURI().getQuery();
                Map<String, String> params = parseQuery(query);
                
                List<Map<String, Object>> result = new ArrayList<>();
                String restaurantId = params.get("restaurant");
                for (Map<String, Object> d : dishes) {
                    if (restaurantId == null || restaurantId.equals(String.valueOf(d.get("restaurantId")))) {
                        result.add(d);
                    }
                }
                sendJson(exchange, 200, createMap("success", true, "data", result));
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }
    
    // ========== ORDERS API ==========
    static class OrdersHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            String method = exchange.getRequestMethod();
            
            if ("GET".equals(method)) {
                sendJson(exchange, 200, createMap("success", true, "data", orders));
            } else if ("POST".equals(method)) {
                String body = readBody(exchange);
                Map<String, Object> order = parseJson(body);
                
                String orderId = "PED-" + String.format("%03d", orderCounter++);
                order.put("order_id", orderId);
                order.put("status", "preparing");
                order.put("created_at", new Date().toString());
                orders.add(order);
                
                sendJson(exchange, 201, createMap("success", true, "order_id", orderId));
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }
    
    // ========== UTILITIES ==========
    private static void addCorsHeaders(HttpExchange exchange) {
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");
    }
    
    private static void sendJson(HttpExchange exchange, int code, Map<String, Object> data) throws IOException {
        String json = mapToJson(data);
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
        byte[] bytes = json.getBytes("UTF-8");
        exchange.sendResponseHeaders(code, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }
    
    private static String mapToJson(Map<String, Object> map) {
        StringBuilder sb = new StringBuilder();
        sb.append("{\n");
        boolean first = true;
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            if (!first) sb.append(",\n");
            first = false;
            sb.append("  \"").append(escapeJson(entry.getKey())).append("\": ");
            Object value = entry.getValue();
            if (value instanceof String) {
                sb.append("\"").append(escapeJson((String) value)).append("\"");
            } else if (value instanceof Number || value instanceof Boolean) {
                sb.append(value);
            } else if (value instanceof List) {
                sb.append(listToJson((List<?>) value));
            } else if (value instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> m = (Map<String, Object>) value;
                sb.append(mapToJson(m));
            } else {
                sb.append("null");
            }
        }
        sb.append("\n}");
        return sb.toString();
    }
    
    private static String listToJson(List<?> list) {
        StringBuilder sb = new StringBuilder();
        sb.append("[\n");
        boolean first = true;
        for (Object item : list) {
            if (!first) sb.append(",\n");
            first = false;
            if (item instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> m = (Map<String, Object>) item;
                sb.append(mapToJson(m));
            } else if (item instanceof String) {
                sb.append("\"").append(escapeJson((String) item)).append("\"");
            } else {
                sb.append(item);
            }
        }
        sb.append("\n]");
        return sb.toString();
    }
    
    private static String escapeJson(String s) {
        return s.replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\t", "\\t");
    }
    
    private static Map<String, String> parseQuery(String query) {
        Map<String, String> params = new HashMap<>();
        if (query == null) return params;
        for (String param : query.split("&")) {
            String[] parts = param.split("=", 2);
            if (parts.length == 2) {
                params.put(parts[0], URLDecoder.decode(parts[1]));
            }
        }
        return params;
    }
    
    private static String readBody(HttpExchange exchange) throws IOException {
        try (InputStream is = exchange.getRequestBody()) {
            return new String(is.readAllBytes(), "UTF-8");
        }
    }
    
    private static Map<String, Object> parseJson(String json) {
        // Simple JSON parser for order creation
        Map<String, Object> map = new LinkedHashMap<>();
        // For simplicity, this basic parser handles flat objects
        json = json.trim();
        if (json.startsWith("{") && json.endsWith("}")) {
            json = json.substring(1, json.length() - 1);
            String[] pairs = json.split(",");
            for (String pair : pairs) {
                String[] kv = pair.split(":", 2);
                if (kv.length == 2) {
                    String key = kv[0].trim().replace("\"", "").replace("'", "");
                    String value = kv[1].trim();
                    if (value.startsWith("\"") && value.endsWith("\"")) {
                        map.put(key, value.substring(1, value.length() - 1));
                    } else if (value.equals("true")) {
                        map.put(key, true);
                    } else if (value.equals("false")) {
                        map.put(key, false);
                    } else {
                        try {
                            map.put(key, Double.parseDouble(value));
                        } catch (NumberFormatException e) {
                            map.put(key, value);
                        }
                    }
                }
            }
        }
        return map;
    }
}

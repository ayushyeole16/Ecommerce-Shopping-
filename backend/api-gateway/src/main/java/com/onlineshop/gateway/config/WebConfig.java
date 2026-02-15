package com.onlineshop.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.MediaType;
import org.springframework.web.reactive.function.server.RouterFunction;
import org.springframework.web.reactive.function.server.RouterFunctions;
import org.springframework.web.reactive.function.server.ServerResponse;

import static org.springframework.web.reactive.function.server.RequestPredicates.GET;
import static org.springframework.web.reactive.function.server.RequestPredicates.path;

@Configuration
public class WebConfig {

    @Bean
    @Order(Ordered.HIGHEST_PRECEDENCE)
    public RouterFunction<ServerResponse> indexRouter() {
        return RouterFunctions
            .route(GET("/").and(path("/")), request -> 
                ServerResponse.ok()
                    .contentType(MediaType.TEXT_HTML)
                    .bodyValue(getIndexHtml())
            );
    }

    private String getIndexHtml() {
        return "<!DOCTYPE html>\n" +
            "<html lang=\"en\">\n" +
            "<head>\n" +
            "    <meta charset=\"UTF-8\">\n" +
            "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
            "    <title>Seed Store API Gateway</title>\n" +
            "    <style>\n" +
            "        * { margin: 0; padding: 0; box-sizing: border-box; }\n" +
            "        body {\n" +
            "            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n" +
            "            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n" +
            "            min-height: 100vh;\n" +
            "            display: flex;\n" +
            "            align-items: center;\n" +
            "            justify-content: center;\n" +
            "            color: white;\n" +
            "        }\n" +
            "        .container {\n" +
            "            text-align: center;\n" +
            "            padding: 3rem;\n" +
            "            background: rgba(255, 255, 255, 0.1);\n" +
            "            backdrop-filter: blur(10px);\n" +
            "            border-radius: 20px;\n" +
            "            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);\n" +
            "            max-width: 600px;\n" +
            "        }\n" +
            "        h1 { font-size: 2.5rem; margin-bottom: 1rem; }\n" +
            "        .status {\n" +
            "            display: inline-block;\n" +
            "            padding: 0.5rem 1.5rem;\n" +
            "            background: #10b981;\n" +
            "            border-radius: 50px;\n" +
            "            font-weight: bold;\n" +
            "            margin: 1rem 0;\n" +
            "        }\n" +
            "        .endpoints {\n" +
            "            margin-top: 2rem;\n" +
            "            text-align: left;\n" +
            "            background: rgba(0, 0, 0, 0.2);\n" +
            "            padding: 1.5rem;\n" +
            "            border-radius: 10px;\n" +
            "        }\n" +
            "        .endpoint {\n" +
            "            padding: 0.75rem;\n" +
            "            margin: 0.5rem 0;\n" +
            "            background: rgba(255, 255, 255, 0.1);\n" +
            "            border-radius: 8px;\n" +
            "            font-family: 'Courier New', monospace;\n" +
            "        }\n" +
            "        .endpoint strong { color: #fbbf24; }\n" +
            "        a { color: #60a5fa; text-decoration: none; }\n" +
            "        a:hover { text-decoration: underline; }\n" +
            "    </style>\n" +
            "</head>\n" +
            "<body>\n" +
            "    <div class=\"container\">\n" +
            "        <h1>🛍️ Seed Store API Gateway</h1>\n" +
            "        <div class=\"status\">✓ Running</div>\n" +
            "        <p style=\"margin-top: 1rem; font-size: 1.1rem;\">Welcome to the Seed Store API Gateway</p>\n" +
            "        \n" +
            "        <div class=\"endpoints\">\n" +
            "            <h3 style=\"margin-bottom: 1rem;\">Available Endpoints:</h3>\n" +
            "            <div class=\"endpoint\"><strong>Users:</strong> /api/users/**</div>\n" +
            "            <div class=\"endpoint\"><strong>Products:</strong> /api/products/**</div>\n" +
            "            <div class=\"endpoint\"><strong>Orders:</strong> /api/orders/**</div>\n" +
            "            <div class=\"endpoint\"><strong>Cart:</strong> /api/cart/**</div>\n" +
            "            <div class=\"endpoint\"><strong>Payment:</strong> /api/payment/**</div>\n" +
            "        </div>\n" +
            "\n" +
            "        <p style=\"margin-top: 2rem;\">\n" +
            "            <a href=\"http://localhost:3000\" target=\"_blank\">Go to Frontend →</a>\n" +
            "        </p>\n" +
            "        <p style=\"margin-top: 0.5rem; font-size: 0.9rem; opacity: 0.8;\">\n" +
            "            <a href=\"http://localhost:8761\" target=\"_blank\">Eureka Dashboard</a>\n" +
            "        </p>\n" +
            "    </div>\n" +
            "</body>\n" +
            "</html>";
    }
}

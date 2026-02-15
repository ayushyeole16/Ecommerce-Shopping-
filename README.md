# Seed Store - E-Commerce Microservices Project

## Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+
- Node.js 18+
- MySQL 8.0+ (running on port 3306)

### Setup MySQL Databases

Run the SQL script to create required databases:
```sql
-- Run CREATE_MYSQL_DATABASES.sql in MySQL Workbench
```

### Start the Application

**Option 1: Use the startup script**
```bash
start.bat
```

**Option 2: Manual start**

1. **Start Eureka Server:**
   ```bash
   cd backend\eureka
   mvn spring-boot:run
   ```
   Wait 30 seconds, then open http://localhost:8761

2. **Start API Gateway:**
   ```bash
   cd backend\api-gateway
   mvn spring-boot:run
   ```
   Wait 15 seconds

3. **Start Microservices:**
   ```bash
   # User Service
   cd backend\user-service
   mvn spring-boot:run

   # Product Service
   cd backend\product-service
   mvn spring-boot:run

   # Order Service
   cd backend\order-service
   mvn spring-boot:run

   # Payment Service
   cd backend\payment-service
   mvn spring-boot:run
   ```

4. **Start Frontend:**
   ```bash
   cd frontend
   npm install  # first time only
   npm run dev
   ```

### Access the Application

- **Frontend**: http://localhost:3000
- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8000

## Service Ports

| Service | Port |
|---------|------|
| Frontend | 3000 |
| API Gateway | 8000 |
| User Service | 8081 |
| Order Service | 8082 |
| Product Service | 8083 |
| Payment Service | 8084 |
| Eureka Server | 8761 |

## Features

- User registration and authentication
- Product browsing and search
- Shopping cart management
- Order placement and tracking
- Payment processing
- Admin dashboard

## Troubleshooting

**Eureka shows "localhost" error:**
- Make sure Eureka is fully started (wait 30 seconds)
- Check if port 8761 is available
- Verify Java 17+ is installed

**Frontend blank page:**
- Check browser console for errors
- Ensure API Gateway is running on port 8000
- Verify frontend dev server is on port 3000

**Port already in use:**
```bash
netstat -ano | findstr :<PORT>
taskkill /PID <PID> /F
```

## Project Structure

```
Seed-main/
├── backend/
│   ├── eureka/              # Service Discovery
│   ├── api-gateway/         # API Gateway (port 8000)
│   ├── user-service/        # User Management
│   ├── product-service/     # Product Catalog
│   ├── order-service/       # Order Processing
│   └── payment-service/     # Payment Handling
└── frontend/                # React Frontend
```

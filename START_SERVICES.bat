@echo off
echo ============================================================
echo  SEED STORE - Starting All Services
echo ============================================================
echo.

REM Check if Java is available
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 17+ and add to PATH
    pause
    exit /b 1
)

REM Check if Maven is available
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Maven is not installed or not in PATH
    echo Please install Maven and add to PATH
    pause
    exit /b 1
)

REM Check if Node.js is available
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js 18+ and add to PATH
    pause
    exit /b 1
)

echo ✅ Java, Maven, and Node.js are available
echo.

REM Check if MySQL is running on port 3306
netstat -an | findstr ":3306" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MySQL Server is not running on port 3306
    echo Please start MySQL Server first
    pause
    exit /b 1
)

echo ✅ MySQL Server is running on port 3306
echo.

echo ============================================================
echo  STEP 1: Starting Eureka Server (Service Discovery)
echo ============================================================
echo Starting Eureka Server on port 8761...
echo Please wait 30 seconds for Eureka to fully start...
echo.

start "Eureka Server" cmd /k "cd /d backend\eureka && mvn spring-boot:run"

echo Waiting 30 seconds for Eureka Server to start...
timeout /t 30 /nobreak >nul

echo.
echo ============================================================
echo  STEP 2: Starting API Gateway
echo ============================================================
echo Starting API Gateway on port 8000...
echo Please wait 15 seconds for API Gateway to start...
echo.

start "API Gateway" cmd /k "cd /d backend\api-gateway && mvn spring-boot:run"

echo Waiting 15 seconds for API Gateway to start...
timeout /t 15 /nobreak >nul

echo.
echo ============================================================
echo  STEP 3: Starting Microservices
echo ============================================================

echo Starting User Service on port 8081...
start "User Service" cmd /k "cd /d backend\user-service && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo Starting Product Service on port 8083...
start "Product Service" cmd /k "cd /d backend\product-service && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo Starting Order Service on port 8082...
start "Order Service" cmd /k "cd /d backend\order-service && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo Starting Payment Service on port 8084...
start "Payment Service" cmd /k "cd /d backend\payment-service && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo Starting Notification Service on port 8085...
start "Notification Service" cmd /k "cd /d backend\notification-service && mvn spring-boot:run"

echo.
echo ============================================================
echo  STEP 4: Starting Frontend (React)
echo ============================================================
echo Installing frontend dependencies (if needed)...

cd frontend
if not exist node_modules (
    echo Installing npm dependencies...
    npm install
)

echo Starting React frontend on port 3000...
start "React Frontend" cmd /k "npm run dev"

cd ..

echo.
echo ============================================================
echo  🎉 ALL SERVICES STARTED!
echo ============================================================
echo.
echo Please wait 2-3 minutes for all services to fully start.
echo.
echo Access Points:
echo ✅ Eureka Dashboard: http://localhost:8761
echo ✅ API Gateway:      http://localhost:8000
echo ✅ Frontend App:     http://localhost:3000
echo.
echo To verify services are registered:
echo 1. Open http://localhost:8761
echo 2. Check that all services appear in the registry
echo.
echo To access the application:
echo 1. Open http://localhost:3000
echo 2. Register a new account
echo 3. Start shopping!
echo.
echo ============================================================
echo  📊 Service Status Check
echo ============================================================

timeout /t 60 /nobreak >nul

echo Checking if services are running...
echo.

netstat -an | findstr ":8761" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Eureka Server: Running on port 8761
) else (
    echo ❌ Eureka Server: Not responding on port 8761
)

netstat -an | findstr ":8000" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ API Gateway: Running on port 8000
) else (
    echo ❌ API Gateway: Not responding on port 8000
)

netstat -an | findstr ":3000" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Frontend: Running on port 3000
) else (
    echo ❌ Frontend: Not responding on port 3000
)

netstat -an | findstr ":8081" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ User Service: Running on port 8081
) else (
    echo ❌ User Service: Not responding on port 8081
)

netstat -an | findstr ":8083" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Product Service: Running on port 8083
) else (
    echo ❌ Product Service: Not responding on port 8083
)

netstat -an | findstr ":8082" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Order Service: Running on port 8082
) else (
    echo ❌ Order Service: Not responding on port 8082
)

netstat -an | findstr ":8084" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Payment Service: Running on port 8084
) else (
    echo ❌ Payment Service: Not responding on port 8084
)

echo.
echo ============================================================
echo  🎯 NEXT STEPS
echo ============================================================
echo.
echo 1. Open http://localhost:8761 - Verify all services registered
echo 2. Open http://localhost:3000 - Access the application
echo 3. Register a new account (User or Admin)
echo 4. Start using the application!
echo.
echo If any service shows as not running:
echo - Check the individual command windows for error messages
echo - Ensure MySQL databases are created (run CREATE_MYSQL_DATABASES.sql)
echo - Wait a bit longer as services may still be starting
echo.
echo ============================================================

pause
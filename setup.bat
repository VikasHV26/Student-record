@echo off
REM Student Record Manager - Quick Setup Script
REM This script helps set up the database

echo.
echo ====================================
echo  Student Record Manager Setup
echo ====================================
echo.

REM Check if MySQL is available
echo Checking for MySQL...
where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: MySQL not found in PATH
    echo Please ensure MySQL is installed and added to PATH
    echo.
    echo Manual setup:
    echo 1. Open phpMyAdmin at http://localhost/phpmyadmin
    echo 2. Go to SQL tab
    echo 3. Copy all code from database.sql
    echo 4. Paste and execute
    echo.
    pause
    exit /b 1
)

echo MySQL found!
echo.
echo Enter MySQL root password (press Enter if no password):
set /p MYSQL_PASS=

echo.
echo Creating database and tables...

if "%MYSQL_PASS%"=="" (
    mysql -u root < database.sql
) else (
    mysql -u root -p%MYSQL_PASS% < database.sql
)

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ====================================
    echo  Setup Completed Successfully!
    echo ====================================
    echo.
    echo Your Student Record Manager is ready.
    echo Access it at: http://localhost/student-records/
    echo.
    echo Make sure:
    echo - Apache is running
    echo - MySQL is running
    echo - Files are in: C:\xampp\htdocs\student-records\
    echo.
) else (
    echo.
    echo Setup failed. Please check the error above.
    echo.
)

pause

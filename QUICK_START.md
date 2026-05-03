# QUICK START GUIDE 🚀

Get your Student Record Manager running in 5 minutes!

## Option 1: XAMPP on Windows (Easiest) ⚡

### Step 1: Download & Install XAMPP
1. Download from https://www.apachefriends.org/
2. Install to `C:\xampp\`
3. Launch XAMPP Control Panel

### Step 2: Copy Files
Copy all files to: `C:\xampp\htdocs\student-records\`

### Step 3: Start Services
1. Open XAMPP Control Panel
2. Click "Start" next to Apache
3. Click "Start" next to MySQL

### Step 4: Create Database
**Option A - Easy (phpMyAdmin)**
1. Go to http://localhost/phpmyadmin in browser
2. Click "SQL" tab
3. Open `database.sql` file in text editor
4. Copy ALL the content
5. Paste into phpMyAdmin SQL tab
6. Click "Go"

**Option B - Command Line**
```bash
cd C:\xampp\mysql\bin
mysql -u root -p
# Press Enter if no password
# Then paste content from database.sql
```

### Step 5: Launch Application
Open browser and go to: **http://localhost/student-records/**

Done! ✅

## Option 2: WAMP on Windows

Follow same steps but use:
- Installation path: `C:\wamp\www\student-records\`
- phpMyAdmin: http://localhost/phpmyadmin/

## Option 3: LAMP on Linux

```bash
# Install Apache, PHP, MySQL if needed
sudo apt-get install apache2 php mysql-server

# Copy files
sudo cp -r student-records /var/www/html/

# Create database
mysql -u root -p < /var/www/html/student-records/database.sql

# Fix permissions
sudo chown -R www-data:www-data /var/www/html/student-records/
sudo chmod -R 755 /var/www/html/student-records/

# Access at: http://localhost/student-records/
```

## Option 4: Docker Setup

```bash
# Create docker-compose.yml in your project
docker-compose up

# Access at: http://localhost:80/student-records/
```

## Troubleshooting

### Can't connect to database?
- ✅ MySQL is running?
- ✅ Database created?
- ✅ Username/password in config.php correct?

### Files showing as download instead of running?
- Edit config.php to test connection
- Restart Apache
- Check file path is correct

### Nothing displays?
- Check `http://localhost/phpmyadmin` works first
- Open browser console (F12) for JavaScript errors
- Check server logs in XAMPP folder

## Quick Test

1. Add a student with:
   - Name: Test Student
   - USN: TEST001
   - Branch: CSE
   - Marks: 95

2. Click "Add Student"

3. Should see success message and record in table

Done! 🎉

## Next Steps

- Explore all features (Search, Edit, Delete)
- Check database.sql for schema
- Review PHP code in api.php
- Customize branches in index.html
- Deploy to online server when ready

## Need Help?

Check README.md for full documentation

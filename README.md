# Student Record Manager 📚

A simple and fast CRUD-based web application for managing student records using HTML, CSS, JavaScript, PHP, and MySQL.

## Features ✨
- ✅ Add new student records
- ✅ Update existing student details
- ✅ Delete student records
- ✅ Search for students by name or USN
- ✅ Display all records in a responsive table
- ✅ Real-time statistics dashboard
- ✅ Form validation
- ✅ Responsive design

## Project Structure 📁
```
student-records/
├── index.html          # Main HTML file
├── style.css           # CSS styling
├── script.js           # Frontend JavaScript
├── api.php             # Backend API endpoints
├── config.php          # Database configuration
├── database.sql        # Database schema and sample data
└── README.md          # This file
```

## Tech Stack 🛠️
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: PHP
- **Database**: MySQL
- **Server**: Apache/PHP

## Quick Setup 🚀

### Prerequisites
- XAMPP or similar (Apache + PHP + MySQL)
- MySQL Server running

### Step 1: Extract Files
Place all files in your web server directory:
- **XAMPP**: `C:\xampp\htdocs\student-records\`
- **WAMP**: `C:\wamp\www\student-records\`

### Step 2: Create Database
1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Login with default credentials (Username: root, Password: empty)
3. Go to the "SQL" tab
4. Copy the entire SQL code from `database.sql`
5. Paste it in the SQL tab and execute

**OR** Use command line:
```bash
mysql -u root -p < database.sql
```

### Step 3: Configure Database Connection
Edit `config.php` if needed (usually works with defaults):
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'student_manager');
```

### Step 4: Start Server
1. Start Apache from XAMPP Control Panel
2. Start MySQL from XAMPP Control Panel
3. Open browser and go to: `http://localhost/student-records/`

## Database Schema 🗄️
```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    usn VARCHAR(20) UNIQUE NOT NULL,
    branch VARCHAR(50) NOT NULL,
    marks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints 🔌

### Add Student
- **URL**: `api.php?action=add`
- **Method**: POST
- **Body**: 
```json
{
    "name": "John Doe",
    "usn": "USN001",
    "branch": "CSE",
    "marks": 85
}
```

### Get All Students
- **URL**: `api.php?action=get`
- **Method**: GET

### Search Student
- **URL**: `api.php?action=search&query=John`
- **Method**: GET

### Update Student
- **URL**: `api.php?action=update`
- **Method**: POST
- **Body**:
```json
{
    "id": 1,
    "name": "John Doe",
    "usn": "USN001",
    "branch": "CSE",
    "marks": 90
}
```

### Delete Student
- **URL**: `api.php?action=delete&id=1`
- **Method**: GET

## Usage Guide 📖

### Adding a Student
1. Fill in all form fields
2. Select branch from dropdown
3. Enter marks (0-100)
4. Click "Add Student"

### Editing a Student
1. Click the "Edit" button on any record
2. Form will populate with student data
3. Modify the information
4. Click "Update Student"

### Deleting a Student
1. Click the "Delete" button on any record
2. Confirm deletion when prompted
3. Student will be removed from database

### Searching
1. Enter name or USN in search box
2. Click "Search" button
3. Click "Clear" to show all records

## Form Validation 🔒
- All fields are required
- USN must be unique
- Marks must be between 0-100
- Name must not be empty

## Browser Support 🌐
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting 🐛

### Database Connection Error
- Check if MySQL is running
- Verify database credentials in `config.php`
- Ensure database is created

### Records Not Loading
- Check browser console for errors
- Verify all files are in correct directory
- Restart Apache server

### Form Submission Fails
- Check form validation (alerts will show)
- Verify server is running
- Check network tab in browser developer tools

## Security Notes ⚠️
This is a learning project. For production use:
- Use prepared statements instead of escaping
- Add authentication/authorization
- Use HTTPS
- Implement proper input validation
- Add CSRF protection

## Future Enhancements 🚀
- Add user authentication
- Export to PDF/Excel
- Add pagination
- Upload student photo
- Sorting by columns
- Advanced filtering
- Email notifications

## Author
Created for learning database operations and web development concepts.

## Support
For issues or questions, check the setup steps above.

---
**Happy Managing! 📚**

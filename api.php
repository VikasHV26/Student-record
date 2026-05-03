<?php
header('Content-Type: application/json');
require 'config.php';

$action = isset($_GET['action']) ? $_GET['action'] : '';

switch ($action) {
    case 'add':
        addStudent();
        break;
    case 'get':
        getStudents();
        break;
    case 'search':
        searchStudent();
        break;
    case 'update':
        updateStudent();
        break;
    case 'delete':
        deleteStudent();
        break;
    default:
        http_response_code(400);
        echo json_encode(['error' => 'Invalid action']);
}

function addStudent() {
    global $conn;
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!$data || !isset($data['name'], $data['usn'], $data['branch'], $data['marks'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $name = $conn->real_escape_string($data['name']);
    $usn = $conn->real_escape_string($data['usn']);
    $branch = $conn->real_escape_string($data['branch']);
    $marks = (int)$data['marks'];
    
    $sql = "INSERT INTO students (name, usn, branch, marks) VALUES ('$name', '$usn', '$branch', $marks)";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Student added successfully', 'id' => $conn->insert_id]);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $conn->error]);
    }
}

function getStudents() {
    global $conn;
    $sql = "SELECT * FROM students ORDER BY id DESC";
    $result = $conn->query($sql);
    
    $students = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $students[] = $row;
        }
    }
    
    echo json_encode($students);
}

function searchStudent() {
    global $conn;
    $query = isset($_GET['query']) ? $conn->real_escape_string($_GET['query']) : '';
    
    if (empty($query)) {
        http_response_code(400);
        echo json_encode(['error' => 'Search query required']);
        return;
    }
    
    $sql = "SELECT * FROM students WHERE name LIKE '%$query%' OR usn LIKE '%$query%'";
    $result = $conn->query($sql);
    
    $students = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $students[] = $row;
        }
    }
    
    echo json_encode($students);
}

function updateStudent() {
    global $conn;
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!$data || !isset($data['id'], $data['name'], $data['usn'], $data['branch'], $data['marks'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $id = (int)$data['id'];
    $name = $conn->real_escape_string($data['name']);
    $usn = $conn->real_escape_string($data['usn']);
    $branch = $conn->real_escape_string($data['branch']);
    $marks = (int)$data['marks'];
    
    $sql = "UPDATE students SET name='$name', usn='$usn', branch='$branch', marks=$marks WHERE id=$id";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Student updated successfully']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $conn->error]);
    }
}

function deleteStudent() {
    global $conn;
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    
    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid student ID']);
        return;
    }
    
    $sql = "DELETE FROM students WHERE id=$id";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Student deleted successfully']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $conn->error]);
    }
}

$conn->close();

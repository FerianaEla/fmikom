<?php
header('Content-Type: text/plain; charset=utf-8');
require_once __DIR__ . '/connection.php';
if($conn->connect_errno){
  echo "DB connection error: " . $conn->connect_error;
  exit;
}
echo "PHP is working and connected to MySQL.\nDatabase: " . ($conn->query('SELECT DATABASE()')->fetch_row()[0] ?? '(unknown)') . "\n";

// show a quick count if table exists
$res = $conn->query("SHOW TABLES LIKE 'students'");
if($res && $res->num_rows){
  $cnt = $conn->query('SELECT COUNT(*) FROM students')->fetch_row()[0];
  echo "students table exists, rows: $cnt\n";
} else {
  echo "students table not found. Import sql/create_db.sql via phpMyAdmin.\n";
}

?>

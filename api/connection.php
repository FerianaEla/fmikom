<?php
// Simple MySQLi connection. Adjust credentials if needed.
$DB_HOST = '127.0.0.1';
$DB_USER = 'root';
$DB_PASS = '';
$DB_NAME = 'fmikom_db';

$conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
if($conn->connect_errno){
  http_response_code(500);
  echo json_encode(['error'=>'DB connection failed: '.$conn->connect_error]);
  exit;
}

// set charset
$conn->set_charset('utf8mb4');

?>

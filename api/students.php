<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/connection.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // 🔹 Ambil semua data mahasiswa
    $res = $conn->query("SELECT id, nama, prodi, angkatan FROM students ORDER BY id DESC");
    $out = [];
    while ($row = $res->fetch_assoc()) {
        $out[] = $row;
    }
    echo json_encode($out);
    exit;
}

$body = json_decode(file_get_contents('php://input'), true) ?? [];

// 🔹 Tambah data baru
if ($method === 'POST') {
    $nama = $conn->real_escape_string($body['nama'] ?? '');
    $prodi = $conn->real_escape_string($body['prodi'] ?? '');
    $angkatan = (int)($body['angkatan'] ?? 0);

    if (!$nama || !$prodi || !$angkatan) {
        http_response_code(400);
        echo json_encode(['error' => 'invalid input']);
        exit;
    }

    $sql = "INSERT INTO students (nama, prodi, angkatan) VALUES ('$nama','$prodi',$angkatan)";
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'id' => $conn->insert_id]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $conn->error]);
    }
    exit;
}

// 🔹 Update data (Edit)
if ($method === 'PUT') {
    $id = (int)($body['id'] ?? 0);
    $nama = $conn->real_escape_string($body['nama'] ?? '');
    $prodi = $conn->real_escape_string($body['prodi'] ?? '');
    $angkatan = (int)($body['angkatan'] ?? 0);

    if (!$id || !$nama || !$prodi || !$angkatan) {
        http_response_code(400);
        echo json_encode(['error' => 'invalid input']);
        exit;
    }

    $sql = "UPDATE students SET nama='$nama', prodi='$prodi', angkatan=$angkatan WHERE id=$id";
    if ($conn->query($sql)) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $conn->error]);
    }
    exit;
}

// 🔹 Hapus data
if ($method === 'DELETE') {
    $id = (int)($body['id'] ?? 0);
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'missing id']);
        exit;
    }

    if ($conn->query("DELETE FROM students WHERE id=$id")) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $conn->error]);
    }
    exit;
}

// 🔹 Kalau metode HTTP tidak dikenali
http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);

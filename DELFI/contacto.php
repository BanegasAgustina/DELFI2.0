<?php
include("conexion.php");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo "Acceso inválido.";
    exit;
}

$nombre = $_POST["nombre"] ?? "";
$email = $_POST["email"] ?? "";
$contrasena = $_POST["contrasena"] ?? "";
$telefono = $_POST["telefono"] ?? "";
$comentarios = $_POST["comentarios"] ?? "";

$contrasenaHash = password_hash($contrasena, PASSWORD_DEFAULT);

$sql = "INSERT INTO contactos (nombre, email, contrasena, telefono, comentarios)
        VALUES (?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sssss", $nombre, $email, $contrasenaHash, $telefono, $comentarios);

if ($stmt->execute()) {
    echo "OK";
} else {
    echo "ERROR";
}

$stmt->close();
$conn->close();
?>

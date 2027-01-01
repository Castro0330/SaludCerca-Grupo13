
<?php
session_start();

if (!isset($_SESSION["usuario_id"])) {
    header("Location: login.php");
    exit;
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>SaludCerca - Bienvenida</title>
</head>
<body>

    <h1>Bienvenido a SaludCerca</h1>

    <h2>
        Hola, <?= htmlspecialchars($_SESSION["nombre"]) ?>
    </h2>

    <p>Has iniciado sesión correctamente.</p>

    <a href="../index.html">Ir al inicio</a>

    <form action="logout.php" method="POST">
        <button type="submit">Cerrar sesión</button>
    </form>

</body>
</html>


<?php
session_start();
require_once "conexion.php";

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $usuario = trim($_POST["usuario"] ?? "");
    $contrasena = $_POST["contrasena"] ?? "";

    $consulta = $conexion->prepare(
        "SELECT * FROM usuarios WHERE nombre_usuario = ?"
    );

    $consulta->execute([$usuario]);
    $datos = $consulta->fetch(PDO::FETCH_ASSOC);

    if ($datos && password_verify(
        $contrasena, $datos["password_hash"]
    )) {
        session_regenerate_id(true);
        $_SESSION["usuario_id"] = $datos["id"];
        $_SESSION["nombre"] = $datos["nombre"];

        header("Location: sesion.php");
        exit;
    } else {
        $error = "Usuario o contraseña incorrectos.";
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>SaludCerca - Iniciar sesión</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #eaf5f8;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
        }

        .login {
            background: white;
            padding: 30px;
            border-radius: 12px;
            width: 320px;
            box-shadow: 0 4px 15px #0002;
        }

        h1 {
            color: #087e8b;
            text-align: center;
        }

        h2 {
            text-align: center;
        }

        input, button {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            box-sizing: border-box;
            border-radius: 5px;
            border: 1px solid #ccc;
        }

        button {
            background: #087e8b;
            color: white;
            border: none;
            cursor: pointer;
        }

        .error {
            color: red;
            text-align: center;
        }
    </style>
</head>

<body>
    <div class="login">
        <h1>SaludCerca</h1>
        <h2>Iniciar sesión</h2>

        <form method="POST">
            <label>Usuario</label>
            <input type="text" name="usuario"
                   placeholder="Ingrese su usuario" required>

            <label>Contraseña</label>
            <input type="password" name="contrasena"
                   placeholder="Ingrese su contraseña" required>

            <button type="submit">Iniciar sesión</button>
        </form>

        <p class="error">
            <?= htmlspecialchars($error) ?>
        </p>
    </div>
</body>
</html>

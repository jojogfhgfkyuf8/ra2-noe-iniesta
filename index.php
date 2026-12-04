<?php
declare(strict_types=1);

function mostrar(string $texto): string {
    return htmlspecialchars($texto, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$cv = null;
try {
    $config = parse_ini_file('/etc/cv-ra2/database.ini');
    if ($config === false) {
        throw new RuntimeException('Falta la configuración.');
    }

    $db = new PDO($config['dsn'], $config['user'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    $cv = $db->query(
        'SELECT nombre, especialidad, presentacion, email '
        . 'FROM cv_info ORDER BY id DESC LIMIT 1'
    )->fetch();
} catch (Throwable $error) {
    error_log('CV-RA2: ' . $error->getMessage());
    http_response_code(503);
}
?>
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mini CV · RA2</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main class="tarjeta">
    <span class="etiqueta">PORTAFOLIO · RA2</span>
    <?php if ($cv): ?>
      <h1><?= mostrar($cv['nombre']) ?></h1>
      <h2><?= mostrar($cv['especialidad']) ?></h2>
      <p><?= nl2br(mostrar($cv['presentacion'])) ?></p>
      <p class="contacto"><?= mostrar($cv['email']) ?></p>
    <?php else: ?>
      <h1>No podemos mostrar el CV</h1>
      <p>Revisa el servicio de base de datos y los logs de Apache.</p>
    <?php endif; ?>
    <footer>Apache · PHP-FPM · <?= date('Y') ?></footer>
  </main>
</body>
</html>
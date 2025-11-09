<?php
// install.php — Simulação de instalação de aplicativo local
header('Content-Type: application/json');
echo json_encode([
    'status' => 'installed',
    'message' => 'App Bitrix24 (CNPJ Mask) instalado com sucesso (modo estático)'
]);
?>

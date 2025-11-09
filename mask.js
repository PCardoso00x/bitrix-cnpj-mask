// Bitrix24 - Aplicar máscara de CNPJ no campo personalizado
// Autor: Paulo Cardoso
// Data: 2025-11-09

$(document).ready(function() {
  console.log('Script de máscara de CNPJ iniciado ✅');

  const applyMask = () => {
    // Seleciona o campo CNPJ no formulário do CRM
    const $cnpjField = $('input[name="UF_CRM_1757355771"], input[data-name="UF_CRM_1757355771"]');

    if ($cnpjField.length) {
      $cnpjField.mask('00.000.000/0000-00');
      console.log('✅ Máscara aplicada ao campo UF_CRM_1757355771');
    } else {
      console.warn('Campo UF_CRM_1757355771 ainda não disponível... tentando novamente.');
      setTimeout(applyMask, 1000);
    }
  };

  applyMask();
});

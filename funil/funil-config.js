/* ============================================================
   CONFIGURAÇÃO DO SITE INTEIRO (editar só este arquivo)
   checkout  = link do checkout principal ($12,90) na MundPay
   aceptar   = link de cada upsell na MundPay (botão verde)
   siguiente = pra onde vai quem clica em "No, gracias"
   Enquanto um link estiver vazio (""), o botão dele NÃO aparece.
   ============================================================ */
window.CHECKOUT_PRINCIPAL = "";
window.CHECKOUT_WHITE = "";           // checkout da página white ($97)
window.FUNIL = {
  up1:   { aceptar: "", siguiente: "/funil/up2" },       // Protocolo Toro 60 Días        $19,90
  down1: { aceptar: "", siguiente: "/funil/up2" },       // Protocolo Toro com desconto   $11,90
  up2:   { aceptar: "", siguiente: "/funil/up3" },       // Método Durar Más              $27,90
  down2: { aceptar: "", siguiente: "/funil/up3" },       // Método Durar Más com desconto $16,90
  up3:   { aceptar: "", siguiente: "/funil/obrigado" },  // Desafío 30 Noches             $17,90
  down3: { aceptar: "", siguiente: "/funil/obrigado" }   // Desafío 30 Noches com desc.   $9,90
  // O "No, gracias" de cada upsell abre o pop-up do downsell dele.
};
// Aparecem nas políticas, no contato e na página de obrigado
window.SOPORTE_EMAIL = "";
window.EMPRESA_NOMBRE = "";

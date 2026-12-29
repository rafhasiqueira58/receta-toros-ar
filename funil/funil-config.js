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
  up1:   { aceptar: "", siguiente: "/funil/up2" },
  up2:   { aceptar: "", siguiente: "/funil/up3" },
  up3:   { aceptar: "", siguiente: "/funil/obrigado" },  // no "No, gracias" abre o pop-up do down1
  down1: { aceptar: "", siguiente: "/funil/obrigado" }   // link do down1 = botão verde do pop-up
};
// Aparecem nas políticas, no contato e na página de obrigado
window.SOPORTE_EMAIL = "";
window.EMPRESA_NOMBRE = "";

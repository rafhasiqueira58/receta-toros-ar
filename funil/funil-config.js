/* ============================================================
   CONFIGURAÇÃO DO SITE INTEIRO (editar só este arquivo)
   checkout  = link do checkout principal ($12,90) na MundPay
   aceptar   = link de cada upsell na MundPay (botão verde)
   siguiente = link de recusa da MundPay (ela manda para a próxima página)
   Enquanto um link estiver vazio (""), o botão dele NÃO aparece.
   ============================================================ */
window.CHECKOUT_PRINCIPAL = "https://checkout.mundpay.com/01a2c792-d979-73d9-86a9-820fdd5e9e74";
window.CHECKOUT_WHITE = "https://checkout.mundpay.com/01a2c783-c2fc-719b-8273-288767ef1b18";           // checkout da página white ($97)
window.FUNIL = {
  up1:   { aceptar: "https://checkout.mundpay.com/upsell-payment?l=01a2d740-3202-7056-8e23-a8d2d556f01f", siguiente: "https://checkout.mundpay.com/upsell-payment?l=01a2d740-3202-7056-8e23-a8d2d556f01f&action=decline" },       // Protocolo Toro 60 Días        $19,90
  down1: { aceptar: "https://checkout.mundpay.com/upsell-payment?l=01a2d744-33ba-72a6-b7af-8728b14d94ba", siguiente: "https://checkout.mundpay.com/upsell-payment?l=01a2d744-33ba-72a6-b7af-8728b14d94ba&action=decline" },       // Protocolo Toro com desconto   $11,90
  up2:   { aceptar: "https://checkout.mundpay.com/upsell-payment?l=01a2d745-0b8a-73d0-8ccf-ece771da83b3", siguiente: "https://checkout.mundpay.com/upsell-payment?l=01a2d745-0b8a-73d0-8ccf-ece771da83b3&action=decline" },       // Método Durar Más              $27,90
  down2: { aceptar: "https://checkout.mundpay.com/upsell-payment?l=01a2d749-8734-703a-be6e-c4eae50d1278", siguiente: "https://checkout.mundpay.com/upsell-payment?l=01a2d749-8734-703a-be6e-c4eae50d1278&action=decline" },       // Método Durar Más com desconto $16,90
  up3:   { aceptar: "https://checkout.mundpay.com/upsell-payment?l=01a2d746-c0ac-72f6-9690-93830fa33ef2", siguiente: "https://checkout.mundpay.com/upsell-payment?l=01a2d746-c0ac-72f6-9690-93830fa33ef2&action=decline" },  // Desafío 30 Noches             $17,90
  down3: { aceptar: "https://checkout.mundpay.com/upsell-payment?l=01a2d747-aabf-71b3-a8b6-5bfc3495efe0", siguiente: "https://checkout.mundpay.com/upsell-payment?l=01a2d747-aabf-71b3-a8b6-5bfc3495efe0&action=decline" }   // Desafío 30 Noches com desc.   $9,90
  // O "No, gracias" de cada upsell abre o pop-up do downsell dele.
};
// Aparecem nas políticas, no contato e na página de obrigado
window.SOPORTE_EMAIL = "";
window.EMPRESA_NOMBRE = "";

/* ============================================================
   LINKS DEL EMBUDO (editar solo este archivo)

   aceptar  = link del upsell creado en MundPay (botón verde)
   siguiente = página a la que va si el cliente dice "No, gracias"

   Mientras "aceptar" esté vacío (""), el botón verde NO aparece.
   ============================================================ */
window.FUNIL = {
  up1:   { aceptar: "", siguiente: "/up2" },
  up2:   { aceptar: "", siguiente: "/up3" },
  up3:   { aceptar: "", siguiente: "/obrigado" },  // si dice "No, gracias" aparece el pop-up del down1
  down1: { aceptar: "", siguiente: "/obrigado" }   // link del down1 = botón verde del pop-up
};
window.SOPORTE_EMAIL = "COLOCAR-EMAIL-DE-SOPORTE";

function onFormSubmit(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000); // eşzamanlı erişim hatasını önlemek için

  try {
    var form = FormApp.getActiveForm();
    var responses = form.getResponses();
    var limit = 35; // <-- BURAYA limit sayısını yaz
    var email = "etosun028@gmail.com"; // <-- BURAYA kendi e-posta adresini yaz

    // Yanıt kaydedildikten emin olmak için biraz bekle
    Utilities.sleep(2000);

    if (responses.length >= limit) {
      form.setAcceptingResponses(false);
      form.setCustomClosedFormMessage("Üzgünüz, form yanıt limiti dolmuştur.");

      // Günlüğe yaz
      Logger.log("Form kapatıldı. Toplam yanıt: " + responses.length);

      // E-posta bildirimi gönder
      MailApp.sendEmail({
        to: email,
        subject: "Form Yanıt Limiti Doldu",
        body:
          "Merhaba,\n\nFormunuz yanıt limitine ulaştı ve kapatıldı.\n" +
          "Toplam yanıt sayısı: " +
          responses.length +
          "\n\nİsterseniz formu yeniden açabilirsiniz.\n\n– Google Forms Script"
      });
    } else {
      Logger.log("Şu anda toplam yanıt: " + responses.length);
    }
  } catch (err) {
    Logger.log("Hata: " + err);
  } finally {
    lock.releaseLock();
  }
}

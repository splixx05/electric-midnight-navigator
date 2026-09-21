---
id: create a new drive doc
aliases: []
tags:
  - chromeDashboard
  - extension
  - ideas
---

# Create a new doc in gdrive via bar

1.Google Apps Script öffnen

Tippe einfach script.new in die Adresszeile deines Browsers ein und drücke Enter.
Es öffnet sich ein leeres Projekt.
Gib ihm oben links einen Namen, z. B. "Doc via URL erstellen".

2.Den Code einfügen

Lösche den vorhandenen Code (function myFunction() { ... }) und füge stattdessen dieses Skript ein:

```
function doGet(e) {
  // 1. Den Parameter "titel" aus der URL auslesen.
  // Wenn kein Titel übergeben wird, nutzt er den Standard-Namen.
  var docTitle = e.parameter.titel || "Neues Dokument (via URL)";

  // 2. Das Google Doc erstellen
  var doc = DocumentApp.create(docTitle);

  // 3. Die URL des brandneuen Dokuments abrufen
  var docUrl = doc.getUrl();

  // 4. Eine kleine Ladeseite erzeugen, die dich direkt in das neue Doc weiterleitet
  return HtmlService.createHtmlOutput(
    '<html><body style="font-family: sans-serif; padding: 20px;">' +
      '<h3>Dokument "' +
      docTitle +
      '" wurde erstellt!</h3>' +
      "<p>Du wirst weitergeleitet...</p>" +
      '<script>window.top.location.href="' +
      docUrl +
      '";</script>' +
      "</body></html>",
  );
}
```

3.Als Web-App bereitstellen
Um die URL zu generieren.Klicke oben rechts auf den blauen Button Bereitstellen und wähle Neue Bereitstellung.
Klicke links auf das kleine Zahnrad-Symbol neben "Typ auswählen" und wähle Web-App.
Unter Beschreibung schreibst du z.B. "Version 1".
Unter Ausführen als wählst du Ich (damit das Dokument in deinem Drive erstellt wird).
Unter Zugriffsberechtigung wählst du Nur ich (so kann niemand sonst einfach Dokumente in deinem Drive erstellen).
Klicke auf Bereitstellen.

4.Berechtigungen bestätigen:

Google ist hier beim ersten Mal sehr übervorsichtig.
Google wird dich nun bitten, den Zugriff zu autorisieren.
Klicke auf Zugriff autorisieren, wähle deinen Google-Account, klicke auf Advanced (Erweitert) und dann ganz unten auf Go to [Dein Projektname] (unsafe/unsicher).
Bestätige, dass das Skript Dokumente in deinem Drive erstellen darf.
So nutzt du deine neue URL:
Nach der Bereitstellung erhältst du eine Web-App-URL,
die ungefähr so aussieht:
[https://script.google.com/macros/s/AKfycby.../exec](https://script.google.com/macros/s/AKfycby.../exec)
Um jetzt ein Dokument mit einem bestimmten Titel zu erstellen,
hängst du einfach ?titel=DeinWunschtitel an diese URL an.
Beispiel:[https://script.google.com/macros/s/AKfycby.../exec?titel=Meeting_Notizen_Slack](https://script.google.com/macros/s/AKfycby.../exec?titel=Meeting_Notizen_Slack)
Was passiert?Wenn du diesen Link aufrufst,
siehst du für eine halbe Sekunde die Info "Dokument wurde erstellt..." und landest dann direkt in deinem frisch erstellten Google Doc,
das bereits "Meeting_Notizen_Slack" heißt.

So nutzt du deine neue URL
Nach der Bereitstellung erhältst du eine Web-App-URL, die ungefähr so aussieht:
[https://script.google.com/macros/s/AKfycby.../exec](https://script.google.com/macros/s/AKfycby.../exec)

Um jetzt ein Dokument mit einem bestimmten Titel zu erstellen, hängst du einfach ?titel=DeinWunschtitel an diese URL an.

Beispiel:
[https://script.google.com/macros/s/AKfycby.../exec?titel=Meeting_Notizen_Slack](https://script.google.com/macros/s/AKfycby.../exec?titel=Meeting_Notizen_Slack)

Was passiert?
Wenn du diesen Link aufrufst, siehst du für eine halbe Sekunde die Info "Dokument wurde erstellt..."
und landest dann direkt in deinem frisch erstellten Google Doc, das bereits "Meeting_Notizen_Slack" heißt.

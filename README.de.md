# My Weather App

[English](README.md) · Deutsch

Mit dieser kleinen Wetter-App wollte ich lernen, wie ich in JavaScript Daten von einer öffentlichen API abrufe. Wer einen Städtenamen eingibt und auf **Search** klickt, sieht die aktuelle Temperatur, die Luftfeuchtigkeit und die Windgeschwindigkeit sowie eine Vorhersage für die nächsten sieben Tage.

<!-- Hier den Link zur Live-Demo auf GitHub Pages einfügen. -->

![Aktuelles Wetter in Berlin und Vorhersage für die nächsten sieben Tage](screenshots/berlin.webp)

In der Tabelle stehen die Tiefst- und Höchsttemperaturen für jeden Tag. Die Spalte **Rain** zeigt die jeweils höchste Niederschlagswahrscheinlichkeit. Findet die Suche keinen passenden Ort, blendet die App die vorherige Vorhersage aus und zeigt eine Fehlermeldung an.

## Wie die Ortssuche funktioniert

Die App schickt zwei Anfragen an Open-Meteo. Mit der ersten sucht sie nach dem eingegebenen Städtenamen und übernimmt die Koordinaten des ersten Treffers. Mit diesen Koordinaten ruft sie anschließend die Wetterdaten ab. Wer zum Beispiel **München** eingibt, bekommt das Ergebnis **Munich, Germany**. Die Uhrzeit der Wetterdaten wird in der Ortszeit der gefundenen Stadt angezeigt.

Für die Umsetzung habe ich HTML, CSS und JavaScript verwendet. Der Browser ruft die Daten mit `fetch` ab und aktualisiert danach die Wetteranzeige und die Tabelle.

[Dokumentation zur Ortssuche](https://open-meteo.com/en/docs/geocoding-api) · [Dokumentation zur Wettervorhersage](https://open-meteo.com/en/docs)

## Lokal starten

Das Repository herunterladen oder klonen und `index.html` im Browser öffnen. Zum Abrufen der Wetterdaten ist eine Internetverbindung erforderlich. Die App läuft ohne zusätzliche Pakete und ohne API-Schlüssel.

<details>
<summary>Weitere Screenshots</summary>

![Suche nach München mit dem Ergebnis Munich, Germany](screenshots/munich.webp)

![Wettervorhersage für London mit Ortszeit](screenshots/london.webp)

![Fehlermeldung bei einer erfolglosen Suche](screenshots/city-not-found.webp)

</details>

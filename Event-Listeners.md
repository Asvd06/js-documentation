# Event listeners

Een **event listener** voert code uit wanneer er iets gebeurt, zoals een klik, een toetsaanslag of het laden van een pagina.

## Een listener toevoegen

Gebruik `addEventListener()` om op een event te reageren:

```js
const knop = document.querySelector("#mijn-knop");

knop.addEventListener("click", () => {
  console.log("Er is op de knop geklikt!");
});
```

De eerste parameter is de naam van het event, zoals `"click"`. De tweede parameter is de functie die wordt uitgevoerd.

## Een benoemde functie gebruiken

Een benoemde functie maakt het makkelijker om de listener later te verwijderen:

```js
function toonBericht() {
  console.log("Hallo!");
}

knop.addEventListener("click", toonBericht);
```

## Een listener verwijderen

Gebruik `removeEventListener()` met dezelfde eventnaam en dezelfde functieverwijzing:

```js
knop.removeEventListener("click", toonBericht);
```

Een nieuwe anonieme functie werkt hier niet, omdat dat een andere functieverwijzing is.

## Veelgebruikte events

| Event | Wanneer het gebeurt |
| --- | --- |
| `click` | Een element wordt aangeklikt |
| `input` | De waarde van een invoerveld verandert |
| `submit` | Een formulier wordt verstuurd |
| `keydown` | Een toets wordt ingedrukt |
| `mouseover` | De muisaanwijzer komt boven een element |
| `DOMContentLoaded` | De HTML is ingelezen en de DOM is klaar |

## Voorbeeld: formulier

```js
const formulier = document.querySelector("#mijn-formulier");

formulier.addEventListener("submit", (event) => {
  event.preventDefault(); // Voorkomt dat de pagina opnieuw laadt
  console.log("Formulier verstuurd");
});
```

## Eenmalige listener

Geef `{ once: true }` mee als de listener maar één keer uitgevoerd mag worden:

```js
knop.addEventListener("click", toonBericht, { once: true });
```

## Handige aandachtspunten

- Controleer of het element bestaat voordat je er een listener aan toevoegt.
- Gebruik voor `removeEventListener()` dezelfde functie en dezelfde eventnaam als bij `addEventListener()`.
- Gebruik `event.preventDefault()` alleen wanneer je het standaardgedrag wilt voorkomen.

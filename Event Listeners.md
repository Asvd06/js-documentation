# Event listeners

Met een event listener voer je code uit wanneer er een bepaalde gebeurtenis plaatsvindt, bijvoorbeeld een klik.

## Enkelvoudige klik

```js
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked");
});
```

## Dubbele klik

```js
const button = document.querySelector("button");

button.addEventListener("dblclick", () => {
  console.log("Button double clicked");
});
```

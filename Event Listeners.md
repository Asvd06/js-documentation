# Event listeners

Met een event listener voer je code uit wanneer er een bepaalde gebeurtenis plaatsvindt, bijvoorbeeld een klik.

## Enkelvoudige klik

```js
document.querySelector("button").addEventListener("click", () => {
  console.log("Button clicked");
});
```

## Dubbele klik

```js
document.querySelector("button").addEventListener("dblclick", () => {
  console.log("Double clicked");
});
```

## Muis omlaag klik

```js
document.addEventListener("mousedown", () => console.log("Mouse down"));
```

# SuggestionCard

A company recommendation: tinted header with the signal, a column of Numerals, and one action.

## Anatomy

```html
<article class="suggestion suggestion--sell">
  <header class="suggestion__header">
    <h3 class="suggestion__company">Bloomingdale</h3>
    <span class="suggestion__signal">Sell</span>
  </header>
  <div class="suggestion__figures"><!-- numeral--small items --></div>
  <footer class="suggestion__footer">
    <a class="button button--raised" href="…">Go to exchange</a>
  </footer>
</article>
```

| Class                                  | Use                                                     |
| -------------------------------------- | ------------------------------------------------------- |
| `suggestion`                           | Buy by default: `success-muted` header.                 |
| `suggestion--hold`, `suggestion--sell` | `warning-muted` / `error-muted` header and signal text. |
| `suggestion__signal`                   | Satoshi 700 11px, uppercase, `tracking-caps`.           |

## Rules

- The signal is a word, not only a colour.
- One footer action; the raised button stretches to the card width.

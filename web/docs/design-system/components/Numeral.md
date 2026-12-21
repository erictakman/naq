# Numeral

Prices, deltas and statement figures in Satoshi with tabular numbers, so columns of figures line up.

## Anatomy

```html
<span class="numeral numeral--up">
  <span class="numeral__label">Expected</span>
  <data class="numeral__value" value="132">$132,00 ↗</data>
</span>
```

| Class                          | Use                                                                                                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `numeral`                      | Price size: 600 22/28.                                                                                   |
| `numeral--small`               | Inside rows and cards: 500 14/18.                                                                        |
| `numeral--statement`           | Hero figures: 400 48/1.05.                                                                               |
| `numeral--up`, `numeral--down` | `success-foreground` / `error-foreground`. Always add the arrow or a sign: colour is never the only cue. |

## Rules

- Put the machine value in `<data value>`; format the visible text on the server.

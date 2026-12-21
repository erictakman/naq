# Tag

Topic, filter and keyword labels; neutral by default, tonal for categories, and optionally removable.

## Anatomy

```html
<span class="tag">Nietzsche</span>
<span class="tag tag--info">Nordic</span>
<span class="tag"
  >Removable
  <button class="tag__remove" aria-label="Remove tag">
    <svg class="icon">…</svg>
  </button>
</span>
```

| Class                                       | Use                                                                                               |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `tag`                                       | Neutral: white with a `border` ring, Satoshi 500 14/18.                                           |
| `tag--brand`                                | `color-red-100` with `primary` text (7.2:1).                                                      |
| `tag--info`, `tag--success`, `tag--warning` | Tonal categories. `tag--warning` is 3.6:1: keep it short and bold-looking, or prefer `tag--info`. |
| `tag__remove`                               | A real `<button>` with an `aria-label`; the icon inherits the tag colour.                         |

## Rules

- Tags label content; status (draft, published) uses Chip, not Tag.
- Sentence case, one or two words.

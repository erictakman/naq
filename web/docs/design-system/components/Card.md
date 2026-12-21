# Card

The container for a group of related content: floating white by default, with editorial grounds for hero and Paper content.

## Anatomy

```html
<article class="card">
  <h3 class="card__title">Welcome back, Jane</h3>
  <p class="card__meta">Last signed in 2025-01-09</p>
</article>
```

| Class           | Use                                                                          |
| --------------- | ---------------------------------------------------------------------------- |
| `card`          | White, 1px `border` ring, `shadow-card`, `radius-card` (20px), 16px padding. |
| `card--outline` | Flat with a `border` ring, for dense grids.                                  |
| `card--muted`   | `muted` with `shadow-ridge`, like accordion items.                           |
| `card--sun`     | `color-sun` hero and welcome cards.                                          |
| `card--paper`   | `color-paper` for editorial (Courier Paper) content.                         |
| `card__title`   | Sentient 600 20/24.                                                          |
| `card__meta`    | Cabinet Grotesk 12/16 in `muted-foreground`.                                 |

## Rules

- The consumer sets width; cards stretch in grids.
- One card ground per group; don't mix sun and paper side by side.

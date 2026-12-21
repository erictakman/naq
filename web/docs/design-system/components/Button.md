# Button

Pill-shaped action. One `button--primary` per view; everything else is raised, outline or tonal.

## Anatomy

```html
<button class="button button--primary">Login</button>

<button class="button button--raised">
  Summarize <svg class="icon" aria-hidden="true">…</svg>
</button>

<button class="button button--secondary button--leading-disc">
  <span class="button__disc"><svg class="icon" aria-hidden="true">…</svg></span>
  Tools
</button>

<button class="icon-button icon-button--destructive" aria-label="Report">
  …
</button>
```

## Variants

| Class                    | Use                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `button--primary`        | The one main action (`primary`, 8.3:1), lifted by the red-tinted `shadow-primary`. |
| `button--secondary`      | Solid ink. Strong but not brand: Close, Done.                                      |
| `button--raised`         | Default secondary action. `shadow-bevel` gives the tactile lip.                    |
| `button--outline`        | Low-emphasis actions in dense rows.                                                |
| `button--info`           | Tonal info (`info-foreground` on `info-muted`, 4.6:1).                             |
| `button--primary-subtle` | Tonal brand red (`color-red-100` / `primary`, 7.2:1).                              |
| `button--destructive`    | Delete and other irreversible actions (`destructive`, 6.6:1 with white).           |
| `button--ghost`          | No fill until hover; toolbars and action docks.                                    |
| `button--muted`          | Quiet tonal on `muted`.                                                            |
| `button--leading-disc`   | Adds a 28px `button__disc` holding the icon. Combines with any colour variant.     |
| `button--small`          | 32px row height, used inside toasts.                                               |
| `icon-button`            | 40px square, `radius-medium`. Needs `aria-label`.                                  |

## Rules

- Use `<button>` for actions and `<a class="button">` for navigation. With htmx, a button posts: `hx-post`, `hx-target`.
- Size: 36px tall, 16px inline padding, Satoshi 500 14/20, `radius-full`.
- Rings are drawn with inset `box-shadow`, not `outline`, so `outline` stays free for the focus ring.
- Icons inherit `currentColor`; never hard-code their stroke.
- `disabled` for real buttons, `aria-disabled="true"` for links.

# FileRow

One uploaded file: a coloured type badge, name and size, and a delete button.

## Anatomy

```html
<div class="file-row">
  <span class="file-row__badge file-row__badge--pdf">PDF</span>
  <span class="file-row__text">
    <span class="file-row__name">bloomingdale-q1-2025.pdf</span>
    <span class="file-row__meta">2.4 MB</span>
  </span>
  <button class="file-row__delete" aria-label="Delete bloomingdale-q1-2025.pdf">
    …
  </button>
</div>
```

| Class                                             | Use                                                        |
| ------------------------------------------------- | ---------------------------------------------------------- |
| `file-row__badge--pdf`, `--doc`, `--xls`, `--ppt` | Type colours; any other type uses the neutral badge.       |
| `file-row--danger`                                | Failed or about-to-be-removed: `destructive-muted` ground. |

## Rules

- The delete button's `aria-label` names the file.
- Long names truncate with an ellipsis; put the full name in `title`.

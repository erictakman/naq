# Alert

A one-line inline banner: a tinted badge naming the situation, then the message.

## Anatomy

```html
<div class="alert" role="status">
  <span class="alert__badge"><svg class="icon">…</svg> Trial ending</span>
  <span class="alert__message"
    >Your free trial expires in 3 days. Upgrade to keep access.</span
  >
</div>
```

| Class                                           | Use                                                  |
| ----------------------------------------------- | ---------------------------------------------------- |
| `alert`                                         | Warning by default; the tone colours the badge only. |
| `alert--info`, `alert--success`, `alert--error` | Other tones.                                         |

## Rules

- The badge text is the summary; the message is one sentence and truncates.
- Warning and info badge text is under 4.5:1 on white: keep it to two or three words (it reads as a label, at 12px 500).
- For something that needs action, add a Button after the message.

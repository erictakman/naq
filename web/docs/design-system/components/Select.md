# Select

A native `<select>` with `appearance: none` and a decorative chevron. Keyboard, mobile pickers and form posting all come free.

```html
<label class="select">
  <span class="visually-hidden">Project</span>
  <select
    class="select__control"
    name="project"
    hx-get="/projects"
    hx-trigger="change"
    hx-target="#list"
  >
    <option>Projects</option>
  </select>
  <span class="select__icon"><svg class="icon icon--large">…</svg></span>
</label>
```

`select--raised` is the bevelled sort control ("Latest"). The option list itself stays native; styling it needs `appearance: base-select`, which is not in every browser yet, so treat it as progressive enhancement.

The source also has a "⌄ Projects ⊕" row. That reads as a collapsible navigation group with an add action, not a select, so it is not covered here.

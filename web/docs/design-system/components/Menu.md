# Menu

A floating list of links and actions: `radius-extra-large`, `shadow-menu`, items with `radius-large` highlights on `accent`. Includes `profile`, `avatar` and `badge`.

## Open it with the Popover API (no JS)

```html
<button
  class="button button--outline"
  popovertarget="account-menu"
  style="anchor-name: --account"
>
  Account
</button>

<nav
  id="account-menu"
  popover
  class="menu"
  style="position-anchor: --account"
  aria-label="Account"
>
  <div class="menu__group">
    <a class="menu__item" href="/profile"
      >…Profile <span class="menu__trailing badge">Premier</span></a
    >
    <a class="menu__item" href="/portfolio" aria-current="page">…Portfolio</a>
  </div>
  <hr class="menu__separator" />
  <div class="menu__group">
    <form method="post" action="/sign-out">
      <button class="menu__item">…Sign out</button>
    </form>
  </div>
  <div class="profile">…</div>
</nav>
```

`popover` gives you the top layer (no z-index fights), light-dismiss on outside click or Esc, and focus return to the button. CSS anchor positioning (`position-area: bottom span-left`) places it under the button; where unsupported it falls back to the top-left corner.

## Rules

- A menu of **links** is a `<nav>` of plain anchors. The preview uses `role="menu"`, but only add `role="menu"`/`menuitem` if you also add arrow-key handling (APG Menu pattern); otherwise it breaks screen-reader expectations.
- Sign out is a POST, not a link.
- Submenus (`menu--compact`): open a second popover from the item, or swap the panel with `hx-get`.
- `avatar` takes an `<img class="avatar">` or initials. The source avatar is a gradient illustration; gradients are not tokens.
- Item icons use `input` (3.1:1); that is fine for icons, not for text.

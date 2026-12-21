# ChoiceBox

A stack of option cards, each a label wrapping a real checkbox (or radio); checked cards turn info-blue.

## Anatomy

```html
<fieldset class="choice-box">
  <legend class="visually-hidden">Plan options</legend>
  <label class="choice">
    <span>
      <span class="choice__title">Premium</span>
      <span class="choice__description"
        >Advanced options for growing needs.</span
      >
    </span>
    <input type="checkbox" name="plan" value="premium" />
  </label>
</fieldset>
```

- State comes from `:has(:checked)`: no script.
- Use `type="radio"` with a shared `name` for single choice; the styling is the same.
- Outer corners use `radius` (10px); rows share hairlines.

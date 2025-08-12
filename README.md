# Contact Form with Client-Side Validation

A simple, modern contact form implemented with HTML, CSS, and JavaScript. It validates inputs on the client side, shows inline error messages, prevents invalid submissions, and displays a success message (no network request sent).

## Project Structure

- `index.html` — Markup for the form and success area
- `style.css` — Styling (dark theme, focus states, error/success styles)
- `script.js` — Validation logic and user feedback

## Validation Rules

- **Name**
  - Required
  - 2–60 characters
  - Letters, spaces, apostrophes, and hyphens allowed
- **Email**
  - Required
  - Must match a practical email pattern like `name@example.com`
- **Message**
  - Required
  - Minimum 10 characters

Inline errors appear below each input. The first invalid field is focused on submit. On valid submission, the form resets and a success message is shown.

## How to Run Locally

You can open the HTML file directly, or serve it via a local server (recommended for consistent browser behavior).

- Option A: Open directly
  - Double-click `index.html` (or right-click → Open With → your browser)

- Option B: Simple local server (Python)
  ```bash
  # From the project directory
  python3 -m http.server 8000 --bind 127.0.0.1
  # Then visit http://127.0.0.1:8000 in your browser
  ```

## Testing Edge Cases

- **Empty inputs**: Submit with all fields empty; each should show a required error.
- **Invalid email**: Try `name@domain`, `name@`, `@domain.com`, or `name@domain.c`.
- **Short message**: Under 10 characters should be rejected.
- **Special characters in name**: Apostrophes and hyphens are allowed (e.g., `O'Connor`, `Anne-Marie`). Numbers and symbols should be rejected.

## Accessibility

- Error messages use `aria-live="polite"` for announcements.
- Invalid fields get `aria-invalid="true"` and a visible error style.
- Submit focuses the first invalid field for quick correction.

## Customization Tips

- Update colors in `style.css` via the `:root` CSS variables.
- Adjust the email or name regex in `script.js` (`EMAIL_REGEX`, `NAME_REGEX`).
- Tweak minimum message length in `validateMessage()`.

## Notes

- No messages are sent to a server; submission success is simulated on the client.
- Works in modern browsers (Chrome, Firefox, Edge, Safari).

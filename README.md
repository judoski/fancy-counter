# Fancy Counter 🎯

Fancy Counter is a small React + TypeScript application that
demonstrates state management, component composition, keyboard
interaction, and UI locking logic using modern React practices.

The counter allows incrementing, decrementing, resetting, and keyboard
control, with a hard upper limit that locks the interface.

---

## ✨ Features

-   Increment and decrement counter value
-   Reset counter to zero
-   Keyboard support (press **Space** to increment)
-   Upper limit enforced at `5`
-   UI lock state when the limit is reached
-   Modular, reusable React components
-   Icons provided by Radix UI

---

## 🛠 Tech Stack

-   **React**
-   **TypeScript**
-   **Radix UI Icons**
-   **CSS** (custom styles)

---

## 📂 Project Structure

    src/
    ├── App.tsx
    ├── Container.tsx
    ├── ButtonContainer.tsx
    ├── Count.tsx
    ├── CountButton.tsx
    ├── ResetButton.tsx
    ├── Title.tsx

---

## ⚙️ How It Works

-   The counter state is managed in the `Container` component using
    `useState`
-   When the counter reaches `5`, the application enters a **locked
    state**
-   In the locked state:
    -   Increment button is disabled
    -   Keyboard input is disabled
    -   UI styling changes to reflect the limit
-   The **Spacebar** can be used to increment the counter when unlocked

---

## ⌨️ Keyboard Controls

Key Action

---

Spacebar Increment counter

---

## 🔒 Counter Rules

-   Minimum value: `0`
-   Maximum value: `5`
-   Incrementing beyond `5` is prevented
-   Decrementing below `0` is prevented

---

## 🧪 Test Cases

| Test Case             |
| --------------------- |
| Increment counter     |
| Decrement counter     |
| Reset counter         |
| Keyboard increment    |
| Max limit enforcement |
| Min limit enforcement |
| UI lock state         |
| Unlock after reset    |

## 🚀 Installation & Running Locally

```bash
git clone https://github.com/judoski/fancy-counter.git
cd fancy-counter
npm install
npm run dev
```

---

## 📄 License

MIT License

---

## 👤 Author

Ohiro Jude
GitHub: https://github.com/judoski

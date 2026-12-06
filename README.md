# My To-Do List

A simple to-do list web app built with HTML, JavaScript and **Tailwind CSS**.

**Live demo:** https://rodionbm.github.io/to-do-list/

## Features

- **Add tasks**: type a task and press **Enter** or click **Add**. Empty input is ignored.
- **Mark as done**: click a task to cross it out; click it again to undo.
- **Delete tasks**: click **×** next to a task to remove it.
- **Saved automatically**: tasks are stored in your browser (`localStorage`),
  so they are still there after you reload or come back later.
- Works with the keyboard and screen readers; task text is shown exactly as typed.
- Responsive card layout styled with Tailwind utility classes.

## Built with

- HTML5
- Vanilla JavaScript (`script.js`), no frameworks
- [Tailwind CSS v4](https://tailwindcss.com), compiled into `output.css`

## Project structure

```
index.html   page layout: input, Add button, task list
script.js    add / mark done / delete logic and saving to localStorage
input.css    Tailwind source (just `@import "tailwindcss";`)
output.css   compiled stylesheet used by the page
images/      app icon (favicon)
```

## Run it locally

No build step is needed, because `output.css` is already compiled:

```
git clone https://github.com/RodionBm/to-do-list.git
cd to-do-list
start index.html      # Windows. On macOS use `open`, on Linux `xdg-open`.
```

## Editing the styles

After adding or changing Tailwind classes in `index.html` or `script.js`,
rebuild `output.css` with the Tailwind CLI (requires [Node.js](https://nodejs.org)):

```
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

Commit the updated `output.css` so the live demo picks up the changes.

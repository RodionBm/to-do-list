# My To-Do List

A simple to-do list web app built with HTML, JavaScript and **Tailwind CSS**.

**Live demo:** https://rodionbm.github.io/to-do-list/

## Features

- **Add tasks**: type a task and press **Enter** or click **Add**. Empty input is ignored.
- **Mark as done**: click a task or its circle to tick it off; click again to undo.
- **Delete tasks**: click the trash icon next to a task.
- **Progress**: a counter ("2 of 4 done") and a progress bar show how far you are.
- **Clear completed**: remove all finished tasks in one click.
- **Saved automatically**: tasks are stored in your browser (`localStorage`),
  so they are still there after you reload or come back later.
- Works with the keyboard and screen readers; task text is shown exactly as typed.
- Clean card design on a soft gradient, with an empty-state message;
  responsive on phones and desktops.

## Built with

- HTML5
- Vanilla JavaScript (`script.js`), no frameworks
- [Poppins](https://fonts.google.com/specimen/Poppins) font from Google Fonts
- [Tailwind CSS v4](https://tailwindcss.com), compiled into `output.css`

## Project structure

```
index.html   page layout: header, progress bar, form, task list, footer
script.js    add / tick off / delete / clear logic, progress, localStorage
input.css    Tailwind source: imports Tailwind and sets the font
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

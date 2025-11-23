### Setup a react project 
1. Install react with vite
   `npm create vite@latest`
   terminate project if it is running 
   `cd project_name` (go to project folder)
   `code .` (open project in vs code)
2. Install and Setup tailwind css with vite
   `npm install tailwindcss @tailwindcss/vite`

    Setup `vite.config.js` file

    ```js
    import { defineConfig } from 'vite'
    import tailwindcss from '@tailwindcss/vite'

    export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    })```

    add a code in `index.css` file
    `@import "tailwindcss";`
3. Run project in development mode
   `npm run dev`
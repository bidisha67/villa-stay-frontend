# Villa Stay Frontend

Register and login pages for Villa Stay, a villa booking app. The forms check the
user's input in the browser. They are not connected to the backend yet, so a valid
form shows "Ready to send to backend".

## Run the project

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Pages

- `/register`: name, email, username, phone number, password, confirm password
- `/login`: email and password
- `/`: redirects to `/login`

## Built with

- Next.js and Tailwind CSS
- react-hook-form for form state
- class-validator and class-transformer for validation
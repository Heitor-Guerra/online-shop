# Online Shop Frontend

Frontend application for an online shop built with Vite, React, TypeScript, and Material UI.

-----------

## Warning

The project is kind of unfinished. It would have a page for admins to Create, Edit and Delete items/categorie. It would also show some information on most selled items, etc... These kinds of things, for now, you can check at backend admin dashboard.

-----------

## Requirements

- Node.js 24 
- Package manager (npm, yarn, etc...)

-----------

## Installation

Clone the repository and enter the project directory:


```bash
git clone https://github.com/Heitor-Guerra/online-shop.git
cd online-shop
```

Install the dependencies:

### npm
```bash
npm install
```

### yarn
```bash
yarn install
```

-----------

## Environment Variables

Create a .env file in the root directory of the project:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Update the API URL if the backend is running on a different host or port.

-------------

## Running the Application

_From now on, all commands will be shown on npm. For other package manager, switch `npm run` for `yarn` or `pnpm`_

To start the Vite development server, run:

```bash
npm run dev
```

The application will, then, be available at:

`
http://localhost:5173/
`

--------------

## Building for Production

To create a production production build, run:

```bash
npm run build
```

The production files will be generated in the dist directory.

------------

## Previewing the Production Build

After creating a production build, preview it locally:

```bash
npm run preview
```

The preview server will be available at the address displayed in the terminal.

---------

## Backend Connection

Make sure the Online Shop Backend is running before using features that require API access.

By default, the frontend expects the backend API to be available at:

`
http://127.0.0.1:8000/
`

If the backend uses a different URL, update the VITE_API_URL value in the .env file and restart the development server.

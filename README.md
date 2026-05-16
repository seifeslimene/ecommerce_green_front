# E-Commerce Tunisia Green

Welcome To Tunisia Green E-Commerce

Website is live at <https://ecommerce-tunisia-green.vercel.app/>

Note: I have only hosted the frontend and Sanity for this project; the backend is not hosted, so some features may not work on the deployed site alone. Clone this repo and run it locally for the full stack. Responsive storefront captures (scrollbars hidden) are below.

## Screenshots — storefront home (responsive)

Captured locally with **`google-chrome --headless` + `--hide-scrollbars`** (`yarn dev`), at these viewports:

### Desktop (1440×900)

![Storefront desktop](./public/screenshots/home-desktop.png)

### Tablet (834×1112)

![Storefront tablet](./public/screenshots/home-tablet.png)

### Mobile (390×844)

![Storefront mobile](./public/screenshots/home-mobile.png)

## 🐈 Features

- Login
- Register
- Forgot Password
- Confirmation Email
- Add to cart
- Remove from cart
- Change Quantity of an item in cart
- Products page with Pagination
- Product details page
- Checkout with stripe
- Orders History

## 📷 Other pages (archive)

Legacy screenshot filenames may be missing from this repo; use a local `yarn dev` build to capture fresh images if needed.

## ⚙ Technologies

- ### Frontend

  - Next Js
  - Axios
  - Day Js
  - Zustand
  - Mantine
  - React Query
  - Typescript

- ### Backend

  - Nest Js
  - Prisma ORM
  - PostgresSQL
  - Argon2
  - Redis
  - JWT (With Access And Refresh Tokens)
  - Node mailer
  - Stripe

- ### Content Management System

  - Sanity

## To run the project

Run Backend:
1- cd server
2- yarn
3- yarn run mg
4- yarn dev

Run Prisma:
5- cd ecommerce_green_admin
6- yarn
7- yarn dev

Run Client:
8- cd client
9- npm i
10- npm run dev

Frontend (Next.js):
<https://vercel.com/seifeslimenes-projects/ecommerce-tunisia-green>
ecommerce-tunisia-green.vercel.app

Backend (Nest.js):
<https://vercel.com/seifeslimenes-projects/ecommerce-green-back>
ecommerce-green-back.vercel.app

Admin (Dashboard):
<https://www.sanity.io/manage/personal/project/h9pa5zw4>
<https://ecommerce-green.sanity.studio/structure>

Koyeb (Postgresql):
<https://app.koyeb.com/database-services/7757c9da-58ba-445d-b80f-f2759592c8d2/>

Redis:
<https://vercel.com/seifeslimenes-projects/~/stores/kv/store_6ecuRMqA1b4xgtme/cli>

## 🙋‍♂️ Stay in touch

- Author - [Seif Eddine Slimene](https://seifeddineslimene.com)
- Website - [https://seifeddineslimene.com](https://seifeddineslimene.com)
- Twitter - [@namanarora1022](https://twitter.com/seifeslimene)

## 📝 License

[MIT licensed](LICENSE).

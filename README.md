# 🌌 Keyra Dashboard

## 📖 Overview

Keyra Dashboard is a study project built with Next.js and TailwindCSS.
It provides a clean and modern interface for managing products, licenses, and activations — fully integrated with the [Keyra API](https://github.com/Luciano-Magnus/keyra)
.

The design is minimalist, modern, and cold-toned, focusing on clarity and usability.

##⚡ Features

- 🔑 Account registration & login via API token
- 📦 Product management (create, edit, delete)
- 🪪 License generation & revocation
- 💻 View device activations for each license
- 🌙 Light/Dark mode toggle
- 🛠️ Built for study and learning purposes

## 🚀 Getting Started 

### Local Development

```sh
git clone https://github.com/Luciano-Magnus/keyra-dashboard.git
cd keyra-dashboard
npm install
npm run dev
```
> Visit 👉 http://localhost:3000

### Using Docker

```sh
docker build -t keyra-dashboard .
docker run -p 3000:3000 keyra-dashboard
```

## ⚙️ Environment Variables
Create a .env file:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1
```

## 📂 Project Structure

```
src/
├── components/    # Reusable UI components
├── pages/         # Next.js pages
├── services/      # API client
├── styles/        # Tailwind configs
└── utils/         # Helpers
```

## 🎨 Tech Stack
- Next.js
- TailwindCSS
- Axios
- Docker

## 📌 Disclaimer
This project is for **study purposes** only and not intended for production use (yet 😉).

## 🤝 Contributing
PRs and suggestions are welcome!

✨ Made with ❤️ by [Luciano Magnus](https://github.com/Luciano-Magnus)

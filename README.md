<div align="center">

<img src="./WLite-logoRBG.png" alt="WLite Banner" width="100%" stroke="none">

[![License: MIT](https://img.shields.io/badge/License-MIT-00f3ff.svg?style=flat-square)](./LICENSE)
[![Core](https://img.shields.io/badge/Powered%20By-SSR%20Forge%20TS-orange.svg?style=flat-square)](https://github.com/david9sargsian9s/SSR-forge-TS)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow.svg?style=flat-square&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Runtime-Node.js-green.svg?style=flat-square&logo=node.js)](https://nodejs.org/)

<p align="center">
  <b>WLite Engine — Official Documentation & Developer Portal</b>
</p>

---

</div>

## 📌 Overview

**WLite Engine** functions as the standalone official website, user manual, and documentation platform for the **WNL Ecosystem**. This application serves as the central information hub and technical reference portal for developers deploying subsystems within the integrated network.

Built with high-performance **Server-Side Rendering (SSR)**, the portal provides immediate access to system initialization sequences, core API references, and localized usage instructions, while featuring integrated session tracking for community feedback.

### Key Features

* **Central Documentation Hub:** Complete step-by-step production guides, environment setup instructions, and architectural blueprints.
* **Integrated Support Node:** Built-in form pipelines allowing authorized users to submit environment debug logs and technical questions directly to project maintainers.
* **Optimized Performance:** Lightweight SSR architecture delivering near-instant page rendering and responsive layouts across the documentation portal.

---

## 🛠️ Local Sandbox Deployment

Follow these sequential steps to clone and spin up the documentation portal on your local machine.

### Prerequisites

* **Node.js** (Version 18.x LTS or higher recommended)
* **npm** (Version 9.x or higher)
* **MongoDB Instance** (Local environment connection string or a cloud-hosted MongoDB Atlas cluster)

### Installation Sequence

1. Clone the repository and enter the project directory:

```bash
git clone https://github.com/david9sargsian9s/Wlite.git
cd Wlite
```

## 🚀 Installation

Install all required project dependencies:

```bash
npm install
```

Configure your environment variables by creating a `.env` file in the project root:

```env
ATLAS_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/wlite_database
PORT=4500
JWT_ACCESS_SECRET=your_cryptographic_access_hex_string
JWT_REFRESH_SECRET=your_cryptographic_refresh_hex_string
SESSION_SECRET=your_secure_session_salt_token

# OAuth Providers (For verification & roadmap support tracking)
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret

# Internal Technical Daemon Mailing Accounts
TECHNICAL_ACCOUNT=your_automated_system_email@gmail.com
TECHNICAL_ACCOUNT_PASS=your_app_specific_secure_password
```

Start the development server with hot-reloading enabled:

```bash
npm run dev
```

---

## ⚖️ License

Distributed under the **MIT License**.

*Note:* **WLite** source code is free to use, modify, and distribute under the MIT License. However, the official **WLite** branding, trademarks, and public distribution policies are additionally governed by the **WNL-LICENSE**.

See the **LICENSE** and **WNL-LICENSE** file for complete licensing information.
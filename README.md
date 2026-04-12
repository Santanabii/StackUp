# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# StackUp
**StackUp** is a personal digital library and reading tracker built with React. It allows users to log their books, track their reading progress in real-time, and visualize their monthly reading statistics with a clean, modern UI.

Features

 **Personalized Dashboard**: View your entire collection at a glance with high-quality book covers and progress badges.
 **Smart Filtering & Search**: Find books instantly by title or author, and filter your shelf by status (*Read*, *Reading*, or *To Read*).
 **Progress Tracking**: A dynamic "Monthly Progress" card that automatically calculates how many books you've finished in the last 30 days.
 **Quick Status Updates**: Change a book's status via a dropdown menu. Setting a book to "Read" triggers a custom rating interface.
 **Local Persistence**: Uses browser `localStorage` to ensure your data stays safe without needing a complex backend.
 **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.

 Design System

StackUp uses a sophisticated, grounded color palette designed for a premium reading experience:
**Espresso** (`#0F4C5C`): Primary headers and deep accents.
 **Cream** (`#F4F1DE`): Warm background to reduce eye strain.
**Burnt Orange** (`#E36414`): Call-to-action buttons and "Currently Reading" highlights.
**Sage/Forest** (`#2F3E46`): Secondary text and descriptive labels.

Installation & Setup
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/stackup.git](https://github.com/your-username/stackup.git)

2. Navigate to the project folder:
Bash
cd stackup

3. Install dependencies:
Bash
npm install

4. Start the development server:
Bash
npm run dev

5. Deployment
Project is ready for deployment using Vercel

**LIVE URL**
https://stack-up-five.vercel.app/

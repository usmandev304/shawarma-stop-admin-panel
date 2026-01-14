# Shawarma Store Admin

React + Vite based admin panel for Shawarma Store management.

## 🚀 Setup Instructions (Step by Step)

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
npm install
```
or
```bash
yarn install
```

### Step 2: Run Development Server
```bash
npm run dev
```
or
```bash
yarn dev
```

### Step 3: Open in Browser
The app will automatically open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
shawarma-store-admin/
├── src/
│   ├── components/      # Reusable components
│   │   └── Layout.tsx  # Main layout component
│   ├── pages/          # Page components
│   │   └── Home.tsx    # Home page
│   ├── App.tsx         # Main app component with routing
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static files (images, etc.)
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies and scripts
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server (with Vite - super fast! ⚡)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Technologies Used

- **React 18** - UI library
- **Vite 5** - Fast build tool and dev server ⚡
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **ESLint** - Code linting

## 🎨 Features

- ⚡ **Vite** - Lightning fast HMR (Hot Module Replacement)
- 🎯 **TypeScript** - Full type safety
- 🎨 **Tailwind CSS** - Modern styling
- 🛣️ **React Router** - Client-side routing
- 📱 **Responsive** - Mobile-friendly design ready

## 📝 Next Steps for Admin Panel

1. Create admin components in `src/components/` folder:
   - Dashboard
   - Products management
   - Orders management
   - Users management
   - Settings

2. Add more routes in `src/App.tsx`:
   ```tsx
   <Route path="/products" element={<Products />} />
   <Route path="/orders" element={<Orders />} />
   ```

3. Set up API integration:
   - Create `src/api/` folder for API calls
   - Use fetch or axios for HTTP requests

4. Add authentication:
   - Create login page
   - Add protected routes

5. Add state management (if needed):
   - Redux, Zustand, or Context API

## 🚀 Why Vite?

- ⚡ **Instant server start** - No bundling during dev
- 🔥 **Lightning fast HMR** - Updates appear instantly
- 📦 **Optimized builds** - Fast production builds
- 🎯 **Better DX** - Great developer experience

Happy Coding! 🎉

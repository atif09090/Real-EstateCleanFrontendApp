# Real Estate Search Portal – Frontend

This is the **ReactJS** frontend for the Real Estate Search Portal. It provides buyers and public users with the ability to:

- Register & log in (JWT-based auth)
- Search and filter properties
- View property details
- Save/unsave favorites (protected route)
- View “My Favorites” list

## 📋 Prerequisites

- **Node.js** v14+  
- **npm** v6+ (or **Yarn** v1.22+)
- A running backend API

## 🚀 Getting Started

1. **Clone the repo**  
   ```bash
   git clone https://github.com/your-org/real-estate-portal.git
   cd real-estate-portal/frontend
   ```

2. **Install dependencies**  
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment**  
   In `/api/api.js`:
   ```
   API_BASE_URL=set-your-url
   ```

4. **Run in development**  
   ```bash
   npm start
   # or
   yarn start
   ```
   The app will open at <http://localhost:3000>.

5. **Build for production**  
   ```bash
   npm run build
   ```
   The compiled files will be in `build/`.

6. **Run tests**  
   ```bash
   npm test
   ```

## 📄 Pages

- **Login / Register**  
- **Property Search with filters**  
- **Property Detail page**  
- **Favorites** (protected route)  

## ⚙️ Frontend Requirements

- React Router for navigation  
- Axios for API calls  
- JWT stored in localStorage  
- Basic state management (Context API or Redux optional)  
- UI with Material UI, Bootstrap, or custom styling  

## 🗂 Project Structure

```
frontend/
├── public/                   
└── src/
    ├── api/                  
    ├── components/           
    ├── context/                           
    ├── pages/                
    │   ├── Login
    │   ├── Register
    │   ├── Search&PropertyList
    │   ├── PropertyDetail
    │   └── Favorites               
    ├── App.jsx               
    └── index.jsx             
```

## 📄 Available Scripts

- `npm start` — Start the development server  
- `npm run build` — Build for production  
- `npm test` — Run unit tests  
"# Real-Estate-Fronted" 
"# Real-Estate-Fronted" 

# Mark and Note Web Application

This project was originally bootstrapped with [Create React App](https://github.com/facebook/create-react-app) and has been migrated to [Vite](https://vitejs.dev/) for improved build performance and developer experience.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode using Vite's dev server.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits with extremely fast HMR (Hot Module Replacement).\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
The testing setup still uses Jest as configured in the original CRA setup.

### `npm run build`

Builds the app for production to the `build` folder using Vite's build process.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

### `npm run preview`

Locally preview the production build using Vite's preview server.

## Migration from Create React App to Vite

This project has been migrated from Create React App (CRA) to Vite for faster development and build times. Key changes include:

1. **Environment Variables**: 
   - CRA: `REACT_APP_*` prefix
   - Vite: `VITE_*` prefix
   - For backward compatibility, the project is configured to map REACT_APP_ variables to their VITE_ equivalents

2. **Configuration**:
   - Vite configuration is in `vite.config.ts` at the project root
   - HTML entry point is now at the project root (`index.html`)
   - Static assets are still served from the `public` directory

3. **Build Output**:
   - The build output is still in the `build` directory to maintain compatibility with existing deployment processes

## Learn More

- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://reactjs.org/)
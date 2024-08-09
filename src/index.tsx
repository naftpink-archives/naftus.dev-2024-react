import React, { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
//import "./stylesheets/fontsetup.css";

import "./stylesheets/App.css";

import { routeTree } from './routeTree.gen'
import NotFoundPage from './pages/NotFoundPage';
import { disableReactDevTools } from '@fvilers/disable-react-devtools';


if(process.env.NODE_ENV !== "development"){
    disableReactDevTools()
}

const router = createRouter({ routeTree, defaultNotFoundComponent: () => <NotFoundPage/> })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
}

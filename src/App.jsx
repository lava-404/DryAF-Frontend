import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import Signup from '../pages/Signup'
import QuestionsPage from '../pages/QuestionsPage'
import HydrationPlan from '../pages/HydrationPlan'
function App() {

  const router = createBrowserRouter([{
    path: '/',
    element: <LandingPage />
  },
{
  path: '/signup',
  element: <Signup />
},{
  path: '/about-you', 
  element: <QuestionsPage />
},{
  path: '/plan',
  element: <HydrationPlan />
}])
  return (
    <RouterProvider router = {router} />
  )
}

export default App

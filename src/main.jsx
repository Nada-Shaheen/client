import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@fortawesome/fontawesome-free/css/all.min.css"
import UserContextProvider from './Context/UserContext.jsx'
import { QueryClient, QueryClientProvider } from 'react-query'

let queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={queryClient}>
            <UserContextProvider>
                <App />
            </UserContextProvider>
    </QueryClientProvider>

)

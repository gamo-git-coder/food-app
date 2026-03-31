import { createBrowserRouter , Outlet} from "react-router";
import { RouterProvider } from "react-router/dom";
import { Provider } from 'react-redux';
import appstore from "../redux/appstore.jsx";


import Navi from "./navi.jsx"
import Body from "./body.jsx"
import Home from "../navi/home";
import Setting from "../navi/setting";
import Contact from "../navi/Contact.jsx";
import Rest from "../boby/Rest.jsx";
import Error from "./Error.jsx";
import Cart from "../navi/cart.jsx";
import About from "./About.jsx";


let Layout =()=>{
    return(
        <div>
        <Provider store={appstore}>
        <Navi/>
        <Outlet/>
        </Provider>
        </div>
    )
}

const router = createBrowserRouter([
  {
        path: "/",
        element: <Layout />,
        children :[

     {
        path: "",
        element: <div>
            <Body/>
            </div>
    },
    {
        path: "/about",
        element: <div>
            <About/>
            </div>
    },

    {
      path: "/Cart",
      element: <div>
          <Cart/>
          </div>,
    },
    {
      path: "/Contact",
      element: <div>
          <Contact/>
          </div>,
    },
     {
      path: "/setting",
      element: <div>
          <Setting/>
          </div>,
    }, 
    {
        path:"/:id",
        element:<Rest/>
    } ,
    ],
    errorElement:<Error/>
       
  },
]);



function App(){
    return(<div>
        <RouterProvider router={router} />
    </div>)
}


export default App
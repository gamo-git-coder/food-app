import { configureStore } from '@reduxjs/toolkit'
import appslice from "./appslice.jsx"


let appstore=configureStore({
    reducer:{
        cart:appslice
    }
})

export default appstore;
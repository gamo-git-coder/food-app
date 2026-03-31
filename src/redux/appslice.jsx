import { createSlice } from '@reduxjs/toolkit'

let appslice=createSlice({
    name:"cart",
    initialState:{
        cartlist:[]
    },
    
    reducers:{
        addItem:(state,action)=>{
            const exist=state.cartlist.find((x)=>x.card.info.id === action.payload.card.info.id)
            if (exist){
                exist.quantity += 1
            }
            else{
                state.cartlist.push({ ...action.payload ,quantity :1})
            }},

        subItem:(state,action)=>{
            const exist = state.cartlist.find((x) => x.card.info.id === action.payload.card.info.id);

            if(exist){

                if (  exist.quantity > 1) {
                    exist.quantity -= 1;
                }
                else{
                    state.cartlist=state.cartlist.filter((x)=> x.card.info.id !== action.payload.card.info.id)
                }
            } },

        remove:(state,action)=>{state.cartlist = state.cartlist.filter((x)=>x.card.info.id !== action.payload.card.info.id)}

    }
})

export let {addItem,subItem,remove}=appslice.actions;
export default appslice.reducer;




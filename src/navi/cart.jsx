import { useDispatch, useSelector } from 'react-redux'
import { addItem,subItem,remove} from '../redux/appslice';
import Img from "../assets/Img.png"



function Cart() {
  let img_link = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"
  let a = useSelector((store) => store.cart.cartlist);
  let dispatch=useDispatch()

  // let totalQuantity= a.reduce((sum,item)=> {return sum+ item.quantity})

  // let totalPrice=a.reduce((sum,item)=> {return sum+(item.Cart.info.price/100) +item.quantity} ,0  )

  let totalPrice = 0
let totalQuantity = 0

a.forEach((item) => {
  totalPrice += (item.card.info.price / 100) * item.quantity
  totalQuantity += item.quantity
})


 let addclick = (i) => {
        dispatch(addItem(i))
    }

 let removeclick = (i) => {
        dispatch(subItem(i))
    }

    
 
return ( 
<div className=' flex bg-slate-900'>
<div className='  w-[80%] gap-[2rem]'>  
  {a.map((x) =>
      // <div className='headcart  m-[20px] ' >
        <div className='cartItem  flex flex-even justify-between  bg-white/22 backdrop-blur-lg m-[10px]  rounded-[3rem]'key={x.card.info.id}>

          <div className="flex flex-col w-[70vw]  items-center text-center">
            <div className=' font-bold '>{x.card.info.name}</div>
            <div>{x.card.info.description}</div>
            <div>₹{x.card.info.price / 100}</div>
             
          </div>

        <div className='cratImg flex justify-end-safe  relative'>
            <img className='img cart w-[25%] rounded-[1.5rem]  border-2 border-[#0a50c2] shadow-xl/30 drop-shadow-indigo-500/50 relative  '
             src={x.card.info.imageId != undefined ? img_link + x.card.info.imageId : Img} />
             <div className="flex-col gap-3 justify-between">
              <button className="bg-red-500 text-white px-2 rounded absolute right-30"onClick={()=>removeclick(x)}>-</button>
             <button className=' absolute  right-2' onClick={()=>dispatch(remove(x))}>❌</button>
             <span className='  absolute bottom-0 right-0   bg-white/70 w-[25%] text-center rounded-b-[2rem]'>{x.quantity}</span>
              <button className="bg-green-500 text-white px-2 rounded absolute bottom-0  right-30"onClick={()=>addclick(x)}>+</button>
            </div>
        </div></div>
        /* </div> */
      )}
</div>
<div className='flex flex-col bg-[purple] text-[#f0f0f0] h-[80vh] w-[25vw] rounded-[3rem] p-5'>

<div className='flex-1 overflow-y-auto'>
  <h1 className=' text-[#0f0101] mx-20 font-bold '>Order Summary</h1>

{a.map((x)=>(<div key={x.card.info.id} className="flex justify-between mb-3">
    <span>{x.card.info.name}</span>
    <span>x{x.quantity}</span>
</div>))}
</div>
  <div className="border-t pt-3">
      <h2>Total Price : ₹{totalPrice}</h2>
      <h2>Total Quantity : {totalQuantity}</h2>
  </div></div>
</div>)
}

export default Cart

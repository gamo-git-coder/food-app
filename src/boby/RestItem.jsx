import { useState } from "react"
import Img from "../assets/Img.png"
import { useDispatch } from "react-redux"
import { addItem } from "../redux/appslice"


function RestItem(i) {
    let img_link = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"

    let { title, itemCards } = i.val.card.card
    // let {name,description,price}=x.card.info

    let [list, setlist] = useState(false)
    let dispatch = useDispatch()

    function click() {
        setlist(!list)
    }

    let submitclick = (i) => {
        dispatch(addItem(i))
    }
    return (
    <div>
    <div className="restmenu rounded-[0.5rem]  ">
        <div className="restmenutitle text-[1.3rem] text-bold px-[0.8rem] py-[1rem] bg-[#7a7e85] " onClick={click}>{title}</div>
        <div>
            {
                itemCards != undefined ? list && itemCards.map((x) =>
                    <div className="restmunuItem flex p-[0.8rem] rounded-[0.5rem] bg-white/10 backdrop-blur-lg gap-[10vh] justify-between text-center ">
                        <div className="details flex flex-col gap-[0.5er] justify-center " >
                            <div className="restmunuItemName text-bold">{x.card.info.name}</div>
                            <div className="restmunuItemDes">{x.card.info.description != undefined ? x.card.info.description : "description Not Available"}</div>
                            <div className="restmunuItemPrice">₹{x.card.info.price / 100}</div>
                        </div>

                        <div className="restImgHead cratImg  flex flex-col justify-end relative">
                            <img className="restImg w-[100%] rounded-[1.5rem] h-[13vh] border-2 border-[#0a50c2] shadow-xl/30 drop-shadow-indigo-500/50" src={x.card.info.imageId != undefined ? img_link + x.card.info.imageId : Img} />
                            <button className="addlable absolute top-0 right-1 bg-white/20 backdrop-blur-lg rounded-[15rem] hover:bg-[#1e22fa] rounded-[15rem] "
                                onClick={() => submitclick(x)}>ADD + </button>
                        </div>

                    </div>
                ) : <div>welcome</div>

            }
        </div>
        <hr></hr>
    </div>
    </div>
    )
}

export default RestItem

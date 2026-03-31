import { useEffect, useState } from "react"
import { RestaurentMenuData } from "../assets/RestaurentMenuData.jsx";
import { useParams } from "react-router"
import RestItem from "./RestItem.jsx";

let img_link="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" 

function Rest() {

  let [resData, setResData] = useState(null);
  let o = useParams()

  let res = RestaurentMenuData.filter((x) => x.data.cards[2].card.card.info.id == o.id)
  useEffect(() => setResData(res[0]), [])
  console.log(res)

// :resData.data.cards[2].

return (resData == null ? <div>Loading.....</div> :
  <div className="resthead px-[5vh] py-[15ve] bg-slate-900">
    <div className="resttitle text-[1.5rem] text-center pb-[5ve]">{resData.data.cards[0].card.card !=undefined?resData.data.cards[0].card.card.text :resData.data.cards[2].card.card.info.name }</div>
      <div className="subresthead flex flex-col gap-[2rem] text-white">
          {
              resData.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards.map((x)=><RestItem val={x}/>)
          }
      </div>
</div>)
}


export default Rest;
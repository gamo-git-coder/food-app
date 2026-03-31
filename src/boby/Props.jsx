import { Link } from "react-router"


function Props(i) {//val=i.data.cards[3].card.card

  let {cloudinaryImageId,id,name,costForTwo,areaName}=i.val.info
  
  let img_link="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" 
  
  return (
    <div className="Props w-[20vw] roundede-[2rem] p-[2rem] bg-slate-700  rounded-[2rem] inset-shadow-sm inset-shadow-slate-800 hover:shadow-xl shadow-slate-500  hover:translate-y-1">
        <img className="imgprops rounded-[2rem]" src={img_link+cloudinaryImageId} />
            <Link to={id} className="Propstwo   ">
          <div className="textprops hover:font-bold">{name}</div>
          <div className="textprops hover:font-bold">{costForTwo}</div>
          <div className="textprops hover:font-bold">{areaName}</div>
            </Link>
    </div>
  )
}

export default Props

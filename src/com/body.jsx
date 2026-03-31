import Props from "../boby/Props"
// import UseState from "../boby/useState"
import { useEffect, useState } from "react"
import { RestaurentData } from "../assets/RestaurentData.jsx"



// let a = [{ name: "dhanush", age: 22, place: "Thudiyalor" },
// { name: "nila", age: 21, place: "Echanary" },
// { name: "kavi", age: 20, place: "Pothanur" },
// { name: "dhanush", age: 22, place: "Thudiyalor" }]


function Body() {
    // let [data, setdata] = useState([])
    // let [domdata, setdomdata] = useState([])

    let [data, setdata] = useState(RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
    let [domdata, setdomdata] = useState(RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)

    // function getdata(){
    //             fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.01020&lng=76.97010&collection=83661&tags=layout_CCS_Desserts&sortBy=&filters=&type=rcv2&offset=0&page_type=null")
    //             .then((val)=>val.json())
    //             .then((i)=>{
    //                 setdata(value.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
    //                 setdomdata(value.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
    //             })}
    // useEffect(()=>getdata(),[])


    function search() {
        let searchtext = document.getElementById("inputtext").value
        // let v1 = data.filter((element, index) => element.info.name.toLowerCase().includes(searchtext.toLowerCase()))
        let v1 = domdata.filter((e, index) => e.info.name.toLowerCase().includes(searchtext.toLowerCase()))
        setdata(v1)
    }



    return (
        <div>

            <div className="thala items-center p-[0] m-[0]   bg-slate-800 min-h-screen  ">
                <div className="search ">
                    <input id="inputtext" className="seach text-white  rounded-[8px] bg-slate-900  absolute top-[4rem] left-[12%] border-2 "
                        type="text" placeholder="Enter name" onChange={search}></input>
                    {/* <button onClick={search}>Search</button> */}
                </div>

                <div className="secondthala flex flex-wrap gap-y-[3rem] justify-between text-white " key="props">
                    {
                        data.map((x) => <Props key={x.info.id} val={x} />)
                    }
                </div>
            </div>
        </div>
    )
}
export default Body


function Fetch() {
 let data;
 
 fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.01020&lng=76.97010&collection=83634&tags=layout_CCS_SouthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null")
     .then((val)=>val,json())
     .then((v)=>consolelog(v))
  return (
    <div>
      consolelog(data)
    </div>
  )
}

export default Fetch

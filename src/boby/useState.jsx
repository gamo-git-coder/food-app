import {useState} from 'react'


function UseState() {

    let [a,set]=useState(100)

    let add=()=>{
        set(a+1) 
        console.log(a)}
        
    let sup=()=>{
        set(a-1) 
        console.log(a)}

    let reset=()=>{
        set(a=100) 
        console.log(a)}

  return (
    <div>
        <div>
      Value:{a} 
        </div>
      <div>
      <button onClick={add}>add</button>
      <button onClick={reset}>reset</button>
      <button onClick={sup}>sup</button></div>
    </div>
  )
}

export default UseState

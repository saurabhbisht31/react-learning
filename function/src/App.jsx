import React from 'react'
const App=()=>{

function inputChanging(val){
  console.log(val);

}


  return(
   <div>
    <div onMouseMove={()=>{
      console.log('nachio')
    }}     className='box'></div>
   </div>
  )
}
export default App ; 

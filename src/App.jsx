import React from 'react'
import './index.css';
import { ToastContainer, toast } from 'react-toastify';

const App = () => {

  const [type, setType] = React.useState('Liner')
  const [num, setNum] = React.useState(12)
  const [gradients, setGradients] = React.useState([])

  

  const getHexcode = () => {
    let str = '0123456789abcdef'
    let color = '#'
    for(let i=0; i<6; i++){
      let index = Math.floor(Math.random() * str.length)
      color += str[index]
    }
    return color
  }
  const HandleGenerate = () =>{
    let temp = []
    for(let i=0; i<num; i++){
      temp.push(i)
    }
    setGradients(temp)
  }
  

  React.useEffect(() => {
    let temp = []
    for(let i=0; i<num; i++){
      temp.push(i)
    }
    setGradients(temp)
  }, [num])
  console.log(gradients)




  return (
    <div className='min-h-screeen py-12 '>
      <div className=" w-9/12 mx-auto">
        <div className="flex justify-between gap-5 px-3 py-2 rounded-xl"
        style={{
          background: getHexcode()
        }}
        >
          <h1 className="text-3xl font-bold text-white">
          🎨 Unlimited Gradient generator 
          </h1>
          <div className="flex gap-4">
            <input 
            onChange={(e) => setNum(e.target.value)}
            value={num} type='number'
             className='border border-slate-300 bg-white rounded-lg font-medium text-sm  w-[100px] p-2' />
            <select 
            onChange={(e) => setType(e.target.value)}
            value={type} 
            className='border border-slate-300 bg-white rounded-lg font-medium w-[100px]  text-sm p-2' name="" id="">
              <option value="Liner">Linear</option>
              <option value="Gradient">Gradient</option>
            </select>
            <button className='border border-slate-300 bg-rose-500 font-medium text-white rounded-lg text-sm w-[100px] p-2 hover:bg-rose-800' onClick={HandleGenerate} >Generate</button>
          </div>

        </div>
        <div className="grid grid-cols-4 gap-4 mt-10 ">
            {
              gradients.map((item , index)=>{
                if(type === 'Liner'){
                 return ( <div
                key={index}
                 className="h-[180px] rounded-xl relative" 
            style={{
              background: `linear-gradient(to right, ${getHexcode()}, ${getHexcode()})`
            }} > 
              <button onClick={(e)=>{
                navigator.clipboard.writeText( e.target.parentElement.style.background)
                toast.success('Gradiant code copyed',{position: 'top-center'})
              }}  className=' bg-black/50 hover:bg-black  uppercase text-white rounded absolute bottom-3 right-3 px-2 py-1 '>Copy</button>
            </div>)
                }
                else{
                  return(<div
                key={index}
                 className="h-[180px] rounded-xl relative" 
            style={{
              background: `radial-gradient(circle, ${getHexcode()}, ${getHexcode()})`
            }} > 
              <button onClick={(e)=>{
                navigator.clipboard.writeText( e.target.parentElement.style.background)
                toast.success('Gradiant code copyed',{position: 'top-center'})
              }}  className=' bg-black/50 hover:bg-black  uppercase text-white rounded absolute bottom-3 right-3 px-2 py-1 '>Copy</button>
            </div>)
                }
              })
            }
        </div>
          
      </div>
      <ToastContainer />
    </div>
  )
}

export default App

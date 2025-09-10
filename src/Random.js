import { useState } from "react"

function Random() {

    const [random,setrandom] = useState(0)

    const randomnumber = Math.floor(Math.random()*100)+1

    const handlerandom = () => {
        setrandom(randomnumber)
    }
    const handlereset = () => {
        setrandom(0)
    }

    return(<div className="bg-white flex justify-center items-center h-screen">
        <div className="bg-gray-200 w-[90%] lg:w-[20%] p-5 rounded-lg shadow-slate-700 shadow-lg">
        <div className="flex justify-center items-center"> 
            <h1 className="text-center px-3 py-1 text-lg text-blue-800 bg-white rounded-md shadow-black shadow font-medium">Random Number is : {random}</h1>
        </div>
        <div className="flex justify-between items-center my-10">
            <h1 className="p-1 border border-black bg-white">Min : 0</h1>
            <h1 className="p-1 border border-black bg-white">Max : 100</h1>
        </div>
        <div className="flex justify-around">
            <button onClick={handlerandom} className="bg-green-600 text-white px-5 py-1 rounded font-medium">Generate</button>
            <button onClick={handlereset} className="bg-yellow-500 text-white px-5 py-1 rounded font-medium">Reset</button>
        </div>
        </div>
    </div>)
}

export default Random
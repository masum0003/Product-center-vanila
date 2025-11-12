import React, { useEffect, useState } from 'react';
// import Table from '../Table';
import Table from '../Table/Table';
import "./Tables.css"
import { FaRegHeart } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";



const Tables = () => {

    const [tables,setTables] = useState([]);
    const [loveMark, setLoveMark] = useState([]);
    const[bitCount,setBitCount]= useState(0);
    

    useEffect(() =>{
                fetch('Blog.json')
                .then(res => res.json())
                .then(data => setTables(data))
    },[])
    // console.log(tables)

    const handleLove = (table) =>{
          const newLoveMark =([...loveMark ,table]);
          setLoveMark(newLoveMark)
          handleBidCount(table)
          // console.log(loveMark)
         
    }
    const handleRemove = (id)=>{
       const removedItem = loveMark.find( item => item.id === id)

         if (removedItem) {
          setBitCount(prev => prev - removedItem.bidsCount);
           }

      const remaining = loveMark.filter((mark) => mark.id !== id)
      setLoveMark(remaining)

     

     
       
    }

    const handleBidCount = (table) =>{
        const newBotCount = bitCount + table.bidsCount;
        setBitCount(newBotCount)
    }

    

      
    return (

  <div className='bg-cyan-50'>

    <div className=' m-5 p-10'>
    <div className='mt-10 ml-9'> 
           <h2 className='text-3xl'>Active Auctions</h2>
           <p>Discover and bid on extraordinary items</p>
    </div>

         
  
  <div className="main-container flex gap-5 mt-5 p-2">

  {/* Left side (Auction Table) */}
    <div className="left-container w-[70%] rounded-sm ">



  <div className="overflow-x-auto p-5">
  {/* <table className="table shadow-md shadow-amber-200"> */}
  <table className="table shadow-md shadow-amber-100 bg-white rounded-lg">
    {/* head */}
            <thead className='thead-proper '>
            <tr className='justify-around text-xl'>
                
                <th>Item</th>
                <th >Current Bit</th>
                <th >Time Left</th>
                <th >Bid Count</th>
               
            </tr>
            </thead>

      <tbody>
              
          {
            tables.map((table)=> <Table key={table.id} handleLove={handleLove} table={table}></Table>)
          }
      </tbody>

          
    

  </table>
</div>
               
 </div>


        <div className={`right-container w-[30%] text-center shadow-md shadow-amber-50 bg-white rounded-lg mt-6 
          ${loveMark.length === 0  ?  "h-[400px]" : "h-[600px]" }`}>

                              <div className='header flex justify-center border-b-2 p-2 '>
                                <h2 className='mt-2 gap-2'><FaRegHeart size={35}/></h2>
                                <h1 className='text-4xl'>Favorite Items</h1>
                              </div>
                             
                              <div className='favorites-container border-b-2 m-4 mt-10 overflow-y-auto max-h-[400px]'>
                                 {
                                  loveMark.length === 0 ? ( 
                                     <div className='body text-center border-b-2 p-12 '>
                                      <h2 className='text-2xl mb-4'>No favorite Items</h2>
                                       <p className='text-shadow-zinc-300'>Click the heart icon on any item  
                                                                     to add it to your favorites</p>                                 
                                       </div>
                                   ) : (

                                    loveMark.map( (item) => 
                                     

                                        <div className='flex border border-orange-400 items-center justify-between p-2 gap-2 m-2 rounded-sm'>
                                          <img className='w-15 h-10 rounded-sm ' src={item.image} alt="" />

                                                <div>
                                                      {/* <p className='text-sm'>{item.title}</p> */}
                                                      <p className='text-sm'>Current Bit: ${item.currentBDPrice}</p>
                                                      <p className='text-sm'>Bit:{item.bidsCount}</p>
                                                </div>
                                                <div>
                                                        <button onClick={()=>handleRemove(item.id)} className='text-red-300 border border-transparent rounded-sm p-1 hover:text-red-700 hover:bg-red-100 transition-colors'><RxCross1 size={25} /></button>
                                                </div>
                                          </div>

                                     )
                                  )
                                 }
                          

                              </div>

                              <div className='footer flex justify-around text-3xl p-4 mb-5'>
                                  <h1>Total bids Amount</h1>
                                  <h3 className=''>${bitCount}</h3>

                              </div>
                              
         </div>

         


   </div> 
</div>





        
        
        </div>
    );
};

export default Tables;
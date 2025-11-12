import React from 'react';
import { CiHeart } from "react-icons/ci";


const Table = ({table,handleLove}) => {
    // console.log(table)
    return (

     
         <tr>
                <td className='flex items-center gap-5 '>
                    
                        <img src={table.image} alt={table.title} className='w-16 h-16 rounded-md' />
                    <span className='font-bold ml-2'>{table.title}</span>
                    
                </td>
                
                
                <td className='text-lg font-medium'>${table.currentBDPrice}</td>
                 <td className='text-gray-600'>{table.timeLeft}</td>
                 <td> <button onClick={ () => handleLove(table)} ><CiHeart size={35} className='text-red-500 cursor-pointer' /></button> </td>
                
  </tr>
        
    
        
    )
};

export default Table;


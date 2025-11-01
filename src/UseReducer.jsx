import React, { useReducer } from 'react';

const UseReducer = () => {

const reducer = (state, action)=>{
    if(action.type === 'plus'){
        return state +1;
    }
    else if(action.type === 'minus'){
        return state -1;
    }
    else if(action.type === 'reset'){
        return 25;
    }
    else if(action.type === 'double'){
        return state * 2;
    }
    else{
        return state
    }


}


    const [count,  dispatch] = useReducer(reducer, 20);


    
    return (
        <div className='w-1/2 mx-auto mt-20 space-x-5 text-center'>
            <h2 className='text-2xl mb-5'>Count: {count}</h2>


            <button className='px-4 py-2 bg-green-500 text-white rounded' onClick={() => dispatch({type:'plus'})}>Increase</button>

            <button className='px-4 py-2 bg-red-500 text-white rounded' onClick={() => dispatch({type:'minus'})}>Decrease</button>

            <button className='px-4 py-2 bg-blue-500 text-white rounded' onClick={()=> dispatch({type:'reset'})}>Reset</button>

            <button className='px-4 py-2 bg-yellow-500 text-black rounded' onClick={()=>dispatch({type:'double'})}>Double</button>
            
        </div>
    );
};

export default UseReducer;
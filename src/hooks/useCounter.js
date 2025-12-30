import React from 'react'

 export function useCounter(n,step) {
    var [count,setCount] = React.useState(n,step);
    function incCount(){
        setCount(count+step)
    }
    function decCount(){
        setCount(count-step)
    }
    return [count,incCount,decCount]
}


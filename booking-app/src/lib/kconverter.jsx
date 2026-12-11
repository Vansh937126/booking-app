import React from 'react'

const kconverter = (nums) => {
      if(nums>=1000){
        return (nums/100).toFixed(1) +"k"
      } else{
        return nums
      }
  
}

export default kconverter

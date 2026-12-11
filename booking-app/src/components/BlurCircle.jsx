import React from 'react'

const BlurCircle = ({top="auto", left="auto", right="auto", bottom="auto"}) => {
  return (
    <div className='absolute rounded-full blur-[100px] bg-primary h-58 w-58 -z-40 animate-pulse' style={{top, left, right, bottom}}></div>
  )
}

export default BlurCircle

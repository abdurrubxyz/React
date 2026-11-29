import React from 'react'

const Hello = ({helloMsgProp}) => {
  return (
    <>
    <ul>
        {helloMsgProp.map((ele,index) => (
            <li key={index}>{ele}</li>
        ))}
    </ul>
    </>
  )
}

export default Hello
import React from 'react'

export default function UserCard({urername, userimg , bgColor = '#37c80b' }) {
  return (
    <div className='userCard' 
    style={{backgroundColor: bgColor}}>
        <img src={userimg} alt={urername}></img>
        <h2>{urername}</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, sequi?Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores vitae laudantium quos aliquid neque sapiente temporibus eum corrupti asperiores laborum?</p>
    </div>
  )
}


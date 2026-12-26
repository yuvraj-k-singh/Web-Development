import React from 'react'
import {Bookmark} from 'lucide-react'

const Cards = (props) => {
  return (
    <div className='card'>
        <div className="top">
            <img src={props.logo} alt="" />
            <p>Save <Bookmark size={20} strokeWidth={1.25} /> </p>
        </div>
        <div className="center">
            <h3>{props.name} <span>{props.date}</span></h3>
            <h2>{props.post}</h2>
            <div className="tag">
                <h4>{props.tag1}</h4>
                <h4>{props.tag1}</h4>
            </div>
        </div>
        <div className="bottom">
            <div className="content">
                <h3>{props.pay}</h3>
                <p>{props.location}</p>
            </div>
            <button>Apply Now</button>
        </div>
    </div>
  )
}

export default Cards

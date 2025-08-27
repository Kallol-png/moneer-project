import React from 'react'

const Heading = ({variant ='h3', className="", text}) => {
    const Tag = variant || 'h3';
  return (
    <div>
        <Tag className={className}>
            {text}
        </Tag>
    </div>
  )
}

export default Heading
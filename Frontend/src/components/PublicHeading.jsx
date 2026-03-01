import React from 'react'

const PublicHeading = ({ title, subtitle }) => {
    return (
        <div className='public-heading'>
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </div>
    )
}

export default PublicHeading

import React from 'react'

const Breadcrumb = ({ title, subtitle }) => {
    return (
        <div className="breadcrumb gap-2" >
            <span>{title}</span> / <span className="sub">{subtitle}</span>
        </div>
    )
}

export default Breadcrumb
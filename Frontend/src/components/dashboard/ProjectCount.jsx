import React from 'react'

const ProjectCount = ({ data }) => {
    return (
        <div className='project-count' style={{backgroundColor: data.color.bg}}>
            <div>
                <img src={data.image} alt="" />
            </div>
            <div>
                <h5 className='mb-1' style={{color: data.color.text}}>{data.title}</h5>
                <h3 className='mb-0'>{data.count}</h3>
            </div>
        </div>
    )
}

export default ProjectCount

import React from 'react'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { IoMdTrendingDown, IoMdTrendingUp } from 'react-icons/io'

const BasicStatictic = ({ data }) => {
    return (
        <div className='basic-card' style={{ backgroundImage: `url(${data.image.bg})` }}>
            <div className='d-flex justify-content-between align-items-center'>
                <div className='d-flex align-items-center gap-3'>
                    <img src={data.image.icon} alt="" />
                    <span className='title'>{data.title}</span>
                </div>
                <div>
                    <div className='circle-icon'><BsThreeDotsVertical /></div>
                </div>
            </div>

            <div>
                <h4 className='mb-3'>{data.value}</h4>
                <div>
                    <span className='basic-progress' style={{ color: data.color }}>{data.progress == 'up' ? <IoMdTrendingUp /> : <IoMdTrendingDown />} {data.percentage}</span>
                    <span className='subtitle'> {data.subtitle}</span>
                </div>
            </div>
        </div>
    )
}

export default BasicStatictic

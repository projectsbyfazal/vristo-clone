import React, { useState } from 'react'
import { GrHomeRounded } from 'react-icons/gr'
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from 'react-icons/md'
import { TiMinus } from 'react-icons/ti'

const NavDropdown = ({ active = false, title = "Dashboard", icon = <GrHomeRounded /> }) => {
    const [open, setOpen] = useState(active)

    return (
        <div className="sidebar-menu">
            <div className={`px-3 py-2 ${open && 'active'} d-flex align-items-center gap-3`}
                style={{ userSelect: 'none', cursor: 'pointer' }}
                onClick={() => setOpen(prev => !prev)}>
                {icon}
                <span style={{ flex: 1 }}>{title}</span>
                {open ? <MdKeyboardArrowDown className='text-dark' /> : <MdKeyboardArrowRight className='text-dark' />}
            </div>
            {
                open &&
                <ul className='p-0'>
                    <li className='ps-4'><TiMinus /> Sales</li>
                    <li className='ps-4'><TiMinus /> Analytics</li>
                    <li className='ps-4'><TiMinus /> Finance</li>
                    <li className='ps-4'><TiMinus /> Crypto</li>
                </ul>
            }
        </div>
    )
}

export default NavDropdown

import React from 'react'
import Logo from "../assets/images/logo.png"
import { FaAnglesLeft } from 'react-icons/fa6'
import { GrHomeRounded, GrNotes } from 'react-icons/gr'
import { MdChatBubbleOutline, MdMailOutline, MdOutlineContactPage, MdTv } from 'react-icons/md'
import NavDropdown from './NavDropdown'
import { FaRegEdit } from 'react-icons/fa'
import { HiOutlineDocumentPlus } from 'react-icons/hi2'
import { IoClipboardOutline, IoLocationOutline } from 'react-icons/io5'
import { FiBook, FiDollarSign, FiUsers } from 'react-icons/fi'
import { CiCalendar, CiLock, CiViewTable } from 'react-icons/ci'
import { BsBox, BsLightningCharge } from 'react-icons/bs'
import { LuClock3 } from 'react-icons/lu'
import { SiCircleci, SiDatabricks } from 'react-icons/si'
import { RiDragMove2Fill } from 'react-icons/ri'

const sidebarItems = [
    { title: "Dashboard", icon: <GrHomeRounded />, link: "#", dropdown: true, active: true },
    { heading: "APPS" },
    { title: "Chat", icon: <MdChatBubbleOutline />, link: "#" },
    { title: "Mailbox", icon: <MdMailOutline />, link: "#" },
    { title: "Todo List", icon: <FaRegEdit />, link: "#" },
    { title: "Notes", icon: <GrNotes />, link: "#" },
    { title: "Scrumboard", icon: <HiOutlineDocumentPlus />, link: "#" },
    { title: "Contacts", icon: <IoLocationOutline />, link: "#" },
    { title: "Invoice", icon: <FiDollarSign />, link: "#", dropdown: true },
    { title: "Calendar", icon: <CiCalendar />, link: "#" },

    { heading: "USER INTERFACE" },
    { title: "Components", icon: <BsBox />, link: "#", dropdown: true },
    { title: "Elements", icon: <BsLightningCharge />, link: "#", dropdown: true },
    { title: "Charts", icon: <LuClock3 />, link: "#" },
    { title: "Widgets", icon: <MdTv />, link: "#" },
    { title: "Font Icons", icon: <SiCircleci />, link: "#" },
    { title: "Drag and Drop", icon: <RiDragMove2Fill />, link: "#" },

    { heading: "TABLES AND FORMS" },
    { title: "Tables", icon: <CiViewTable />, link: "#" },
    { title: "Data Tables", icon: <SiDatabricks />, link: "#", dropdown: true },
    { title: "Forms", icon: <IoClipboardOutline />, link: "#", dropdown: true },

    { heading: "USER AND PAGES" },
    { title: "Users", icon: <FiUsers />, link: "#", dropdown: true },
    { title: "Pages", icon: <MdOutlineContactPage />, link: "#", dropdown: true },
    { title: "Authentication", icon: <CiLock />, link: "#", dropdown: true },

    { heading: "SUPPORTS" },
    { title: "Documentation", icon: <FiBook />, link: "#" },
];

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <img src={Logo} alt="" />

                <div>
                    <FaAnglesLeft style={{fontSize: '16px'}} />
                </div>
            </div>

            {
                sidebarItems.map((item, index) => {
                    if (item.heading) {
                        return <div key={index} className='nav-section'>{item.heading}</div>
                    } else {
                        if (item.dropdown) {
                            return <div key={index}>
                                <NavDropdown active={item.active} title={item.title} icon={item.icon} />
                            </div>
                        } else {
                            return <div key={index} className="sidebar-menu">
                                <div className="px-3 py-2 d-flex align-items-center gap-3">
                                    {item.icon}
                                    <span style={{ flex: 1 }}>{item.title}</span>
                                </div>
                            </div>
                        }
                    }
                })
            }



        </div>
    )
}

export default Sidebar
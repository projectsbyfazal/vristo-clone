import React from 'react'
import "../assets/css/dashboard.css"
import Sidebar from '../components/SideBar'
import TopNavbar from '../components/TopNavbar'
import Breadcrumb from '../components/Breadcrumb'
import WelcomeComp from '../components/dashboard/WelcomeComp'
import ProjectCount from '../components/dashboard/ProjectCount'

import projectCount1 from "../assets/images/project-count-1.png"
import projectCount2 from "../assets/images/project-count-2.png"
import projectCount3 from "../assets/images/project-count-3.png"
import projectCount4 from "../assets/images/project-count-4.png"
import ProjectChart from '../components/dashboard/ProjectChart'
import ProjectCategoryChart from '../components/dashboard/ProjectCategoryChart'
import BasicStatictic from '../components/dashboard/BasicStatictic'

import basicBg1 from "../assets/images/bg-design1.png"
import basicBg2 from "../assets/images/bg-design2.png"
import basicBg3 from "../assets/images/bg-design3.png"
import basicBg4 from "../assets/images/bg-design4.png"

import basicIcon1 from "../assets/images/basic-icon1.png"
import basicIcon2 from "../assets/images/basic-icon2.png"
import basicIcon3 from "../assets/images/basic-icon3.png"
import basicIcon4 from "../assets/images/basic-icon4.png"
import ProjectSummary from '../components/dashboard/ProjectSummary'


const projectCounts = [
    {
        title: "Total Projects",
        count: "7,522",
        image: projectCount1,
        color: { text: '#2673DD', bg: '#EDF5FF' }
    },
    {
        title: "Completed Projects",
        count: "5506",
        image: projectCount2,
        color: { text: '#079455', bg: '#ECFDF3' }
    },
    {
        title: "Overdue Projects",
        count: "105",
        image: projectCount3,
        color: { text: '#FDB751', bg: '#FEF6EB' }
    },
    {
        title: "Upcoming Projects",
        count: "15",
        image: projectCount4,
        color: { text: '#F04438', bg: '#FFF2F1' }
    },
]

const basicStatictics = [
    {
        title: "Earning",
        value: "$20,125",
        subtitle: "vs last month",
        percentage: "100%",
        progress: 'up',
        color: '#079455',
        image: { bg: basicBg1, icon: basicIcon1 }
    },
    {
        title: "New Clients",
        value: "129",
        subtitle: "vs last month",
        percentage: "99%",
        progress: 'down',
        color: '#F04438',
        image: { bg: basicBg2, icon: basicIcon2 }
    },
    {
        title: "Hours",
        value: "154",
        subtitle: "vs This month",
        percentage: "45%",
        progress: 'down',
        color: '#2673DD',
        image: { bg: basicBg3, icon: basicIcon3 }
    },
    {
        title: "Employees",
        value: "650",
        subtitle: "vs last month",
        percentage: "96%",
        progress: 'up',
        color: '#FDB751',
        image: { bg: basicBg4, icon: basicIcon4 }
    }
]


const Dashboard = () => {
    return (
        <div className="dashboard-layout">

            <Sidebar />

            <div className="dashboard-main">
                <TopNavbar />
                <div className="dashboard-content">
                    <Breadcrumb title="Dashboard" subtitle="Multipurpose" />

                    {/* MAIN CONTENT SPACE */}
                    <div className="content-area">
                        <WelcomeComp />

                        <div className='projects-counts'>
                            {
                                projectCounts.map((item, index) =>
                                    <ProjectCount
                                        key={index}
                                        data={item}
                                    />)
                            }
                        </div>

                        <div>
                            <ProjectChart />
                            <div className="content-area">
                                <ProjectCategoryChart />

                                <div className='basic-statistics'>
                                    {
                                        basicStatictics.map((item, index) =>
                                            <BasicStatictic
                                                key={index}
                                                data={item}
                                            />)
                                    }
                                </div>
                            </div>
                        </div>

                        <ProjectSummary />
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Dashboard

import React from 'react'
import ReactApexChart from "react-apexcharts"
import { AiOutlineMinusCircle } from 'react-icons/ai';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { GoPlusCircle } from 'react-icons/go';
import { RiHome6Line } from 'react-icons/ri';

const ProjectChart = () => {

    const [state] = React.useState({
        series: [
            {
                name: 'Complete',
                data: [21, 12, 17, 22, 18, 20, 21, 18, 25, 24, 25]
            },
            {
                name: 'Doing',
                data: [26, 16, 21, 24, 17, 21, 20, 19, 26, 24, 23]
            }
        ],
        options: {
            chart: {
                type: 'bar',
                height: 320,
                toolbar: { show: false }
            },

            colors: ['#f45b7a', '#4f6bed'], // pink & blue

            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '40%',
                    borderRadius: 6,
                    borderRadiusApplication: 'end'
                }
            },

            dataLabels: {
                enabled: false
            },

            grid: {
                borderColor: '#e5e7eb',
                strokeDashArray: 4,
                xaxis: {
                    lines: { show: false }
                }
            },

            stroke: {
                show: false
            },

            xaxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: {
                    style: {
                        colors: '#6b7280',
                        fontSize: '12px'
                    }
                }
            },

            yaxis: {
                labels: {
                    style: {
                        colors: '#6b7280',
                        fontSize: '12px'
                    }
                }
            },

            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                fontSize: '13px',
                markers: {
                    radius: 12
                }
            },

            tooltip: {
                y: {
                    formatter: function (val) {
                        return val
                    }
                }
            }
        }
    });

    return (
        <div className='common-card project-chart'>
            <div className='common-header'>
                <h6>Project Statistics</h6>

                <div className='d-flex gap-2'>
                    <div className='circle-icon'><GoPlusCircle /></div>
                    <div className='circle-icon'><AiOutlineMinusCircle /></div>
                    <div className='circle-icon'><RiHome6Line /></div>
                    <div className='circle-icon'><BsThreeDotsVertical /></div>
                </div>
            </div>

            <ReactApexChart
                options={state.options}
                series={state.series}
                type="bar"
                height={320}
            />
        </div>
    );
}

export default ProjectChart
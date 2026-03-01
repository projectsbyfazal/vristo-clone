import React from 'react'
import ReactApexChart from "react-apexcharts"

const ProjectCategoryChart = () => {

    const [state] = React.useState({
        series: [40, 25, 20, 15],
        options: {
            chart: {
                type: 'donut'
            },

            colors: [
                '#4f6bed',  // Web Design (Blue)
                '#f45b7a',  // Graphics Design (Red)
                '#22c55e',  // UX/UI Design (Green)
                '#f59e0b'   // Brand Identity (Orange)
            ],

            labels: [
                'Web Design',
                'Graphics Design',
                'UX/UI Design',
                'Brand Identity'
            ],

            plotOptions: {
                pie: {
                    donut: {
                        size: '70%',
                        labels: {
                            show: true,
                            name: {
                                show: true,
                                offsetY: 10,
                                fontSize: '20px',
                                fontWeight: 600,
                                color: '#1f2937'
                            },
                            value: {
                                show: false
                            },
                            total: {
                                show: true,
                                label: 'Category',
                                fontSize: '22px',
                                fontWeight: 600,
                                color: '#1f2937'
                            }
                        }
                    }
                }
            },

            dataLabels: {
                enabled: false
            },

            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                fontSize: '14px',
                markers: {
                    radius: 12,
                    width: 12,
                    height: 12
                }
            },

            stroke: {
                width: 8,
                colors: ['#ffffff']
            }
        }
    });

    return (
        <div className='common-card category-chart'>
            <div className='common-header'>
                <h6>Project Category</h6>
            </div>

            <ReactApexChart
                options={state.options}
                series={state.series}
                type="donut"
                height={320}
            />
        </div>
    );
}

export default ProjectCategoryChart;
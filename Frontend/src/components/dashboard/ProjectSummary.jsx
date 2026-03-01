import React from 'react'
import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ProjectSummary = () => {
  const [value, onChange] = useState(new Date());

  return (
    <div className='common-card project-summary'>
      <div className='common-header'>
        <h6>Project Summary</h6>
        <div className='circle-icon'><BsThreeDotsVertical /></div>
      </div>
      <div className='calendar-wrapper'>
        <Calendar
          onChange={onChange}
          value={value}
          prev2Label={null}
          next2Label={null}
          prevLabel={<FiChevronLeft size={16} />}
          nextLabel={<FiChevronRight size={16} />}
          formatShortWeekday={(locale, date) =>
            date.toLocaleDateString("en-US", { weekday: "short" })
          }
        />
      </div>
    </div>
  );
}

export default ProjectSummary

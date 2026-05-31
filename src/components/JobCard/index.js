import {Link} from 'react-router-dom'
import {FaStar, FaBriefcase} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'

import './index.css'

const JobCard = props => {
  const {jobDetails} = props

  const {
    id,
    companyLogoUrl,
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
  } = jobDetails

  return (
    <li className="job-card">
      <Link to={`/jobs/${id}`} className="job-link">
        <div className="company-section">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />

          <div>
            <h1>{title}</h1>

            <p>
              <FaStar /> {rating}
            </p>
          </div>
        </div>

        <div className="job-info">
          <p>
            <MdLocationOn /> {location}
          </p>

          <p>
            <FaBriefcase /> {employmentType}
          </p>

          <p>{packagePerAnnum}</p>
        </div>

        <hr />

        <h1>Description</h1>

        <p>{jobDescription}</p>
      </Link>
    </li>
  )
}

export default JobCard

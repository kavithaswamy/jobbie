import {FaStar, FaBriefcase} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'

const SimilarJobCard = props => {
  const {jobDetails} = props

  return (
    <li className="job-card">
      <img
        src={jobDetails.companyLogoUrl}
        alt="similar job company logo"
        width="60"
      />

      <h1>{jobDetails.title}</h1>

      <p>
        <FaStar /> {jobDetails.rating}
      </p>

      <h1>Description</h1>

      <p>{jobDetails.jobDescription}</p>

      <p>
        <MdLocationOn /> {jobDetails.location}
      </p>

      <p>
        <FaBriefcase /> {jobDetails.employmentType}
      </p>
    </li>
  )
}

export default SimilarJobCard

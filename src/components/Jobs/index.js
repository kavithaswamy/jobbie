import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import JobCard from '../JobCard'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profileData: {},
    jobsList: [],
    profileStatus: apiStatusConstants.initial,
    jobsStatus: apiStatusConstants.initial,
    searchInput: '',
    activeSearch: '',
    selectedEmploymentTypes: [],
    selectedSalaryRange: '',
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobs()
  }

  getProfileData = async () => {
    this.setState({
      profileStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch('https://apis.ccbp.in/profile', options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      this.setState({
        profileData: updatedData,
        profileStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        profileStatus: apiStatusConstants.failure,
      })
    }
  }

  getJobs = async () => {
    this.setState({
      jobsStatus: apiStatusConstants.inProgress,
    })

    const {
      activeSearch,
      selectedEmploymentTypes,
      selectedSalaryRange,
    } = this.state

    const employmentType = selectedEmploymentTypes.join(',')

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${selectedSalaryRange}&search=${activeSearch}`

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const updatedJobs = data.jobs.map(eachJob => ({
        id: eachJob.id,
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))

      this.setState({
        jobsList: updatedJobs,
        jobsStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        jobsStatus: apiStatusConstants.failure,
      })
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.setState(
      prevState => ({
        activeSearch: prevState.searchInput,
      }),
      this.getJobs,
    )
  }

  onChangeEmploymentType = event => {
    const {value} = event.target

    this.setState(prevState => {
      const exists = prevState.selectedEmploymentTypes.includes(value)

      return {
        selectedEmploymentTypes: exists
          ? prevState.selectedEmploymentTypes.filter(each => each !== value)
          : [...prevState.selectedEmploymentTypes, value],
      }
    }, this.getJobs)
  }

  onChangeSalaryRange = event => {
    this.setState(
      {
        selectedSalaryRange: event.target.value,
      },
      this.getJobs,
    )
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderProfileSuccessView = () => {
    const {profileData} = this.state

    return (
      <div>
        <img src={profileData.profileImageUrl} alt="profile" />
        <h1>{profileData.name}</h1>
        <p>{profileData.shortBio}</p>
      </div>
    )
  }

  renderProfileFailureView = () => (
    <div>
      <button type="button" onClick={this.getProfileData}>
        Retry
      </button>
    </div>
  )

  renderJobsSuccessView = () => {
    const {jobsList} = this.state

    if (jobsList.length === 0) {
      return (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }

    return (
      <ul>
        {jobsList.map(eachJob => (
          <JobCard key={eachJob.id} jobDetails={eachJob} />
        ))}
      </ul>
    )
  }

  renderJobsFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />

      <h1>Oops! Something Went Wrong</h1>

      <p>We cannot seem to find the page you are looking for.</p>

      <button type="button" onClick={this.getJobs}>
        Retry
      </button>
    </div>
  )

  render() {
    const {profileStatus, jobsStatus, searchInput} = this.state

    return (
      <>
        <Header />

        <div className="jobs-page">
          <div>
            {profileStatus === apiStatusConstants.inProgress &&
              this.renderLoader()}

            {profileStatus === apiStatusConstants.success &&
              this.renderProfileSuccessView()}

            {profileStatus === apiStatusConstants.failure &&
              this.renderProfileFailureView()}

            <h1>Type of Employment</h1>

            <ul>
              {employmentTypesList.map(eachType => (
                <li key={eachType.employmentTypeId}>
                  <input
                    type="checkbox"
                    id={eachType.employmentTypeId}
                    value={eachType.employmentTypeId}
                    onChange={this.onChangeEmploymentType}
                  />

                  <label htmlFor={eachType.employmentTypeId}>
                    {eachType.label}
                  </label>
                </li>
              ))}
            </ul>

            <h1>Salary Range</h1>

            <ul>
              {salaryRangesList.map(range => (
                <li key={range.salaryRangeId}>
                  <input
                    type="radio"
                    name="salary"
                    id={range.salaryRangeId}
                    value={range.salaryRangeId}
                    onChange={this.onChangeSalaryRange}
                  />

                  <label htmlFor={range.salaryRangeId}>{range.label}</label>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <input
              type="search"
              value={searchInput}
              onChange={this.onChangeSearchInput}
            />

            <button
              type="button"
              data-testid="searchButton"
              onClick={this.onClickSearch}
            >
              Search
            </button>

            {jobsStatus === apiStatusConstants.inProgress &&
              this.renderLoader()}

            {jobsStatus === apiStatusConstants.success &&
              this.renderJobsSuccessView()}

            {jobsStatus === apiStatusConstants.failure &&
              this.renderJobsFailureView()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs

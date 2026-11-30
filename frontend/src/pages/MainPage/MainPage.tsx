import { useState } from 'react'
import Header from '../../components/Header/Header'
import StudentForm from '../../components/StudentForm/StudentForm'
import './MainPage.css'

function MainPage() {
  const [isGenerated] = useState(false)

  return (
    <div className="main-page">
      <Header />
      <div className="main-page-content">
        <div className="main-page-left">
          <StudentForm />
        </div>
        <div className="main-page-right">
          {isGenerated ? (
            <div className="pdf-preview">PDF</div>
          ) : (
            <div className="pdf-placeholder">Here would be the generated file</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MainPage

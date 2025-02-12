import React, { useState } from 'react'

const Dropdown = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  return (
    <div>
      <button onClick={toggleDropdown}>
        {isDropdownOpen ? 'Close Dropdown' : 'Open Dropdown'}
      </button>
      {isDropdownOpen && (
        <div className="dropdown-content">Dropdown content here</div>
      )}
    </div>
  )
}

export default Dropdown

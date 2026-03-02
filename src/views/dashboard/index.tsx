import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
const DashboardPage = () => {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  useEffect(() => {
    if (token) {
      navigate('/');
    } else {
      navigate('/login');
    }
  }, [])
  return (
    <div>芯化数库</div>
  )
}

export default DashboardPage;

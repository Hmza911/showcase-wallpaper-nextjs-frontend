import { Loader } from 'lucide-react'
import React from 'react'

const load = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <Loader className="animate-spin" size={48} />
    </div>
  )
}

export default load

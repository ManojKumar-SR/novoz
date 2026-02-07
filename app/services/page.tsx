import ApproachFlow from '@/components/services/flow'
import ServicesOverviewSection from '@/components/services/shero'
import CapabilityShowcase from '@/components/services/showcase'
import React from 'react'

const page = () => {
  return (
    <div>
      <ServicesOverviewSection/>
      <ApproachFlow/>
      <CapabilityShowcase/>
    </div>
  )
}

export default page

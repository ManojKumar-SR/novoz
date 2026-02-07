import React from 'react'
import AboutHero from '@/components/About/ahero'
import WhoWeAre from '@/components/About/awho'
import AboutContent from '@/components/About/aslider'


const page = () => {
  return (
    <div>
      <AboutHero/>
      <WhoWeAre/>
      <AboutContent/>
    </div>
  )
}

export default page


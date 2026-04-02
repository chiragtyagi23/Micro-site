import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { MarqueeStrip } from './components/MarqueeStrip'
import { Overview } from './components/Overview'
import { Gallery } from './components/Gallery'
// import { FloorPlans } from './components/FloorPlans'
// import { LocationMap } from './components/LocationMap'
// import { Amenities } from './components/Amenities'
// import { Highlights } from './components/Highlights'
// import { Benefits } from './components/Benefits'
// import { Enquiry } from './components/Enquiry'
// import { SiteFooter } from './components/SiteFooter'

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <MarqueeStrip />
      <Overview />
      <Gallery />
      {/* <FloorPlans /> */}
      {/* <LocationMap /> */}
      {/* <Amenities /> */}
      {/* <Highlights /> */}
      {/* <Benefits /> */}
      {/* <Enquiry /> */}
      <SiteFooter />
    </>
  )
}

export default App

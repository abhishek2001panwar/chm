

import Navbar from "@/components/Navbar";
import CoreCapabilities from "@/components/sections/Capability";
import OurClients from "@/components/sections/Clients";
import ContactSection from "@/components/sections/Contact";
import FeaturedProjectsAndExperience from "@/components/sections/Featured";
import FeaturedProjects from "@/components/sections/Featured";
import FinalCtaAndFooter from "@/components/sections/Footer";
import GallerySection from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import IndustriesWeServe from "@/components/sections/Industry";
import CompanyIntroduction from "@/components/sections/Introduction";
import MachinerySection from "@/components/sections/Machinery";
import ManufacturingInfrastructure from "@/components/sections/Manufacturing";
import OverviewSection from "@/components/sections/Overview";
import QualityCertifications from "@/components/sections/QualityCertification";
import SustainabilityAndVision from "@/components/sections/SustainabilityAndVision";
import TechnologyProcesses from "@/components/sections/Technology";


export default function page() {
return(
  <>
  <Navbar/>
  <Hero />
  {/* <OverviewSection /> */}
  <CompanyIntroduction />
  {/* <CoreCapabilities /> */}
  <IndustriesWeServe/>
  <ManufacturingInfrastructure/>
  <MachinerySection />
  <TechnologyProcesses/>
  <FeaturedProjectsAndExperience />
  <OurClients/>
  <GallerySection/>
  <QualityCertifications/>
  <SustainabilityAndVision/>
  <ContactSection/>
  <FinalCtaAndFooter/>
  </>
)
}
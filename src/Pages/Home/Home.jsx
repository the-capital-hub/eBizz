import BusinessImpact from "../../HomeComp/BusinessImpact/BusinessImpact"
import CTASection from "../../HomeComp/CTASection/CTASection"
import Hero from "../../HomeComp/Hero/Hero"
import HowItWorks from "../../HomeComp/HowItWorks/HowItWorks"
import IndustriesWeServe from "../../HomeComp/IndustriesWeServe/IndustriesWeServe"
import PricingPlans from "../../HomeComp/PricingPlans/PricingPlans"
import SoftwareSolutions from "../../HomeComp/SoftwareSolutions/SoftwareSolutions"
import WhyChoose from "../../HomeComp/WhyChoose/WhyChoose"

function Home(){
    return(
        <>
        <Hero/>
        <SoftwareSolutions/>
        <WhyChoose/>
        <IndustriesWeServe/>
        <HowItWorks/>
        <BusinessImpact/>
        <PricingPlans/>
        <CTASection/>
        </>
    )
}

export default Home
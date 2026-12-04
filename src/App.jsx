import { Route, Routes } from "react-router-dom"
import AIAssistant from "./components/AIAssistant/AIAssistant"
import Footer from "./components/Footer/Footer"
import Navbar from "./components/Navbar/Navbar"
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton"
import Home from "./Pages/Home/Home"
import About from "./Pages/About/About"
import Products from "./Pages/Products/Products"
import GeneralTradingERP from "./ProductSub/GeneralTradingERP/GeneralTradingERP"
import ManufacturingERP from "./ProductSub/ManufacturingERP/ManufacturingERP"
import RetailPOS from "./ProductSub/RetailPOS/RetailPOS"
import CRMSoftware from "./ProductSub/CRMSoftware/CRMSoftware"
import AccountingInventory from "./ProductSub/AccountingInventory/AccountingInventory"
import EcommerceSolutions from "./ProductSub/EcommerceSolutions/EcommerceSolutions"
import ProjectServicesERP from "./ProductSub/ProjectServicesERP/ProjectServicesERP"
import GeneralTradingIndustry from "./Pages/industries/GeneralTradingIndustry/GeneralTradingIndustry"
import ManufacturingIndustry from "./Pages/industries/ManufacturingIndustry/ManufacturingIndustry"
import RetailPOSIndustry from "./Pages/industries/RetailPOSIndustry/RetailPOSIndustry"
import ServicesProjectsIndustry from "./Pages/industries/ServicesProjectsIndustry/ServicesProjectsIndustry"
import Blog from "./Pages/resources/Blog/Blog"
import FAQ from "./Pages/resources/FAQ/FAQ"
import ClientSuccessStories from "./Pages/resources/ClientSuccessStories/ClientSuccessStories"
import Contact from "./Pages/contact/Contact"
import Login from "./Pages/auth/Login"
import Signup from "./Pages/auth/Signup"
import BookDemo from "./Pages/BookDemo/BookDemo"
import TermsConditions from "./Pages/TermsConditions/TermsConditions"
import RefundPolicy from "./Pages/RefundPolicy/RefundPolicy"
import ScrollToTop from "./components/ScrollToTop/ScrollToTop"
// import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy"


function App() {
  

  return (
    <>
     <Navbar/>
     <ScrollToTop/>
     <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route
  path="/products/general-trading-erp"
  element={<GeneralTradingERP />}
/>
<Route
  path="/products/manufacturing-erp"
  element={<ManufacturingERP />}
/>
<Route
  path="/products/retail-pos"
  element={<RetailPOS />}
/>
<Route
  path="/products/crm"
  element={<CRMSoftware />}
/>
<Route
  path="/products/accounting-inventory"
  element={<AccountingInventory />}
/>
<Route
  path="/products/ecommerce"
  element={<EcommerceSolutions />}
/>
<Route
  path="/products/project-services-erp"
  element={<ProjectServicesERP />}
/>
<Route
  path="/industries/general-trading"
  element={<GeneralTradingIndustry />}
/>
<Route
  path="/industries/manufacturing"
  element={<ManufacturingIndustry />}
/>
<Route
  path="/industries/retail"
  element={<RetailPOSIndustry />}
/>
<Route
  path="/industries/services"
  element={<ServicesProjectsIndustry />}
/>
<Route path="/blog" element={<Blog />} />
<Route path="/faq" element={<FAQ />} />
<Route
  path="/success-stories"
  element={<ClientSuccessStories />}
/>
<Route path="/contact" element={<Contact />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/book-demo" element={<BookDemo />} />
{/* <Route path="/privacy-policy" element={<PrivacyPolicy />} /> */}
<Route
  path="/terms-and-conditions"
  element={<TermsConditions />}
/>
<Route
  path="/refund-policy"
  element={<RefundPolicy />}
/>
      </Routes>
     </main>
     <Footer/>
     <WhatsAppButton/>
     <AIAssistant/>
    </>
  )
}

export default App

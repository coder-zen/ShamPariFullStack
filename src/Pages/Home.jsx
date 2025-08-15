import NavBar from "../Components/Nav"
import HowItWorks from "../Components/AboutSection"
import MainSection from "../Components/MainSection"
import WhyUs from "../Components/Whyus"
import Footer from "../Components/Footer"
function HomePage() {
    return (
        <div id="Home">
            <NavBar
                About="About"
                Event="Event"
                Contact="Contacts"
            >
            </NavBar>
            <MainSection imageUrl={"/bgimage.jpg"} />
            <HowItWorks />
            <WhyUs />
            <Footer />
        </div>
    )
}

export default HomePage
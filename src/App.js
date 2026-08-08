import SectionAnimation from "./components/SectionAnimation/SectionAnimation";
import AboutMe from "./pages/AboutMe";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Hero from "./pages/Hero";
import Profile from "./pages/Profile";
import ProjectMain from "./pages/ProjectMain";
import ProjectToy from "./pages/ProjectToy";
import Skill from "./pages/Skill";
import "./style/root.css";

function App() {
    return (
        <main className="main-section">
            <SectionAnimation>
                <Hero />
            </SectionAnimation>

            <SectionAnimation direction="left">
                <Skill />
            </SectionAnimation>

            <SectionAnimation direction="right">
                <ProjectMain />
            </SectionAnimation>

            <SectionAnimation direction="left">
                <ProjectToy />
            </SectionAnimation>

            <SectionAnimation delay={200}>
                <AboutMe />
            </SectionAnimation>

            <SectionAnimation direction="right">
                <Profile />
            </SectionAnimation>

            <SectionAnimation delay={150}>
                <Contact />
            </SectionAnimation>

            <Footer />
        </main>
    );
}

export default App;

import { BrowserRouter, Route, Routes, Link } from 'react-router'
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import Projects from './components/Projects'
import Home from './components/Home'
import './App.css'

function App() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  // variable is used to make sure observer is not enabled when the user clicks to a section
  const scrollingAfterClick = useRef(false);

  // if the user clicks a button to a section in the homepage, the webpage scrolls down to that section
  useEffect(() => {
    if (hash) {
      // gets the element of the section you want to scroll and moves to that section
      const path = document.getElementById(hash.replace("#", ""));
      path?.scrollIntoView({behavior: 'smooth'});
      scrollingAfterClick.current = true;

      // after 1 second, scroll observer is reenabled as the webpage is not scrolling down because of a click
      const timer = setTimeout(() => {
        scrollingAfterClick.current = false;
      }, 1000)
      return () => clearTimeout(timer);
    }
    else {
      window.scrollTo({top: 0, behavior:'smooth'});
    }
  }, [pathname, hash]);

  // if the user doesn't click any button, if the user is just scrolling, 
  // this useffect manually updates the url to reflect the section the user is currently on
  useEffect(() => {
    const sections = document.querySelectorAll("div[id]");
    if (sections.length === 0) return;

    // callback function that changes the url of page while the user is scrolling between sections
    function whileScrolling(entries: any){
      // if the page is scrolling down after user clicks link, don't manually change link
      if (scrollingAfterClick.current) return;

      entries.forEach((entry: any) => {
        // if where the user has scroll is "intsersecting" where the section is, obtain the hash (using elements id) and replace the url
        if (entry.isIntersecting){
          const newHash = `#${entry.target.id}`;
          if (window.location.hash !== newHash) {
            // replaces the url without making the page reload
            window.history.replaceState(null, "", `${pathname}${newHash}`);
          }
        }
      })
    }
    // intersection observer to keep track of where the user has scrolled on the page and update the url based off that
    const observer = new IntersectionObserver((entries) => whileScrolling(entries), {rootMargin:  '-30% 0px -30% 0px', threshold: 0});
    sections.forEach((section) => {
      if (section.id !== "root") 
        {observer.observe(section)}
    });

    // the hash doesn't automatically remove once you near the top of theh screen so 
    // the function checks the scrolling location of the user, if they are near the top, url updates
    function handleTopScroll(){
      if (scrollingAfterClick.current) return;
      // the scrollbar is less then 150 px and there is a hash in the url
      if (window.scrollY < 150 && window.location.hash){
        // useNavigate is used here because using window.history.replaceState when scrolling up doesn't update react-router as well
        // so react router thinks that the hash is still there and so after scrolling up, when skills or contact me is clicked, the 
        // page doesn't scrolle down. useNavigate updates react-router and so after scrolling up, skills and contact me links scroll down to their respective sections
        navigate(pathname, { replace: true});
      }
    };
    window.addEventListener("scroll", handleTopScroll)

    //cleanup function
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopScroll);
    };
  }, [pathname]);

  return (
    <>
        <nav>
          <ul>
            <li><Link to = "/">HOME</Link></li>
            <li><Link to = "/projects">PROJECTS</Link></li>
            <li><Link to = "/#skills">SKILLS</Link></li>
            <li><Link to = "/#contact">CONTACT ME</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route index element = {<Home />}/>
          <Route path = "projects" element = {<Projects/>}/>
        </Routes>
    </>
  )
}

export default App

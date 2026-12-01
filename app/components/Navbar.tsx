'use client' 
import classNames from 'classnames'
import Image from 'next/image'
import React, { useCallback, useEffect, useState } from 'react'
import Reveals from './Reveals'


 const Navbar = () => {
     const [isOpen, setIsOpen] = useState(false)
     const [activeSection, setActiveSection] = useState("home")
    useEffect(() => {
        setActiveSection("home")
    }, [])
    const scrollToSection = useCallback(
        (sectionId:  string) => {
            const section = document.getElementById(sectionId);
            if(section){
                section.scrollIntoView({
                    behavior: "smooth",
                })
            }
        },[])
     return (
         <div className ="fixed cursor-pointer top-12 right-6 mx-auto flex flex-col gap-2.5 items-end z-50 
         md:right-auto md:left-1/2 md:-translate-x-1/2" > 
                <button className ="bg-background
                    card-shadow p-3 md:hidden rounded"
                    onClick = {() => setIsOpen((prevVal) => 
                        !prevVal)}
                    >
                    <Image className="block dark:hidden" src="/menu_icon_light.svg" alt="menu icon" width={24} height={24} />
                    <Image className="hidden dark:block" src="/menu_icon_dark.svg" alt="menu icon" width={24} height={24} />

                </button>
                <Reveals initialY = {-20} duration = {0.5}>
                <nav 
                className = {classNames("bg-background card-shadow p-3 rounded md:block duration-300 ease-in-out",{
                    "opacity-100" : isOpen,
                    "opacity-0 md:opacity-100" : !isOpen,
                })}>
                    <ul className = "flex flex-col items-center gap-4 text-lg md:flex-row font-normal">
                        <li>
                            <div className = {classNames("rounded p-1 whitespace-nowrap duration-300 ease-in-out", {"bg-primary text-white": activeSection === "home",})}
                                onClick = {() => {
                                    setActiveSection("home");
                                    scrollToSection("home"); 
                                    setIsOpen(false)
                                }}
                            >Home
                            </div>
                        </li>
                        <li>
                            <div className = {classNames("rounded p-1 whitespace-nowrap duration-300 ease-in-out", {"bg-primary text-white": activeSection === "skills",})}
                                onClick = {() => {
                                    setActiveSection("skills");
                                    scrollToSection("skills"); 
                                    setIsOpen(false)
                                }}
                            >Skill
                            </div>
                        </li>
           
                        <li>
                            <div className = {classNames("rounded p-1 whitespace-nowrap duration-300 ease-in-out", {"bg-primary text-white": activeSection === "projects",})}
                                onClick = {() => {
                                    setActiveSection("projects");
                                    scrollToSection("projects"); 
                                    setIsOpen(false)
                                }}
                            >Projects
                            </div>
                        </li>
                        <li>
                            <div className = {classNames("rounded p-1 whitespace-nowrap duration-300 ease-in-out", {"bg-primary text-white": activeSection === "testimonials",})}
                                onClick = {() => {
                                    setActiveSection("testimonials");
                                    scrollToSection("testimonials"); 
                                    setIsOpen(false)
                                }}
                            >Testimonials
                            </div>
                        </li>
                        <li>
                            <div className = {classNames("rounded p-1 whitespace-nowrap duration-300 ease-in-out", {"bg-primary text-white": activeSection === "experiences",})}
                                onClick = {() => {
                                    setActiveSection("experiences");
                                    scrollToSection("experiences"); 
                                    setIsOpen(false)
                                }}
                            >Experiences
                            </div>
                        </li>
                        <li>
                            <div className = {classNames("rounded p-1 whitespace-nowrap duration-300 ease-in-out", {"bg-primary text-white": activeSection === "contact",})}
                                onClick = {() => {
                                    setActiveSection("contact");
                                    scrollToSection("contact"); 
                                    setIsOpen(false)
                                }}
                            >Contact Me
                            </div>
                        </li>
                        <li>
                            <a
                                href="/api/resume"
                                download="Fezeu Axel - Updated Resume-1.pdf"
                                onClick={() => setIsOpen(false)}
                                className="bg-primary text-white rounded px-2.5 py-1 whitespace-nowrap flex items-center gap-2 duration-300 ease-in-out hover:opacity-90"
                            >
                                <span>Download Resume</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2.2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-4 h-4 animate-float-y motion-reduce:animate-none"
                                    aria-hidden="true"
                                >
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                            </a>
                        </li>
                    </ul>
                </nav></Reveals>

        </div>
     )
 }

export default Navbar

"use client";
import { useEffect } from "react";
import { initScroll } from "@/lib/scroll";
import Navigation from "./Navigation";
import Hero from "./hero/Hero";
import { About, Skills, Work, Highlights, Experience, Contact } from "./sections/Sections";
export default function App() {
  useEffect(() => {
    const off = initScroll();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .15 });
    const scan = () => document.querySelectorAll(".rv:not(.is-in)").forEach(el => io.observe(el)); scan();
    const mo = new MutationObserver(scan); mo.observe(document.body, { childList: true, subtree: true });
    return () => { off(); io.disconnect(); mo.disconnect(); };
  }, []);
  return (<><Navigation /><main><Hero /><About /><Skills /><Work /><Highlights /><Experience /><Contact /></main></>);
}

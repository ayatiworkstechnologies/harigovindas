'use client';
import {useEffect} from 'react';
/** Adds the scroll-reveal observer used by `.reveal` sections. */
export default function Reveal(){useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));return()=>io.disconnect()},[]);return null}

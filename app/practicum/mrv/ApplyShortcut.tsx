'use client'
import {useEffect,useState} from 'react'
import css from './page.module.css'

export default function ApplyShortcut(){
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    const hero=document.querySelector('main h1')
    const form=document.getElementById('apply')
    if(!hero || !form)return
    function update(){
      setVisible(hero!.getBoundingClientRect().bottom<0 && form!.getBoundingClientRect().top>window.innerHeight*.88)
    }
    const observer=new IntersectionObserver(update,{threshold:[0,1]})
    observer.observe(hero)
    observer.observe(form)
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    update()
    return ()=>{
      observer.disconnect()
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  },[])
  return visible?<a className={css.shortcut} href="#apply">Перейти к анкете ↓</a>:null
}

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React from 'react'

const GsapFromTo = () => {
  useGSAP(()=>{
    gsap.fromTo('#blue-box2',{
      x:0,
      rotation:0,
      borderRadius:'0%',
    },{
      x:250,
      repeat:-1,
      yoyo: true,
      rotation:260,
      duration:2,
      borderRadius:'100%',
      ease: 'bounce.out'
    })
  },[])
  return (
      <main>
          <h1>Gsap fromto</h1>
          <div className="mt-5 text-gray-200">
              <div className="mt-2">
                  <div
                      id="blue-box2"
                      className="w-20 h-20 bg-blue-500 rounded-lg"
                  ></div>
              </div>
          </div>
      </main>
  );
}

export default GsapFromTo
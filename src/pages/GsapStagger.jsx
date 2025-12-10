import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React from 'react'

const GsapStagger = () => {
  useGSAP(()=>{
    gsap.to('.stagger-box',{
      y:100,
      rotation: 360,
      borderRadius: '100%',
      repeat:-1,
      yoyo:true,
      // stagger:.05 
      stagger: {
        amount: .08, // duration amt
        grid: [2,1],
        axis: 'y',
        ease: 'circ.inOut',
        from: 'center'
      }
    })
  },[])
  return (
      <main>
          <h1>Gsap Stagger</h1>
          <div className="mt-5 text-gray-200">
              <div className="mt-2">
                <div className="flex gap-5">
                  <div className="w-20 h-20 bg-indigo-200 rounded-lg stagger-box"></div>
                  <div className="w-20 h-20 bg-indigo-300 rounded-lg stagger-box"></div>
                  <div className="w-20 h-20 bg-indigo-400 rounded-lg stagger-box"></div>
                  <div className="w-20 h-20 bg-indigo-500 rounded-lg stagger-box"></div>
                  <div className="w-20 h-20 bg-indigo-600 rounded-lg stagger-box"></div>
                  <div className="w-20 h-20 bg-indigo-700 rounded-lg stagger-box"></div>
                </div>
              </div>
          </div>
      </main>
  );
}

export default GsapStagger
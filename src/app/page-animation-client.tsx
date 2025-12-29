'use client'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger, ScrollSmoother, SplitText)

export default function AnimationClientPage() {
  useGSAP(
    () => {
      gsap.to('.box1', { x: 360 })
      SplitText.create('.split', {
        type: 'words, chars',
        onSplit(self) {
          gsap.from(self.chars, {
            duration: 1,
            y: 100,
            autoAlpha: 0,
            stagger: 0.05,
          })
        },
      })
    },
    { scope: '.box' }
  )
  return <></>
}

import React from 'react'
import assets from '../assets/assets'
import { motion } from 'motion/react'

const Hero = () => {
  return (
    <div id='hero' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white'>

        <motion.div
        initial={{opacity: 0, y:20}}
        whileInView={{opacity: 1, y:0}}
        transition={{duration:0.5, delay:0.5}}
        viewport={{once: true}}

        className='inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full'>
            <img className='w-20' src={assets.group_profile} alt="" />
            <p className='text-xs font-medium'>Trusted by 10M+ People</p>
        </motion.div>

        <motion.div
        initial={{opacity: 0, y:40}}
        whileInView={{opacity: 1, y:0}}
        transition={{duration:0.5, delay:0.7}}
        viewport={{once: false}}
        
        className='text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px max-w-5xl'>Turning imagination into
            <span className='bg-linear-to-r from-[#504435] to-[#4d8cea] bg-clip-text text-transparent'>Digital</span>Impact
        </motion.div>

        <motion.div
        initial={{opacity: 0, y:40}}
        whileInView={{opacity: 1, y:0}}
        transition={{duration:0.6, delay:1}}
        viewport={{once: false}}
        
        className='text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3'>Creating meaningfull connections and turning big ideas into interactive digital experiences.</motion.div>

        <motion.div 
        initial={{opacity: 0, y:40}}
        whileInView={{opacity: 1, y:0}}
        transition={{duration:0.7, delay:2}}
        viewport={{once: false}}
      
        className='relative'>
            <img src={assets.hero_img} alt="" className='w-full max-w-6xl' />
            <img src={assets.bgImage1} alt="" className='absolute -top-40 -right-40 sm:-top-100 sm:-right-70 -z-1 dark:hidden'/>
        </motion.div>

    </div>
  )
}

export default Hero

// npm install motion
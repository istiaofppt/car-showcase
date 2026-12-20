"use client";

import React from 'react'
import Image from 'next/image'
import { CustomButtonProps } from '@/.next/types';


const CustomButton = ({ title, containerStyles, handelClick, btnType, textStyle, rightIcon }: CustomButtonProps) => {
  return (
    <button 
        disabled={false}
        type={btnType || 'button'}
        className={`custom-btn ${containerStyles || ''}`}
        onClick={handelClick}>
            <span className={`flex-1 ${textStyle}`}> {title} </span>
            {rightIcon &&(
              <div className='relative w-6 h-6'>
                <Image
                  src={rightIcon}
                  alt='right icon'
                  fill
                  className='object-contain'
                />
              </div>
            )}
    </button>
  )
}

export default CustomButton
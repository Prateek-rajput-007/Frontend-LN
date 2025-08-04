import React from 'react'
import {BsLinkedin, BsGithub, BsInstagram} from 'react-icons/bs';
import './header.css'
import { SiLeetcode } from "react-icons/si";

const HeaderSocials = () => {
  return (
    <div className='header__socials'>
        <a href="https://www.linkedin.com/in/laiba-n-195359211" target="_blank" rel="noopener noreferrer"><BsLinkedin/></a>
        <a href="https://github.com/laiba12" target="_blank" rel="noopener noreferrer"><BsGithub/></a>
        <a href="https://leetcode.com/LaibaNoor/" target="_blank" rel="noopener noreferrer"><SiLeetcode /></a>
    </div>
  )
}

export default HeaderSocials
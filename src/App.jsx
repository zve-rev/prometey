import { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import HowItWorks from './components/HowItWorks'
import ThanksTo from './components/ThanksTo'
import FAQ from './components/FAQ'
import SendMessage from './components/SendMessage'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Georgia', 'Times New Roman', serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

const AppWrapper = styled.div`
  min-height: 100vh;
  transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), 
              color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  background-color: ${props => props.isDark ? '#0a0a0a' : '#faf8f5'};
  color: ${props => props.isDark ? '#e0e0e0' : '#2c2c2c'};
  position: relative;
  overflow: hidden;
`;

const Header = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.5rem 3rem;
  border-bottom: 1px solid;
  border-bottom-color: ${props => props.isDark ? '#333' : '#e0dcd5'};
  transition: border-bottom-color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 100;
  backdrop-filter: blur(5px);
`;

const LogoText = styled.span`
  font-size: 1.2rem;
  font-weight: normal;
  letter-spacing: 0.05em;
  position: absolute;
  left: 3rem;
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const ThemeToggleWrapper = styled.div`
  position: absolute;
  right: 3rem;
`;

const StyledLink = styled(Link)`
  font-size: 0.95rem;
  letter-spacing: 0.03em;
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  opacity: 0.8;
  transition: opacity 0.3s ease, transform 0.3s ease;
  position: relative;

  &:hover {
    opacity: 1;
    transform: translateY(-1px);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 1px;
    background-color: currentColor;
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
`;

const MainContent = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: center;
  position: relative;
  z-index: 100;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: normal;
  letter-spacing: 0.02em;
  margin-bottom: 1rem;
  transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  font-style: italic;
  letter-spacing: 0.03em;
  opacity: 0.7;
  margin-bottom: 3rem;
  transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const ButtonContainer = styled.div`
  margin: 3rem 0;
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 100;
`;

const PlaceholderBlock = styled.div`
  margin-top: 4rem;
`;

const Line = styled.div`
  height: 1px;
  margin: 1.5rem auto;
  max-width: 400px;
  background-color: ${props => props.isDark ? '#444' : '#d0cac2'};
  transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1);

  &:nth-child(2) {
    max-width: 300px;
  }

  &:nth-child(3) {
    max-width: 200px;
  }
`;

const PatternWrapper = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  opacity: ${props => props.isDark ? 1 : 0};
  transition: opacity 1.5s ease-in-out;
  pointer-events: none;

  .uiverse-midnight-sky {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-height: 100vh;
    overflow: hidden;
    background-color: #050505;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .uiverse-midnight-sky .sky-canvas {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    background: #050505;
  }

  .uiverse-midnight-sky .stars {
    position: absolute;
    inset: 0;
    background-repeat: repeat;
    pointer-events: none;
  }

  .uiverse-midnight-sky .stars-1 {
    background-image: 
      radial-gradient(2px 2px at 10% 10%, #fff, transparent),
      radial-gradient(2px 2px at 20% 15%, #fff, transparent),
      radial-gradient(1px 1px at 30% 20%, #fff, transparent),
      radial-gradient(2px 2px at 40% 25%, #fff, transparent),
      radial-gradient(1px 1px at 50% 50%, #fff, transparent),
      radial-gradient(2px 2px at 60% 30%, #fff, transparent),
      radial-gradient(1px 1px at 70% 40%, #fff, transparent),
      radial-gradient(2px 2px at 80% 35%, #fff, transparent),
      radial-gradient(1px 1px at 90% 10%, #fff, transparent),
      radial-gradient(2px 2px at 15% 70%, #fff, transparent),
      radial-gradient(1px 1px at 25% 80%, #fff, transparent),
      radial-gradient(2px 2px at 35% 65%, #fff, transparent),
      radial-gradient(1px 1px at 45% 75%, #fff, transparent),
      radial-gradient(2px 2px at 55% 85%, #fff, transparent),
      radial-gradient(1px 1px at 65% 90%, #fff, transparent),
      radial-gradient(2px 2px at 75% 70%, #fff, transparent),
      radial-gradient(1px 1px at 85% 55%, #fff, transparent),
      radial-gradient(2px 2px at 95% 45%, #fff, transparent);
    background-size: 150px 150px;
    animation: twinkle 3s ease-in-out infinite;
    opacity: 0.9;
  }

  .uiverse-midnight-sky .stars-2 {
    background-image: 
      radial-gradient(3px 3px at 20% 40%, #fff, transparent),
      radial-gradient(2px 2px at 40% 60%, #fff, transparent),
      radial-gradient(3px 3px at 60% 85%, #fff, transparent),
      radial-gradient(2px 2px at 85% 65%, #fff, transparent),
      radial-gradient(3px 3px at 10% 90%, #fff, transparent),
      radial-gradient(2px 2px at 70% 15%, #fff, transparent),
      radial-gradient(3px 3px at 90% 40%, #fff, transparent);
    background-size: 250px 250px;
    animation: twinkle 5s ease-in-out infinite 1s;
    opacity: 0.8;
  }

  .uiverse-midnight-sky .stars-3 {
    background-image: 
      radial-gradient(4px 4px at 40% 70%, #fff, transparent),
      radial-gradient(3px 3px at 10% 80%, #fff, transparent),
      radial-gradient(4px 4px at 80% 40%, #fff, transparent),
      radial-gradient(3px 3px at 50% 20%, #fff, transparent),
      radial-gradient(4px 4px at 30% 50%, #fff, transparent);
    background-size: 350px 350px;
    animation: twinkle 7s ease-in-out infinite 2s;
    opacity: 0.7;
  }

  .uiverse-midnight-sky .meteor {
    position: absolute;
    width: 3px;
    height: 3px;
    background: #fff;
    border-radius: 50%;
    box-shadow: 0 0 15px 3px rgba(255, 255, 255, 0.7);
    opacity: 0;
    pointer-events: none;
  }

  .uiverse-midnight-sky .meteor::after {
    content: "";
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 100px;
    height: 2px;
    background: linear-gradient(90deg, #fff, rgba(255, 255, 255, 0.5), transparent);
  }

  .uiverse-midnight-sky .m1 {
    top: 10%;
    left: 110%;
    animation: shoot 8s linear infinite;
  }
  .uiverse-midnight-sky .m2 {
    top: 30%;
    left: 110%;
    animation: shoot 12s linear infinite 4s;
  }
  .uiverse-midnight-sky .m3 {
    top: 50%;
    left: 110%;
    animation: shoot 10s linear infinite 2s;
  }

  .uiverse-midnight-sky .moon {
    position: absolute;
    top: 15%;
    right: 15%;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: transparent;
    box-shadow: 20px 20px 0 0 #fdfbd3;
    filter: drop-shadow(0 0 25px rgba(253, 251, 211, 0.8));
    z-index: 10;
  }

  @keyframes twinkle {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.3;
    }
  }

  @keyframes shoot {
    0% {
      transform: translateX(0) translateY(0) rotate(-35deg);
      opacity: 0;
    }
    5% {
      opacity: 1;
    }
    15% {
      transform: translateX(-1500px) translateY(1000px) rotate(-35deg);
      opacity: 0;
    }
    100% {
      transform: translateX(-1500px) translateY(1000px) rotate(-35deg);
      opacity: 0;
    }
  }
`;

const AstronautWrapper = styled.div`
  position: fixed;
  z-index: 50;
  bottom: 20%;
  opacity: ${props => props.isDark ? 1 : 0};
  transition: opacity 2s ease-in-out;
  pointer-events: none;
  transform: scale(0.5);
  transform-origin: center;
  left: calc(100% + 150px);
  animation: flyAcross 25s ease-in-out infinite;
  animation-delay: 1.5s;
  animation-fill-mode: both;

  @keyframes flyAcross {
    0% {
      left: calc(100% + 150px);
      opacity: ${props => props.isDark ? 0 : 0};
    }
    4% {
      opacity: ${props => props.isDark ? 1 : 0};
    }
    96% {
      opacity: ${props => props.isDark ? 1 : 0};
    }
    100% {
      left: -200px;
      opacity: ${props => props.isDark ? 0 : 0};
    }
  }

  @keyframes astronaut {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  .astronaut {
    width: 250px;
    height: 300px;
    position: absolute;
    z-index: 11;
    top: calc(50% - 150px);
    left: calc(50% - 125px);
    animation: astronaut 2s linear infinite;
  }

  .schoolbag {
    width: 100px;
    height: 150px;
    position: absolute;
    z-index: 1;
    top: calc(50% - 75px);
    left: calc(50% - 50px);
    background-color: #94b7ca;
    border-radius: 50px 50px 0 0 / 30px 30px 0 0;
  }

  .head {
    width: 97px;
    height: 80px;
    position: absolute;
    z-index: 3;
    background: -webkit-linear-gradient(left, #e3e8eb 0%, #e3e8eb 50%, #fbfdfa 50%, #fbfdfa 100%);
    border-radius: 50%;
    top: 34px;
    left: calc(50% - 47.5px);
  }

  .head:after {
    content: "";
    width: 60px;
    height: 50px;
    position: absolute;
    top: calc(50% - 25px);
    left: calc(50% - 30px);
    background: -webkit-linear-gradient(top, #15aece 0%, #15aece 50%, #0391bf 50%, #0391bf 100%);
    border-radius: 15px;
  }

  .head:before {
    content: "";
    width: 12px;
    height: 25px;
    position: absolute;
    top: calc(50% - 12.5px);
    left: -4px;
    background-color: #618095;
    border-radius: 5px;
    box-shadow: 92px 0px 0px #618095;
  }

  .body {
    width: 85px;
    height: 100px;
    position: absolute;
    z-index: 2;
    background-color: #fffbff;
    border-radius: 40px / 20px;
    top: 105px;
    left: calc(50% - 41px);
    background: -webkit-linear-gradient(left, #e3e8eb 0%, #e3e8eb 50%, #fbfdfa 50%, #fbfdfa 100%);
  }

  .panel {
    width: 60px;
    height: 40px;
    position: absolute;
    top: 20px;
    left: calc(50% - 30px);
    background-color: #b7cceb;
  }

  .panel:before {
    content: "";
    width: 30px;
    height: 5px;
    position: absolute;
    top: 9px;
    left: 7px;
    background-color: #fbfdfa;
    box-shadow: 0px 9px 0px #fbfdfa, 0px 18px 0px #fbfdfa;
  }

  .panel:after {
    content: "";
    width: 8px;
    height: 8px;
    position: absolute;
    top: 9px;
    right: 7px;
    background-color: #fbfdfa;
    border-radius: 50%;
    box-shadow: 0px 14px 0px 2px #fbfdfa;
  }

  .arm {
    width: 80px;
    height: 30px;
    position: absolute;
    top: 121px;
    z-index: 2;
  }

  .arm-left {
    left: 30px;
    background-color: #e3e8eb;
    border-radius: 0 0 0 39px;
  }

  .arm-right {
    right: 30px;
    background-color: #fbfdfa;
    border-radius: 0 0 39px 0;
  }

  .arm-left:before,
  .arm-right:before {
    content: "";
    width: 30px;
    height: 70px;
    position: absolute;
    top: -40px;
  }

  .arm-left:before {
    border-radius: 50px 50px 0px 120px / 50px 50px 0 110px;
    left: 0;
    background-color: #e3e8eb;
  }

  .arm-right:before {
    border-radius: 50px 50px 120px 0 / 50px 50px 110px 0;
    right: 0;
    background-color: #fbfdfa;
  }

  .arm-left:after,
  .arm-right:after {
    content: "";
    width: 30px;
    height: 10px;
    position: absolute;
    top: -24px;
  }

  .arm-left:after {
    background-color: #6e91a4;
    left: 0;
  }

  .arm-right:after {
    right: 0;
    background-color: #b6d2e0;
  }

  .leg {
    width: 30px;
    height: 40px;
    position: absolute;
    z-index: 2;
    bottom: 70px;
  }

  .leg-left {
    left: 76px;
    background-color: #e3e8eb;
    transform: rotate(20deg);
  }

  .leg-right {
    right: 73px;
    background-color: #fbfdfa;
    transform: rotate(-20deg);
  }

  .leg-left:before,
  .leg-right:before {
    content: "";
    width: 50px;
    height: 25px;
    position: absolute;
    bottom: -26px;
  }

  .leg-left:before {
    left: -20px;
    background-color: #e3e8eb;
    border-radius: 30px 0 0 0;
    border-bottom: 10px solid #6d96ac;
  }

  .leg-right:before {
    right: -20px;
    background-color: #fbfdfa;
    border-radius: 0 30px 0 0;
    border-bottom: 10px solid #b0cfe4;
  }
`;

const ButtonWrapper = styled.div`
  .button {
    text-align: center;
    transition: 0.3s ease-in-out;
    cursor: pointer;
    background-color: transparent;
    filter: url(#handDrawnNoise);
    display: inline-flex;
    align-items: center;
    user-select: none;
    font-family: "Courier New", monospace;
    font-size: 1.2rem;
    font-weight: bold;
    padding: 1em 1.5em;
    border-width: 0px;
    border-radius: 2rem;
    box-shadow: ${props => props.isDark ? '#ffffff66 4px 4px 0 1px' : '#33333366 4px 4px 0 1px'};
    animation: idle 1s infinite ease-in-out;
    position: relative;
    color: ${props => props.isDark ? '#ffffff' : '#000000'};
    white-space: nowrap;
  }

  .highlight {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    fill: rgba(255, 225, 0, 0.5);
    stroke: rgba(255, 225, 0, 0.5);
    stroke-width: 10;
    stroke-linecap: round;
    pointer-events: none;
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    transition: stroke-dashoffset 0.5s ease-in-out;
  }

  @keyframes idle {
    0% {
      filter: url(#handDrawnNoise);
    }
    50% {
      rotate: 2.5deg;
      filter: url(#handDrawnNoise2);
    }
    100% {
      filter: url(#handDrawnNoise);
    }
  }

  .button-cosm {
    fill: ${props => props.isDark ? '#ffffff66' : '#33333366'};
    transition: 0.3s ease-out;
    scale: 0.5;
    position: absolute;
    translate: calc(-100% + 20px) 1rem;
  }

  .button:hover {
    font-weight: bold;
    border-width: 0px;
    border-radius: 2rem;
    rotate: -2.5deg;
    animation: hover 2.5s infinite ease-in-out;
  }

  .button:hover .highlight {
    stroke-dashoffset: 0;
  }

  .button:active .highlight {
    stroke-dashoffset: 1000;
    animation:
      highlight 5s infinite,
      col 0.5s forwards;
    stroke: #bc4e2666;
  }

  @keyframes col {
    0% {
      stroke: rgba(255, 225, 0, 0.5);
    }
    100% {
      stroke: #1c98eb66;
    }
  }

  @keyframes highlight {
    0% {
      stroke-dashoffset: 0;
    }
    25% {
      stroke-dashoffset: 1000;
    }
    50% {
      stroke-dashoffset: 1000;
    }
    100% {
      stroke-dashoffset: 0;
    }
  }

  @keyframes hover {
    0% {
      rotate: 0deg;
      filter: url(#handDrawnNoise);
      translate: 0 0px;
    }
    25% {
      rotate: -1deg;
      filter: url(#handDrawnNoise2);
      translate: 0 -2px;
    }
    50% {
      rotate: 0deg;
      filter: url(#handDrawnNoise);
      translate: 0 2px;
    }
    75% {
      rotate: -1deg;
      filter: url(#handDrawnNoise2);
      translate: 0 -2px;
    }
    100% {
      rotate: 0deg;
      filter: url(#handDrawnNoise);
      translate: 0 0px;
    }
  }

  .button:hover .button-cosm {
    rotate: -15deg;
    translate: calc(-100% + 18px) 1.4rem;
  }

  .button:active .button-cosm {
    fill: ${props => props.isDark ? '#fffffff1' : '#333333f1'};
    rotate: -135deg;
    translate: calc(-100% + 45px) 1rem;
    animation: none;
  }

  .button:active {
    font-weight: bold;
    border-width: 0px;
    border-radius: 2rem;
    box-shadow: ${props => props.isDark ? 'inset #fffffff1 4px 4px 0 1px' : 'inset #333333f1 4px 4px 0 1px'};
    rotate: -2.5deg;
    animation: active 1s infinite ease-in-out;
  }

  @keyframes active {
    0% {
      filter: url(#handDrawnNoiset);
      translate: 0 -1px;
    }
    25% {
      rotate: -3deg;
    }
    50% {
      filter: url(#handDrawnNoiset2);
      translate: 0 1px;
    }
    66% {
      rotate: 1.5deg;
    }
    100% {
      filter: url(#handDrawnNoiset);
      translate: 0 -1px;
    }
  }
`;

const StyledWrapper = styled.div`
  .switch {
    position: relative;
    display: inline-block;
    width: 60px;
    height: 34px;
  }

  .switch #input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #2196f3;
    -webkit-transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    z-index: 0;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .sun-moon {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: yellow;
    -webkit-transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 0 10px rgba(255, 255, 0, 0.5);
  }

  #input:checked + .slider {
    background-color: #1a1a1a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }

  #input:focus + .slider {
    box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.3);
  }

  #input:checked + .slider .sun-moon {
    -webkit-transform: translateX(26px) rotate(360deg);
    -ms-transform: translateX(26px) rotate(360deg);
    transform: translateX(26px) rotate(360deg);
    background-color: #f0f0f0;
    -webkit-transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
  }

  .moon-dot {
    opacity: 0;
    transition: opacity 0.5s ease 0.2s;
    fill: #888;
  }

  #input:checked + .slider .sun-moon .moon-dot {
    opacity: 1;
  }

  .slider.round {
    border-radius: 34px;
  }

  .slider.round .sun-moon {
    border-radius: 50%;
  }

  #moon-dot-1 {
    left: 10px;
    top: 3px;
    position: absolute;
    width: 6px;
    height: 6px;
    z-index: 4;
  }

  #moon-dot-2 {
    left: 2px;
    top: 10px;
    position: absolute;
    width: 10px;
    height: 10px;
    z-index: 4;
  }

  #moon-dot-3 {
    left: 16px;
    top: 18px;
    position: absolute;
    width: 3px;
    height: 3px;
    z-index: 4;
  }

  #light-ray-1 {
    left: -8px;
    top: -8px;
    position: absolute;
    width: 43px;
    height: 43px;
    z-index: -1;
    fill: white;
    opacity: 10%;
    transition: all 0.5s ease;
  }

  #light-ray-2 {
    left: -50%;
    top: -50%;
    position: absolute;
    width: 55px;
    height: 55px;
    z-index: -1;
    fill: white;
    opacity: 10%;
    transition: all 0.5s ease;
  }

  #light-ray-3 {
    left: -18px;
    top: -18px;
    position: absolute;
    width: 60px;
    height: 60px;
    z-index: -1;
    fill: white;
    opacity: 10%;
    transition: all 0.5s ease;
  }

  .cloud-light {
    position: absolute;
    fill: #eee;
    animation-name: cloud-move;
    animation-duration: 8s;
    animation-iteration-count: infinite;
    animation-timing-function: ease-in-out;
    transition: opacity 0.5s ease;
  }

  .cloud-dark {
    position: absolute;
    fill: #ccc;
    animation-name: cloud-move;
    animation-duration: 8s;
    animation-iteration-count: infinite;
    animation-delay: 1s;
    animation-timing-function: ease-in-out;
    transition: opacity 0.5s ease;
  }

  #cloud-1 {
    left: 30px;
    top: 15px;
    width: 40px;
  }

  #cloud-2 {
    left: 44px;
    top: 10px;
    width: 20px;
  }

  #cloud-3 {
    left: 18px;
    top: 24px;
    width: 30px;
  }

  #cloud-4 {
    left: 36px;
    top: 18px;
    width: 40px;
  }

  #cloud-5 {
    left: 48px;
    top: 14px;
    width: 20px;
  }

  #cloud-6 {
    left: 22px;
    top: 26px;
    width: 30px;
  }

  @keyframes cloud-move {
    0% {
      transform: translateX(0px);
    }

    25% {
      transform: translateX(3px);
    }

    75% {
      transform: translateX(-3px);
    }

    100% {
      transform: translateX(0px);
    }
  }

  .stars {
    transform: translateY(-32px);
    opacity: 0;
    transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }

  .star {
    fill: white;
    position: absolute;
    -webkit-transition: all 0.6s ease;
    transition: all 0.6s ease;
    animation-name: star-twinkle;
    animation-duration: 2s;
    animation-iteration-count: infinite;
    animation-timing-function: ease-in-out;
  }

  #input:checked + .slider .stars {
    -webkit-transform: translateY(0);
    -ms-transform: translateY(0);
    transform: translateY(0);
    opacity: 1;
    transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.1s;
  }

  #star-1 {
    width: 20px;
    top: 2px;
    left: 3px;
    animation-delay: 0.3s;
  }

  #star-2 {
    width: 6px;
    top: 16px;
    left: 3px;
  }

  #star-3 {
    width: 12px;
    top: 20px;
    left: 10px;
    animation-delay: 0.6s;
  }

  #star-4 {
    width: 18px;
    top: 0px;
    left: 18px;
    animation-delay: 1.3s;
  }

  @keyframes star-twinkle {
    0% {
      transform: scale(1);
      opacity: 0.8;
    }

    25% {
      transform: scale(1.3);
      opacity: 1;
    }

    50% {
      transform: scale(1);
      opacity: 0.8;
    }

    75% {
      transform: scale(0.9);
      opacity: 0.6;
    }

    100% {
      transform: scale(1);
      opacity: 0.8;
    }
  }

  @keyframes rotate-center {
    0% {
      -webkit-transform: translateX(0) rotate(0deg);
      transform: translateX(0) rotate(0deg);
    }
    100% {
      -webkit-transform: translateX(26px) rotate(360deg);
      transform: translateX(26px) rotate(360deg);
    }
  }
`;

function App() {
  const [isDark, setIsDark] = useState(false)

  return (
    <>
      <GlobalStyle />
      <HashRouter>
        <AppWrapper isDark={isDark}>
          <PatternWrapper isDark={isDark}>
            <div className="uiverse-midnight-sky">
              <div className="sky-canvas">
                <div className="stars stars-1" />
                <div className="stars stars-2" />
                <div className="stars stars-3" />
                <div className="meteor m1" />
                <div className="meteor m2" />
                <div className="meteor m3" />
                <div className="moon" />
              </div>
            </div>
          </PatternWrapper>

          {isDark && (
            <AstronautWrapper key={Date.now()} isDark={isDark}>
              <div>
                <div data-js="astro" className="astronaut">
                  <div className="head" />
                  <div className="arm arm-left" />
                  <div className="arm arm-right" />
                  <div className="body">
                    <div className="panel" />
                  </div>
                  <div className="leg leg-left" />
                  <div className="leg leg-right" />
                  <div className="schoolbag" />
                </div>
              </div>
            </AstronautWrapper>
          )}

          <Header isDark={isDark}>
            <LogoText>
              <StyledLink to="/">Immutable Ink</StyledLink>
            </LogoText>
            
            <NavLinks>
              <StyledLink to="/send">Отправить послание</StyledLink>
              <StyledLink to="/how-it-works">Как это работает</StyledLink>
              <StyledLink to="/faq">FAQ</StyledLink>
              <StyledLink to="/thanks-to">Благодарности</StyledLink>
            </NavLinks>
            
            <ThemeToggleWrapper>
              <StyledWrapper>
                <label className="switch">
                  <input 
                    id="input" 
                    type="checkbox" 
                    checked={isDark}
                    onChange={() => setIsDark(!isDark)}
                  />
                  <div className="slider round">
                    <div className="sun-moon">
                      <svg id="moon-dot-1" className="moon-dot" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="moon-dot-2" className="moon-dot" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="moon-dot-3" className="moon-dot" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="light-ray-1" className="light-ray" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="light-ray-2" className="light-ray" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="light-ray-3" className="light-ray" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="cloud-1" className="cloud-dark" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="cloud-2" className="cloud-dark" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="cloud-3" className="cloud-dark" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="cloud-4" className="cloud-light" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="cloud-5" className="cloud-light" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                      <svg id="cloud-6" className="cloud-light" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                      </svg>
                    </div>
                    <div className="stars">
                      <svg id="star-1" className="star" viewBox="0 0 20 20">
                        <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                      </svg>
                      <svg id="star-2" className="star" viewBox="0 0 20 20">
                        <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                      </svg>
                      <svg id="star-3" className="star" viewBox="0 0 20 20">
                        <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                      </svg>
                      <svg id="star-4" className="star" viewBox="0 0 20 20">
                        <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                      </svg>
                    </div>
                  </div>
                </label>
              </StyledWrapper>
            </ThemeToggleWrapper>
          </Header>

          <Routes>
            <Route path="/" element={
              <MainContent>
                <Title>Immutable Ink</Title>
                <Subtitle>Вечные слова, неизгладимые мысли</Subtitle>
                
                <ButtonContainer>
                  <Link to="/send">
                    <ButtonWrapper isDark={isDark}>
                      <div>
                        <button className="button">
                          <svg className="button-cosm" xmlnsXlink="http://www.w3.org/1999/xlink" fill="#000000" width={128} height={128} viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg">
                            <path d="M243.07324,157.43945c-1.2334-1.47949-23.18847-27.34619-60.46972-41.05859-1.67579-17.97412-8.25293-34.36328-18.93653-46.87158C149.41309,52.8208,128.78027,44,104,44,54.51074,44,22.10059,88.57715,20.74512,90.4751a3.99987,3.99987,0,0,0,6.50781,4.65234C27.5625,94.6958,58.68359,52,104,52c22.36816,0,40.89648,7.85107,53.584,22.70508,8.915,10.437,14.65625,23.9541,16.65528,38.894A133.54185,133.54185,0,0,0,136,108c-25.10742,0-46.09473,6.48486-60.69434,18.75391-12.65234,10.63379-19.91015,25.39355-19.91015,40.49463a43.61545,43.61545,0,0,0,12.69336,31.21923C76.98438,207.3208,89.40234,212,104,212c23.98047,0,44.37305-9.4668,58.97461-27.37744,12.74512-15.6333,20.05566-37.145,20.05566-59.01953,0-.1128-.001-.22559-.001-.33838,33.62988,13.48486,53.62207,36.96631,53.89746,37.2959a4.00015,4.00015,0,0,0,6.14648-5.1211ZM104,204c-27.89746,0-40.60449-19.05078-40.60449-36.75146C63.39551,142.56592,86.11621,116,136,116a124.37834,124.37834,0,0,1,38.97266,6.32617q.05712,1.63038.05761,3.27686C175.03027,177.07129,139.29785,204,104,204Z" />
                          </svg>
                          <svg className="highlight" viewBox="0 0 144.75738 77.18431" preserveAspectRatio="none">
                            <g transform="translate(-171.52826,-126.11624)">
                              <g fill="none" strokeWidth={17} strokeLinecap="round" strokeMiterlimit={10}>
                                <path d="M180.02826,169.45123c0,0 12.65228,-25.55115 24.2441,-25.66863c6.39271,-0.06479 -5.89143,46.12943 4.90937,50.63857c10.22345,4.2681 24.14292,-52.38336 37.86455,-59.80493c3.31715,-1.79413 -5.35094,45.88889 -0.78872,58.34589c5.19371,14.18125 33.36934,-58.38221 36.43049,-56.91633c4.67078,2.23667 -0.06338,44.42744 5.22574,47.53647c6.04041,3.55065 19.87185,-20.77286 19.87185,-20.77286" />
                              </g>
                            </g>
                          </svg>
                          Оставить послание в блокчейне
                        </button>
                        <svg height={0} width={0}>
                          <filter id="handDrawnNoise">
                            <feTurbulence result="noise" numOctaves={8} baseFrequency="0.1" type="fractalNoise" />
                            <feDisplacementMap yChannelSelector="G" xChannelSelector="R" scale={3} in2="noise" in="SourceGraphic" />
                          </filter>
                          <filter id="handDrawnNoise2">
                            <feTurbulence result="noise" numOctaves={8} baseFrequency="0.1" seed={1010} type="fractalNoise" />
                            <feDisplacementMap yChannelSelector="G" xChannelSelector="R" scale={3} in2="noise" in="SourceGraphic" />
                          </filter>
                          <filter id="handDrawnNoiset">
                            <feTurbulence result="noise" numOctaves={8} baseFrequency="0.1" type="fractalNoise" />
                            <feDisplacementMap yChannelSelector="G" xChannelSelector="R" scale={6} in2="noise" in="SourceGraphic" />
                          </filter>
                          <filter id="handDrawnNoiset2">
                            <feTurbulence result="noise" numOctaves={8} baseFrequency="0.1" seed={1010} type="fractalNoise" />
                            <feDisplacementMap yChannelSelector="G" xChannelSelector="R" scale={6} in2="noise" in="SourceGraphic" />
                          </filter>
                        </svg>
                      </div>
                    </ButtonWrapper>
                  </Link>
                </ButtonContainer>

                <PlaceholderBlock>
                  <Line isDark={isDark} />
                  <Line isDark={isDark} />
                  <Line isDark={isDark} />
                </PlaceholderBlock>
              </MainContent>
            } />
            
            <Route path="/send" element={<SendMessage isDark={isDark} />} />
            <Route path="/how-it-works" element={<HowItWorks isDark={isDark} />} />
            <Route path="/faq" element={<FAQ isDark={isDark} />} />
            <Route path="/thanks-to" element={<ThanksTo isDark={isDark} />} />
          </Routes>
        </AppWrapper>
      </HashRouter>
    </>
  )
}

export default App
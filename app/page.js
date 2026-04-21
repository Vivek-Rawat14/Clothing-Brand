"use client";


import "./scripts/centebanner.js";
import React from 'react';
import NavBar from './components/navbar';
import './style/bannercentertext.css';
import Link from "next/link";



export default function Page() {
  
  return (
    <>
    <NavBar />

    <div className="slider">

 < div className="slide active">
 <picture>
  <source media="(max-width:768px)"  srcSet="https://www.bonkerscorner.com/cdn/shop/files/drift_2.0_main_banner_375x500_crop_center.jpg?v=1773389734"   />
   <img src="https://www.bonkerscorner.com/cdn/shop/files/2800_x_1000_winter_womens.jpg" alt="banner" loading="lazy" /> 
 </picture>
 
    <div className="content">
      <p>COMFORT IS THE NEW LUXURY</p>
      <h1>SKYCLUB COLLECTION</h1>
      <button>SHOP NOW</button>
    </div>
  </div>

  <div className="slide">
 <picture>
  <source media="(max-width:768px)"  srcSet="https://www.bonkerscorner.com/cdn/shop/files/womens_winter_main_mobile_2160x3840_crop_center.jpg?v=1768808734"   />
     <img src="https://www.bonkerscorner.com/cdn/shop/files/skyclub_unisex_banner_website_2.jpg"  alt="banner"/>
 </picture>
    <div className="content">
      <p>Premium fabrics, designed to last</p>
      <h1>EVERYDAY ESSENTIALS</h1>
      <button>EXPLORE</button>
    </div>
  </div>

  <div className="slide">
    <img src="https://www.bonkerscorner.com/cdn/shop/files/mens_winter_main_2800x1000_crop_center.jpg?v=1768807612" />
    <div className="content">
      <p>Essentials Worth Repeating</p>
      <h1>ELEVATED BASICS</h1>
      <button>BUY NOW</button>
    </div>
  </div>

  {/* Arrows */}
  <div className="nav prev">&#10094;</div>
  <div className="nav next">&#10095;</div>

  <div className="dots"></div>
    </div>

    <div className="two_collection">
      <div className="cons_two">
        <div className="first_conta">
          <Link href="">
            <div className="info_con">
              <h2>Shops Mens</h2>
              <button>EXPLORE</button>
            </div>
          </Link>
        </div>




          
        <div className="second_conta">
          <Link href="">
            <div className="info_con">
              <h2>Shops Mens</h2>
              <button>EXPLORE</button>
            </div>
          </Link>
        </div>
      </div>
    </div>
    </>
  )
}
// src/components/SideNav.js

import React, { useState } from 'react';
import './SideNav.css';

const SideNav = ({ isOpen, onClose }) => {
  const [openSubMenu, setOpenSubMenu] = useState(null);

  const toggleSubMenu = (menuName) => {
    setOpenSubMenu(openSubMenu === menuName ? null : menuName);
  };

  return (
    <div className={`sidenav ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>&times;</button>
      <ul className="sidenav-content">
        <li><a href="/">TRANG CHỦ</a></li>
        <li className="menu-item-has-children">
          <span
            className={`arrow ${openSubMenu === 'about' ? 'down' : ''}`}
            onClick={() => toggleSubMenu('about')}
          ></span>
          <a href="#">GIỚI THIỆU</a>
          <ul className={`sub-menu ${openSubMenu === 'about' ? 'open' : ''}`}>
            <li><a href="/gioi-thieu-2/#thu-ngo">Thư Ngỏ</a></li>
            <li><a href="/gioi-thieu-2/#tn-sm">Tầm nhìn – sứ mệnh</a></li>
            <li><a href="/gioi-thieu-2/#row-gia-tri">Giá trị cốt lõi</a></li>
          </ul>
        </li>
        <li className="menu-item-has-children">
          <span
            className={`arrow ${openSubMenu === 'noble-palace' ? 'down' : ''}`}
            onClick={() => toggleSubMenu('noble-palace')}
          ></span>
          <a href="#">DÒNG NOBLE PALACE</a>
          <ul className={`sub-menu ${openSubMenu === 'noble-palace' ? 'open' : ''}`}>
            <li><a target="_blank" href="https://palace.noble.vn/">Noble Palace Tay Ho</a></li>
            <li><a target="_blank" href="https://palacetaythanglong.noble.vn/">Noble Palace Tay Thang Long</a></li>
            <li><a target="_blank" href="https://palacelongbien.noble.vn/">Noble Palace Long Bien</a></li>
          </ul>
        </li>
        <li className="menu-item-has-children">
          <span
            className={`arrow ${openSubMenu === 'noble-crystal' ? 'down' : ''}`}
            onClick={() => toggleSubMenu('noble-crystal')}
          ></span>
          <a href="#">DÒNG NOBLE CRYSTAL</a>
          <ul className={`sub-menu ${openSubMenu === 'noble-crystal' ? 'open' : ''}`}>
            <li><a target="_blank" href="https://crystaltayho.noble.vn/">Noble Crystal Tay Ho <br />Worldhotels Residence</a></li>
            <li><a target="_blank" href="https://crystallongbien.noble.vn/">Noble Crystal Long Bien</a></li>
          </ul>
        </li>
        <li><a href="/category/news/">TIN TỨC</a></li>
        <li><a href="https://noble.vn/lien-he/">LIÊN HỆ</a></li>
      </ul>
    </div>
  );
};

export default SideNav;
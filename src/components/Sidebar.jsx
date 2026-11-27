import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const itemClass =
  "block px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-gray-200";

const sections = [
  {
    items: [
      { name: "Home", to: "/" },
      { name: "Shorts" },
      { name: "Videos" },
      { name: "Live" },
    ],
  },
  {
    title: "Subscriptions",
    items: [
      { name: "Music" },
      { name: "Sports" },
      { name: "Gaming" },
      { name: "Movies" },
    ],
  },
  {
    title: "Explore",
    items: [
      { name: "Movies & TV" },
      { name: "Podcasts" },
      { name: "Playables" },
      { name: "Memberships" },
    ],
  },
  {
    title: "More from YouTube",
    items: [
      { name: "YouTube Premium" },
      { name: "YouTube Music" },
      { name: "YouTube Kids" },
      { name: "YouTube Labs" },
    ],
  },
];

const SidebarSection = ({ title, items }) => (
  <div className={title ? "pt-5" : ""}>
    {title && <h1 className="font-bold px-3 pb-1">{title}</h1>}
    <ul>
      {items.map(({ name, to }) => (
        <li key={name}>
          {to ? (
            <Link to={to} className={itemClass}>
              {name}
            </Link>
          ) : (
            <span className={itemClass}>{name}</span>
          )}
        </li>
      ))}
    </ul>
  </div>
);

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isNavOpen);

  return (
    <div
      className={`sidebar-scroll p-2 w-52 bg-white fixed top-21 bottom-0 left-0 z-40 overflow-y-auto
        transition-transform duration-300 ease-in-out
        ${isMenuOpen ? "translate-x-0 shadow-lg" : "-translate-x-full"}`}
    >
      {sections.map((section, i) => (
        <SidebarSection key={section.title || i} {...section} />
      ))}
    </div>
  )
}

export default Sidebar
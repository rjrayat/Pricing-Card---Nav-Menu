import { CircleX, Tally4 } from "lucide-react";
import { useState } from "react";


const menu = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" }
];

export const Navbar = () => {

    const links = menu.map(route => <li className="mr-8 text-sm mb-1  "><a href={route.path}>{route.name}</a></li>)
    const [open, setOpen] = useState(false)
  return (
    <nav className="flex justify-between items-center mx-8 py-4" onClick={() => setOpen(!open)} >
        <span className="flex gap-2">

        
            {open ? <CircleX className="md:hidden"></CircleX> : <Tally4 className="md:hidden"></Tally4>}
        <ul className={`md:hidden absolute duration-1000 top-20
              
             ${open ?"left-12" : "-left-40"}
             bg-cyan-950 px-2 py-1 text-sm rounded-lg`}>
            {
                links
            }
        </ul>

            
        <h3>Nave</h3>
            

        </span>
        <ul className="md:flex hidden">
            {
                links
            }
        </ul>

        <button className="btn">Sign In</button>
    </nav>
  )
}

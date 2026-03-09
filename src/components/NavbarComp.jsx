import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import imgLogo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function NavbarComp() {
  return (
    <Navbar fluid rounded>
      <NavbarBrand as={Link} to="/">
        <img
          src={imgLogo}
          className="mr-3 h-6 sm:h-9"
          alt="Flowbite React Logo"
        />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Studio Ghibli Explorer
        </span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse>
        <NavbarLink as={Link} to="/" active>
          Home
        </NavbarLink>
        <NavbarLink as={Link} to="/films">
          Movies
        </NavbarLink>
        <NavbarLink as={Link} to="/peoples">
          Character
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}

'use client'
import React from 'react';
import Link from 'next/link';
import { Navbar, NavbarContent, NavbarBrand, NavbarItem, Input, Dropdown, DropdownTrigger, Avatar, DropdownMenu, DropdownItem, Button, NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from '@heroui/react';
import { SearchIcon } from '../icons/SearchIcon';

export const NavbarComponent = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const menuItems = [
        "Profile",
        "Dashboard",
        "Activity",
        "Analytics",
        "System",
        "Deployments",
        "My Settings",
        "Team Settings",
        "Help & Feedback",
        "Log Out",
    ];
    return (
        <Navbar isBordered isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen}>
            <NavbarContent className="sm:hidden" justify="start">
                <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} />
            </NavbarContent>

            <NavbarContent className="sm:hidden pr-3" justify="center">
                <NavbarBrand>
                    <p className="font-bold text-emerald-400 tracking-widest">
                        Shopping-Star
                    </p>
                </NavbarBrand>
            </NavbarContent>

            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                <NavbarBrand>
                    <p className="text-emerald-400 text-2xl hidden sm:block font-black tracking-widest font-montserrat cursor-pointer  transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                        Shopping-Star
                    </p>
                </NavbarBrand>
            </NavbarContent>

            <NavbarContent justify="end">
                <NavbarItem className="hidden lg:flex text-emerald-600 font-semibold">
                    <Link href="#">Login</Link>
                </NavbarItem>
                <NavbarItem>
                    <Button as={Link} color="success" href="#" variant="flat">
                        Carrito
                    </Button>
                </NavbarItem>
            </NavbarContent>

            <NavbarMenu>
                {menuItems.map((item, index) => (
                    <NavbarMenuItem key={`${item}-${index}`}>
                        <Link
                            className="w-full"
                            color={
                                index === 2 ? "warning" : index === menuItems.length - 1 ? "danger" : "foreground"
                            }
                            href="#"

                        >
                            {item}
                        </Link>
                    </NavbarMenuItem>
                ))}
            </NavbarMenu>
        </Navbar>
    )
}

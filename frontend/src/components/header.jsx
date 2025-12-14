import React from "react"
import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import logo from "./img/logo.jpeg"

export default function Header() {
    return (
        <header className="w-full border-b py-3 px-6 flex items-center justify-between bg-white dark:bg-teal-900">
            <div className="flex items-center justify-between flex-row gap-2">
                <logo className="rounded-full bg-black text-white p-2">

                    <img
                        src={logo}
                        alt="logo"
                    />
                </logo>
                <h1 className="text-xl font-bold dark:text-white">Group Neo</h1>
            </div>
            <NavigationMenu>
                <NavigationMenuList className="flex gap-6">

                    <NavigationMenuItem>
                        <NavigationMenuLink href="/" className="dark:text-white">
                            Home
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <NavigationMenuLink href="/works" className="dark:text-white">
                            Works
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <NavigationMenuLink href="/about" className="dark:text-white">
                            About
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <NavigationMenuLink href="#ContactCard" className="dark:text-white">
                            Contact
                        </NavigationMenuLink>
                    </NavigationMenuItem>

                </NavigationMenuList>
            </NavigationMenu>
        </header>
    )
}

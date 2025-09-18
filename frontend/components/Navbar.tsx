"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Settings } from 'lucide-react';
import { useAuth } from "@/context/auth";
import Link from "next/link";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

export default function Navbar() {
  const { user, logout } = useAuth();
  
  return (
    <div className="w-full border-b bg-background">
      <div className="mx-auto max-w-6xl p-4 flex justify-between items-center">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link href="/dashboard" passHref>
                <NavigationMenuLink className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                  Dashboard
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/generated-workout" passHref>
                <NavigationMenuLink className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                  Gerar Treino
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/generated-diet" passHref>
                <NavigationMenuLink className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                  Gerar Dieta
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 rounded-full hover:bg-accent">
              <Settings className="w-6 h-6" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/profile">Perfil</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => logout()}>
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import React from "react";
import Navigation from "./Navigation";
import Search from "./Search";

import { Heart, ShoppingCart, User2 } from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

function Header() {
  return (
    <header className="w-full border-b border-neutral-300 bg-[#fef7f7]">
      <div className="max-w-7xl min-h-20 m-auto flex justify-between items-center">
        <div className="logo w-1/4">
          <Link href="/">
            <Image
              src="/assets/main_logo.webp"
              alt="logo"
              width={150}
              height={100}
            />
          </Link>
        </div>
        <div className="menu w-2/4">
          <Navigation />
        </div>
        <Search />
        <div className="w-1/4 user_icons flex items-center justify-end gap-6">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <User2
                size={20}
                className="text-neutral-700 hover:cursor-pointer"
              />
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>

          <Link href={"/"}>
            <Heart size={20} className="text-neutral-700" />
          </Link>
          <Link href={"/"}>
            <ShoppingCart size={20} className="text-neutral-700" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;

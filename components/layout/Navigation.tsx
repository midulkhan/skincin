import Link from "next/link";
import React from "react";

function Navigation() {
  const Navigation = [
    {
      name: "Shop",
      url: "/shop",
    },
    {
      name: "Best Seller",
      url: "/bestseller",
    },
    {
      name: "Skincare",
      url: "/skincare",
    },
    {
      name: "Makeup",
      url: "/makeup",
    },
    {
      name: "About",
      url: "/about",
    },
  ];

  return (
    <nav>
      <ul className="flex items-center justify-start gap-6">
        {Navigation.map((i, index) => (
          <li key={index}>
            <Link className="text-neutral-700 text-sm font-medium" href={i.url}>
              {i.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;

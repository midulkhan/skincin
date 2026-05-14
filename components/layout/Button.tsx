import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import style from "../home/home.module.css";

interface Props {
  Name: string;
  Url: string;
}

function Button({ Name, Url }: Props) {
  return (
    <Link
      className={` px-6 py-4 text-sm font-semibold text-white hover:bg-white rounded-full flex gap-4 items-center w-fit ${style.bgHotPink} ${style.primaryBtn}`}
      href={Url}
    >
      {Name} <ArrowRight size={16} />
    </Link>
  );
}

export default Button;

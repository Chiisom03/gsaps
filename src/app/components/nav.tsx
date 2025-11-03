"use client";

import { useTransitionRouter } from "next-view-transitions";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Nav = () => {
  const router = useTransitionRouter();
  const pathname = usePathname();

  const slideInOut = () => {
    document.documentElement.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-35%)' },
    ], {
      duration: 1500,
      easing: 'cubic-bezier(0.87, 0, 0.13, 1)',
      fill: 'forwards',
      pseudoElement: '::view-transition-old(root)'
    });

    document.documentElement.animate([
      { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
      { clipPath: 'polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)' },
    ], {
      duration: 1500,
      easing: 'cubic-bezier(0.87, 0, 0.13, 1)',
      fill: 'forwards',
      pseudoElement: '::view-transition-new(root)'
    });
  };

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href === pathname) return;
    router.push(href, { onTransitionReady: slideInOut });
  };

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="fixed top-0 left-0 w-screen p-[1.75em] flex justify-between items-center z-50">
      <div className="logo">
        <div className="link">
          <Link href="/" onClick={(event) => handleClick(event, "/")} className={isActive("/") ? "active" : ""}> Home </Link>
        </div>
      </div>

      <div className="flex gap-[2em]">
        <div className="link">
          <Link href="/projects" onClick={(event) => handleClick(event, "/projects")} className={isActive("/projects") ? "active" : ""}> Projects </Link>
        </div>

        <div className="link">
          <Link href="/info" onClick={(event) => handleClick(event, "/info")} className={isActive("/info") ? "active" : ""}> Info </Link>
        </div>
      </div>
    </nav>);
};

export default Nav;
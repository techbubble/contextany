import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/actions";
import { SITE } from "@/lib/config";

export default async function Navbar() {
  let user = null;
  try {
    user = await currentUser();
  } catch {
    // no DB configured yet
  }
  return (
    <nav className="navbar navbar-expand ca-nav border-bottom">
      <div className="container-fluid px-3">
        <Link className="navbar-brand d-flex align-items-center py-1" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
          <img src="/brand/logo.svg" height={40} alt={SITE.name} className="d-none d-sm-block" />
          {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
          <img src="/brand/logomark.svg" height={36} alt={SITE.name} className="d-sm-none" />
        </Link>
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link" href="/">Library</Link>
          </li>
          {user?.isAdmin && (
            <li className="nav-item">
              <Link className="nav-link" href="/admin">Admin</Link>
            </li>
          )}
        </ul>
        <ul className="navbar-nav align-items-center">
          {user ? (
            <>
              <li className="nav-item me-2 me-md-3">
                <Link href="/app" className="btn btn-primary btn-sm rounded-pill text-nowrap px-3">My Contexts</Link>
              </li>
              <li className="nav-item me-3 text-secondary small d-none d-md-block">
                {user.handle ? <Link href={`/u/${user.handle}`} className="text-secondary">@{user.handle}</Link> : user.email}
              </li>
              <li className="nav-item">
                <form action={logoutAction}>
                  <button className="btn btn-outline-secondary btn-sm text-nowrap" type="submit">Sign out</button>
                </form>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <Link className="btn btn-primary btn-sm text-nowrap" href="/login">Sign in</Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

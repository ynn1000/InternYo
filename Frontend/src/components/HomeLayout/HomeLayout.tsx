import { Outlet } from "react-router-dom"
import { Sidebar } from "../UI/Sidebar/Sidebar"
import add from "../../../assets/Add.svg"
import search from "../../../assets/Search 1.svg"
import "./HomeLayout.css"

export function HomeLayout(){
    return (
        <div className="home-layout">
            <Sidebar />
            <nav className="home-topbar" aria-label="Ações do painel">
                <label className="home-search">
                    <img src={search} alt="" aria-hidden="true" />
                    <input type="search" placeholder="Buscar" aria-label="Buscar candidaturas" />
                </label>
                <button className="home-create-button" type="button">
                    <img src={add} alt="" />
                    Nova candidatura
                </button>
            </nav>
            <main className="home-layout-content">
                <Outlet />
            </main>
        </div>
    )
}
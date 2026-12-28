import { useState } from "react"
import { Outlet } from "react-router-dom"
import { Sidebar } from "../UI/Sidebar/Sidebar"
import add from "../../../assets/Add.svg"
import search from "../../../assets/Search 1.svg"
import "./HomeLayout.css"

export interface HomeLayoutOutletContext {
    isCreateModalOpen: boolean
    closeCreateModal: () => void
}

export function HomeLayout(){
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

    return (
        <div className="home-layout">
            <Sidebar />
            <nav className="home-topbar" aria-label="Ações do painel">
                <label className="home-search">
                    <img src={search} alt="" aria-hidden="true" />
                    <input type="search" placeholder="Buscar" aria-label="Buscar candidaturas" />
                </label>
                <button className="home-create-button" type="button" onClick={() => setIsCreateModalOpen(true)}>
                    <img src={add} alt="" />
                    Nova candidatura
                </button>
            </nav>
            <main className="home-layout-content">
                <Outlet context={{
                    isCreateModalOpen,
                    closeCreateModal: () => setIsCreateModalOpen(false)
                }} />
            </main>
        </div>
    )
}
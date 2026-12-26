import { Link } from "react-router-dom";
import { Card } from "../../components/UI/Card/Card";
import { CreateModal } from "../../components/UI/CreateModal/CreateModal";
import type { candidaturaData } from "../../interfaces/candidaturaData";
import { useEffect, useState } from "react";
import axios from "axios";
import "./home.css"
import { statusMap } from "../../util/statusMap";
import { DetailModal } from "../../components/UI/detailModal/DetailModal";
import { EditModal } from "../../components/UI/EditModal/EditModal";
import { tipoMap } from "../../util/tipoMap";


export function Home(){
    const [isLogged, setIsLogged] = useState(false);
    const [data, setData] = useState<candidaturaData[]>([])
    const [isCreateModalOpen, setIsModalOpen] = useState(false)
    const [isEditModeOpen, setIsEditModeOpen] = useState(false)
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [selectedCandidatura, setSelectedCandidatura] = useState<candidaturaData | null>(null)
    const [toast, setToast] = useState<{message: string, type : "success" | "error"} | null>(null)

    const candidaturaData = async () => {
        const token = localStorage.getItem("token");
        if(!token) return

        try {
            const response = await axios.get("http://localhost:8080/candidaturas", {
                headers: {
                    Authorization: `Bearer ${token}` 
                }
            });
            console.log(response)
            setData(response.data)
        }
        catch(error : any) {
            console.log("erro KKKKKKK")
        }
    }
    
    useEffect(() => {
        const token = localStorage.getItem("token")
        
        if(token && token != "null" && token != "undefined"){
            setIsLogged(true)
            candidaturaData()
        } 
        else {
            setIsLogged(false)
        }

    }, [])

    const showToast = (message: string, type: "success" | "error") => {
        setToast({message, type})
        setTimeout(() => setToast(null), 3000)
    }

    return (
        <div className="container">
            <nav className="nav">
                <h1>InternYo</h1>

                <button onClick={() => { 
                localStorage.removeItem("token"); 
                setIsLogged(false);
                }}>
                Simular logout
                </button>
                {toast && (
                    <div className={`toast ${toast.type}`}>
                        {toast.message}
                    </div>
                )}

                {isLogged && (
                    <div className="nav-buttons">
                        <button className="nav-btn">minhas candidaturas</button>
                        <button className="nav-btn">estatísticas</button>
                    </div>
                )}

                {!isLogged && (
                    <div className="auth-buttons">
                        <button className="auth-btn">
                            <Link to="/auth/login">Login</Link>
                        </button>
                        <button className="auth-btn">
                            <Link to="/auth/register">Registrar</Link>
                        </button>
                    </div>
                )}
            </nav>

            <div className="sidebar-left">
               
                {isLogged && (
                    <>
                    <button className="btn-icon">
                        <img src="../assets/Search 1.svg"/>
                    </button>
                    <button className="btn-icon" onClick={() => {setIsModalOpen(true)}}>
                        <img src="../assets/Add.svg"/>
                    </button>
                    <button className="btn-icon" onClick={() => {setIsEditModeOpen(!isEditModeOpen)}}>
                        <img src="../assets/Edit Square.svg"/>
                    </button>
                    

                    <button className="btn-icon">
                        <img src="../assets/Message 35.svg"/>
                    </button>
                    <button className="btn-icon">
                        <img src="../assets/Palette.svg"/>
                    </button>
                    <button className="btn-icon">
                        <img src="../assets/Setting.svg"/>
                    </button>
                    </>
                )}
                
            </div>

            <div className="sidebar-right">
                {isEditModeOpen && (
                        <button className="btn-icon">
                            <img src="../assets/Delete 2.svg"/>
                        </button>
                    )}
            </div>

            {isLogged && (
                <div>
                    <div className="card-grid">
                        {data
                            .sort((a, b) => new Date(b.dataAplicacao).getTime() - new Date(a.dataAplicacao).getTime())
                            .map(c => 
                            <Card 
                                key={c.id}
                                titulo={c.titulo} 
                                data={c.dataAplicacao.split("T")[0]} 
                                status={statusMap[c.status]}
                                onClick={() => {
                                    setIsDetailModalOpen(true)
                                    setSelectedCandidatura(c)
                                }}

                                onEdit={() => {
                                    setSelectedCandidatura(c)
                                    setIsEditModalOpen(true)
                                }}
                            />
                        )}
                    </div>
                    
                    {isCreateModalOpen && (<CreateModal 
                            onClose={() => setIsModalOpen(false)}
                            onCreate={candidaturaData}
                            showToast={showToast}
                    />)}

                    {isDetailModalOpen && selectedCandidatura &&(    
                            <DetailModal
                                key={selectedCandidatura.id}
                                titulo={selectedCandidatura.titulo}
                                empresa={selectedCandidatura.empresa}
                                data={selectedCandidatura.dataAplicacao.split("T")[0]}
                                tipo={tipoMap[selectedCandidatura.tipo]}
                                area={selectedCandidatura.area}
                                descricao={selectedCandidatura.descricao}
                                status={statusMap[selectedCandidatura.status]}
                                onClose={() => {
                                    setIsDetailModalOpen(false)
                                    setSelectedCandidatura(null)
                                }}
                            />
                    )}

                    {isEditModalOpen && selectedCandidatura && (
                        <EditModal 
                            key={selectedCandidatura.id}
                            candidatura={selectedCandidatura} 
                            onClose={() => setIsEditModalOpen(false)}
                            onEdit={candidaturaData}
                            showToast={showToast}
                        />
                    )}
                </div>
            )}
        </div>
    )
}
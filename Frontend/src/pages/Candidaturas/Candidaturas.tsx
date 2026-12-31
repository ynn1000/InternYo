import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { Card } from "../../components/UI/Card/Card"
import { DetailModal } from "../../components/UI/DetailModal/DetailModal"
import type { candidaturaData } from "../../interfaces/candidaturaData"
import { statusMap } from "../../util/statusMap"
import { tipoMap } from "../../util/tipoMap"
import { EditModal } from "../../components/UI/EditModal/EditModal"
import editIcon from "../../../assets/Edit Square.svg"
import categoryIcon from "../../../assets/Category.svg"
import listIcon from "../../../assets/Menu Cheesesburger.svg"
import "./Candidaturas.css"

async function fetchCandidaturas(): Promise<candidaturaData[]> {
    const token = localStorage.getItem("token")
    if (!token) return []

    const response = await axios.get<candidaturaData[]>(`${import.meta.env.VITE_API_URL}/candidaturas`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return response.data
}

export function Candidaturas(){
    const [data, setData] = useState<candidaturaData[]>([])
    const [activeModal, setActiveModal] = useState<"detail" | "edit" | null>(null)
    const [selectedCandidatura, setSelectedCandidatura] = useState<candidaturaData | null>(null)
    const [toast, setToast] = useState<{message: string, type: "success" | "error"} | null>(null)
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

    const showToast = useCallback((message: string, type: "success" | "error") => {
        setToast({message, type})
        window.setTimeout(() => setToast(null), 3000)
    }, [])

    const loadCandidaturas = useCallback(async () => {
        try {
            setData(await fetchCandidaturas())
        } catch (error: unknown) {
            console.error("Falha ao carregar candidaturas", error)
            showToast("Não foi possível carregar as candidaturas.", "error")
        }
    }, [showToast])

    useEffect(() => {
        let cancelled = false
        const load = async () => {
            try {
                const candidaturas = await fetchCandidaturas()
                if (!cancelled) setData(candidaturas)
            } catch (error: unknown) {
                console.error("Falha ao carregar candidaturas", error)
                if (!cancelled) showToast("Não foi possível carregar as candidaturas.", "error")
            }
        }

        void load()
        return () => {
            cancelled = true
        }
    }, [showToast])

    return(
        <section className="candidaturas-page" aria-label="Candidaturas">
            <div className="action-buttons">
                <button className="action-button action-button--edit" type="button" aria-label="Modo de edição">
                    <img src={editIcon} alt="" />
                </button>

                <div className={`view-switch view-switch--${viewMode}`} role="group" aria-label="Modo de visualização">
                    <span className="view-switch-indicator" aria-hidden="true" />
                    <button
                        className="view-switch-option"
                        type="button"
                        aria-label="Visualização em grade"
                        aria-pressed={viewMode === "grid"}
                        onClick={() => setViewMode("grid")}
                    >
                        <img src={categoryIcon} alt="" />
                    </button>
                    <button
                        className="view-switch-option"
                        type="button"
                        aria-label="Visualização em lista"
                        aria-pressed={viewMode === "list"}
                        onClick={() => setViewMode("list")}
                    >
                        <img src={listIcon} alt="" />
                    </button>
                </div>
            </div>
            <div className={`card-grid card-grid--${viewMode}`}>
                {[...data]
                    .sort((a, b) => new Date(b.dataAplicacao).getTime() - new Date(a.dataAplicacao).getTime())
                    .map(c => (
                        <Card
                            key={c.id}
                            titulo={c.titulo}
                            data={c.dataAplicacao.split("T")[0]}
                            status={statusMap[c.status]}
                            statusKey={c.status}
                            onClick={() => {
                                setSelectedCandidatura(c)
                                setActiveModal("detail")
                            }}
                            onEdit={() => {
                                setSelectedCandidatura(c)
                                setActiveModal("edit")
                            }}
                        />
                    ))}
            </div>

            {activeModal === "detail" && selectedCandidatura && (
                <DetailModal
                    setActiveModal={setActiveModal}
                    titulo={selectedCandidatura.titulo}
                    empresa={selectedCandidatura.empresa}
                    data={selectedCandidatura.dataAplicacao.split("T")[0]}
                    tipo={tipoMap[selectedCandidatura.tipo]}
                    area={selectedCandidatura.area}
                    descricao={selectedCandidatura.descricao}
                    status={statusMap[selectedCandidatura.status]}
                    onClose={() => {
                        setActiveModal(null)
                        setSelectedCandidatura(null)
                    }}
                />
            )}

            {activeModal === "edit" && selectedCandidatura && (
                <EditModal
                    key={selectedCandidatura.id}
                    candidatura={selectedCandidatura}
                    onClose={() => {
                        setActiveModal(null)
                        setSelectedCandidatura(null)
                    }}
                    onEdit={loadCandidaturas}
                    showToast={showToast}
                />
            )}

            {toast && (
                <div className={`toast ${toast.type}`} role="status">
                    {toast.message}
                </div>
            )}
        </section>
    )
}
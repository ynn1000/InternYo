import axios from "axios"
import { useState } from "react"
import styles from "./EditModal.module.css"
import type { candidaturaData } from "../../../interfaces/candidaturaData";
import { ConfirmPopup } from "../ConfirmPopup/ConfirmPopup";
import { statusMap } from "../../../util/statusMap";

interface EditModalProps {
    onClose: () => void;
    onEdit: () => void;
    showToast: (message: string, type: "success" | "error") => void
    candidatura : candidaturaData
}

export function EditModal({onClose, onEdit, showToast, candidatura} : EditModalProps){
    const [titulo, setTitulo] = useState(candidatura.titulo)
    const [empresa, setEmpresa] = useState(candidatura.empresa)
    const [area, setArea] = useState(candidatura.area)
    const [tipo, setTipo] = useState(candidatura.tipo)
    const [status, setStatus] = useState(candidatura.status)
    const [dataAplicacao, setDataAplicacao] = useState(candidatura.dataAplicacao.split("T")[0])
    const [descricao, setDescricao] = useState(candidatura.descricao)
    const [isPopupOpen, setIsPopupOpen] = useState(false)

    const handleSubmit = async (e : React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem("token")

        const updatedCandidatura = {
            titulo,
            empresa,
            area,
            tipo,
            status,
            dataAplicacao: `${dataAplicacao}T00:00:00`,
            descricao
        }

        try{
           const request = await axios.patch(`http://localhost:8080/candidaturas/${candidatura.id}`, updatedCandidatura, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            onEdit()
            onClose()
            showToast("Candidatura editada com sucesso!", "success")
        }
        catch(error : any){
            showToast("Erro ao salvar edição, tente novamente", "error")
        }
        
    }   

    return(
        <div className={styles.editModal}>
            <div className={styles.modalOverlay}>
                <div className={styles.modalContent}>
                    <h2>Editar candidatura</h2>
                    <button className={styles.closebtn} onClick={onClose}>
                        X
                    </button>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formModal}>
                            <label htmlFor="titulo">Titulo </label>
                            <input 
                                type="text" 
                                id="titulo"
                                value={titulo}
                                onChange={(e) => setTitulo(e.target.value)}
                            />
                            
                            <label htmlFor="empresa">Empresa </label>
                            <input
                                id="empresa"
                                type="text" 
                                value={empresa}
                                onChange={(e) => setEmpresa(e.target.value)}
                            />
                            
                            <label htmlFor="area">Area </label>
                            <input 
                                id="area"
                                type="text" 
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                            />

                            <label htmlFor="dropdown-tipo">Tipo </label>
                            <select 
                                id="dropdown-tipo"
                                value={tipo}
                                onChange={(e) => setTipo(e.target.value)}
                            >
                                <option value="">{tipo}</option>
                                <option value="internship">Estágio</option>
                                <option value="junior">Júnior</option>
                                <option value="midlevel">Pleno</option>
                                <option value="senior">Sênior</option>
                                <option value="other">Outro</option>
                            </select>
                            
                            <label htmlFor="dropdown-status">Status </label>
                            <select 
                                id="dropdown-status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="">{statusMap[status]}</option>
                                <option value="interest">Interesse</option>
                                <option value="pending">Pendente</option>
                                <option value="hired">Contratado</option>
                                <option value="rejected">Rejeitado</option>
                                <option value="withdrawn">Desistido</option>
                            </select>

                            <label htmlFor="application-date">Data da candidatura </label>
                            <input 
                                type="date" 
                                id="application-date"
                                value={dataAplicacao}
                                onChange={(e) => setDataAplicacao(e.target.value)}
                            /> 
                        </div>
                        
                        <textarea
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)} 
                            rows={5} 
                            cols={30} 
                            maxLength={500} 
                            placeholder="Detalhes da vaga..."
                        ></textarea>
                        <button className={styles.editModalbtn2} type="button" onClick={() => setIsPopupOpen(true)}>Excluir</button>
                        <button className={styles.editModalbtn} type="submit">Atualizar</button>
                    </form>
        
                    {isPopupOpen && (
                            <ConfirmPopup 
                                candidatura={candidatura}
                                onClose={() => setIsPopupOpen(false)}
                                onCloseParent={onClose}
                                onClick={onEdit}
                                showToast={showToast}
                            />
                    )}
                </div>
            </div>
        </div>
    )
}
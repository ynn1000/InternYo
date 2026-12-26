import axios from "axios";
import { useState } from "react";
import styles from "./CreateModal.module.css"

interface CreateModalProps{
    onClose: () => void;
    onCreate: () => void;
    showToast: (message: string, type: "success" | "error") => void
}

export function CreateModal({onClose, onCreate, showToast}: CreateModalProps){
    const [titulo, setTitulo] = useState("")
    const [empresa, setEmpresa] = useState("")
    const [area, setArea] = useState("")
    const [tipo, setTipo] = useState("")
    const [status, setStatus] = useState("")
    const [data, setData] = useState("")
    const [descricao, setDescricao] = useState("")

    const handleSubmit = async (e : React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem("token")
        const dataFinal = data || new Date().toISOString()

        const candidatura = {
            titulo,
            empresa,
            area,
            tipo,
            status,
            dataAplicacao: dataFinal,
            descricao
        }

        try{
            const request = await axios.post("http://localhost:8080/candidaturas", candidatura, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            onCreate()
            onClose()
            showToast("Candidatura registrada com sucesso!", "success")
        }
        catch(error : any){
            showToast("Erro ao salvar, tente novamente", "error")
        }
        
    }    
    
    return(
        <div className={styles.CreateModal}>
            <div className={styles.modalOverlay}>
                <div className={styles.modalContent}>
                    <h2>Cadastrar nova candidatura</h2>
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
                                <option value="">Selecione</option>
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
                                <option value="">Selecione</option>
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
                                value={data}
                                onChange={(e) => setData(e.target.value)}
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

                        <button className={styles.CreateModalbtn} type="submit">Cadastrar</button>
                    </form>
        
                </div>
            </div>
        </div>
    )
}
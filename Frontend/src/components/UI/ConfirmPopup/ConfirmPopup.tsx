import axios from "axios"
import type { candidaturaData } from "../../../interfaces/candidaturaData"
import styles from "./ConfirmPopup.module.css"

interface ConfirmPopupProps {
    candidatura: candidaturaData
    onClose: () => void;
    onCloseParent: () => void;
    onClick: ()=> void;
    showToast: (message: string, type: "success" | "error") => void
}

export function ConfirmPopup({candidatura, onClick, onClose, onCloseParent, showToast} : ConfirmPopupProps){
    const handleDelete = async () => {
        const token = localStorage.getItem("token")

        try{
            const response = await axios.delete(`http://localhost:8080/candidaturas/${candidatura.id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            onClick()
            onClose()
            showToast("Candidatura apagada com sucesso!", "success")
            onCloseParent()
        }
        catch(error : any){
            showToast("Um erro inesperado aconteceu, tente novamente", "error")
        }
    }
        

    return(
        <div className={styles.overlay}>
            <div className={styles.container}>
                <div className={styles.PopUpText}>
                    <h2>Deletar candidatura?</h2>
                    <p>A candidatura {candidatura.titulo} será deletada permanentemente.</p>
                </div>
                
                <div className={styles.buttons}>
                    <button className={styles.cancelBtn} onClick={onClose}>Cancelar</button>
                    <button className={styles.confirmBtn} onClick={handleDelete}>Deletar</button>
                </div>
            </div>
        </div>
    )
}
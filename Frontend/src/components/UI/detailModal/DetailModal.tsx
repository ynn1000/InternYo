import styles from "./DetailModal.module.css"
import edit from "/../util/assets/Edit 2.svg"

interface DetailModalProps{
    setActiveModal: React.Dispatch<React.SetStateAction<"detail" | "edit" | null>>
    onClose: () => void;
    titulo: string
    empresa: string
    data: string
    tipo: string
    area: string
    descricao: string
    status: string
}

export function DetailModal({setActiveModal, onClose, titulo, empresa, data, tipo, area, descricao, status}: DetailModalProps){
    return(
        <div className={styles.detailModal}>
            <div className={styles.modalOverlay}>
                <div className={styles.modalContent}>
                    <div className={styles.DetailModalHeader}>
                        <h2>Detalhes da candidatura</h2>
                        <button className={styles.editBtn} type="button" onClick={() => setActiveModal("edit")}>
                            <img src={edit} alt="" />
                        </button>
                        <button className={styles.closebtn} onClick={onClose}>
                            X
                        </button>
                    </div>
                    
                    <div className={styles.DetailModalContent}>
                        <div className={styles.textFields}>
                            <label htmlFor="">Titulo</label>
                            <p className={styles.infoField}>{titulo}</p>
                            <label htmlFor="">Empresa</label>
                            <p className={styles.infoField}>{empresa}</p>
                            <label htmlFor="">Área</label>
                            <p className={styles.infoField}>{area}</p>
                        </div>
                        
                        <div className={styles.dropdownFields}>
                            <label htmlFor="">Modalidade</label>
                            <p className={styles.infoField}>{tipo}</p>
                            <label htmlFor="">Status</label>
                            <p className={styles.infoField}>{status}</p>
                            <label htmlFor="">Data</label>
                            <p className={styles.infoField}>{data}</p>
                        </div>      

                        <p className={styles.descricao}>{descricao}</p>     
                    </div>
                    
                </div> 
            </div>
        </div>
    )
}
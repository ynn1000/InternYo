import styles from "./DetailModal.module.css"

interface DetailModalProps{
    onClose: () => void;
    titulo: string
    empresa: string
    data: string
    tipo: string
    area: string
    descricao: string
    status: string
}

export function DetailModal({onClose, titulo, empresa, data, tipo, area, descricao, status}: DetailModalProps){
    return(
        <div className={styles.detailModal}>
            <div className={styles.modalOverlay}>
                <div className={styles.modalContent}>
                    <button className={styles.closebtn} onClick={onClose}>
                        X
                    </button>
                    <h2>{titulo}</h2>
                    <div className={styles.modalInfo}>
                        <p>Empresa: {empresa}</p>
                        <p>Área: {area}</p>
                        <p>Modalidade: {tipo}</p>
                        <p>Status: {status}</p>
                        <p>Aplicado em: {data}</p>
                    </div>
                    <p className={styles.descricao}>{descricao}</p>
                </div> 
            </div>
        </div>
    )
}
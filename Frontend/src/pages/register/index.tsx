import axios from 'axios'
import React, {useState} from 'react'
import { Link } from 'react-router-dom'

export function Register(){
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [erro, setErro] = useState("")

    const handleRegister =  async (e : React.FormEvent) => {
        e.preventDefault()

        try {
            const response = await axios.post("http://localhost:8080/auth/register", {nome, email, senha})
            const { token } = response.data;
            localStorage.setItem("token", token)

            setNome("")
            setEmail("")
            setSenha("")

            window.location.href = "/home"
        } 
        catch(error : any){
            if(error.response.status === 409){
                setEmail("") 
                setErro("Email já em uso")
            }
            if(error.response.status === 400){ 
                setErro("Email e/ou senha inválido(s)")
            }
        } 
        
    }

    return(
        <div>
            <h1>COMECE A ORGANIZAR SEU FUTURO AQUI</h1>
            <form onSubmit={handleRegister}>
                <input 
                    type="text" 
                    placeholder="Nome"
                    value={nome}
                    onChange={(e) => {
                        setNome(e.target.value)
                        setErro("")
                    }}
                />
                <input 
                    type="text" 
                    placeholder="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                        setErro("")
                    }}
                />
                <input 
                    type="password"
                    placeholder="Senha" 
                    value={senha}
                    onChange={(e) => {
                        setSenha(e.target.value)
                        setErro("")
                    }}   
                />

                {erro && <p>{erro}</p>}

                <button type="submit">Registrar</button>
                <p>Já possui uma conta?</p><Link to="/auth/login">Clique aqui!</Link>
            </form>
        </div>
    )
}
import axios from 'axios'
import {useState} from 'react'
import { Link } from 'react-router-dom'

export function Login(){
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    const handleLogin = async (e : React.FormEvent) => {
        e.preventDefault()

        try {
            const response = await axios.post("http://localhost:8080/auth/login", {email, senha})
            const { token } = response.data;
            localStorage.setItem("token", token)

            setEmail("")
            setSenha("")

            window.location.href = "/home"
        }
        catch (erro : any){
            console.log(erro)
        } 

    }

    return(
        <div>
            <h1>BEM VINDO DE VOLTA!</h1>

            <form onSubmit={handleLogin}>
                <input
                    type="text" 
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} 
                />
                <input 
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />
                <a href="">Esqueceu a senha?</a>
                

                <button>
                    Login
                </button>
                <p>não possui uma conta?</p><Link to="/auth/register">Clique aqui!</Link>
            </form>
        </div>
    )
} 
import axios from 'axios'
import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import internyoGrid from '../../../../util/assets/internyogrid.svg'
import './register.css'

export function Register(){
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [erro, setErro] = useState("")

    const handleRegister =  async (e : React.FormEvent) => {
        e.preventDefault()

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {nome, email, senha})
            const { token } = response.data;
            localStorage.setItem("token", token)

            setNome("")
            setEmail("")
            setSenha("")

            window.location.href = "/home"
        } 
        catch(error: unknown){
            console.error(error)
            setEmail("")
            setErro("Email e/ou senha inválido(s)")
        } 
        
    }

    return(
        <main className="register-page">
            <section
                className="register-artwork"
                aria-hidden="true"
                style={{ backgroundImage: `url("${internyoGrid}")` }}
            />

            <section className="register-panel">
                <div className="register-content">
                    <h1>Crie sua conta</h1>
                    <form className="register-form" onSubmit={handleRegister}>
                        <label className="register-sr-only" htmlFor="register-name">Nome</label>
                        <input
                            id="register-name"
                            type="text"
                            placeholder="Nome"
                            autoComplete="name"
                            value={nome}
                            onChange={(e) => {
                                setNome(e.target.value)
                                setErro("")
                            }}
                        />

                        <label className="register-sr-only" htmlFor="register-email">Email</label>
                        <input
                            id="register-email"
                            type="text"
                            placeholder="Email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                                setErro("")
                            }}
                        />

                        <label className="register-sr-only" htmlFor="register-password">Senha</label>
                        <div className="register-password-field">
                            <input
                                id="register-password"
                                type={mostrarSenha ? "text" : "password"}
                                placeholder="Senha"
                                autoComplete="new-password"
                                value={senha}
                                onChange={(e) => {
                                    setSenha(e.target.value)
                                    setErro("")
                                }}
                            />
                            <button
                                className="register-password-toggle"
                                type="button"
                                aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                                aria-pressed={mostrarSenha}
                                onClick={() => setMostrarSenha(!mostrarSenha)}
                            >
                                <svg aria-hidden="true" viewBox="0 0 24 24">
                                    <path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" />
                                    <circle cx="12" cy="12" r="2.7" />
                                </svg>
                            </button>
                        </div>

                        {erro && <p className="register-error" role="alert">{erro}</p>}

                        <button className="register-submit" type="submit">Registrar</button>
                        <p className="register-login-prompt">
                            Já possui uma conta?
                            <Link to="/auth/login">Clique aqui!</Link>
                        </p>
                    </form>
                </div>
            </section>
        </main>
    )
}
import axios from 'axios'
import {useState} from 'react'
import { Link } from 'react-router-dom'
import internLogo from '../../../../util/assets/Intern.svg'
import yoLogo from '../../../../util/assets/yo.svg'
import programmingIllustration from '../../../../util/assets/Programming-pana (1).svg'
import businessIllustration from '../../../../util/assets/Business deal-amico.svg'
import resumeIllustration from '../../../../util/assets/Resume-pana.svg'
import progressIllustration from '../../../../util/assets/In progress-rafiki.svg'
import './login.css'

export function Login(){
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [erroLogin, setErroLogin] = useState("")

    const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErroLogin("")

    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`,{ email, senha })
        const { token } = response.data
        localStorage.setItem("token", token)

        setEmail("")
        setSenha("")

        window.location.href = "/home"
    }
    catch (erro: unknown) {
        setErroLogin(
            axios.isAxiosError(erro) && erro.response?.status === 429
                ? "Muitas tentativas. Aguarde e tente novamente."
                : "Email ou senha inválidos."
        )
    }
}

    return(
        <main className="login-page">
            <section className="login-artwork" aria-label="InternYo">
                <div className="login-brand" aria-label="InternYo">
                    <img src={internLogo} alt="" />
                    <img src={yoLogo} alt="" />
                </div>

                <div className="login-illustrations" aria-hidden="true">
                    <div className="login-illustration-column">
                        <div className="login-illustration login-illustration--blue">
                            <img src={programmingIllustration} alt="" />
                        </div>
                        <div className="login-illustration login-illustration--orange">
                            <img src={resumeIllustration} alt="" />
                        </div>
                    </div>
                    <div className="login-illustration-column login-illustration-column--offset">
                        <div className="login-illustration login-illustration--orange">
                            <img src={businessIllustration} alt="" />
                        </div>
                        <div className="login-illustration login-illustration--blue">
                            <img src={progressIllustration} alt="" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="login-panel">
                <div className="login-content">
                    <h1>Bem-vindo de volta!</h1>

                    <form className="login-form" onSubmit={handleLogin}>
                        <label className="login-sr-only" htmlFor="login-email">Email</label>
                        <input
                            id="login-email"
                            type="text"
                            placeholder="Email"
                            autoComplete="username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label className="login-sr-only" htmlFor="login-password">Senha</label>
                        <div className="login-password-field">
                            <input
                                id="login-password"
                                type={mostrarSenha ? "text" : "password"}
                                placeholder="Senha"
                                autoComplete="current-password"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                            />
                            <button
                                className="login-password-toggle"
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

                        <a className="login-forgot-link" href="">Esqueceu sua senha?</a>

                        <button className="login-submit" type="submit">Login</button>

                        <p className="login-register-prompt">
                            Não possui uma conta?
                            <Link to="/auth/register">Clique aqui!</Link>
                        </p>
                        {erroLogin && <p className="login-error" role="alert">{erroLogin}</p>}
                    </form>
                </div>
            </section>
        </main>
    )
}
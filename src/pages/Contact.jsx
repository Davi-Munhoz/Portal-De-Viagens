import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", destination: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    // simulate send
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: "", email: "", destination: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1000);
  }

  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="welcome-text">
          <h1>Fale Conosco</h1>
          <p>Preencha o formulário abaixo e nossa equipe entrará em contato.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1522098543979-ffc7f79d8f44?w=1200&q=80" alt="Contato" />
      </section>

      <section className="destinations-section">
        <h2>Envie sua solicitação</h2>
        <div className="contact-grid">
          <div className="contact-main-card">
            <div>
              <h3>Envie uma mensagem para o suporte</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <input name="name" value={form.name} onChange={handleChange} required className="form-input" placeholder="Seu nome" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className="form-input" placeholder="seu@email.com" />
                </div>

                <div className="form-row">
                  <select name="destination" value={form.destination} onChange={handleChange} className="form-input">
                    <option value="">Destino de interesse (opcional)</option>
                    <option value="paris">Paris</option>
                    <option value="tokyo">Tóquio</option>
                    <option value="newyork">Nova York</option>
                    <option value="rio">Rio de Janeiro</option>
                    <option value="cairo">Cairo</option>
                  </select>
                </div>

                <div>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={6} className="form-input" placeholder="Digite aqui sua mensagem (ex: roteiros desejados, datas, orçamentos)..." />
                </div>

                <div style={{display:'flex', gap:12, marginTop:12}}>
                  <button type="submit" className={`form-submit primary ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? 'Enviando...' : 'Enviar para o Suporte'}
                  </button>
                  <button type="button" className="form-submit secondary" onClick={() => setForm({ name: '', email: '', destination: '', message: '' })}>
                    Limpar
                  </button>
                </div>

                {sent && <div className="success-message">Mensagem enviada! Nosso suporte irá responder em breve.</div>}
              </form>
            </div>
          </div>

          <div className="contact-side">
            <article className="destination-card">
              <h3>📧 E-mail</h3>
              <p>contato@portalviagens.com</p>
            </article>

            <article className="destination-card">
              <h3>📱 Telefone</h3>
              <p>+55 (11) 99999-9999</p>
            </article>

            <article className="destination-card">
              <h3>🕒 Horário</h3>
              <p>Seg-Sex: 9h às 18h</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
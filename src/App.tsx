import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle, Mail, Send, Code, Users, Trophy, Clock, Star } from 'lucide-react';

function App() {
  const [email, setEmail] = useState('');
  const [inscrito, setInscrito] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInscrito(true);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-[#F5F5DC]">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-black text-white px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Code className="w-full h-full" />
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#F5F5DC] text-black px-4 py-2 rounded-full mb-8">
            <Star className="w-4 h-4" />
            <span className="text-sm font-medium">Matrículas Abertas</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-[#F5F5DC] bg-clip-text text-transparent">
            Domine a Arte da<br />Programação Full Stack
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-[#F5F5DC] max-w-3xl mx-auto">
            De iniciante a desenvolvedor profissional em 6 meses com metodologia comprovada e suporte personalizado
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#cta"
              className="inline-flex items-center px-8 py-4 bg-[#F5F5DC] text-black rounded-full text-lg font-semibold hover:bg-white transition-colors"
            >
              Garantir Minha Vaga
              <ArrowRight className="ml-2" />
            </a>
            <div className="flex items-center gap-2 text-[#F5F5DC]">
              <Users className="w-5 h-5" />
              <span>+1000 alunos formados</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">100+</h3>
              <p className="text-[#F5F5DC]">Horas de Conteúdo</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">15</h3>
              <p className="text-[#F5F5DC]">Projetos Práticos</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">24/7</h3>
              <p className="text-[#F5F5DC]">Suporte Online</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">100%</h3>
              <p className="text-[#F5F5DC]">Garantia de Satisfação</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-black/60 font-medium mb-4">METODOLOGIA COMPROVADA</h4>
            <h2 className="text-4xl font-bold mb-4">Por que escolher nosso curso?</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Nossa metodologia única combina teoria e prática, preparando você para os desafios reais do mercado
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#F5F5DC] hover:scale-105 transition-transform">
              <BookOpen className="w-12 h-12 mb-6 text-black" />
              <h3 className="text-2xl font-bold mb-4">Conteúdo Atualizado</h3>
              <p className="text-black/70">Stack moderna com as tecnologias mais requisitadas do mercado: React, Node.js, TypeScript e muito mais</p>
            </div>
            <div className="p-8 rounded-2xl bg-[#F5F5DC] hover:scale-105 transition-transform">
              <Trophy className="w-12 h-12 mb-6 text-black" />
              <h3 className="text-2xl font-bold mb-4">Projetos Reais</h3>
              <p className="text-black/70">Desenvolva um portfólio impressionante com projetos práticos que simulam o dia a dia das empresas</p>
            </div>
            <div className="p-8 rounded-2xl bg-[#F5F5DC] hover:scale-105 transition-transform">
              <Users className="w-12 h-12 mb-6 text-black" />
              <h3 className="text-2xl font-bold mb-4">Comunidade Ativa</h3>
              <p className="text-black/70">Conecte-se com outros desenvolvedores, participe de mentorias semanais e eventos exclusivos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 bg-[#F5F5DC]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-black/60 font-medium mb-4">JORNADA DO ALUNO</h4>
            <h2 className="text-4xl font-bold mb-4">Como funciona o curso?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Fundamentos</h3>
                  <p className="text-black/70">Aprenda os conceitos básicos de programação e desenvolvimento web</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Front-end</h3>
                  <p className="text-black/70">Domine HTML, CSS, JavaScript e os frameworks modernos</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Back-end</h3>
                  <p className="text-black/70">Construa APIs robustas e aprenda sobre banco de dados</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Projeto Final</h3>
                  <p className="text-black/70">Desenvolva um projeto completo do zero ao deploy</p>
                </div>
              </div>
            </div>
            <div className="bg-black rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">O que você vai aprender:</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>HTML5, CSS3 e JavaScript moderno</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>React.js e Next.js</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>Node.js e Express</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>TypeScript e Padrões de Projeto</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>MongoDB e PostgreSQL</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>Docker e Deploy</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F5F5DC]" />
                  <span>Testes e CI/CD</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 px-4 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Code className="w-full h-full" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#F5F5DC] text-black px-4 py-2 rounded-full mb-8">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Oferta por tempo limitado</span>
          </div>
          <h2 className="text-4xl font-bold mb-6">Comece Sua Jornada Hoje</h2>
          <p className="text-xl mb-8 text-[#F5F5DC]">
            Invista no seu futuro com o melhor curso de programação do mercado
          </p>
          <div className="bg-[#F5F5DC] p-8 rounded-2xl text-black mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-4xl font-bold">12x</span>
              <div className="text-left">
                <span className="block text-4xl font-bold">R$ 97,00</span>
                <span className="text-black/60">ou R$ 997,00 à vista</span>
              </div>
            </div>
            <ul className="text-left mb-8 space-y-3">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Acesso vitalício ao conteúdo</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Certificado de conclusão</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Suporte individual</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Garantia de 30 dias</span>
              </li>
            </ul>
            <button className="w-full bg-black text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-colors">
              Garantir Minha Vaga
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 bg-[#F5F5DC]">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h4 className="text-black/60 font-medium mb-4">FIQUE POR DENTRO</h4>
            <h2 className="text-4xl font-bold mb-4">Receba Novidades</h2>
            <p className="text-black/70">
              Cadastre-se para receber conteúdos exclusivos e novidades sobre o curso
            </p>
          </div>
          {inscrito ? (
            <p className="bg-white text-black px-6 py-4 rounded-full font-semibold" role="status">
              Inscrição recebida! Fique de olho no seu e-mail.
            </p>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail"
                className="w-full px-6 py-4 rounded-full border-2 border-black focus:outline-none focus:border-gray-800"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
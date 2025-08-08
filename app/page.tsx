"use client"

import { useState, useEffect } from "react"
import { Phone, Mail, MapPin, Lightbulb, Zap, Settings, Users, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  const [isLightOn, setIsLightOn] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLightOn(prev => !prev)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const services = [
    {
      id: 1,
      title: "Iluminação Pública",
      description: "Instalação e manutenção de sistemas de iluminação pública LED e convencional",
      icon: <Lightbulb className="h-8 w-8" />,
      href: "/servicos/iluminacao"
    },
    {
      id: 2,
      title: "Fornecimento de Postes",
      description: "Postes de concreto, metálicos e decorativos para diversos tipos de projetos",
      icon: <Zap className="h-8 w-8" />,
      href: "/servicos/postes"
    },
    {
      id: 3,
      title: "Manutenção Elétrica",
      description: "Serviços especializados em manutenção preventiva e corretiva de redes elétricas",
      icon: <Settings className="h-8 w-8" />,
      href: "/servicos/manutencao"
    },
    {
      id: 4,
      title: "Consultoria Técnica",
      description: "Projetos elétricos e consultoria especializada para órgãos públicos",
      icon: <Users className="h-8 w-8" />,
      href: "/servicos/consultoria"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header com Lâmpada Animada */}
      <header className="relative bg-white shadow-lg overflow-hidden">
        {/* Lâmpada Pendurada - Novo Design */}
        <div className="absolute top-0 left-20 z-10 cursor-pointer group" onClick={() => setIsLightOn(!isLightOn)}>
          <div className="relative">
            {/* Cordinha */}
            <div className="w-0.5 h-16 bg-gray-800 mx-auto animate-swing origin-top group-hover:animate-pulse"></div>
            {/* Lâmpada - Novo Design Estilizado */}
            <div className={`relative transition-all duration-500 animate-swing origin-top group-hover:scale-110 ${isLightOn ? 'drop-shadow-[0_0_25px_rgba(255,255,0,0.9)]' : ''}`}>
              {/* Base da lâmpada */}
              <div className="w-6 h-4 bg-gray-700 rounded-t-md mx-auto mb-1"></div>
              {/* Rosca */}
              <div className="w-8 h-2 bg-gray-600 mx-auto mb-1"></div>
              <div className="w-8 h-1 bg-gray-500 mx-auto mb-1"></div>
              {/* Bulbo principal */}
              <div className={`w-14 h-18 rounded-full transition-all duration-300 group-hover:shadow-[0_0_50px_rgba(255,255,0,0.9)] ${isLightOn ? 'bg-gradient-to-b from-yellow-100 via-yellow-200 to-yellow-300 shadow-[0_0_35px_rgba(255,255,0,0.7)]' : 'bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400'} mx-auto relative`}>
                {/* Filamento interno */}
                <div className={`absolute inset-2 rounded-full transition-all duration-300 ${isLightOn ? 'bg-gradient-to-b from-yellow-200/60 to-yellow-400/80' : 'bg-gray-400/40'}`}>
                  {/* Linhas do filamento */}
                  <div className={`absolute top-2 left-1/2 transform -translate-x-1/2 w-6 h-0.5 rounded transition-all duration-300 ${isLightOn ? 'bg-yellow-600/80' : 'bg-gray-600/60'}`}></div>
                  <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 w-4 h-0.5 rounded transition-all duration-300 ${isLightOn ? 'bg-yellow-600/80' : 'bg-gray-600/60'}`}></div>
                  <div className={`absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-0.5 rounded transition-all duration-300 ${isLightOn ? 'bg-yellow-600/80' : 'bg-gray-600/60'}`}></div>
                </div>
                {/* Brilho externo quando acesa */}
                {isLightOn && (
                  <div className="absolute -inset-2 rounded-full bg-yellow-200/20 animate-pulse"></div>
                )}
              </div>
              {/* Luz direcionada para a logo */}
              <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-radial from-yellow-200/30 via-yellow-100/20 to-transparent rounded-full transition-all duration-500 group-hover:scale-125 group-hover:opacity-80 ${isLightOn ? 'opacity-60' : 'opacity-0'}`}></div>
            </div>
          </div>
        </div>

        {/* Navegação */}
        <nav className="container mx-auto px-4 py-6 pt-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-yellow-600" />
            </div>

            <div className="flex items-center space-x-8">
              <img 
                src="/images/somar-logo.png" 
                alt="Somar Engenharia" 
                className="h-24 w-auto mr-8"
              />
              <div className="hidden md:flex space-x-8">
                <Link href="#inicio" className="text-yellow-600 hover:text-yellow-800 transition-colors font-medium">
                  Início
                </Link>
                <Link href="#sobre" className="text-yellow-600 hover:text-yellow-800 transition-colors font-medium">
                  Sobre
                </Link>
                <Link href="#servicos" className="text-yellow-600 hover:text-yellow-800 transition-colors font-medium">
                  Serviços
                </Link>
                <Link href="#contatos" className="text-yellow-600 hover:text-yellow-800 transition-colors font-medium">
                  Contatos
                </Link>
              </div>
            </div>
            
            <Button variant="secondary" className="bg-yellow-500 text-white hover:bg-yellow-600">
              Orçamento Grátis
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <div id="inicio" className="container mx-auto px-4 py-16 text-center bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl mt-8">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Iluminando o <span className="text-yellow-200">Futuro</span> das Cidades
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Especialistas em serviços elétricos públicos, iluminação LED e fornecimento de postes. 
            Transformamos espaços urbanos com tecnologia e qualidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-yellow-600 hover:bg-yellow-50 text-lg px-8">
              Nossos Serviços
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-yellow-600 text-lg px-8">
              Entre em Contato
            </Button>
          </div>
        </div>
      </header>

      {/* Seção de Serviços */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nossos Serviços
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Oferecemos soluções completas em engenharia elétrica para o setor público
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-yellow-400">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-yellow-100 rounded-full text-yellow-600 group-hover:bg-yellow-400 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-800">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {service.description}
                  </CardDescription>
                  <Link href={service.href}>
                    <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                      Saiba Mais
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Sobre */}
      <section id="sobre" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Sobre a Somar Engenharia
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Com anos de experiência no mercado, a Somar Engenharia é referência em 
                serviços elétricos públicos. Nossa missão é proporcionar soluções inovadoras 
                e sustentáveis para a iluminação urbana.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">Mais de 500 projetos executados</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">Equipe técnica especializada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">Tecnologia LED de última geração</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">Atendimento 24/7 para emergências</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-4">Nossa Missão</h4>
                <p className="text-lg">
                  Transformar espaços urbanos através de soluções inteligentes em iluminação pública, 
                  contribuindo para cidades mais seguras, sustentáveis e modernas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Contatos */}
      <section id="contatos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Entre em Contato
            </h3>
            <p className="text-xl text-gray-600">
              Estamos prontos para atender seu projeto
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <div className="mx-auto mb-4 p-3 bg-yellow-100 rounded-full text-yellow-600 w-fit">
                <Phone className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Telefone</h4>
              <p className="text-gray-600">(11) 9999-9999</p>
              <p className="text-gray-600">(11) 3333-3333</p>
            </Card>

            <Card className="text-center p-6">
              <div className="mx-auto mb-4 p-3 bg-yellow-100 rounded-full text-yellow-600 w-fit">
                <Mail className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">E-mail</h4>
              <p className="text-gray-600">contato@somarengenharia.com.br</p>
              <p className="text-gray-600">orcamento@somarengenharia.com.br</p>
            </Card>

            <Card className="text-center p-6">
              <div className="mx-auto mb-4 p-3 bg-yellow-100 rounded-full text-yellow-600 w-fit">
                <MapPin className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Localização</h4>
              <p className="text-gray-600">São Paulo - SP</p>
              <p className="text-gray-600">Atendemos todo o Brasil</p>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white text-lg px-8">
              Solicitar Orçamento
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="h-6 w-6 text-yellow-400" />
                <h5 className="text-xl font-bold">Somar Engenharia</h5>
              </div>
              <p className="text-gray-400">
                Especialistas em iluminação pública e serviços elétricos. 
                Transformando cidades com tecnologia e qualidade.
              </p>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Serviços</h6>
              <ul className="space-y-2 text-gray-400">
                <li>Iluminação Pública LED</li>
                <li>Fornecimento de Postes</li>
                <li>Manutenção Elétrica</li>
                <li>Consultoria Técnica</li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Contato</h6>
              <div className="space-y-2 text-gray-400">
                <p>📞 (11) 9999-9999</p>
                <p>✉️ contato@somarengenharia.com.br</p>
                <p>📍 São Paulo - SP</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Somar Engenharia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

"use client"

import { ArrowLeft, Lightbulb, CheckCircle, Star } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function IluminacaoPage() {
  const benefits = [
    "Economia de até 70% no consumo de energia",
    "Vida útil de 50.000 horas",
    "Manutenção reduzida",
    "Luz branca e uniforme",
    "Resistente às intempéries",
    "Tecnologia sustentável"
  ]

  const projects = [
    {
      title: "Avenida Principal - Centro",
      description: "Modernização completa com LED",
      result: "60% economia energética"
    },
    {
      title: "Praça da Cidade",
      description: "Iluminação decorativa e funcional",
      result: "100% satisfação dos moradores"
    },
    {
      title: "Complexo Esportivo",
      description: "Iluminação para atividades noturnas",
      result: "Aumento de 40% no uso"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-yellow-400 to-yellow-500 py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-white hover:text-yellow-200 mb-4">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Voltar ao Início
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Iluminação Pública LED</h1>
          <p className="text-xl text-white/90">Tecnologia avançada para cidades modernas</p>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="py-16">
        <div className="container mx-auto px-4">
          {/* Seção de Benefícios */}
          <section className="mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  Por que escolher LED?
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  A tecnologia LED representa o futuro da iluminação pública, oferecendo 
                  eficiência energética, durabilidade e qualidade de luz superior.
                </p>
                <div className="grid gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl p-8">
                <div className="text-center">
                  <Lightbulb className="h-24 w-24 text-yellow-600 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Economia Garantida
                  </h3>
                  <p className="text-lg text-gray-700">
                    Reduza os custos de energia em até 70% com nossa tecnologia LED
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Projetos Realizados */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Projetos Realizados
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center mb-2">
                      <Star className="h-5 w-5 text-yellow-500 mr-1" />
                      <Star className="h-5 w-5 text-yellow-500 mr-1" />
                      <Star className="h-5 w-5 text-yellow-500 mr-1" />
                      <Star className="h-5 w-5 text-yellow-500 mr-1" />
                      <Star className="h-5 w-5 text-yellow-500" />
                    </div>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {project.description}
                    </CardDescription>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {project.result}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Pronto para modernizar sua iluminação?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Entre em contato conosco e receba um orçamento personalizado
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-yellow-600 hover:bg-yellow-50">
                Solicitar Orçamento
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-yellow-600">
                Falar com Especialista
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

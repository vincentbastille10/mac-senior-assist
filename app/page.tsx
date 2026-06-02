
'use client'

import { useState } from 'react'
import { Shield, Zap, BarChart3, Users, Star, CheckCircle, ChevronDown, Menu, X, ArrowRight, HelpCircle, Search, Video, Smartphone, Clock, Heart, UserCheck } from 'lucide-react'

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const faqs = [
    {
      question: "Comment fonctionne Mac Senior Assist ?",
      answer: "Notre application s'installe en un clic et vous guide pas à pas à travers des instructions simples et visuelles. Pas besoin de connaissances techniques - nous expliquons tout en termes clairs."
    },
    {
      question: "Puis-je utiliser Mac Senior Assist sur Windows ?",
      answer: "Absolument ! Notre solution fonctionne aussi bien sur Mac que sur Windows. Nous adaptons automatiquement les instructions à votre système d'exploitation."
    },
    {
      question: "Que faire si je ne comprends pas une étape ?",
      answer: "Vous pouvez à tout moment demander une explication supplémentaire ou contacter notre équipe d'assistance par chat ou téléphone. Nous sommes là pour vous aider."
    },
    {
      question: "Est-ce que mes données sont sécurisées ?",
      answer: "La sécurité est notre priorité absolue. Nous ne stockons aucune donnée personnelle et toutes les connexions sont chiffrées. Votre vie privée est entièrement protégée."
    },
    {
      question: "Puis-je essayer avant de payer ?",
      answer: "Bien sûr ! Nous offrons 14 jours d'essai gratuit sans engagement. Vous pouvez tester toutes les fonctionnalités sans risque avant de choisir un abonnement."
    },
    {
      question: "Comment annuler mon abonnement ?",
      answer: "Vous pouvez annuler votre abonnement à tout moment depuis votre espace personnel. Aucune pénalité, aucune question posée - c'est aussi simple que ça."
    }
  ]

  const testimonials = [
    {
      name: "Marie L.",
      title: "Retraitée, Lyon",
      quote: "Enfin une solution qui comprend mes difficultés ! Grâce à Mac Senior Assist, j'ai pu configurer ma boîte mail toute seule. C'est un vrai soulagement.",
      avatar: "ML"
    },
    {
      name: "Jean P.",
      title: "Retraité, Bordeaux",
      quote: "Je n'osais plus toucher à mon ordinateur de peur de tout casser. Maintenant, je peux faire mes opérations bancaires en ligne en toute confiance.",
      avatar: "JP"
    },
    {
      name: "Claire D.",
      title: "Aidante familiale",
      quote: "C'est devenu mon outil indispensable pour aider mes parents. Plus besoin de me déplacer à chaque petit problème - ils sont autonomes maintenant.",
      avatar: "CD"
    }
  ]

  const stats = [
    { value: "1 200+", label: "Utilisateurs satisfaits" },
    { value: "4,9★", label: "Note moyenne" },
    { value: "97%", label: "Taux de résolution" },
    { value: "2 min", label: "Temps moyen d'assistance" }
  ]

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold">
                Mac <span className="gradient-text">Senior</span> Assist
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-primary transition-colors">Fonctionnalités</a>
              <a href="#pricing" className="text-gray-600 hover:text-primary transition-colors">Tarifs</a>
              <a href="#faq" className="text-gray-600 hover:text-primary transition-colors">FAQ</a>
              <a href="#contact" className="text-gray-600 hover:text-primary transition-colors">Contact</a>
              <button className="px-6 py-2 rounded-xl bg-primary text-white font-semibold hover:bg-accent transition-colors">
                Essayer gratuitement
              </button>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#features" className="block px-3 py-2 text-gray-600 hover:text-primary">Fonctionnalités</a>
              <a href="#pricing" className="block px-3 py-2 text-gray-600 hover:text-primary">Tarifs</a>
              <a href="#faq" className="block px-3 py-2 text-gray-600 hover:text-primary">FAQ</a>
              <a href="#contact" className="block px-3 py-2 text-gray-600 hover:text-primary">Contact</a>
              <button className="w-full text-left px-3 py-2 rounded-xl bg-primary text-white font-semibold mt-2">
                Essayer gratuitement
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block bg-green-100 text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              Nouveau · Disponible maintenant
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
              L'aide <span className="gradient-text">instantanée</span><br />
              pour votre Mac ou Windows
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Une solution simple et rassurante pour utiliser votre ordinateur sans stress, sans jargon technique et sans attendre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base transition-all duration-300 hover:scale-105 active:scale-95">
                Essayer gratuitement
              </button>
              <button className="px-8 py-4 rounded-xl font-semibold text-base border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300">
                Découvrir les fonctionnalités
              </button>
            </div>
            <div className="flex justify-center items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2 text-primary" />
                1 200+ clients satisfaits
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-2 text-primary" />
                4.9★ sur 5
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center">
                <Heart className="w-4 h-4 mr-2 text-primary" />
                97% de satisfaction
              </div>
            </div>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&q=80&auto=format&fit=crop"
              alt="Senior utilisant un ordinateur avec assistance visuelle"
              className="w-full aspect-video rounded-2xl shadow-2xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 md:px-6 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Le défi que vous connaissez</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Les petites difficultés informatiques peuvent devenir de vraies sources de stress et d'isolement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl shadow-xl p-8 bg-white">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-6">
                <HelpCircle className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-4">Stress et confusion</h3>
              <p className="text-muted-foreground">
                Les messages d'erreur incompréhensibles et les interfaces complexes créent de l'anxiété et de la frustration.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold mb-4">Attente et dépendance</h3>
              <p className="text-muted-foreground">
                Prendre rendez-vous, attendre l'aide d'un proche ou d'un technicien peut prendre des jours, voire des semaines.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white">
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-4">Solitude et surcharge</h3>
              <p className="text-muted-foreground">
                Se sentir dépassé par la technologie et ne pas oser demander de l'aide par peur de déranger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Découvrez Mac Senior Assist</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              La seule solution conçue spécifiquement pour les seniors, avec des explications claires et une assistance immédiate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl shadow-xl p-8 bg-white">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Sans jargon technique</h3>
              <p className="text-muted-foreground">
                Nous expliquons tout en termes simples, avec des mots que vous comprenez déjà. Plus de "cache DNS" ou "protocole TCP/IP".
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Assistance immédiate</h3>
              <p className="text-muted-foreground">
                Plus besoin d'attendre un rendez-vous ou l'aide d'un proche. Obtenez de l'aide en quelques secondes, 24h/24 et 7j/7.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <UserCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Conçu pour les seniors</h3>
              <p className="text-muted-foreground">
                Interface simple, texte lisible, instructions pas à pas avec des visuels clairs. Tout est pensé pour votre confort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 md:px-6 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comment ça marche</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Trois étapes simples pour retrouver votre autonomie numérique.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-8xl font-black text-primary/10 mb-4">1</div>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Décrivez votre besoin</h3>
              <p className="text-muted-foreground">
                Utilisez notre moteur de recherche simple ou sélectionnez une tâche courante dans notre liste.
              </p>
            </div>
            <div className="text-center">
              <div className="text-8xl font-black text-primary/10 mb-4">2</div>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Video className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Suivez les instructions</h3>
              <p className="text-muted-foreground">
                Des explications claires avec des captures d'écran et des vidéos pour vous guider pas à pas.
              </p>
            </div>
            <div className="text-center">
              <div className="text-8xl font-black text-primary/10 mb-4">3</div>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Smartphone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Résolvez le problème</h3>
              <p className="text-muted-foreground">
                Terminez votre tâche en toute confiance, avec la possibilité de demander de l'aide supplémentaire si besoin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 md:px-6" id="features">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Fonctionnalités clés</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tout ce dont vous avez besoin pour utiliser votre ordinateur en toute sérénité.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="rounded-2xl shadow-xl p-8 bg-white hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Assistance pas à pas</h3>
              <p className="text-muted-foreground">
                Des guides détaillés avec captures d'écran et vidéos pour chaque étape. Vous voyez exactement ce que vous devez faire.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Recherche intelligente</h3>
              <p className="text-muted-foreground">
                Tapez simplement ce que vous voulez faire ("envoyer une photo", "fermer un onglet") et nous vous guidons.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Sécurité totale</h3>
              <p className="text-muted-foreground">
                Nous ne stockons aucune donnée personnelle et toutes nos connexions sont sécurisées. Votre vie privée est protégée.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Tutoriels vidéo</h3>
              <p className="text-muted-foreground">
                Des vidéos courtes et claires pour les tâches les plus courantes. Vous pouvez les regarder et les revoir à votre rythme.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Support humain</h3>
              <p className="text-muted-foreground">
                Si vous bloquez, notre équipe est disponible par chat ou téléphone pour vous aider personnellement.
              </p>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Multi-plateforme</h3>
              <p className="text-muted-foreground">
                Fonctionne sur Mac et Windows, et s'adapte automatiquement à votre système d'exploitation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 md:px-6 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ils nous font confiance</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des centaines de seniors et leurs familles utilisent déjà Mac Senior Assist au quotidien.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="rounded-2xl shadow-xl p-8 bg-white">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">"{testimonial.quote}"</p>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 md:px-6" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tarifs simples et transparents</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choisissez l'option qui vous convient le mieux. Essayez gratuitement pendant 14 jours sans engagement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="rounded-2xl shadow-xl p-8 bg-white flex flex-col">
              <h3 className="text-xl font-bold mb-4">One-shot</h3>
              <div className="text-4xl font-bold mb-2">49€</div>
              <p className="text-muted-foreground mb-6">Accès illimité pendant 30 jours</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Assistance illimitée
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Guides pas à pas
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Tutoriels vidéo
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Support par chat
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Accès multi-plateforme
                </li>
              </ul>
              <button className="w-full px-8 py-4 rounded-xl font-semibold text-base border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300">
                Choisir cette option
              </button>
            </div>
            <div className="rounded-2xl shadow-2xl p-8 bg-white ring-2 ring-primary scale-105 relative flex flex-col">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                  Recommandé
                </span>
              </div>
              <h3 className="text-xl font-bold mb-4">Abonnement mensuel</h3>
              <div className="text-4xl font-bold mb-2">29€<span className="text-lg font-normal text-muted-foreground">/mois</span></div>
              <p className="text-muted-foreground mb-6">Facturé mensuellement</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Assistance illimitée
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Guides pas à pas
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Tutoriels vidéo
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Support par chat et téléphone
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Accès multi-plateforme
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Mises à jour régulières
                </li>
              </ul>
              <button className="w-full px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base transition-all duration-300 hover:scale-105 active:scale-95">
                Commencer l'essai gratuit
              </button>
            </div>
            <div className="rounded-2xl shadow-xl p-8 bg-white flex flex-col">
              <h3 className="text-xl font-bold mb-4">Abonnement annuel</h3>
              <div className="text-4xl font-bold mb-2">249€<span className="text-lg font-normal text-muted-foreground">/an</span></div>
              <p className="text-muted-foreground mb-6">Économisez 30%</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Assistance illimitée
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Guides pas à pas
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Tutoriels vidéo
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Support prioritaire
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Accès multi-plateforme
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  Mises à jour régulières
                </li>
              </ul>
              <button className="w-full px-8 py-4 rounded-xl font-semibold text-base border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300">
                Choisir cette option
              </button>
            </div>
          </div>
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              <strong>14 jours d'essai gratuit</strong> · Aucune carte bancaire requise · Annulation à tout moment
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 md:px-6 bg-green-50" id="faq">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Questions fréquentes</h2>
            <p className="text-xl text-muted-foreground">
              Vous avez des questions ? Nous avons les réponses.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-2xl shadow-xl bg-white">
                <button
                  className="w-full px-6 py-6 text-left flex justify-between items-center"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === index ? 'transform rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-muted-foreground">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Retrouvez votre autonomie numérique dès aujourd'hui
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Essayez Mac Senior Assist gratuitement pendant 14 jours et découvrez comment nous pouvons vous aider.
          </p>
          <button className="px-8 py-4 rounded-xl bg-white text-primary font-semibold text-base transition-all duration-300 hover:scale-105 active:scale-95">
            Commencer mon essai gratuit
          </button>
          <div className="mt-8">
            <p className="text-sm opacity-75">
              Aucune carte bancaire requise · Annulation à tout moment
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 md:px-6 border-t border-gray-200" id="contact">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Mac <span className="gradient-text">Senior</span> Assist
              </h3>
              <p className="text-muted-foreground mb-4">
                L'assistance informatique simple et rassurante pour les seniors.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#features" className="hover:text-primary">Fonctionnalités</a></li>
                <li><a href="#pricing" className="hover:text-primary">Tarifs</a></li>
                <li><a href="#" className="hover:text-primary">Témoignages</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">À propos</a></li>
                <li><a href="#" className="hover:text-primary">Contact</a></li>
                <li><a href="#" className="hover:text-primary">Carrières</a></li>
                <li><a href="#" className="hover:text-primary">Presse</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Confidentialité</a></li>
                <li><a href="#" className="hover:text-primary">CGU</a></li>
                <li><a href="#" className="hover:text-primary">Mentions légales</a></li>
                <li><a href="#" className="hover:text-primary">Accessibilité</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-muted-foreground">
            <p>© {new Date().getFullYear()} Mac Senior Assist. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

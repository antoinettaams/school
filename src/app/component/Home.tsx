'use client';
import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import { motion, useInView, useAnimation } from 'framer-motion';

export default function Home() {
  const [stats, setStats] = useState({
    projects: 0,
    institutions: 0,
    timeSaved: 0
  });

  const testimonialsRef = useRef(null);
  const isTestimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.5 });
  const testimonialsControls = useAnimation();

  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true });
  const statsControls = useAnimation();

  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000;
      const startValues = { projects: 0, institutions: 0, timeSaved: 0 };
      const endValues = { projects: 1250, institutions: 85, timeSaved: 65 };
      const startTime = Date.now();

      const updateCounters = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        setStats({
          projects: Math.floor(progress * endValues.projects),
          institutions: Math.floor(progress * endValues.institutions),
          timeSaved: Math.floor(progress * endValues.timeSaved)
        });

        if (progress < 1) {
          requestAnimationFrame(updateCounters);
        }
      };

      if (isStatsInView) {
        updateCounters();
      }
    };

    animateCounters();
  }, [isStatsInView]);

  useEffect(() => {
    if (isTestimonialsInView) {
      testimonialsControls.start("visible");
    }
  }, [isTestimonialsInView, testimonialsControls]);

  return (
    <>
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold mb-6"
              >
                Gérez tous vos projets administratifs, simplement.
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl mb-8 text-blue-100"
              >
                La solution <span className="font-semibold">tout-en-un</span> adoptée par <span className="font-semibold">85 établissements</span> pour 
                <span className="block mt-2">planifier, suivre et collaborer sur leurs projets éducatifs et administratifs.</span>
              </motion.p>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Essayer gratuitement
                </button>
                <button className="bg-transparent hover:bg-blue-800 text-white font-semibold py-3 px-6 border border-white rounded-lg transition duration-300 transform hover:scale-105 hover:shadow-lg">
                  Voir la démo
                </button>
              </motion.div>
            </div>
            <div className="md:w-1/2 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="relative z-10"
              >
                <img 
                  src="/dashboard-preview.png" 
                  alt="Aperçu du tableau de bord ProGest" 
                  className="rounded-lg shadow-2xl border-4 border-white transform hover:rotate-1 transition duration-500"
                />
              </motion.div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
                className="absolute -top-5 -right-5 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <span className="text-blue-900 font-bold text-xl">★</span>
              </motion.div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 20 }}
                className="absolute -bottom-5 -left-5 w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <span className="text-white font-bold text-xl">NEW</span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-16 text-blue-900"
          >
            Fonctionnalités clés
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                  </svg>
                ),
                title: "Suivi en temps réel",
                description: "Visualisez l'avancement de tous vos projets en un coup d'œil avec notre tableau de bord intuitif."
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                ),
                title: "Gestion des rôles",
                description: "Attribuez facilement des permissions et responsabilités à chaque membre de votre équipe."
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                ),
                title: "Collaboration simplifiée",
                description: "Échangez en temps réel avec vos collègues et partagez des documents en toute sécurité."
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                ),
                title: "Archivage automatique",
                description: "Tous vos projets sont archivés et classés automatiquement pour un accès ultérieur facile."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-blue-50 p-6 rounded-xl hover:shadow-lg transition duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">{feature.title}</h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Pourquoi choisir FormaGest ?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              La solution ultime pour les établissements éducatifs qui veulent gagner en efficacité
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '⏱️',
                title: "Gain de temps",
                description: "Réduisez jusqu'à 65% le temps passé sur la gestion administrative"
              },
              {
                icon: '📈',
                title: "Productivité",
                description: "Augmentez la collaboration entre vos équipes pédagogiques et administratives"
              },
              {
                icon: '🛡️',
                title: "Sécurité",
                description: "Données hébergées en France avec un chiffrement de niveau bancaire"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl text-center border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 bg-blue-50 rounded-xl p-8 text-center"
          >
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">Un outil conçu par des administrateurs, pour des administrateurs</h3>
            <p className="text-gray-700 max-w-3xl mx-auto">
              ProGest est né d'une collaboration entre chefs d'établissement et développeurs pour répondre aux <span className="font-semibold text-blue-800">vrais besoins du terrain</span>. 
              Nous comprenons vos défis parce que nous les avons vécus.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl font-bold mb-8"
              >
                Les étapes pour démarrer
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-lg mb-8 text-blue-100"
              >
                En seulement 3 étapes simples, vous pouvez commencer à gérer vos projets administratifs plus efficacement que jamais.
              </motion.p>
              
              <div className="relative">
                <motion.div 
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="absolute left-6 h-full w-0.5 bg-gradient-to-b from-yellow-400 via-orange-500 to-red-500 origin-top"
                ></motion.div>
                
                {[
                  {
                    step: 1,
                    color: "bg-yellow-400",
                    textColor: "text-blue-900",
                    title: "Créez un compte",
                    description: "Inscrivez-vous en moins de 2 minutes avec votre email professionnel."
                  },
                  {
                    step: 2,
                    color: "bg-orange-500",
                    textColor: "text-white",
                    title: "Ajoutez vos projets",
                    description: "Importez vos projets existants ou créez-en de nouveaux en quelques clics."
                  },
                  {
                    step: 3,
                    color: "bg-red-500",
                    textColor: "text-white",
                    title: "Collaborez simplement",
                    description: "Invitez vos collègues et commencez à travailler ensemble immédiatement."
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start mb-8"
                  >
                    <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mr-6 z-10`}>
                      <span className={`${item.textColor} font-bold text-xl`}>{item.step}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-blue-100">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/2 flex items-center justify-center"
            >
              <img 
                src="/process-illustration.png" 
                alt="Processus d'utilisation de ProGest" 
                className="rounded-lg shadow-xl max-w-full h-auto transform hover:rotate-1 transition duration-500"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Dans un environnement éducatif en constante évolution, <span className="text-blue-800 font-medium">la digitalisation des processus administratifs</span> 
              n'est plus une option mais une nécessité pour maintenir l'excellence pédagogique.
            </p>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-16 text-blue-900"
          >
            Ils nous font confiance
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                rating: 5,
                quote: "FormaGest a révolutionné notre gestion de projets. Ce qui prenait des heures se fait maintenant en quelques minutes. Une vraie bouffée d'air frais pour notre administration !",
                initials: "SM",
                name: "Sophie Martin",
                position: "Directrice administrative, Lycée Descartes"
              },
              {
                rating: 4,
                quote: "La collaboration entre services est devenue tellement plus fluide. Plus besoin de courriels sans fin, tout est centralisé et accessible en temps réel.",
                initials: "PD",
                name: "Pierre Dubois",
                position: "Responsable financier, Université Lumière"
              },
              {
                rating: 5,
                quote: "L'archivage automatique est une fonctionnalité que j'adore. Plus de risque de perdre un document important, tout est classé et accessible en quelques clics.",
                initials: "AL",
                name: "Amélie Laurent",
                position: "Secrétaire générale, Collège Voltaire"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                ref={testimonialsRef}
                initial="hidden"
                animate={testimonialsControls}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      delay: index * 0.2,
                      duration: 0.6,
                      type: "spring",
                      stiffness: 100
                    }
                  }
                }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-2"
              >
                <div className="text-yellow-400 mb-4 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i}
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill={i < testimonial.rating ? "currentColor" : "none"} 
                      stroke={i < testimonial.rating ? "currentColor" : "currentColor"}
                      strokeWidth="2"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6 relative">
                  <span className="absolute -top-4 -left-2 text-6xl text-blue-100 opacity-50 font-serif">"</span>
                  {testimonial.quote}
                  <span className="absolute -bottom-6 -right-2 text-6xl text-blue-100 opacity-50 font-serif">"</span>
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-800 font-bold">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.position}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-blue-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <motion.div 
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-6 bg-blue-700 rounded-xl shadow-lg"
            >
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'monospace' }}>
                {stats.projects.toLocaleString()}+
              </div>
              <div className="text-xl">Projets gérés</div>
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="p-6 bg-blue-700 rounded-xl shadow-lg"
            >
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'monospace' }}>
                {stats.institutions}+
              </div>
              <div className="text-xl">Établissements partenaires</div>
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="p-6 bg-blue-700 rounded-xl shadow-lg"
            >
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'monospace' }}>
                {stats.timeSaved}%
              </div>
              <div className="text-xl">Temps de gestion réduit</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Reassurance Banner */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-yellow-400 text-blue-900 py-6"
      >
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl font-bold">+ de 300 responsables administratifs nous font déjà confiance</p>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <section id="cta" className="py-20 bg-blue-600 text-white text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à transformer la gestion de vos projets ?
          </h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Essayez FormaGest dès aujourd'hui et découvrez une nouvelle façon de collaborer, gérer et réussir.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow hover:shadow-md transition"
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </section>
    </>
  );
}
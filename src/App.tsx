import React, { useEffect } from 'react';
import { Star, Shield, Users, Calendar, BookOpen, Sparkles, Moon, Eye, Heart, Zap } from 'lucide-react';

function App() {
  useEffect(() => {
    // Scroll suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  const handlePurchaseClick = () => {
    window.open('https://pay.cakto.com.br/39q3kyz_535635', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-blue-900/50"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <img 
              src="http://blackbotoficial.com/wp-content/uploads/2025/08/Design-sem-nome-18.png" 
              alt="Logo"
              className="mx-auto mb-6 h-16 w-auto"
            />
            <p className="text-amber-300 text-sm font-medium mb-2">🌌 Guia completo de desenvolvimento espiritual</p>
          </div>
          
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              Desperte sua Mediunidade
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Descubra como despertar sua sensibilidade espiritual com clareza e proteção
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
              <div className="flex items-center bg-green-600 text-white px-6 py-3 rounded-full">
                <Zap className="w-5 h-5 mr-2" />
                <span className="font-semibold">Acesso Imediato</span>
              </div>
              <div className="flex items-center bg-amber-600 text-white px-6 py-3 rounded-full">
                <Star className="w-5 h-5 mr-2" />
                <span className="font-semibold">Apenas R$ 19,90</span>
              </div>
            </div>
            
            <button 
              onClick={handlePurchaseClick}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-purple-900 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl mb-6"
            >
              🔮 Quero Despertar Minha Mediunidade
            </button>
            
            <div className="flex justify-center gap-8 text-sm text-gray-300">
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Compra 100% Segura
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1" />
                Garantia de 7 dias
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dobra 02 - Identificação do Problema */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
            Você já sentiu que algo diferente acontece com você?
          </h2>
          
          <div className="text-gray-200 text-lg leading-relaxed space-y-6">
            <p className="text-xl text-center mb-8">Talvez...</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-700/50">
                <Eye className="w-8 h-8 text-amber-400 mb-3" />
                <p>Você tenha arrepios repentinos, sem motivo aparente.</p>
              </div>
              <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-700/50">
                <Moon className="w-8 h-8 text-amber-400 mb-3" />
                <p>Sonhe coisas estranhas — e depois elas aconteçam.</p>
              </div>
              <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-700/50">
                <Sparkles className="w-8 h-8 text-amber-400 mb-3" />
                <p>Sinta presenças quando está sozinho(a).</p>
              </div>
              <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-700/50">
                <Heart className="w-8 h-8 text-amber-400 mb-3" />
                <p>Perceba que sua intuição é tão forte que até assusta.</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 p-8 rounded-lg border border-amber-700/50 text-center">
              <p className="text-xl font-semibold text-amber-300 mb-4">
                👉 Se você já passou por isso, pode não ser apenas coincidência.
              </p>
              <p className="text-lg mb-4">
                Esses são sinais de que sua mediunidade pode estar adormecida.
              </p>
              <p className="text-lg font-medium text-amber-200">
                E a boa notícia é que existe um caminho seguro e claro para despertar esse dom espiritual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dobra 03 - Verdade sobre Mediunidade */}
      <section 
        className="py-20 relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('http://blackbotoficial.com/wp-content/uploads/2025/08/ChatGPT-Image-20-de-ago.-de-2025-17_10_46.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
            O que poucas pessoas sabem sobre a mediunidade
          </h2>
          
          <div className="bg-black/50 backdrop-blur-sm p-8 rounded-lg border border-amber-700/50">
            <p className="text-xl text-gray-200 leading-relaxed mb-6">
              Muitos pensam que ser médium é um "poder raro" ou que só é possível se você nascer com isso.
              <span className="block mt-4 text-amber-300 font-semibold">Mas a verdade é outra:</span>
            </p>
            
            <div className="space-y-4 text-lg text-gray-200">
              <p>✨ Todos nós temos algum grau de sensibilidade espiritual.</p>
              <p>🌟 A diferença é que alguns aprendem a desenvolver... e outros passam a vida sem entender os sinais que recebem.</p>
              <p className="text-amber-300 font-semibold mt-6">
                Por isso tantas pessoas vivem com medo, confusas, sentindo coisas que não sabem explicar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dobra 04 - Apresentação da Solução */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
            Mas... e se você pudesse despertar esse dom de forma guiada?
          </h2>
          
          <p className="text-xl text-gray-200 text-center mb-12 max-w-3xl mx-auto">
            Foi pensando nisso que criamos o guia <span className="text-amber-400 font-semibold">Desperte sua Mediunidade</span>.
            Um material direto, simples e acessível, feito para qualquer pessoa que queira desenvolver sua sensibilidade espiritual com clareza e proteção.
          </p>
          
          <div className="flex justify-center mb-12">
            <img 
              src="http://blackbotoficial.com/wp-content/uploads/2025/08/ChatGPT-Image-20-de-ago.-de-2025-16_21_46.png"
              alt="Desperte sua Mediunidade - Ebook"
              className="max-w-md w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
          
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-8 rounded-lg border border-purple-700/50 mb-8">
            <h3 className="text-2xl font-bold text-amber-300 mb-6 text-center">
              📖 O que você vai encontrar dentro do guia
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Eye className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-200">Sinais claros da mediunidade → descubra se você já está manifestando dons.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <Zap className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-200">Exercícios práticos para fortalecer sua sensibilidade (simples, mas poderosos).</p>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-200">Técnicas de proteção energética para não se sentir vulnerável.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Moon className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-200">Rotina espiritual do iniciante → práticas diárias que abrem e equilibram seu canal.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-200">Os maiores erros que bloqueiam seu desenvolvimento (e como evitá-los).</p>
                </div>
                <div className="flex items-start space-x-3">
                  <BookOpen className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-200">Tudo em um PDF digital fácil de ler, acessível do celular, computador ou para imprimir.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bônus */}
          <div className="bg-gradient-to-r from-amber-900/30 to-yellow-900/30 p-8 rounded-lg border border-amber-700/50 mb-8">
            <h3 className="text-2xl font-bold text-amber-300 mb-6 text-center">🎁 Bônus Exclusivos</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-700/50">
                <div className="flex items-center mb-4">
                  <Users className="w-8 h-8 text-amber-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Bônus 01 - Comunidade Exclusiva</h4>
                </div>
                <ul className="text-gray-200 space-y-2">
                  <li>• Rede de apoio com pessoas aplicando o método</li>
                  <li>• Troca de experiências, dicas e insights</li>
                  <li>• Networking e motivação diária</li>
                </ul>
              </div>
              
              <div className="bg-purple-900/30 p-6 rounded-lg border border-purple-700/50">
                <div className="flex items-center mb-4">
                  <Calendar className="w-8 h-8 text-amber-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Bônus 02 - Desafio 21 Dias</h4>
                </div>
                <ul className="text-gray-200 space-y-2">
                  <li>• Desafio passo a passo para despertar espiritual</li>
                  <li>• Guia prático de 21 dias</li>
                  <li>• Acompanhamento estruturado</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <button 
              onClick={handlePurchaseClick}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-purple-900 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              🔮 Quero Despertar Minha Mediunidade Agora
            </button>
          </div>
        </div>
      </section>

      {/* Dobra 05 - Depoimentos */}
      <section className="py-16 bg-gradient-to-b from-purple-900 to-slate-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            ⭐ O que nossos alunos dizem
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-6 rounded-lg border border-purple-700/50">
              <img 
                src="http://blackbotoficial.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-05-30-at-19.51.35.jpeg"
                alt="Ana Paula - Depoimento"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-amber-400 font-semibold mb-2">Ana Paula</p>
              <p className="text-gray-200 text-sm leading-relaxed">
                "Finalmente encontrei um guia que me deu segurança para desenvolver minha mediunidade. Os exercícios são simples mas muito eficazes!"
              </p>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-lg border border-purple-700/50">
              <img 
                src="http://blackbotoficial.com/wp-content/uploads/2025/08/WhatsApp-Image-2024-03-26-at-15.07.00.jpeg"
                alt="Ricardo Gomes - Depoimento"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-amber-400 font-semibold mb-2">Ricardo Gomes</p>
              <p className="text-gray-200 text-sm leading-relaxed">
                "Eu tinha medo dos sinais que recebia. Depois do guia, aprendi a me proteger e desenvolvê-los com confiança. Recomendo muito!"
              </p>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-lg border border-purple-700/50">
              <img 
                src="http://blackbotoficial.com/wp-content/uploads/2025/08/WhatsApp-Image-2024-04-24-at-14.06.41.jpeg"
                alt="Cintia e Sergio - Depoimento"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-amber-400 font-semibold mb-2">Cintia & Sergio</p>
              <p className="text-gray-200 text-sm leading-relaxed">
                "Começamos juntos essa jornada e foi incrível ver como nossos dons foram despertando. O material é muito claro e objetivo!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dobra 06 - Diferencial e Preço */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            Por que este guia é diferente?
          </h2>
          
          <p className="text-gray-200 text-lg text-center mb-8">
            Existem muitos livros e cursos sobre mediunidade, mas a maioria é:
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-red-900/30 p-6 rounded-lg border border-red-700/50 text-center">
              <p className="text-red-300 font-semibold mb-2">❌ Muito técnico</p>
              <p className="text-gray-200 text-sm">Cheio de termos difíceis</p>
            </div>
            <div className="bg-red-900/30 p-6 rounded-lg border border-red-700/50 text-center">
              <p className="text-red-300 font-semibold mb-2">❌ Muito caro</p>
              <p className="text-gray-200 text-sm">Inacessível para iniciantes</p>
            </div>
            <div className="bg-red-900/30 p-6 rounded-lg border border-red-700/50 text-center">
              <p className="text-red-300 font-semibold mb-2">❌ Genérico demais</p>
              <p className="text-gray-200 text-sm">Sem passo a passo claro</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-8 rounded-lg border border-green-700/50 mb-12">
            <p className="text-green-300 text-lg text-center mb-4">
              ✅ O <span className="font-bold">Desperte sua Mediunidade</span> foi feito para ser o primeiro passo simples e seguro
            </p>
            <p className="text-gray-200 text-center">
              Com linguagem clara e prática, acessível para qualquer pessoa — mesmo que nunca tenha estudado o assunto antes.
            </p>
          </div>
          
          {/* Preço */}
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-6">💰 Quanto isso vai custar?</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <p className="text-gray-300">Livros espirituais custam:</p>
                <p className="text-2xl font-bold text-red-400">R$ 50 a R$ 120</p>
              </div>
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <p className="text-gray-300">Cursos sobre mediunidade:</p>
                <p className="text-2xl font-bold text-red-400">R$ 300 a R$ 1.000</p>
              </div>
            </div>
            
            <p className="text-xl text-gray-200 mb-8">
              Mas eu quero que este conhecimento seja acessível para todos.
            </p>
            
            <div className="bg-gradient-to-r from-amber-500 to-yellow-500 p-8 rounded-lg mb-8">
              <p className="text-purple-900 text-lg font-semibold mb-2">
                Por isso, hoje você pode ter acesso ao Desperte sua Mediunidade por apenas:
              </p>
              <p className="text-4xl font-bold text-purple-900 mb-2">R$ 19,90</p>
              <p className="text-purple-900 text-sm">
                Por menos do que você gasta em um lanche, você terá acesso a um material que pode transformar sua vida espiritual.
              </p>
            </div>
            
            {/* Garantia */}
            <div className="bg-green-900/30 p-6 rounded-lg border border-green-700/50 mb-8">
              <h4 className="text-xl font-bold text-green-300 mb-4">🛡️ Garantia incondicional de 7 dias</h4>
              <p className="text-gray-200 mb-4">
                Se ao ler o guia você sentir que o conteúdo não fez sentido ou não foi útil para você, devolvemos 100% do seu investimento.
              </p>
              <p className="text-green-300 font-semibold">Sem burocracia, sem perguntas. Você não corre nenhum risco.</p>
            </div>
            
            <button 
              onClick={handlePurchaseClick}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-purple-900 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl mb-8"
            >
              🔮 Quero Despertar Minha Mediunidade Agora
            </button>
          </div>
        </div>
      </section>

      {/* Público-Alvo */}
      <section className="py-16 bg-purple-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            Quem pode se beneficiar deste guia?
          </h2>
          
          <p className="text-xl text-center text-amber-300 mb-8">Este guia é para você se:</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-700/50">
              <div className="flex items-start space-x-3">
                <Star className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                <p className="text-gray-200">É espírita, umbandista, candomblecista ou espiritualista e quer aprofundar sua prática.</p>
              </div>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-700/50">
              <div className="flex items-start space-x-3">
                <Eye className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                <p className="text-gray-200">Já teve sinais espirituais, mas nunca soube interpretá-los.</p>
              </div>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-700/50">
              <div className="flex items-start space-x-3">
                <Sparkles className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                <p className="text-gray-200">Sempre teve curiosidade sobre mediunidade, mas não sabia por onde começar.</p>
              </div>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-700/50">
              <div className="flex items-start space-x-3">
                <Shield className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                <p className="text-gray-200">Quer se sentir protegido(a) e seguro(a) ao desenvolver seu dom.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-purple-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            🌟 Está pronto para despertar seu dom espiritual?
          </h2>
          
          <p className="text-xl text-gray-200 mb-4">Não ignore os sinais.</p>
          <p className="text-xl text-gray-200 mb-6">
            A mediunidade pode estar adormecida, esperando apenas o momento certo para despertar.
          </p>
          
          <p className="text-2xl text-amber-300 font-bold mb-8">👉 Esse momento é agora.</p>
          
          <button 
            onClick={handlePurchaseClick}
            className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-purple-900 font-bold text-xl px-10 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl mb-8"
          >
            🔮 Quero Despertar Minha Mediunidade Agora
          </button>
          
          <div className="flex justify-center gap-8 text-sm text-gray-300">
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              Compra 100% Segura
            </div>
            <div className="flex items-center">
              <Star className="w-4 h-4 mr-1" />
              Garantia de 7 dias
            </div>
            <div className="flex items-center">
              <Zap className="w-4 h-4 mr-1" />
              Acesso Imediato
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-center text-gray-400">
        <p>&copy; 2025 Desperte sua Mediunidade. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
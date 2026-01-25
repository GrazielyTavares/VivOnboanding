import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface Platform {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  icon: string;
  color: string;
}

const PlatformsSection: React.FC = () => {
  const platforms: Platform[] = [
    {
      id: '1',
      name: 'Vibe',
      description: 'Plataforma de engajamento e reconhecimento',
      category: 'Engajamento',
      url: 'https://vibe.vivo.com.br',
      icon: 'V',
      color: 'bg-purple-600',
    },
    {
      id: '2',
      name: 'Vivo Access',
      description: 'Portal único de acesso aos sistemas',
      category: 'Acesso',
      url: 'https://access.vivo.com.br',
      icon: 'VA',
      color: 'bg-purple-700',
    },
    {
      id: '3',
      name: 'Gov App',
      description: 'Aplicativo de e-Gov da Vivo',
      category: 'Governança',
      url: 'https://gov.vivo.com.br',
      icon: 'G',
      color: 'bg-red-600',
    },
    {
      id: '5',
      name: 'PLATFORM CODE',
      description: 'Plataforma de Código e Desenvolvimento',
      category: 'Desenvolvimento',
      url: '#',
      icon: 'PC',
      color: 'bg-blue-600',
    },
    {
      id: '6',
      name: 'AZURE DEVOPS',
      description: 'Repositório de códigos e pipelines',
      category: 'DevOps',
      url: 'https://dev.azure.com/',
      icon: 'AD',
      color: 'bg-blue-500',
    },
    {
      id: '7',
      name: 'HERCULES',
      description: 'Sistema de Logs e Casos de Teste',
      category: 'Monitoramento',
      url: '#',
      icon: 'H',
      color: 'bg-purple-800',
    },
    {
      id: '8',
      name: 'Confluence',
      description: 'Base de conhecimento e documentação',
      category: 'Documentação',
      url: 'https://confluence.vivo.com.br',
      icon: 'C',
      color: 'bg-blue-700',
    },
  ];

  const categories = Array.from(new Set(platforms.map(p => p.category)));
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPlatforms = selectedCategory
    ? platforms.filter(p => p.category === selectedCategory)
    : platforms;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Explore as Plataformas Vivo</h2>
        <p className="text-gray-600 mb-6">
          Aqui você encontra todas as plataformas utilizadas em sua rotina.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlatforms.map((platform) => (
            <div key={platform.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`w-12 h-12 ${platform.color} rounded-lg flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg">{platform.icon}</span>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800">{platform.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{platform.description}</p>
                  <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mt-2">
                    {platform.category}
                  </span>
                </div>
                
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <ExternalLink size={16} />
                  <span>Acessar</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="font-semibold text-gray-800 mb-4">Categorias</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              !selectedCategory ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700'
            }`}
          >
            Todas
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlatformsSection;

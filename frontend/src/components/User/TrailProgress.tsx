import React from 'react';
import { CheckCircle, Clock, Play, Calendar } from 'lucide-react';

interface TrailModule {
    id: string;
    title: string;
    description: string;
    type: 'welcome' | 'security' | 'ethics' | 'technical';
    duration: number;
    status: 'completed' | 'current' | 'pending';
    dueDate: string;
    isOptional?: boolean;
}

const TrailProgress: React.FC = () => {
    const modules: TrailModule[] = [
        {
            id: '1',
            title: 'Boas-vindas à Vivo',
            description: 'Conheça nossa história, valores e cultura organizacional',
            type: 'welcome',
            duration: 2,
            status: 'completed',
            dueDate: '2024-01-20',
        },
        {
            id: '2',
            title: 'Segurança da Informação',
            description: 'Aprenda as melhores práticas de segurança e proteção de dados',
            type: 'security',
            duration: 4,
            status: 'completed',
            dueDate: '2024-01-22',
        },
        {
            id: '3',
            title: 'Código de Ética',
            description: 'Entenda os valores e comportamentos esperados na Vivo',
            type: 'ethics',
            duration: 3,
            status: 'current',
            dueDate: '2024-01-25',
        },
        {
            id: '4',
            title: '.NET básico ao Avançado',
            description: 'Aprenda do básico ao avançado de .NET',
            type: 'technical',
            duration: 8,
            status: 'pending',
            dueDate: '2024-02-01',
            isOptional: true,
        },
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="text-green-500" size={24} />;
            case 'current':
                return <Play className="text-orange-500" size={24} />;
            default:
                return <Clock className="text-gray-400" size={24} />;
        }
    };

    const getProgressBarColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-500';
            case 'current':
                return 'bg-purple-500';
            default:
                return 'bg-gray-300';
        }
    };

    const completedModules = modules.filter((m) => m.status === 'completed').length;
    const totalModules = modules.length;
    const progressPercentage = (completedModules / totalModules) * 100;

    return (
        <div className="space-y-6">
            {/* Card resumo */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800">Trilha de Integração</h2>
                    <span className="text-sm text-gray-500">
                        Bem-vindo(a) ao Vivo Starter, Ana Silva
                    </span>
                </div>

                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Progresso Total</span>
                        <span className="text-sm font-medium text-purple-600">
                            {completedModules}/{totalModules} cursos
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progressPercentage}%` }}
                        />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                        Continue sua jornada para concluir a trilha de integração
                    </p>
                </div>

                <div className="mb-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Próxima tarefa</span>
                        <div className="flex items-center space-x-2">
                            <Calendar size={16} className="text-gray-400" />
                            <span className="text-sm text-gray-500">
                                15 dias restantes para completar
                            </span>
                        </div>
                    </div>
                    <div className="text-right mt-2">
                        <span className="text-2xl font-bold text-purple-600">75%</span>
                    </div>
                </div>

                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                    Continuar
                </button>
            </div>

            {/* Lista de módulos */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">Trilha de Integração</h3>
                    <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                            Todos
                        </button>
                        <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-full text-sm">
                            Obrigatórios
                        </button>
                        <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-full text-sm">
                            Técnicos
                        </button>
                    </div>
                </div>

                <div className="space-y-4">
                    {modules.map((module) => (
                        <div
                            key={module.id}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start space-x-4">
                                <div className="mt-1">{getStatusIcon(module.status)}</div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-semibold text-gray-800">{module.title}</h4>
                                        <div className="flex items-center space-x-2">
                                            {module.isOptional && (
                                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                    Técnico
                                                </span>
                                            )}
                                            <span className="text-sm text-gray-500">{module.duration} horas</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm mt-1">{module.description}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center space-x-2">
                                            <Clock size={16} className="text-gray-400" />
                                            <span className="text-sm text-gray-500">
                                                Vencimento: {new Date(module.dueDate).toLocaleDateString('pt-BR')}
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-24 bg-gray-200 rounded-full h-2">
                                                <div
                                                    className={`h-2 rounded-full ${getProgressBarColor(module.status)}`}
                                                    style={{
                                                        width:
                                                            module.status === 'completed'
                                                                ? '100%'
                                                                : module.status === 'current'
                                                                    ? '60%'
                                                                    : '0%',
                                                    }}
                                                />
                                            </div>
                                            {module.status === 'completed' && (
                                                <span className="text-sm text-green-600 font-medium">Concluído</span>
                                            )}
                                            {module.status === 'current' && (
                                                <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded-md hover:bg-purple-700 transition-colors">
                                                    Continuar
                                                </button>
                                            )}
                                            {module.status === 'pending' && (
                                                <button className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-md hover:bg-gray-200 transition-colors">
                                                    Iniciar
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TrailProgress;

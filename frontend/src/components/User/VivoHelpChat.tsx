import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader, HelpCircle, BookOpen, Users, Settings } from 'lucide-react';

interface Message {
    id: string;
    type: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const VivoHelpChat: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            type: 'assistant',
            content:
                'Olá! Sou o assistente virtual da Vivo. Estou aqui para ajudar você com qualquer dúvida sobre o processo de onboarding, trilhas de integração, ferramentas, equipe e muito mais. Como posso ajudar você hoje?',
            timestamp: new Date(),
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const quickQuestions = [
        { icon: BookOpen, question: 'Como completar minha trilha de integração?', category: 'Trilhas' },
        { icon: Users, question: 'Quem são os membros da minha equipe?', category: 'Equipe' },
        { icon: Settings, question: 'Quais ferramentas preciso instalar?', category: 'Ferramentas' },
        { icon: HelpCircle, question: 'Como acessar as plataformas da Vivo?', category: 'Plataformas' },
    ];

    const generateResponse = async (userMessage: string): Promise<string> => {
        const lowerMessage = userMessage.toLowerCase();

        if (lowerMessage.includes('trilha') || lowerMessage.includes('integração')) {
            return `Para completar sua trilha de integração, siga estes passos:

1. **Acesse a aba "Trilha"** no menu lateral
2. **Continue o módulo atual** - você está em "Código de Ética" (37% concluído)
3. **Complete as atividades obrigatórias**
4. **Faça as avaliações** ao final de cada módulo
5. **Acompanhe seu progresso** no dashboard

Você já concluiu 3 de 8 módulos. Continue assim! 🎯`;
        }

        if (lowerMessage.includes('equipe') || lowerMessage.includes('time')) {
            return `Sua equipe de Tecnologia é composta por:

👩‍💼 Gerente: Renata Silva  
👨‍💼 Diretor: Carlos Mendes  

👥 Colegas:  
• Bruno Oliveira - Tech Lead  
• Juliana Costa - Software Engineer II  
• Ricardo Martins - Senior Software Engineer  

Quer que eu te ajude a agendar uma reunião com alguém específico? 👥`;
        }

        if (lowerMessage.includes('ferramenta') || lowerMessage.includes('instalar')) {
            return `Ferramentas obrigatórias para sua função:

✅ Já instaladas:  
• GitHub  

⚠️ Pendentes:  
• VS Code  
• Jira  
• Slack  

Opcionais:  
• Postman  
• Figma`;
        }

        if (lowerMessage.includes('plataforma') || lowerMessage.includes('acesso')) {
            return `Plataformas principais da Vivo:  

🟣 Vibe - Engajamento  
🔵 Azure DevOps - Repositório de código  
🔷 Confluence - Base de conhecimento  
⚫ Platform Code - Desenvolvimento  

Use suas credenciais corporativas para acessar.`;
        }

        return `Entendi sua pergunta sobre "${userMessage}".  
Posso ajudar em:  

🎯 Trilhas de integração  
👥 Equipe e organograma  
🛠️ Ferramentas  
🌐 Plataformas corporativas  
📚 Documentação  
📊 Acompanhamento de progresso`;
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: inputMessage,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);

        setTimeout(async () => {
            const response = await generateResponse(inputMessage);

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'assistant',
                content: response,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
            setIsLoading(false);
        }, 1500);
    };

    const handleQuickQuestion = (question: string) => {
        setInputMessage(question);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="space-y-6">
            {/* Header com perguntas rápidas */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                        <Bot className="text-white" size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Vivo Help - Assistente Virtual</h2>
                        <p className="text-gray-600">Tire suas dúvidas sobre o onboarding</p>
                    </div>
                </div>

                <h3 className="text-sm font-medium text-gray-700 mb-3">Perguntas frequentes:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {quickQuestions.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={index}
                                onClick={() => handleQuickQuestion(item.question)}
                                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-left"
                            >
                                <Icon className="text-purple-600" size={20} />
                                <div>
                                    <p className="text-sm font-medium text-gray-800">{item.question}</p>
                                    <p className="text-xs text-gray-500">{item.category}</p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Chat */}
            <div className="bg-white rounded-lg shadow-md flex flex-col h-[600px]">
                {/* Header Chat */}
                <div className="border-b p-4 flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Bot className="text-white" size={16} />
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800">Assistente Vivo</h3>
                        <p className="text-xs text-green-600">● Online</p>
                    </div>
                </div>

                {/* Mensagens */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                                    }`}
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center ${message.type === 'user' ? 'bg-purple-600' : 'bg-gray-100'
                                        }`}
                                >
                                    {message.type === 'user' ? (
                                        <User className="text-white" size={16} />
                                    ) : (
                                        <Bot className="text-gray-600" size={16} />
                                    )}
                                </div>
                                <div
                                    className={`rounded-lg p-3 ${message.type === 'user'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-gray-100 text-gray-800'
                                        }`}
                                >
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                    <p
                                        className={`text-xs mt-1 ${message.type === 'user' ? 'text-purple-200' : 'text-gray-500'
                                            }`}
                                    >
                                        {message.timestamp.toLocaleTimeString('pt-BR', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="flex items-start space-x-2">
                                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                    <Bot className="text-gray-600" size={16} />
                                </div>
                                <div className="bg-gray-100 rounded-lg p-3 flex items-center space-x-2">
                                    <Loader className="animate-spin text-gray-600" size={16} />
                                    <p className="text-sm text-gray-600">Digitando...</p>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="border-t p-4">
                    <div className="flex space-x-2">
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Digite sua pergunta sobre o onboarding..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                            disabled={isLoading}
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={!inputMessage.trim() || isLoading}
                            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                        Pressione Enter para enviar • Shift + Enter para nova linha
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VivoHelpChat;

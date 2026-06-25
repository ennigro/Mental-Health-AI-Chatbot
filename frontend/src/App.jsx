import React, { useState } from 'react';

export default function App() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Salut,comment vous sentez-vous aujourd'hui ?", pole: 'Normal' }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { sender: 'user', text: inputText };
    setMessages((prev) => [...prev, userMsg]);
    
    const textToSend = inputText;
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSend }),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setMessages((prev) => [...prev, { 
          sender: 'bot', 
          text: data.response, 
          pole: data.detected_pole 
        }]);
      } else {
        throw new Error(data.detail || "Erreur API");
      }
    } catch (error) {
      console.error("Erreur de communication avec le serveur AI:", error);
      setMessages((prev) => [...prev, { 
        sender: 'bot', 
        text: "Désolé, je rencontre des difficultés techniques pour analyser cela.",
        pole: 'Normal'
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-100 justify-between font-sans antialiased" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header avec Logo et Titre */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="/fs-logo.png" 
            alt="Faculté des Sciences Kénitra" 
            className="w-12 h-12 object-contain"
          />
          <div>
            <h2 className="text-xl font-bold text-indigo-600 tracking-wide">ChatAssistant</h2>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">كلية العلوم القنيطرة </p>
          </div>
        </div>
        
      </header>

      {/* Zone de Chat (Messages) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-4xl w-full mx-auto">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-md p-3 rounded-xl shadow-sm ${
              msg.sender === 'user' 
                ? 'bg-blue-500/80 text-white rounded-br-none' 
                : msg.pole === 'Depression_Suicidal'
                ? 'bg-red-50 text-red-900 border border-red-200 rounded-bl-none font-medium'
                : msg.pole === 'Anxiety_Stress'
                ? 'bg-amber-50 text-amber-900 border border-amber-200 rounded-bl-none'
                : msg.pole === 'Bipolar_Personality'
                ? 'bg-pink-50 text-pink-900 border border-pink-200 rounded-bl-none'
                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
            }`}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
              
              {msg.pole && msg.pole !== 'Normal' && (
                <span className="inline-block text-[10px] mt-1.5 font-bold uppercase tracking-wide opacity-75">
                  🏷️ Détecté : {msg.pole}
                </span>
              )}
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="text-xs text-slate-400 italic animate-pulse flex items-center gap-1 pl-2">
            <span>🧠</span> Le ChatAssistant analyse l'intensité du contexte textuel...
          </div>
        )}
      </div>

      {/* Barre d'entrée de texte centrée */}
      <div className="p-4 bg-white border-t border-slate-200 shadow-inner flex justify-center w-full">
        <form onSubmit={handleSendMessage} className="flex gap-2 w-full max-w-3xl">
  <input
    type="text"
    value={inputText}
    onChange={(e) => setInputText(e.target.value)}
    placeholder="Exprimez librement vos pensées ici (en anglais)..."
    className="flex-1 p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm shadow-sm bg-slate-50 focus:bg-white transition-all font-medium"
    disabled={loading}
  />
  <button 
    type="submit" 
    disabled={loading}
    
    className={`${loading ? 'bg-blue-300' : 'bg-blue-500/90 hover:bg-blue-600/80'} text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all shadow-sm flex items-center justify-center`}
  >
    {loading ? '...' : 'Envoyer'}
  </button>
</form>
      </div>
    </div>
  );
}
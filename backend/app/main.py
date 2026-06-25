from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os

app = FastAPI(title="Mental Health AI Chatbot API", version="1.0.0")

# Activation du CORS pour permettre à l'application frontend (React) de communiquer avec l'API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Autorise toutes les origines pour éviter les blocages de navigation en local
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Définition des chemins d'accès pour le chargement des modèles d'IA
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'best_model.pkl')

# Chargement du pipeline principal (TF-IDF + Classifier)
try:
    pipeline = joblib.load(MODEL_PATH)
    print("✅ Le modèle de classification principal a été chargé avec succès!")
except Exception as e:
    print(f"⚠️ Erreur critique lors du chargement du modèle : {e}")

# Schéma de validation des données entrantes avec Pydantic
class ChatInput(BaseModel):
    text: str

# Dictionnaire des réponses automatiques basées sur les 4 pôles cliniques
BOT_RESPONSES = {
    'Anxiety_Stress': "Je ressens une certaine tension ou du stress dans vos propos. Prenez une grande inspiration. Voulez-vous qu'on en parle plus en détail ?",
    'Bipolar_Personality': "Vos émotions semblent traverser des cycles complexes en ce moment. Je suis là pour vous écouter sans aucun jugement.",
    'Depression_Suicidal': "🚨 Vos mots expriment une détresse profonde. S'il vous plaît, sachez que vous n'êtes pas seul. Je vous conseille vivement de contacter un professionnel de santé ou un proche immédiatement. Des lignes d'écoute sont aussi à votre disposition.",
    'Normal': "Merci pour votre partage. Tout semble stable de mon côté. Comment puis-je vous aider aujourd'hui ?"
}

@app.post("/api/chat")
async def chat_endpoint(user_input: ChatInput):
    # Vérification si le message est vide
    if not user_input.text.strip():
        raise HTTPException(status_code=400, detail="Le message ne peut pas être vide.")
    
    try:
        # 1. Prédiction directe via le Pipeline (TF-IDF + Algorithme de Classification)
        pred = pipeline.predict([user_input.text])[0]
        
        # Conversion explicite en chaîne de caractères propre (Python standard String)
        pred_label = str(pred).strip()
        
        # 2. Dictionnaire de correspondance (Mapping) intelligent :
        # Gère automatiquement si le modèle renvoie un index numérique (0,1,2,3) ou le nom du pôle
        mapping = {
            '0': 'Anxiety_Stress', 'Anxiety_Stress': 'Anxiety_Stress',
            '1': 'Bipolar_Personality', 'Bipolar_Personality': 'Bipolar_Personality',
            '2': 'Depression_Suicidal', 'Depression_Suicidal': 'Depression_Suicidal',
            '3': 'Normal', 'Normal': 'Normal'
        }
        
        # Récupération du pôle final stabilisé (par défaut 'Normal' en cas d'imprévu)
        final_pole = mapping.get(pred_label, 'Normal')
        
        # 3. Sélection de la réponse clinique correspondante
        bot_reply = BOT_RESPONSES.get(final_pole, "Je suis là pour vous écouter et vous soutenir.")
        
        # Retour des données au format JSON standard accepté par React
        return {
            "status": "success",
            "detected_pole": final_pole,
            "response": bot_reply
        }
        
    except Exception as e:
        # Affichage de l'erreur exacte dans le terminal pour le débogage
        print(f"❌ Erreur Interne lors du traitement : {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erreur interne du serveur : {str(e)}")
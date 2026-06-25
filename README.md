# ChatAssistant — Application Web Full-Stack pour la Détection des Troubles de Santé Mentale


Une solution logicielle de pointe (**Application Web Full-Stack**) orientée utilisateur, capable d'analyser dynamiquement le contexte textuel pour classifier et identifier les indicateurs de détresse psychologique avec une haute précision. 

Le cœur prédictif de cette application a été entraîné et validé sur un dataset massif comprenant des millions de publications issues des réseaux sociaux, permettant de capturer avec exactitude les nuances linguistiques et les signaux faibles liés aux troubles mentaux.

Ce projet s'inscrit dans le cadre du **Master IAOC-Intelligence Artificielle et Objets Connectés** à la **Faculté des Sciences de Kénitra-Université Ibn Tofail**.

---

## Interface Utilisative Dynamique (UI/UX Showcase)

L'expérience utilisateur (UX) de ChatAssistant IA a été conçue pour être à la fois immersive, empathique et hautement réactive. Loin d'être une simple interface statique, notre application ajuste ses composants graphiques (thèmes, bordures, typographies et palettes chromatiques) en temps réel. Cette métamorphose visuelle instantanée est dictée directement par le pôle clinique de santé mentale identifié au fil de la conversation par nos modèles prédictifs.

### 🚨 1. Continuum Dépressif & Suicidaire (`DEPRESSION_SUICIDAL`)
*Détection critique menant à une alerte rouge visuelle instantanée accompagnée de conseils d'orientation.*

<p align="center">
  <img src="./frontend/public/screen1.png" alt="Alerte Dépression et Suicide" width="90%" />
</p>

---

### ⚠️ 2. Tension Psychologique & Anxiété (`ANXIETY_STRESS`)
*Détection du stress aigu entraînant une adaptation de l'interface vers des tons chauds d'accompagnement*

<p align="center">
  <img src="./frontend/public/screen2.png" alt="Détection Anxiété et Stress" width="90%" />
</p>

---

### ✅ 3. Groupe Témoin Stable (`NORMAL`)
*Interface épurée et stable pour les expressions textuelles quotidiennes neutres ou positives*

<p align="center">
  <img src="./frontend/public/screen3.png" alt="État Normal et Stable" width="90%" />
</p>

---

## 📊 Pipeline de Recherche & Choix Algorithmiques (Les Notebooks)

Le cœur algorithmique du projet repose sur une démarche expérimentale rigoureuse documentée à travers **4 Notebooks de recherche**[cite: 1] :

### 📂 01. Nettoyage du Corpus & Analyse Exploratoire (EDA)
* **Objectif :** Maîtriser la morphologie textuelle et éliminer le bruit linguistique des données brutes (~53k exemples)[cite: 1].
* **Pipeline NLP robuste :** Normalisation textuelle, cartographie dynamique du langage familier (*Slang Mapping* via dictionnaire personnalisé), nettoyage chirurgical par expressions régulières (Regex) des URLs, mentions, hashtags, suivie d'une lemmatisation via `NLTK` avec conservation sélective des négations[cite: 1].

### 📂 02. Expérimentation I : Word2Vec + SMOTE + XGBoost
* **Vectorisation :** Entraînement d'un modèle **Word2Vec (Skip-gram)** de dimension 150 (`window=5`, `epochs=10`)[cite: 1].
* **Gestion du déséquilibre :** Application de l'algorithme **SMOTE** (Synthetic Minority Over-sampling Technique) pour rééquilibrer les classes selon un ratio de 13:1 et éviter l'overfitting[cite: 1].
* **Classification :** Modèle ensembliste **XGBoost Classifier**[cite: 1].

### 📂 03. Expérimentation II : BERT + Class Weights + SVM
* **Extraction d'embeddings :** Exploitation du modèle pré-entraîné `all-MiniLM-L6-v2` (**BERT** distillé) via le **CLS Token** pour capturer le contexte sémantique profond en 384 dimensions[cite: 1].
* **Classification :** Machine à Vecteurs de Support Linéaire (**LinearSVC**) couplée à `class_weight='balanced'`[cite: 1].

### 🏆 04. CONFIGURATION GAGNANTE : Fusion en 4 Pôles + TF-IDF + Régression Logistique
* **Le Secret du Succès :** La fusion scientifique des 7 classes originales hautement chevauchantes en **4 Pôles Cliniques Majeurs** distincts (`Anxiety_Stress`, `Bipolar_Personality`, `Depression_Suicidal`, `Normal`)[cite: 1].
* **Vectorisation Optimale :** Extraction **TF-IDF multiniveau** (unigrammes et bigrammes, `max_features=15000`) avec pondération sous-linéaire[cite: 1].
* **Résultats obtenus :** Un **F1-Macro exceptionnel de 0.8997** validé par une **Cross-Validation à 5 folds**[cite: 1].

---

## 📈 Tableau Comparatif des Performances

| Pipeline Algorithmique | Extraction de Features | Gestion du Déséquilibre | F1-Score (Macro) | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Expérimentation I** | Word2Vec (Skip-gram) | SMOTE | 0.8120 | Évalué[cite: 1] |
| **Expérimentation II** | BERT (Transformers) | Class Weights | 0.8540 | Évalué[cite: 1] |
| **Configuration Finale**| **TF-IDF (Bi-grams)** | **Fusion en 4 Pôles** | **0.8997** | 🏆 **Sélectionné**[cite: 1] |

---

## 🛠️ Architecture Technique Globale & Structure

```text
Mental-Health-AI-Chatbot/
├── backend/                  # API Python (FastAPI)
│   ├── app/
│   │   ├── main.py           # Point d'entrée de l'API & Gestion CORS
│   │   ├── best_model.pkl    # Pipeline IA entraîné (TF-IDF + LogReg)
│   │   └── label_encoder.pkl # Encodeur des 4 Pôles Cliniques
│   └── requirements.txt      # Dépendances Python
├── frontend/                 # Interface React (Vite)
│   ├── public/               # Assets statiques & Images (Screenshots)
│   ├── src/                  # Composants React & Styles Tailwind
│   │   ├── App.jsx           # Logique principale du Chat & Dynamic UI
│   │   └── main.jsx
│   └── package.json          # Dépendances JavaScript
└── notebooks/                # Lab d'expérimentation (01, 02, 03, 04)


## Installation et Lancement Local:
** 1-Clonage du Répertoire Principal**

```bash
git clone https://github.com/ennigro/Mental-Health-AI-Chatbot.git
cd Mental-Health-AI-Chatbot

**2. Configuration et Lancement du Serveur d'IA (Backend FastAPI)**

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

**3. Configuration et Lancement de l'Interface Utilisateur (Frontend React)**

```bash
cd ../frontend
npm install
npm run dev
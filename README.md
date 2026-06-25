#  ChatAssistant — Application Full-Stack pour la Détection des Troubles de Santé Mentale

Une solution logicielle de pointe (**Full-Stack AI Application**) capable d'analyser dynamiquement le contexte textuel issu des réseaux sociaux pour classifier les indicateurs de détresse psychologique. 

Ce projet s'inscrit dans le cadre du **Master IAOC-Intelligence Artificielle et Objets Connectés** à la **Faculté des Sciences de Kénitra-Université Ibn Tofail **.

---
## 📸 Aperçu de l'Interface Utilisateur (Dynamic UI Showcase)

L'interface utilisateur de **ChatAssistant IA** s'adapte graphiquement et dynamiquement (changement de thème, de bordures et de couleurs) en temps réel selon le pôle de santé mentale détecté par nos algorithmes :

### 🚨 1. Continuum Dépressif & Suicidaire (`DEPRESSION_SUICIDAL`)
*Détection critique menant à une alerte rouge visuelle instantanée accompagnée de conseils d'orientation.*

<p align="center">
  <img src="./frontend/public/screen1.png" alt="Alerte Dépression et Suicide" width="90%" />
</p>

---

### ⚠️ 2. Tension Psychologique & Anxiété (`ANXIETY_STRESS`)
*Détection du stress aigu entraînant une adaptation de l'interface vers des tons chauds d'accompagnement.*

<p align="center">
  <img src="./frontend/public/screen2.png" alt="Détection Anxiété et Stress" width="90%" />
</p>

---

### ✅ 3. Groupe Témoin Stable (`NORMAL`)
*Interface épurée et stable pour les expressions textuelles quotidiennes neutres ou positives.*

<p align="center">
  <img src="./frontend/public/screen3.png" alt="État Normal et Stable" width="90%" />
</p>

## 📊 Pipeline de Recherche & Choix Algorithmiques (Les Notebooks)

Le cœur algorithmique du projet repose sur une démarche expérimentale rigoureuse documentée à travers **4 Notebooks de recherche** :

### 📂 01. Nettoyage du Corpus & Analyse Exploratoire (EDA)
* **Objectif :** Maîtriser la morphologie textuelle et éliminer le bruit linguistique des données brutes (~53k exemples).
* **Pipeline NLP robuste :** Normalisation textuelle, cartographie dynamique du langage familier (Slang Mapping via dictionnaire personnalisé), nettoyage chirurgical par expressions régulières (Regex) Lemmatisation NLTK.

### 📂 02. Expérimentation I : Word2Vec + SMOTE + XGBoost
* **Vectorisation :** Entraînement d'un modèle **Word2Vec (Skip-gram)** de dimension 150.
* **Gestion du déséquilibre :** Application de l'algorithme **SMOTE** pour traiter le déséquilibre de 13:1.
* **Classification :** Modèle ensembliste **XGBoost Classifier**.

### 📂 03. Expérimentation II : BERT + Class Weights + SVM
* **Extraction d'embeddings :** Exploitation du modèle pré-entraîné `all-MiniLM-L6-v2` (**BERT**) via le **CLS Token**.
* **Classification :** Machine à Vecteurs de Support Linéaire (**LinearSVC**) avec `class_weight='balanced'`.

### 🏆 04. CONFIGURATION GAGNANTE : Fusion en 4 Pôles + TF-IDF + Régression Logistique
* **Le Secret du Succès :** La fusion scientifique des 7 classes originales en **4 Pôles Cliniques Majeurs** (`Anxiety_Stress`, `Bipolar_Personality`, `Depression_Suicidal`, `Normal`).
* **Vectorisation Optimale :** Extraction **TF-IDF multiniveau** (unigrammes et bigrammes, `max_features=15000`).
* **Résultats obtenus :** Un **F1-Macro exceptionnel de 0.8997** validé par une **Cross-Validation à 5 folds**.

---

## 🛠️ Architecture Technique Globale

* **Backend (`/backend`) :** API ultra-rapide construite sous **FastAPI** (Uvicorn) pour interroger le modèle (`best_model.pkl`).
* **Frontend (`/frontend`) :** SPA réactive développée avec **React, Vite et Tailwind CSS** (Police *Inter* intégrée).

---

## 🚀 Installation et Lancement Local


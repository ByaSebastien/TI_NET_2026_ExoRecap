# Exercice — Formulaire de prise de rendez-vous

## 📖 Contexte

Une entreprise de dépannage veut permettre à ses clients de **demander un rendez-vous** en ligne. Le client indique qui il est, le type d'intervention, ses disponibilités, et si l'intervention a lieu chez lui, son adresse.

Tu dois créer la page **Contact** de l'application.

---

## 📝 Cahier des charges

### 1. La page et la route

- Crée un composant `Contact` dans `src/app/pages/contact/`.
- Il doit être accessible à l'URL `/contact`, chargé en **lazy loading**.
- Ajoute un lien **Contact** dans le menu de navigation.

### 2. Le modèle de données

Dans `src/app/models/contact-form.ts`, crée :

- un **enum** `MeetingType` avec trois types de rendez-vous :

  | Clé | Valeur |
  |---|---|
  | `Estimate` | `'Estimate'` (devis) |
  | `Repair` | `'Repair'` (réparation) |
  | `Appraise` | `'Appraise'` (expertise) |

- une **interface** `ContactForm` qui décrit les données du formulaire, organisées en deux parties : `contact` et `address` (voir ci-dessous).

### 3. Le formulaire

Le formulaire est composé de **deux sous-formulaires** réunis dans un formulaire global.

#### Partie « Contact » (toujours visible)

| Champ | Type de saisie | Règles |
|---|---|---|
| Prénom | texte | obligatoire, 50 caractères maximum |
| Nom | texte | obligatoire, 50 caractères maximum |
| Email | email | obligatoire, format email valide |
| Type de rendez-vous | liste déroulante | obligatoire |
| Description | zone de texte multiligne | obligatoire |
| Disponibilités | une ou plusieurs dates | voir ci-dessous |
| À domicile ? | case à cocher | non cochée par défaut |

**La liste déroulante** doit être générée **automatiquement à partir de l'enum** `MeetingType` : si on ajoute une valeur à l'enum, une nouvelle option doit apparaître sans toucher au HTML.

**Les disponibilités** :

- au départ, il y a **un seul** champ date ;
- un bouton ➕ permet d'ajouter une date, **5 au maximum** ;
- chaque date (sauf s'il n'en reste qu'une) a un bouton ➖ pour la supprimer : il doit toujours rester **au moins une** date ;
- chaque date est **obligatoire** ;
- chaque date doit être **au minimum dans une semaine** (aujourd'hui + 7 jours). Une date trop proche affiche le message « La date doit être dans minimum une semaine ».

#### Partie « Adresse » (visible seulement si « À domicile » est coché)

| Champ | Règles |
|---|---|
| Rue | obligatoire |
| Ville | obligatoire |
| Code postal | obligatoire |

- Tant que la case « À domicile ? » n'est **pas cochée**, la partie adresse est **masquée** et **ne doit pas bloquer** la validation du formulaire.
- Dès qu'on la coche, la partie adresse apparaît et ses champs deviennent obligatoires.
- Si on la décoche, la partie adresse disparaît à nouveau.

### 4. L'affichage des erreurs

- Crée un composant réutilisable `FormError` dans `src/app/components/form-error/`.
- Il reçoit en **input obligatoire** le contrôle à surveiller.
- Il affiche le ou les messages correspondant aux erreurs du contrôle, **seulement si l'utilisateur a déjà touché le champ**.
- Il doit gérer au moins les erreurs suivantes :

  | Erreur | Message |
  |---|---|
  | `required` | Champ requis |
  | `minlength` | Minimum *X* éléments |
  | `maxlength` | Maximum *X* éléments |
  | `min` | Minimum *X* |
  | `max` | Maximum *X* |
  | `email` | Email non valide |
  | `afterOneWeek` | La date doit être dans minimum une semaine |

  (*X* est la valeur limite fournie par l'erreur elle-même.)

- Utilise ce composant sous **chaque** champ du formulaire, y compris sous chaque date.

### 5. La soumission

Au clic sur **Submit** :

- tous les champs doivent être marqués comme touchés, pour que les messages d'erreur s'affichent ;
- si le formulaire est invalide, affiche « Formulaire non valide » dans la console et arrête-toi là ;
- sinon, affiche « Formulaire valide » puis la valeur du formulaire dans la console.

> ℹ️ Aucun envoi au serveur n'est demandé dans cet exercice.

---

## 💡 Indications

- Crée tes groupes avec `inject(FormBuilder)` : un groupe pour le contact, un pour l'adresse, et un groupe global qui contient les deux.
- Pour la liste de dates, regarde du côté de `fb.array(...)`, `push()`, `removeAt()` et `length`.
- Dans le template, les contrôles d'un `FormArray` n'ont pas de nom mais un **index** (`$index` dans un `@for`).
- Un enum ne se parcourt pas directement avec `@for`… mais un certain pipe d'Angular transforme un objet en liste de paires clé/valeur. Et n'oublie pas que le template n'a accès qu'aux membres de la classe.
- Un groupe peut être **désactivé** (`disable()`) ou **activé** (`enable()`). Un groupe désactivé n'est pas pris en compte dans la validation.
- Pour réagir quand la case « À domicile » change, chaque contrôle possède un Observable `valueChanges`.
- Un validateur personnalisé est une fonction qui reçoit un `AbstractControl` et renvoie `null` si tout va bien, ou un objet d'erreur (par exemple `{ afterOneWeek: true }`) sinon. Range-le dans `src/app/validators/custom.validators.ts`.
- Si le champ date est vide, ton validateur ne doit rien signaler : c'est le rôle de `Validators.required`.
- Attention : dans un `<form>`, un `<button>` soumet le formulaire par défaut. Pense à l'attribut `type` de tes boutons ➕ et ➖.

---

## ✅ Critères de réussite

- [ ] La page est accessible via `/contact` et le lien du menu.
- [ ] La liste déroulante contient les trois types de rendez-vous, générés depuis l'enum.
- [ ] Les messages d'erreur n'apparaissent qu'après avoir quitté un champ (ou au clic sur Submit).
- [ ] On peut ajouter jusqu'à 5 dates et en supprimer jusqu'à n'en garder qu'une.
- [ ] Une date à moins d'une semaine affiche le message d'erreur adapté.
- [ ] La partie adresse n'apparaît que lorsque « À domicile ? » est coché.
- [ ] Sans « À domicile », un formulaire correctement rempli est valide même si l'adresse est vide.
- [ ] Avec « À domicile », l'adresse est obligatoire.
- [ ] Les boutons ➕ / ➖ ne soumettent pas le formulaire.
- [ ] Le composant `FormError` est utilisé pour **tous** les messages d'erreur (aucun `@if` d'erreur écrit directement dans `contact.html`).
- [ ] Le formulaire est **typé** : `contactForm.controls.firstname` est reconnu par l'éditeur.

---

## 🚀 Bonus

1. **Confirmation avant de quitter** : crée un guard `canDeactivate` qui demande « Êtes-vous sûr de vouloir quitter cette page ? Les modifications non enregistrées seront perdues. » quand on quitte la page Contact. Version avancée : ne pose la question que si le formulaire a été modifié.
2. **Ajouter des jours à une date** : écris une extension de `Date` qui ajoute une méthode `addDays(days: number)` à toutes les dates, et utilise-la dans ton validateur (`new Date().addDays(7)`).
3. **Validateur paramétrable** : transforme ton validateur en `afterDays(n)` pour pouvoir choisir le nombre de jours minimum.
4. **Accessibilité** : chaque champ doit avoir un `<label>` correctement associé (`for` / `id`), pas seulement un `placeholder`.
5. **Récapitulatif** : après une soumission valide, affiche sous le formulaire un résumé lisible du rendez-vous demandé (type, dates formatées avec le pipe `date`, adresse si à domicile).
6. **Envoi au serveur** : ajoute une collection `appointments` dans `json-server/fakeDb.json` et envoie le formulaire en `POST` via un service.

---

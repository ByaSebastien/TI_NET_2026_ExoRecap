## Exercice : connexion (login)

**Objectif :** mettre en place une connexion utilisateur dans une application Angular, en s'appuyant sur un json-server.

**Étapes :**

1. **Vérifier la réponse du serveur.** Contrôlez ce que renvoie l'URL `http://localhost:3000/login` de votre json-server.
2. **Créer un modèle** (interface ou classe) qui correspond à la structure de l'objet JSON reçu.
3. **Ajouter une méthode `login(form)` dans `userService`.**
    - Elle reçoit un objet contenant `email` et `password`.
    - Elle retourne un `Observable` du modèle créé à l'étape 2.
4. **Créer une page de login** avec un signal `form` qui contient les identifiants saisis. Au moment de la connexion, la page appelle le service et connecte l'utilisateur.

**Bonus :**

1. Après une connexion réussie, stocker l'utilisateur connecté dans un signal `currentUser`. La méthode `logout()` remet ce signal à `undefined`.
2. Faire en sorte que l'utilisateur reste connecté après un rafraîchissement de la page, en utilisant le `localStorage`.

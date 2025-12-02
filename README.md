MarkDown file használata:
# Cím
## Alcím
- Listaelem
**Félkövér szöveg**
`Kód`
#############################################################



# Hello DevOps App buildelés
Telepíti a függőségeket:
`npm install`

# App inditása
`node index.js`

sikeres indítás után ezt az üzenetlátod:
Server running at http://localhost:8080

leállítás: Ctrl + c

# Git ignore file létrehozása
Szükséges hogy csak azokat a fileokat verziókezeljük aminem a keretrendszer része /nem letölthető/
.gitignore file létrehozása
tartalma:
   - node_modules/
   - .env

# Docker
## Dockerfile létrehozása
új file docker néven
a file tartalma:
   - FROM node:18
   - WORKDIR /app
   - COPY package*.json ./
   - RUN npm install
   - COPY . .
   - EXPOSE 8080
   - CMD ["npm", "start"]

## Docker buildelése
`docker build -t hello-devops:v1 .`

## Docker inditása
`docker run -p 8080:8080 hello-devops:v1`

Az aplikációnk elindul a http://localhost:8080

## Indítás Dev Containerben

A projekt futtatható Visual Studio Code Dev Containers-ben vagy GitHub Codespaces-ben a `.devcontainer/devcontainer.json` konfiguráció alapján.

### VS Code (helyi gépen)
1. Telepítsd a **Docker Desktop**-ot és indítsd el.
2. Telepítsd a **Dev Containers** extensiont (Publisher: Microsoft).
3. Nyisd meg a projekt főkönyvtárát VS Code-ban (ahol az `index.js`, `package.json`, `Dockerfile` és `.devcontainer` mappa van).
4. Nyomd meg: `Ctrl+Shift+P` → *Dev Containers: Reopen in Container*.
5. A VS Code újraindul a konténerben, lefut az `npm install`.
6. Nyiss egy új terminált a VS Code-ban, és indítsd el az appot:
   ```bash
   npm start
   Értem, Dávid 🙂
Íme egy másolható README kiegészítés, ami lépésről-lépésre leírja, hogyan indítható a projekt Dev Containerben. Ez pont a 3.1-es feladathoz illik:

## Indítás Dev Containerben

A projekt futtatható Visual Studio Code Dev Containers-ben vagy GitHub Codespaces-ben a `.devcontainer/devcontainer.json` konfiguráció alapján.

### VS Code (helyi gépen)
1. Telepítsd a **Docker Desktop**-ot és indítsd el.
2. Telepítsd a **Dev Containers** extensiont (Publisher: Microsoft).
3. Nyisd meg a projekt főkönyvtárát VS Code-ban (ahol az `index.js`, `package.json`, `Dockerfile` és `.devcontainer` mappa van).
4. Nyomd meg: `Ctrl+Shift+P` → *Dev Containers: Reopen in Container*.
5. A VS Code újraindul a konténerben, lefut az `npm install`.
6. Nyiss egy új terminált a VS Code-ban, és indítsd el az appot:
   ```bash
   npm start

Böngészöben elérhető: http://localhost:8080.

### GitHub Codespaces (felhőben)
1. 	Nyisd meg a repót GitHubon.
2. 	Kattints a zöld Code gombra → Open with Codespaces.
3. 	A Codespaces automatikusan a  konfigurációt használja.
4. 	Nyiss egy terminált a Codespaces-ben, és indítsd el az appot: npm start

Böngészöben elérhető: http://localhost:8080.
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




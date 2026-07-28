# RE Learning Backend

# Tech Stack:
### Back-end
- ExpressJS
### Database
- PostgresSQL - Neon
### ORM
- Prisma


# Setup commands:

```
npm init -y
```

```
npm install express
```

```
npm install nodemon --save-dev
```
- nodemon used so we dont have to manually restart server after every save.

```
npx prisma init
```

```
npm install prisma --save-dev
```

```
npm install @prisma/client
```

```
npm install dotenv
```
- dotenv allows us to use the .env file so we can store environmental vars that we dont want to expose


```
npm prisma migrate dev --name "message_here"
```
- migrates prisma schema changes to DB


```
npx prisma generate
```
- Generates types used in prism schema


```
npm install jsonwebtoken
```
- Installs JWT

```
npm install zod
```
- Installs zod middleware. Used for validating requests against a schema


#Middleware
- Existsbetween request and response.
- Used to inspect modify or reject data.
- Auth, logging, error handling etc...
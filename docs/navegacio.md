# Arquitectura i navegació de l'aplicació

## 1. Organització de carpetes

El projecte segueix una arquitectura basada en la separació de responsabilitats. Els fitxers s'organitzen en carpetes segons la seva funció.

```text
src/app/
├── adapters/
│   └── recepta.adapter.ts
├── components/
│   ├── recepta-filtres/
│   └── recepta-llista/
├── config/
│   └── api.config.ts
├── guards/
│   └── auth.guard.ts
├── models/
│   ├── recepta.model.ts
│   └── recepta-api.model.ts
├── pages/
│   ├── receptes/
│   │   ├── receptes-page.component.ts
│   │   └── detall-recepta-page.component.ts
│   ├── favorits-page.component.ts
│   ├── favorits.routes.ts
│   ├── login-page.component.ts
│   └── privat-page.component.ts
├── services/
│   ├── auth.service.ts
│   └── receptes-api.service.ts
├── validators/
│   └── terme-existeix.validator.ts
├── app.component.ts
├── app.config.ts
└── app.routes.ts
```

## 2. Separació de responsabilitats

- **pages:** contenen les pàgines i seccions principals de l'aplicació.
- **components:** contenen elements reutilitzables de la interfície, com els filtres i la llista de receptes.
- **services:** gestionen la comunicació amb l'API i l'estat de l'autenticació.
- **models:** defineixen les estructures de dades de les receptes.
- **adapters:** transformen les dades rebudes de l'API al model intern.
- **guards:** protegeixen les rutes que necessiten autenticació.
- **validators:** contenen les validacions dels formularis.
- **config:** centralitza la configuració de l'API.

## 3. Navegació i lazy loading

La navegació es configura a `app.routes.ts` mitjançant Angular Router.

Les pàgines principals utilitzen `loadComponent` per carregar els components de manera diferida.

La secció de Favorits té el seu propi fitxer de rutes, `pages/favorits.routes.ts`, i es carrega mitjançant `loadChildren`.

Aquesta organització separa les rutes de cada secció i facilita el manteniment i l'ampliació de l'aplicació.

## 4. Estratègia de preloading

A `app.config.ts` s'ha configurat l'estratègia `PreloadAllModules` mitjançant `withPreloading(PreloadAllModules)`.

Aquesta estratègia permet carregar anticipadament les seccions configurades amb càrrega diferida, en segon pla, després de la navegació inicial.

## 5. Protecció de rutes

La ruta `/privat` està protegida mitjançant el guard funcional `authGuard`.

El servei `AuthService` gestiona l'estat de la sessió amb un signal d'Angular. Si l'usuari no està autenticat, el guard el redirigeix a la pàgina d'inici de sessió i conserva la ruta sol·licitada mitjançant el paràmetre `returnUrl`.
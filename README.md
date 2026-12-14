Comparto la estructura de carpetas de relatos de papel:



```text
RelatosDePapel/
├── public/                                          //Información pública del proyecto (Generalmente va el .ico del aplicativo)
│   └── logo.png
├── src/                                             //Carpeta de cuerpo principal, donde van todas las vistas
│   ├── assets/                                         //En esta carpeta se va a alojar todo el contenido multimedia (imagenes, fuentes, entre otros)
│   │   ├── fonts/                                         //Carpeta para agregar las fuentes
│   │   │   └── PlusJakartaSans-Medium.ttf
│   │   └── images/                                    //Carpeta para agregar todas las imágenes correspondientes
│   │       ├── users/                                    //Imágenes de usuario
│   │       │   ├── user1.webp
│   │       │   ├── user2.avif
│   │       │   └── user3.jpg
│   │       ├── imageLibrosPpal.png
│   │       └── star.png
│   ├── components/                                  //Carpeta para agregar todos los componentes que serán reutilizables
│   │   ├── Cards/                                       //Carpeta de componentes donde se van a alojar todas las Cards (tarjetas)
│   │   │   └── CardCollection/
│   │   ├── layout/                                    //Carpeta en la que se alojarán los componentes principales del layout (header, main, footer)
│   │   │   ├── header/                                  //Layout de header, va el encabezado principal de la pagina (header)
│   │   │   └── main/                                    //Layout donde se aloja el contenido de toda la pagina (main)
│   │   │   └── footer/                                  //Layout donde se aloja el pie de pagina (footer)
│   │   └── ui/                                       //Componentes de uso básico durante todo el desarrollo
│   │       ├── Button/                                 //Componente de botones
│   │       ├── GridSection/                            // contenedor que adapta cada componente principal. 4 grillas(movil) 8 grillas (tablet) 12 grillas (desktop)
│   │       ├── Info/                                   //Contenedor para añadir cualquier novedad o información de anuncio pequeño.
│   │       ├── Logo/                                   //Contenedor para añadir el logotipo de Relatos de Papel
│   │       ├── LogoDescription/                        //Componente para agregar un logo y una pequeña descripción. Ideal para pequeño anuncio.
│   │       ├── Search/                                 //Componente que contiene un buscador
│   │       ├── Stars/                                  //Componente de valoración por estrellas
│   │       └── Title/                                  //Componente para agregar todos los titulos de las paginas
│   ├── pages/                                      //Carpeta donde se va a alojar todas las vistas principales
│   │   └── home/                                   //Vista de home, donde proyectara la Landing Page
│   │       ├── components/                             //Componentes exclusivos de la vista de home
│   │       │   ├── BenefitsBar/                          //Componente que va a mostrar los beneficios que ofrece la empresa
│   │       │   ├── ExploreCollection/                    //Componente que va a mostrar la publicidad colección de libros en la Landing
│   │       │   └── Hero/                                 //Componente de presentación de la landing Page
│   │       ├── Home.css                            
│   │       └── Home.jsx                                //Componente de inicio
│   ├── routes/                                     //Carpeta de Componente que va a alojar el React Router
│   │   └── AppRouter.jsx                               //Componente React Router
│   ├── utils/                                      //Carpeta que alojará archivos js de utilidad
│   │   └── itemsMenu.js                              //Archivo que contendrá los datos de los items para el menú
│   ├── hooks/                                      //Carpeta que contendrá todos los hooks personalizados
│   ├── types/                                      //Carpeta que contendrá todos los componentes para cambio de idiomas
│   ├── App.css
│   ├── App.jsx                                //Componente App
│   ├── index.css                              //Archivo de estilos principales de la pagina
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

A continuación, se explica brevemente la información que contendrá cada una de las carpetas:

Carpetas principales:
- assets/ : Contiene las imágenes, fuentes y demás recursos para utilizar.
- components/ : Contiene todos los componentes de utilidad general para el desarrollo.
- Pages/: Contiene todas las vistas principales que va a tener el sistema.
- Routes/: Contiene el React Router
- Utils/: Contiene archivos de JavaScript que se puede usar para actividades especificas
- Hooks/: Contiene todos los hooks personalizados
- Types/: Contiene todos los componentes para el cambio de idiomas

La carpeta principal del grupo es Pages, donde va alojar todas las carpetas de uso principal. A continuación se muestra el mapa que contiene exclusivamente Pages:

```text
src/pages/
├── home/                   # (Ya la tienes - Landing Page)
├── catalogo/                # Vista principal de todos los libros y filtros
│   ├── components/
│   │   ├── FilterSidebar/  # Filtros por género, precio, autor
│   │   └── SortBar/        # Ordenar por precio, popularidad, etc.
│   ├── Catalog.jsx
│   └── Catalog.css
├── libro/             # Vista al hacer clic en un libro específico
│   ├── components/
│   │   └── BookReviews/    # Reseñas y calificaciones del libro
│   ├── BookDetail.jsx
│   └── BookDetail.css
├── carrito/                   # Vista del carrito de compras completo
│   ├── components/
│   │   └── CartSummary/    # Resumen de subtotal, envío y botón pagar
│   ├── Cart.jsx
│   └── Cart.css
├── checkout/               # Vista de formulario de envío y pago
│   ├── Checkout.jsx
│   └── Checkout.css
└── notFound/               # Página 404 por si entran a una ruta inválida
    └── NotFound.jsx
```

Se acordó entonces con el grupo de trabajo lo siguiente:

- Landing: Cristian
- Inicio de sesión: Cristian
- Página principal: Fabian
- Detalle del libro: Gina
- Carrito: Jair
- Checkout: Camilo
- Perfil: Camilo

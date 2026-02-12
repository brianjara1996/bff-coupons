<div align='left'>
  <img alt="TiimiitLogo" width="180" height="auto" src="https://d1dq91zatgtr9n.cloudfront.net/logos/logoFull.svg" />
</div>

<div align="center">
    <img alt="Nestjs-logo" width="250" height="auto" src="https://d1dq91zatgtr9n.cloudfront.net/logos/logo-nestjs.svg" />
</div>

<div align="center">

# NestJS Template BFF

</div>

<div align="center">
    <img src="https://img.shields.io/static/v1.svg?style=flat&label=NodeJS&message=v18.20.4&labelColor=339933&color=757575&logoColor=FFFFFF&logo=Node.js" alt="Node.js"/>
    <img src="https://img.shields.io/static/v1.svg?style=flat&label=NPM&message=v10.9.0&labelColor=CB3837&logoColor=FFFFFF&color=757575&logo=npm" alt="Npm"/>
    <img src="https://img.shields.io/static/v1.svg?style=flat&label=NestJS&message=v10.4.8&labelColor=E0234E&logoColor=FFFFFF&color=757575&logo=Nestjs" alt="NestJS"/>
    <img src="https://img.shields.io/static/v1.svg?style=flat&label=release&message=v1.2.1&labelColor=gray&logoColor=FFFFFF&color=blue" alt="Release"/>
    <br/> 
</div>
<br/>
<p>NestJS es un framework progresivo de Node.js para la creación de aplicaciones eficientes, confiables y escalables del
lado del servidor, el cual está construido y es completamente compatible con TypeScript y JavaScript, combinando
elementos de la programación orientada a objetos, programación funcional y programación reactiva funcional.</p>

- `Extensibilidad`: Gracias a su arquitectura modular, es flexible y nos permite utilizar las otras bibliotecas
  existentes en nuestro proyecto.

- `Arquitectura`: Tiene una arquitectura de proyecto que proporciona capacidad de prueba, escalabilidad y mantenimiento
  sin mucho esfuerzo.

- `Versatilidad`: Proporciona un ecosistema adaptable, el cual está desarrollado para crear todo tipo de aplicaciones
  del lado del servidor.

- `Progresividad`: Hace uso de las últimas funciones de JavaScript e implementa soluciones maduras y patrones de diseño
  en el desarrollo de software.

### Backend For Frontend (BFF)

- `Transaccionalidad`: Orquestación de servicios. El BFF es responsable de orquestar la llamada a los distintos
  servicios y manejarlos transaccionalmente de manera transparente para el cliente.

- `Performance`: Reduce envío de datos. Las API's del BFF se diseñó tomando como base los requerimientos de las
  pantallas y solo se expondrán los datos que requieran las mismas.<br/>
  Sesión de usuario / caché. Puede manejar caché de sesión para la experiencia del frontend.

- `Seguridad`: Reduce exposición de datos sensibles. El BFF contiene API's que filtran estos datos y solo se exponen los
  datos necesarios.<br/>
  Gestión de tokens. El BFF es quien se encarga del almacenamiento y gestiona la renovación del access-token.

## Glosario

- [📝 Requerimientos básicos](#basic-requirements)
- [🛠️ Instalar dependencias](#install-dependencies)
- [⚙️ Configuración](#configurations)
- [💻 Scripts](#scripts)
- [📚 Swagger](#swagger-info)
- [🐳 Docker](#docker)
- [🧰 Toolkit](https://gitlab.com/arquitectura-prisma/arquitectura/global_libraries/nestjs-toolkit)
- [📤 Commits](#commits)
- [📄 Changelog](./CHANGELOG.md)

---

<a name="basic-requirements"></a>

## 📝 Requerimientos básicos

- NodeJS v20.12.2 or higher ([Download](https://nodejs.org/es/download/))
- YARN v1.22.22 or higher
- NPM v10.9.0 or higher
- NestJS v10.4.8 or higher ([Documentación](https://nestjs.com/))

<a name="install-dependencies"></a>

## 🛠️ Instalar dependencias

> ⚠️ Antes de instalar las dependencias, es requerido realizar la configuración de la registry de **AWS CodeArtifacts**
> de manera local siguiendo los pasos que se encuentra en la [Documentación](https://doc-arq.dev.prismamp.com/docs/devops/code_artifact/local_usage/package_manager/npm).

```
 yarn install
```

```
 npm install
```

<a name="configurations"></a>

## ⚙️ Configuración

Este starter viene con el archivo **.env.example** y **.env.test**, el cual contiene las configuraciones básicas para
que funcione la aplicación.

Para el entorno de desarrollo local, es necesario contar con un archivo **.env.dev** del cual se puede utilizar el
archivo de ejemplo para generarlo.

```sh
# SERVER
APP_STAGE=local
PORT=8080
API_PREFIX=BFF-PRISMA
CONTEXT=v1
ORIGINS=http://localhost:3000,http://localhost:8080
ALLOWED_HEADERS=Content-Type,Authorization,Set-Cookie,Access-Control-Allow-Origin,Access-Control-Allow-Credentials,Cache-Control,Pragma
ALLOWED_METHODS=GET,HEAD,PUT,POST,DELETE,PATCH,OPTIONS
#PROPAGATE_HEADERS=x-custom-header
CORS_ENABLED=true
CORS_CREDENTIALS=true
CSRF_SECRET='replace-myPassPhrase$ecret123'

# HEALTH
SKIP_HEALTH_CHECKS=observability

# SWAGGER ENVIRONMENTS
SWAGGER_PATH=docs
SWAGGER_ENABLED=true

# TRACING
TRACING_ENDPOINT=http://docker:4318/v1/traces

# LOGGER
LOG_OBFUSCATE=http_request_headers['authorization'],http_request_headers['apiKey']
LOG_EXCLUDE_CONTENT_TYPE=application/pdf,application/x-download

# OBSERVABILITY
OBSERVABILITY_INDEX_NAME=nestjs-template-bff
OBSERVABILITY_NODE=http://docker:9200
OBSERVABILITY_NODE_USERNAME=admin
OBSERVABILITY_NODE_PASSWORD=admin
OBSERVABILITY_DOCUMENT_OBFUSCATE=headers.request['authorization'],headers.request['apiKey']

# PARAMS
TEST_KEY="testKeyEnv-example"

# SERVICES
NESTJS_API_URL=https://nestjs-ms-dev.prismamp.com/v1/nestjs-template
NESTJS_API_URL_LIVENESS=/v1/nestjs-template/health/liveness

# AUTH AZURE AD
AZURE_AD_CLIENT_ID=_REPLACE_WITH_YOUR_CLIENT_ID_
AZURE_AD_TENANT_ID=_REPLACE_WITH_YOUR_TENANT_ID_
AZURE_AD_SCOPES=_REPLACE_WITH_YOURS_SCOPES_
```

<details>
<summary>💬 Para ver en detalle todas las propiedades de la configuración, hace click acá.</summary>

#### Server

`APP_STAGE`: Es el stage donde está corriendo la aplicación. El value `local` está apuntado para el desarrollo local,
mientras que `test` está destinado para cuando se ejecutan los tests y el resto de los valores se utilizan para los
entornos de la aplicación desplegada.

- Type: `String`
- Default: `local`
- Values: `local | test | snd | dev | qa | homo | prod`

`PORT`: Es el puerto por el cual va a correr el servidor.

- Type: `Number`
- Default: `8080`

`API_PREFIX`: Es el prefijo que hace referencia a la api, y alimenta otros módulos, como es el de los filter exceptions.

- Type: `String`
- Default: `BFF-PRISMA`

`CONTEXT`: Es el contexto el que se puede acceder a la API del servidor, de esta manera no se exponen los endpoints en
la ruta principal de la aplicación. Se escribe sin el `/` (slash).

- Type: `String`
- Default: `v1`

`ORIGINS`: Es una whitelist para que la aplicación sólo pueda ser consumida por urls confiables y evitar cualquier tipo
de solicitudes no deseadas y maliciosas. Debes escribir las urls separadas por una coma.

- Type: `String`
- Default: `http://localhost:3000,http://localhost:8080`

`ALLOWED_HEADERS`: Parámetros que va a recibir por el header en los request.

- Type: `String`
- Default: `Content-Type,Authorization,Set-Cookie,Access-Control-Allow-Origin,Access-Control-Allow-Credentials,Cache-Control,Pragma`

`ALLOWED_METHODS`: Métodos http disponibles para el cors

- Type: `String`
- Default: `GET,HEAD,PUT,POST,DELETE,PATCH,OPTIONS`

`PROPAGATE_HEADERS`: Lista de headers que desea propagar en la respuesta del controller.

- Type: `String`
- Example: `x-custom-header,x-custom-header-2,x-custom-header-n`

`CORS_ENABLED`: Habilita o deshabilita el uso de CORS en el servidor.

- Type: `Boolean`
- Default: `true`

`CORS_CREDENTIALS`: Habilita o deshabilita el uso de las credenciales en las peticiones CORS en el servidor.

- Type: `Boolean`
- Default: `true`

`CSRF_SECRET`: Frase para firmar las cookies. Revisar la documentación.

- Type: `String`

### Health

`SKIP_HEALTH_CHECKS`: Lista de servicios predefinida por arquitectura para skipear los ping checks del readiness,
si no se requiere realizar un skipeo, lo recomendable es remover la variable y su configuración.

- Type: `String[]`
- Values: `storage | memory | observability`
- Example: `storage,memory`
- Default: `observability`

### Tracing

`TRACING_ENDPOINT`: Endpoint del colector de OTEL para la traza distribuida, compatible con AWS X-RAY

- Type: `String`
- Default: `http://docker:4318/v1/traces`
- Values: `http://open-telemetry-collector-collector.otel:4318/v1/traces | http://docker:4318/v1/traces | http://localhost:4318/v1/traces`

#### Logger

`LOG_OBFUSCATE`: Campos de los logs a no imprimir separados con comas.

- Type: `String`
- Default: `http_request_headers['authorization'],http_request_headers['apiKey']`

`LOG_EXCLUDE_CONTENT_TYPE`: Lista de `content-type` que se debe excluir en el response body de los logs

- Type: `String`
- Default: `application/pdf,application/x-download`

#### Observability

`OBSERVABILITY_INDEX_NAME`: Es el nombre del índice para **OpenSearch** o **ElasticSearch**

- Type: `String`
- Default: `nestjs-template-bff`

`OBSERVABILITY_NODE`: Endpoint del servicio para enviar los documentos para **OpenSearch** o **ElasticSearch**

- Type: `String`
- Default: `http://localhost:9200`

`OBSERVABILITY_DOCUMENT_OBFUSCATE`: Lista de paths para ofuscar los datos sensibles que se envian a **OpenSearch** o **ElasticSearch**

- Type: `String`
- Default: `headers.request['authorization'],headers.request['apiKey']`

#### Swagger

`SWAGGER_PATH`: Define la ruta de la documentación **Swagger**, se escribe sin el `/` (slash).

- Type: `String`
- Default: `docs`

`SWAGGER_ENABLED`: Habilitar o deshabilitar la documentación **Swagger** de los endpoints del servidor.

- Type: `Boolean`
- Default: `true`

#### Params, Services y Otros environments

A modo de ejemplo, se pueden cargar todas las variables de entorno que requieras, es importante seguir con el esquema
de `key:value` para configurarlas.

```
# PARAMS
TEST_KEY="testKeyEnv-dev"

# SERVICES
NESTJS_API_URL=https://nestjs-ms-dev.prismamp.com/v1/nestjs-template
NESTJS_API_URL_LIVENESS=/v1/nestjs-template/health/liveness

# AUTH AZURE AD
AZURE_AD_CLIENT_ID=_REPLACE_WITH_YOUR_CLIENT_ID_
AZURE_AD_TENANT_ID=_REPLACE_WITH_YOUR_TENANT_ID_
AZURE_AD_SCOPES=_REPLACE_WITH_YOURS_SCOPES_
```

</details>

Este proyecto utiliza el módulo `@nestjs/config`, el cual centraliza todas las variables de entorno en un solo lugar y
te permite consumirlas como **typing** para evitar errores de typo, como asi también evitar usar el **process.env** en
todo el proyecto, lo que te permite darle soporte más fácil si se requiere cambiar el **KEY** de la variable de entorno.

También cuenta con un validador de variables de entorno, que nos permite validar el tipo de dato y si es requerido o no
dicha variable.

Todos estos features los podemos encontrar en la carpeta **./src/config**, en dicha carpeta podemos encontrar el archivo
**environments.ts** que es un manejador de env files dependiendo el **NODE_ENV** que tenga nuestra aplicación.

<a name="scripts"></a>

## 💻 Scripts

Inicia la aplicación en modo desarrollo

```
yarn start:dev
```

```
npm run start:dev
```

Inicia los test con coverage

```
yarn test
```

```
npm run test
```

Realiza el build de la aplicación

```
yarn build
```

```
npm run build
```

Inicia la aplicación en modo productivo

```
yarn start
```

```
npm run start
```

#### Otros scripts

Formatea el código

```
yarn format
```

```
npm run format
```

Eslintea el código

```
yarn lint
```

```
npm run lint
```

<a name="swagger-info"></a>

## 📚 Swagger

El proyecto cuenta con un **Swagger** (OpenAPI 3.0.0) que tiene documentado los endpoints con sus definiciones.

Para expandir la documentación, es importante aplicar los decoradores correspondientes a la
aplicación. [NestJS OpenApi](https://docs.nestjs.com/openapi/introduction)

Esta documentación puede ser activada o desactivada desde la configuración por medio las variables de entorno del
proyecto.

```sh
SWAGGER_PATH=docs
SWAGGER_ENABLED=true
```

#### Visualizar el Swagger

Acceso a la documentación de los endpoints:

- Schema: `<http|https>://<server_url><:port>/<app-context>/<swagger-path>`
- Default: `http://localhost:8080/v1/docs`

#### Exportar el swagger en JSON

Se puede exportar la documentación a un **JSON** agregando el sufijo **-json** al path definido.

- Schema: `<http|https>://<server_url><:port>/<app-context>/<swagger-path>-json`
- Default: `http://localhost:8080/v1/docs-json`

<a name="docker"></a>

## 🐳 Docker

El proyecto cuenta con un `dockerfile` y un `docker-compose.yml` de base, listo para utilizar y expandir sus
capacidades.

### Docker Build

Schema: `docker build . -t <user-docker>/<app-name>`

### Docker Compose

Schema: `docker run -d -p 8080:8080 --env-file .env <user-docker>/<app-name>`

### Ejemplo

```
docker build -t nestjs-template .
docker run -d -p 8080:8080 --env-file .env nestjs-template
```

```
docker build -t nestjs-template .
docker run -it -p 8080:8080 --env-file .env nestjs-template
```

<a name="commits"></a>

## 📤 Commits

Para los mensajes de commits se toma como
referencia [`conventional commits`](https://www.conventionalcommits.org/es/v1.0.0/#resumen), el cual termina impactando
con el versionado del código, ya que está relacionado con [SemVer](https://semver.org/lang/es/), y todos los commits se
van a ver reflejados en el `CHANGELOG.md` (generado solamente en release), excepto los de tipo de commit `build`, `perf`,
`ci`, `style` y `revert`.

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

- **type:** chore, docs, feat, fix, refactor, test (más comunes)
- **scope:** indica la página, componente, funcionalidad, etc.
- **description:** comienza en minúsculas y no debe superar los 72 caracteres.

### Schema de SemVer

#### Release

- Schema: v[**MAJOR**].[**MINOR**].[**PATCH**]
- Ejemplo: v2.1.0

#### Pre-release

- Schema: v[**MAJOR**].[**MINOR**].[**PATCH**]-beta.[**COUNT**]
- Ejemplo: v2.1.1-beta.2

### Ejemplos de commits

```
git commit -m "feat(myComponent): add new component"
```

```
git commit -m "chore(myComponent): work continues with myComponent"
```

```
git commit -m "fix(myComponent): resolve problem with myComponent"
```

```
git commit -m "test(myComponent): add unit and integration tests"
```

```
git commit -m "docs(readme): add documentantion to readme"
```

### Commit Breaking change

```
git commit -am 'feat(myComponent)!: removed component'
```

## 📄 Changelog

Todos los cambios notables de este proyecto se documentarán en el archivo [Changelog](./CHANGELOG.md).

---

<br/>
<div align="center">
    <p>
      <br/><img src="https://d1dq91zatgtr9n.cloudfront.net/logos/logoIcon.svg" width="84" alt="TiimiitIcon" /><br/>
      Made with ❤
    </p>
</div>

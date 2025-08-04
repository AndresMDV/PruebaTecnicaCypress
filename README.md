# 🧪 Prueba Técnica - Testing con Cypress

## 📋 Descripción

Proyecto de automatización de pruebas end-to-end desarrollado como prueba técnica. Implementa testing de aplicaciones web utilizando Cypress con Cucumber para BDD (Behavior Driven Development).

## 🛠️ Tecnologías Utilizadas

### **Core Technologies**
- **Cypress** `14.5.3` - Framework de testing end-to-end
- **TypeScript** `5.8.3` - Tipado estático para JavaScript
- **Cucumber** `22.2.0` - Framework BDD para especificaciones de comportamiento

### **Testing & Development**
- **@badeball/cypress-cucumber-preprocessor** - Integración de Cucumber con Cypress
- **@bahmutov/cypress-esbuild-preprocessor** - Preprocesador para TypeScript
- **esbuild** `0.25.8` - Bundler rápido para TypeScript
- **Mochawesome** - Generador de reportes HTML elegantes

### **Estructura del Proyecto**
```
pruebaTecnicaCypress/
├── cypress/
│   ├── e2e/                    # Tests end-to-end
│   ├── tests/                  # Tests organizados por funcionalidad
│   │   ├── login/             # Tests de autenticación
│   │   └── e2e/               # Tests de flujos completos
│   ├── support/                # Configuración y comandos personalizados
│   ├── fixtures/               # Datos de prueba
│   ├── screenshots/            # Capturas de pantalla
│   └── videos/                 # Grabaciones de ejecución
├── cypress.config.ts           # Configuración principal
└── package.json                # Dependencias y scripts
```

## 🚀 Comandos de Ejecución

### **Ejecución Interactiva**
```bash
# Abrir Cypress en modo interactivo
npm run test

# Abrir Cypress con Chrome específicamente
npm run test:chrome
```

### **Ejecución Headless (CI/CD)**
```bash
# Ejecutar todos los tests en modo headless
npm run test:headless

# Ejecutar con Chrome en modo headless
npm run test:headless:chrome
```

### **Tests Específicos**
```bash
# Ejecutar tests de login
npm run test:login:chrome

# Ejecutar tests de flujo completo
npm run test:e2e:chrome
```

### **Ejecución Directa con npx**
```bash
# Ejecutar un feature específico
npx cypress run --spec "cypress/tests/login/login.feature" --browser chrome

# Ejecutar todos los features
npx cypress run --browser chrome
```

## 📊 Reportes

### **Mochawesome Reports**
- **Ubicación:** `cypress/reports/`
- **Formato:** HTML + JSON
- **Características:** Reportes visuales elegantes con screenshots y videos integrados

### **Configuración de Reportes**
```typescript
reporter: 'mochawesome',
reporterOptions: {
  reportDir: 'cypress/reports',
  reportFilename: 'report',
  overwrite: false,
  html: true,
  json: true,
  embeddedScreenshots: true,
  inlineAssets: true
}
```
## 🔧 Configuración del Entorno

### **Requisitos Previos**
- Node.js `>= 18.0.0`
- npm `>= 8.0.0`

### **Instalación**
```bash
# Clonar el repositorio
git clone <repository-url>
cd pruebaTecnicaCypress

# Instalar dependencias
npm install
```

### **Configuración de TypeScript**
- Configuración optimizada para Cypress
- Soporte completo para Cucumber
- Tipado estático para mejor desarrollo

## 🎨 Estructura de Features

### **Ejemplo de Feature File**
```gherkin
Feature: Login Functionality

Scenario: Login exitoso
  Given Ingreso a la pagina "ingresar el codigo de seguridad"
  When Ingreso el codigo de seguridad correcto
  And Hago click en el boton de ingresar
  Then El sistema me muestra los datos filtrados
```

## 📝 Notas de Desarrollo

- **Patrón Page Object:** Implementado para mejor mantenibilidad
- **Comandos Personalizados:** Reutilización de código común
- **Data-Driven Testing:** Uso de fixtures para datos de prueba
- **Responsive Testing:** Compatible con diferentes resoluciones

---

## 👨‍💻 Autor

**AndresMDV** - Desarrollador de Testing Automation

---

*Desarrollado como prueba técnica para demostrar habilidades en automatización de pruebas con Cypress y Cucumber.* 
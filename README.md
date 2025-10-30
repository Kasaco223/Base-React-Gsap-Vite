# 🚀 Plantilla React + Vite + GSAP

¡Bienvenido a esta plantilla para crear sitios web interactivos con React, Vite y GSAP! Este proyecto está configurado para que puedas comenzar rápidamente a desarrollar experiencias web con animaciones fluidas y atractivas.

## 🌟 Características

- ⚡ **Desarrollo ultrarrápido** con Vite
- 🎨 **Animaciones poderosas** con GSAP (GreenSock Animation Platform)
- 🧱 **Componentes React** con TypeScript para un desarrollo más seguro
- 🛠️ **Configuración optimizada** para producción
- 🔍 **Linting** con ESLint para un código limpio y consistente
- 📱 **Diseño responsive** listo para móviles
- 🎨 **Soporte para múltiples estilos** (CSS Modules, Styled Components, etc.)

## 🚀 Cómo empezar

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/Kasaco223/Base-React-Gsap-Vite.git
   cd Base-React-Gsap-Vite
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   # o
   yarn
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

4. **Abre tu navegador** en `http://localhost:5173`

## 🎯 Ejemplos de animaciones con GSAP

### 1. Animación básica de un elemento

```jsx
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

function AnimatedBox() {
  const boxRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!boxRef.current) return;
    
    gsap.from(boxRef.current, {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      rotation: 360
    });
  }, []);

  return (
    <div 
      ref={boxRef}
      className="animated-box"
    >
      ¡Hola GSAP!
    </div>
  );
}
```

### 2. ScrollTrigger para animaciones al hacer scroll

```jsx
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registra el plugin de ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function ScrollComponent() {
  const sectionRef = useRef<HTMLElement>(null);
  
  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    
    gsap.from(sectionRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        markers: process.env.NODE_ENV === 'development' // Muestra marcadores en desarrollo
      },
      opacity: 0,
      y: 100,
      duration: 1,
      ease: 'power2.out'
    });
    
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={sectionRef} className="scroll-section">
      <h2>Sección animada</h2>
      <p>Este contenido se anima al hacer scroll.</p>
    </section>
  );
}
```

### 3. Timeline para secuencias de animación

```jsx
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

function TimelineExample() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    
    tl.from('.box', {
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8
    })
    .to('.box', {
      x: 100,
      rotation: 180,
      stagger: 0.1,
      duration: 1
    });
    
    return () => tl.kill();
  }, []);
  
  return (
    <div ref={containerRef} className="timeline-container">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="box">
          Caja {item}
        </div>
      ))}
    </div>
  );
}
```

## 🛠 Personalización avanzada

### 1. Configuración de GSAP

Puedes configurar GSAP globalmente en tu aplicación. Crea un archivo `src/utils/gsapConfig.ts`:

```typescript
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar plugins
gsap.registerPlugin(ScrollTrigger);

// Configuración global de GSAP
gsap.config({
  autoSleep: 60,
  force3D: true,
  nullTargetWarn: false,
});

// Configuración global de ScrollTrigger
ScrollTrigger.config({
  ignoreMobileResize: true,
  autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
});

export { gsap, ScrollTrigger };
```

### 2. Custom Hooks para GSAP

Crea hooks personalizados para reutilizar lógica de animación. Por ejemplo, `src/hooks/useGsapAnimation.ts`:

```typescript
import { useLayoutEffect, useRef, MutableRefObject } from 'react';
import { gsap } from 'gsap';

type AnimationConfig = {
  from: gsap.TweenVars;
  to?: gsap.TweenVars;
  timeline?: gsap.core.Timeline;
  scrollTrigger?: gsap.TweenVars['scrollTrigger'];
};

export function useGsapAnimation<T extends HTMLElement>(
  config: AnimationConfig
): MutableRefObject<T | null> {
  const elementRef = useRef<T>(null);
  
  useLayoutEffect(() => {
    if (!elementRef.current) return;
    
    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        ...config.from,
        scrollTrigger: config.scrollTrigger
      };
      
      if (config.timeline) {
        config.timeline.from(elementRef.current, vars);
      } else if (config.to) {
        gsap.to(elementRef.current, config.to);
      } else {
        gsap.from(elementRef.current, vars);
      }
    }, elementRef);
    
    return () => ctx.revert();
  }, [config]);
  
  return elementRef;
}
```

### 3. Estructura recomendada para componentes animados

```
src/
├── components/
│   ├── AnimatedComponent/
│   │   ├── index.tsx          # Exportación principal
│   │   ├── AnimatedComponent.tsx  # Lógica del componente
│   │   ├── animations.ts      # Definiciones de animaciones
│   │   ├── styles.module.css  # Estilos con CSS Modules
│   │   └── types.ts           # Tipos específicos del componente
```

### 4. Optimización de rendimiento

1. **useGSAP Hook** (recomendado para GSAP 3.12+):
   ```bash
   npm install @gsap/react
   ```
   
   ```typescript
   import { useGSAP } from '@gsap/react';
   
   function Component() {
     const container = useRef<HTMLDivElement>(null);
     
     useGSAP(() => {
       // Las animaciones aquí se limpian automáticamente
       gsap.to('.box', { x: 100 });
     }, { scope: container });
     
     return <div ref={container}>...</div>;
   }
   ```

2. **Memoización de componentes** para evitar re-renders innecesarios

3. **Uso de `will-change`** para propiedades que se animarán

## 🔄 Haciendo push a tu repositorio

1. **Configura tu repositorio remoto**
   ```bash
   # Verifica el repositorio remoto actual
   git remote -v
   
   # Si necesitas cambiar la URL del remoto
   git remote set-url origin https://github.com/tu-usuario/tu-repositorio.git
   ```

2. **Prepara tus cambios**
   ```bash
   # Añade todos los archivos modificados
   git add .
   
   # O añade archivos específicos
   git add archivo1.js archivo2.css
   ```

3. **Haz commit de tus cambios**
   ```bash
   git commit -m "feat: añade ejemplos de animaciones y documentación"
   ```

4. **Haz pull antes de push** (para evitar conflictos)
   ```bash
   git pull origin main  # o tu rama principal
   ```

5. **Sube tus cambios**
   ```bash
   # Para la primera vez
   git push -u origin main
   
   # Para subidas posteriores
   git push
   ```

## 🛠 Scripts disponibles

- `dev`: Inicia el servidor de desarrollo
- `build`: Construye la aplicación para producción
- `preview`: Previsualiza la compilación de producción localmente
- `lint`: Ejecuta ESLint
- `lint:fix`: Intenta corregir automáticamente problemas de linting

## 📦 Dependencias principales

- React 18+
- TypeScript 5+
- Vite 4+
- GSAP 3.12+
- ESLint 8+
- Prettier (opcional, pero recomendado)

## 📚 Recursos útiles

- [Documentación oficial de GSAP](https://greensock.com/docs/)
- [GSAP + React](https://greensock.com/react/)
- [Documentación de Vite](https://vitejs.dev/)
- [Documentación de React](https://react.dev/)
- [Curso de GSAP](https://greensock.com/learning/)

## 🤝 Contribución

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Haz commit de tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Haz push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

✨ **¡Diviértete creando increíbles animaciones con GSAP!** ✨
```

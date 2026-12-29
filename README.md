# Arista Mobile · Catálogo iPhone

## Desarrollo
`npm ci`, `npm run dev`, `npm run lint`, `npm run build`.

## Administración
Abrir `/#admin` o el enlace Administración del pie. Sin configuración Firebase se muestra únicamente el catálogo demostrativo; la administración queda bloqueada y requiere autenticación y permisos reales. No usarlo en un comercio real sin configurar Firebase y el número de WhatsApp.

## Activación real (Firebase)
1. Crear o elegir un proyecto Firebase autorizado, habilitar Authentication (correo y contraseña) y Firestore. Crear la app web.
2. Crear el usuario administrador en Authentication. En Firestore, con la consola (no desde clientes), crear el documento `admins/{UID del usuario}` con un campo descriptivo, p. ej. `role: "admin"`.
3. Publicar exactamente las reglas de `firestore.rules` desde la consola Firebase o `firebase deploy --only firestore:rules --project ID` usando Firebase CLI autenticada. No usar reglas abiertas. El catálogo y los datos comerciales son públicos; solo usuarios incluidos en admins pueden modificarlos.
4. Configurar las cuatro variables FIREBASE de `.env.example` en Vercel (y .env.local para desarrollo). Volver a desplegar. No publicar credenciales privadas. El inventario arranca vacío. Desde el panel protegido se puede cargar el catálogo demostrativo existente o crear equipos reales. Configurar nombre, WhatsApp y redes desde Ajustes.
5. Fotos: pegar URLs HTTPS (Cloudinary recomendado). Para subida directa, opcionalmente configurar un preset de subida unsigned restringido a imágenes, tamaño/formato y carpeta; añadir CLOUDINARY_CLOUD_NAME y CLOUDINARY_UPLOAD_PRESET en Vercel. Los presets unsigned son visibles y pueden ser abusados: supervisar cuotas y usar subida por URL o un backend con firma si el riesgo no es aceptable. Nunca exponer el API secret.
6. En modo demo, WhatsApp sin un número configurado abre el selector de destinatario (no envía nada automáticamente). En producción, configurar el número comercial completo y verificar con una consulta real.

En Firebase, los cambios del catálogo se sincronizan en tiempo real. El plan canje prepara un mensaje de consulta, no promete una cotización automática. Los estados son Disponible, Sin stock y Por pedido. Los estados anteriores Reservado y Vendido se interpretan como Sin stock hasta editar el producto; publicar las reglas actualizadas al activar Firebase.

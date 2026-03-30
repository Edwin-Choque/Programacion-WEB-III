/*
13. Proporcione un ejemplo concreto donde el anidamiento de promesas se puede
reescribir mejor con async/await haciendo el código más limpio y mantenible.
*/


/*
Escenario: Sistema de análisis de datos de usuario
Imagina que necesitas:

Obtener perfil de usuario

Con sus amigos, obtener sus publicaciones

De cada publicación, obtener los comentarios

De los comentarios, obtener los likes

Calcular estadísticas de engagement
*/

async function analizarEngagement(userId) {
  try {
    console.log('🚀 Iniciando análisis de engagement...\n');
    
    // Paso 1: Obtener usuario
    const usuario = await obtenerUsuario(userId);
    console.log('✓ Usuario obtenido:', usuario.nombre);
    
    // Paso 2: Obtener amigos
    const usuarioConAmigos = await obtenerAmigos(usuario);
    console.log(`✓ ${usuarioConAmigos.amigosDetalle.length} amigos encontrados`);
    
    // Paso 3: Procesar cada amigo en paralelo
    const amigosProcesados = await Promise.all(
      usuarioConAmigos.amigosDetalle.map(async (amigo) => {
        // Obtener publicaciones del amigo
        const amigoConPublicaciones = await obtenerPublicaciones(amigo);
        console.log(`  ✓ ${amigo.nombre}: ${amigoConPublicaciones.publicaciones.length} publicaciones`);
        
        // Procesar cada publicación en paralelo
        const publicacionesProcesadas = await Promise.all(
          amigoConPublicaciones.publicaciones.map(async (publicacion) => {
            // Obtener comentarios de la publicación
            const publicacionConComentarios = await obtenerComentarios(publicacion);
            console.log(`    ✓ Publicación ${publicacion.id}: ${publicacionConComentarios.comentarios.length} comentarios`);
            
            // Procesar cada comentario en paralelo
            const comentariosConLikes = await Promise.all(
              publicacionConComentarios.comentarios.map(async (comentario) => {
                const comentarioConLikes = await obtenerLikes(comentario);
                console.log(`      ✓ Comentario: ${comentarioConLikes.likes} likes`);
                return comentarioConLikes;
              })
            );
            
            // Calcular total de likes para esta publicación
            const totalLikes = comentariosConLikes.reduce((sum, c) => sum + c.likes, 0);
            
            return {
              ...publicacionConComentarios,
              comentarios: comentariosConLikes,
              totalLikes
            };
          })
        );
        
        // Calcular total de likes para este amigo
        const totalLikes = publicacionesProcesadas.reduce((sum, p) => sum + p.totalLikes, 0);
        
        return {
          ...amigoConPublicaciones,
          publicaciones: publicacionesProcesadas,
          totalLikes
        };
      })
    );
    
    // Paso 4: Calcular estadísticas finales
    const engagementTotal = amigosProcesados.reduce((sum, a) => sum + a.totalLikes, 0);
    const promedioEngagement = engagementTotal / amigosProcesados.length;
    
    console.log('\n📊 RESULTADOS:');
    console.log(`Engagement total: ${engagementTotal} likes`);
    console.log(`Promedio por amigo: ${promedioEngagement.toFixed(2)} likes`);
    
    // Mostrar ranking de amigos
    console.log('\n🏆 Ranking de amigos:');
    amigosProcesados
      .sort((a, b) => b.totalLikes - a.totalLikes)
      .forEach((amigo, index) => {
        console.log(`  ${index + 1}. ${amigo.nombre}: ${amigo.totalLikes} likes`);
      });
    
    return {
      usuario: usuarioConAmigos,
      amigos: amigosProcesados,
      engagementTotal,
      promedioEngagement
    };
    
  } catch (error) {
    console.error('\n❌ Error en el análisis:', error.message);
    throw error;
  }
}

// Ejecutar
analizarEngagement(1);
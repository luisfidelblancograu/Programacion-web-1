// Estrategias de rendering en Next.js
// SSR (Server Side Rendering) --> Datos en tiempo real (Peor performance, se actualiza en cada request) 
// SSG (Static Site Generation) --> Contenido estatico (Mejor performance, se genera en build time)
// ISR (Incremental Static Regeneration) --> Contenido semi-dinamico (Performance medio, se actualiza cada X segundos)

import React from 'react';
import PostCard from '../../components/PostCard';

// 1. SSR (Server Side Rendering)
async function loadPostsSSR() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', 
    { 
      cache: 'no-store' // Siempre actualizado, sin cache
    });

  await new Promise((resolve) => setTimeout(resolve, 3000)); // Simular retardo de 3 segundos

  return res.json();

}

// 2. SSG (Static Site Generation)
async function loadPostsSSG() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts',
    {
      cache: 'force-cache' // Siempre cacheado, se genera en build time
    });
  return res.json();
}

// 3. ISR (Incremental Static Regeneration)
async function loadPostsISR() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts',
    {
      next: { revalidate: 3600 } // Se actualiza cada hora (3600 segundos)
    });
  return res.json();
}

async function PostsPages() {
  const posts = await loadPostsSSR(); // Cambiar entre loadPostsSSR, loadPostsSSG, loadPostsISR para probar cada estrategia

  return (
    <div>
      {
        posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))
      }
    </div>
  );
}

export default PostsPages;
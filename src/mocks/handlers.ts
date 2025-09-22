
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('/api/identity', async ({ request }) => {
    const { documento } = await request.json();
    const nombre = documento === '30261247' ? 'Rocío Miranda Díaz' : 'Cliente';
    return HttpResponse.json({ nombre });
  }),
  http.get('/api/plans', () => HttpResponse.json([
    { id:'home', name:'Plan en Casa', price:39, bullets:['Médico a domicilio','Videoconsulta','Indemnización S/300'] },
    { id:'clinic', name:'Plan en Casa y Clínica', price:99, recommended:true, bullets:['Consultas en clínica','Medicinas 80%','200+ clínicas'] },
    { id:'check', name:'Plan en Casa + Chequeo', price:49, bullets:['Chequeo preventivo','Vacunas MINSA','Incluye Plan en Casa'] },
  ])),
  http.post('/api/quote', async ({ request }) => {
    const { planId } = await request.json();
    const base = planId === 'clinic' ? 99 : planId === 'check' ? 49 : 39;
    return HttpResponse.json({ total: base, currency: 'USD' });
  }),
];


import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'http://localhost:3030';

export const options = {
  stages: [
    { duration: '10s', target: 1 },
    { duration: '20s', target: 5 },
    { duration: '10s', target: 0 }
  ],

  thresholds: {
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99']
  }
};

export default function () {

  // 1. Consulta a lista de produtos
  const response = http.get(`${BASE_URL}/api/products`);

  // 2. Valida a resposta da API
  check(response, {
    'status HTTP deve ser 200': (res) => res.status === 200,

    'resposta deve conter a lista de produtos': (res) => {
      const body = res.json();
      return body && Array.isArray(body.products);
    },

    'lista de produtos não deve estar vazia': (res) => {
      const body = res.json();
      return body && Array.isArray(body.products) && body.products.length > 0;
    }
  });

  sleep(1);
}
const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Criar pastas se não existirem
const dirs = [
  'assets/servicos',
  'assets/spa-eventos',
  'assets/images'
];

dirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`📁 Pasta criada: ${dir}`);
  }
});

// Função para criar PNG placeholder com dimensões exatas
function createPlaceholderPNG(filepath, width, height, label, bgColor = '#FAF7F6', textColor = '#9B6164') {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  // Grid sutil
  ctx.strokeStyle = '#E5DFDE';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x <= width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Texto centralizado
  ctx.fillStyle = textColor;
  ctx.font = `bold ${Math.min(width, height) / 12}px "Plus Jakarta Sans", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, width / 2, height / 2 - 20);

  // Dimensões
  ctx.font = `${Math.min(width, height) / 18}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillStyle = '#A4696C';
  ctx.fillText(`${width} × ${height} px`, width / 2, height / 2 + 25);

  // Linha decorativa
  ctx.strokeStyle = textColor;
  ctx.lineWidth = 2;
  const lineWidth = width * 0.3;
  ctx.beginPath();
  ctx.moveTo(width / 2 - lineWidth / 2, height / 2 + 55);
  ctx.lineTo(width / 2 + lineWidth / 2, height / 2 + 55);
  ctx.stroke();

  // "PLACEHOLDER" pequeno
  ctx.font = `${Math.min(width, height) / 24}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillStyle = '#C9B8B8';
  ctx.fillText('PLACEHOLDER — Substituir no Photoshop', width / 2, height / 2 + 85);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(filepath, buffer);
  console.log(`✅ ${filepath} (${width}×${height})`);
}

// ============================================
// 1. HERO - Foto da profissional/clínica
// ============================================
createPlaceholderPNG(
  path.join(__dirname, 'assets/hero-profissional.png'),
  900, 1100,
  'Anne Patrocínio\nEstética & Bem-estar'
);

// ============================================
// 2. SERVIÇOS - 12 serviços (800x600)
// ============================================
const servicos = [
  { slug: 'limpeza-de-pele', label: 'Limpeza de Pele' },
  { slug: 'limpeza-de-pele-skin-premium', label: 'Limpeza de Pele\nSkin Premium' },
  { slug: 'recuperacao-pre-limpeza-de-pele', label: 'Recuperação\nPré-Limpeza' },
  { slug: 'peeling-anti-idade', label: 'Peeling\nAnti-Idade' },
  { slug: 'peeling-hidratante-antioxidante', label: 'Peeling Hidratante\ne Antioxidante' },
  { slug: 'peeling-clareador', label: 'Peeling\nClareador' },
  { slug: 'massagem-facial', label: 'Massagem\nFacial' },
  { slug: 'massagem-relaxante', label: 'Massagem\nRelaxante' },
  { slug: 'massagem-relaxante-pedras-quentes', label: 'Massagem c/\nPedras Quentes' },
  { slug: 'drenagem-linfatica', label: 'Drenagem\nLinfática' },
  { slug: 'ventosa', label: 'Ventosa' },
  { slug: 'microagulhamento', label: 'Microagulhamento' },
];

servicos.forEach(s => {
  createPlaceholderPNG(
    path.join(__dirname, `assets/servicos/${s.slug}.png`),
    800, 600,
    s.label
  );
});

// ============================================
// 3. SPA EM EVENTOS - 4 imagens
// ============================================
const spaEventos = [
  { slug: 'spa-eventos-capa', label: 'Spa em Eventos\nEscalda-pés', width: 1200, height: 600 },
  { slug: 'evento-intimo', label: 'Evento Íntimo\nAté 15 convidados', width: 800, height: 600 },
  { slug: 'evento-medio', label: 'Evento Médio\n15 a 35 convidados', width: 800, height: 600 },
  { slug: 'grande-evento-casamento', label: 'Grande Evento\n& Casamentos', width: 800, height: 600 },
];

spaEventos.forEach(s => {
  createPlaceholderPNG(
    path.join(__dirname, `assets/spa-eventos/${s.slug}.png`),
    s.width, s.height,
    s.label
  );
});

console.log('\n🎉 Todas as imagens placeholder geradas com sucesso!');
console.log('📝 Abra cada .png no Photoshop e substitua pela arte final mantendo as mesmas dimensões.');
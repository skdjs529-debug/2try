let cam;
let filterGif;
let gifAspect;

function preload() {
  filterGif = loadImage("ipad live 3.gif"); // GIF 업로드
}

function setup() {
  // GIF 가로/세로 비율
  gifAspect = filterGif.width / filterGif.height;

  // 브라우저 창 크기 기준으로 GIF 비율 유지하며 캔버스 크기 결정
  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / gifAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * gifAspect;
  }

  createCanvas(canvasWidth, canvasHeight);

  // 카메라 크기를 GIF 크기에 맞춤
  cam = createCapture(VIDEO);
  cam.size(canvasWidth, canvasHeight);
  cam.hide();
}

function draw() {
  background(0); // 여백 검정

  // 카메라 미러링
  push();
  translate(width, 0);
  scale(-1, 1);
  image(cam, 0, 0, width, height);
  pop();

  // GIF 중앙 정렬
  let drawWidth = width;
  let drawHeight = height;
  let drawX = 0;
  let drawY = 0;

  image(filterGif, drawX, drawY, drawWidth, drawHeight);
}

// 창 크기 변경 시 캔버스와 카메라 재조정
function windowResized() {
  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / gifAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * gifAspect;
  }

  resizeCanvas(canvasWidth, canvasHeight);
  cam.size(canvasWidth, canvasHeight);
}
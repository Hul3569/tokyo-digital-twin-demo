// ===========================
// グローバル変数
// ===========================
let scene, camera, renderer;
let terrain, markers = [];

// ===========================
// 初期化
// ===========================
function init() {
    // シーン作成
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB); // 空色
    
    // カメラ設定
    camera = new THREE.PerspectiveCamera(
        75, // 視野角
        window.innerWidth / window.innerHeight, // アスペクト比
        0.1, // near
        1000 // far
    );
    camera.position.set(0, 50, 100);
    camera.lookAt(0, 0, 0);
    
    // レンダラー作成
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    document.getElementById('container').appendChild(renderer.domElement);
    
    // ライト設定
    setupLights();
    
    // 地形作成(プレースホルダー)
    createTerrain();
    
    // マーカー配置(プレースホルダー)
    createMarkers();
    
    // リサイズ対応
    window.addEventListener('resize', onWindowResize);
    
    // アニメーション開始
    animate();
}

// ===========================
// ライト設定
// ===========================
function setupLights() {
    // 環境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    // 平行光源(太陽光)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
}

// ===========================
// 地形作成(簡易版)
// ===========================
function createTerrain() {
    // シンプルな平面地形
    const geometry = new THREE.PlaneGeometry(200, 200, 50, 50);
    const material = new THREE.MeshStandardMaterial({
        color: 0x3a7d44, // 緑
        wireframe: false
    });
    
    terrain = new THREE.Mesh(geometry, material);
    terrain.rotation.x = -Math.PI / 2; // 水平に
    terrain.receiveShadow = true;
    scene.add(terrain);
    
    // TODO: 高さマップを適用して立体的な地形にする
}

// ===========================
// マーカー配置
// ===========================
function createMarkers() {
    // サンプルマーカー: 東京タワー位置(仮)
    const markerGeometry = new THREE.ConeGeometry(2, 10, 4);
    const markerMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    
    const marker = new THREE.Mesh(markerGeometry, markerMaterial);
    marker.position.set(10, 5, 10);
    marker.castShadow = true;
    marker.userData = {
        name: "東京タワー",
        description: "東京のランドマーク"
    };
    
    scene.add(marker);
    markers.push(marker);
    
    // TODO: 複数のランドマークを追加
    // TODO: クリックイベントで情報表示
}

// ===========================
// ウィンドウリサイズ対応
// ===========================
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ===========================
// アニメーションループ
// ===========================
function animate() {
    requestAnimationFrame(animate);
    
    // TODO: OrbitControlsの更新
    
    renderer.render(scene, camera);
}

// ===========================
// 実行
// ===========================
init();

// Starter game: move the square with the arrow keys and collect the stars.
// Ask your AI agent to change it into YOUR game!

let player;
let cursors;
let star;
let score = 0;
let scoreText;

function create() {
  player = this.add.rectangle(400, 300, 40, 40, 0x4ade80);
  this.physics.add.existing(player);
  player.body.setCollideWorldBounds(true);

  star = this.add.circle(200, 200, 12, 0xfacc15);
  this.physics.add.existing(star);

  scoreText = this.add.text(16, 16, "Score: 0", { fontSize: "24px", color: "#fff" });
  cursors = this.input.keyboard.createCursorKeys();

  this.physics.add.overlap(player, star, () => {
    score += 1;
    scoreText.setText("Score: " + score);
    star.setPosition(Phaser.Math.Between(20, 780), Phaser.Math.Between(20, 580));
  });
}

function update() {
  const speed = 250;
  player.body.setVelocity(0);
  if (cursors.left.isDown) player.body.setVelocityX(-speed);
  if (cursors.right.isDown) player.body.setVelocityX(speed);
  if (cursors.up.isDown) player.body.setVelocityY(-speed);
  if (cursors.down.isDown) player.body.setVelocityY(speed);
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: "#1e293b",
  physics: { default: "arcade" },
  scene: { create, update },
});

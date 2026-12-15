{
/* ======================================================================
   State of Play Game Jam tracker
   Everything a student sees is driven by the data below.
   To change the day's times, edit SCHEDULE (24-hour "HH:MM", local time).
   ====================================================================== */

const MAKECODE = 'https://arcade.makecode.com/';
const KEY = 'sop-jam-tracker-v1';

const SCHEDULE = [
  ['11:00', 'Start building'],
  ['12:30', 'Lunch and a check-in with your mentor'],
  ['15:45', 'Publish your game and turn in your link', 'Deadline'],
  ['16:00', 'Building stops'],
  ['16:15', 'Show your game to the judges'],
  ['17:00', 'Awards']
];

/* MakeCode Arcade block menu colours */
const CAT = {
  Sprites: '#4b7bec', Controller: '#d54322', Game: '#8854d0', Scene: '#4b6584',
  Info: '#cf6a87', Math: '#a55eea', Music: '#e63022', Logic: '#45aaf2'
};

/* ---------------------------------------------------------------- steps */
const STEPS = [
  {
    n: 1, title: 'Open MakeCode', time: '5 minutes', c: CAT.Controller,
    groups: [{ items: [
      ['s1-go', `Go to [arcade.makecode.com](${MAKECODE}).`],
      ['s1-new', 'Click `New Project`.'],
      ['s1-name', 'Name it after your team, then click `Create`.']
    ]}],
    after: `
      <div class="cols">
        <div class="info">
          <h3>What's on your screen</h3>
          <ul>
            <li><b>Game screen (left):</b> Your game runs here while you build it.</li>
            <li><b>Block menu (middle):</b> Colored groups of blocks to pick from.</li>
            <li><b>Workspace (right):</b> Where you put your blocks together.</li>
            <li><b>Blocks / Python button (top):</b> Switches between blocks and typed code.</li>
          </ul>
        </div>
        <div class="info">
          <h3>How to play on the game screen</h3>
          <table><thead><tr><th>Key</th><th>What it does</th></tr></thead><tbody>
            <tr><td>Arrow keys</td><td>Move</td></tr>
            <tr><td>Space or Z</td><td>A button</td></tr>
            <tr><td>X</td><td>B button</td></tr>
          </tbody></table>
        </div>
      </div>`
  },
  {
    n: 2, title: 'How blocks work', time: '5 minutes', c: CAT.Sprites,
    intro: 'Blocks fit together like puzzle pieces. Here\'s all you need to know. Try each one:',
    groups: [{ items: [
      ['s2-drag', 'Drag a block from the menu into the workspace.'],
      ['s2-snap', 'Snap it under another block until it clicks into place.'],
      ['s2-num', 'Change numbers by clicking the white ovals and typing.'],
      ['s2-del', 'Delete a block by dragging it back to the menu.']
    ]}],
    after: () => `
      <div class="cols">
        <div class="info">
          <h3>There are two kinds of starting blocks</h3>
          <ul>
            <li>${fmt('`on start` runs once, when the game begins. Use it to set things up.')}</li>
            <li>${fmt('"on" blocks, like `on A button pressed`, run every time something happens.')}</li>
          </ul>
        </div>
        <div class="info">
          <h3>Where to find blocks</h3>
          <table><thead><tr><th>Menu</th><th>Use it to...</th></tr></thead><tbody>
            ${[
              ['Sprites', 'Make characters and objects, and check when they touch'],
              ['Controller', 'Move with the arrow keys and use the A and B buttons'],
              ['Game', 'Repeat things on a timer and show messages'],
              ['Scene', 'Change the background'],
              ['Info', 'Keep score, lives and a timer'],
              ['Math', 'Pick random numbers'],
              ['Music', 'Play sounds']
            ].map(([m, u]) => `<tr><td>${fmt('{' + m + '}')}</td><td>${u}</td></tr>`).join('')}
          </tbody></table>
        </div>
      </div>
      <p class="tip"><b>Tip:</b> To draw a character, click the gray box inside any sprite block. Draw your own, or pick one from the Gallery tab.</p>`
  },
  {
    n: 3, title: 'Build your first game, Snack Dash', time: '15 minutes', c: CAT.Info,
    intro: '<b>The game:</b> Move around and grab as many snacks as you can before the 30-second timer runs out.',
    groups: [
      { h: 'Put these blocks inside `on start`:', items: [
        ['s3-bg', '{Scene} → `set background color`. Pick any color.'],
        ['s3-player', '{Sprites} → `set mySprite to sprite of kind Player`. Click the gray box and pick a character.'],
        ['s3-move', '{Controller} → `move mySprite with buttons`'],
        ['s3-stay', '{Sprites} → `set mySprite stay in screen`. Turn it ON.'],
        ['s3-snack', '{Sprites} → another `set mySprite to sprite of kind` block. Click the mySprite dropdown, choose `New variable` and name it `snack`. Change Player to Food and pick a snack picture.'],
        ['s3-pos', '{Sprites} → `set snack position to x y`. Drop {Math} → `pick random` into x (10 to 150) and into y (10 to 110).'],
        ['s3-score', '{Info} → `set score to 0`'],
        ['s3-count', '{Info} → `start countdown 30 (s)`']
      ]},
      { h: 'Make snacks count when you grab them:', items: [
        ['s3-overlap', '{Sprites} → drag out `on sprite of kind Player overlaps otherSprite of kind`. Change the last kind to Food.'],
        ['s3-add', 'Inside it, add {Info} → `change score by 1`.'],
        ['s3-move2', 'Inside it, add {Sprites} → `set otherSprite position to x y`, with two `pick random` blocks like before. This moves the snack to a new spot.']
      ]}
    ],
    shot: ['images/snack-dash.jpg', 'Snack Dash blocks', 'Your names may say mySprite and otherSprite, which is fine.'],
    groupsAfter: [{ items: [
      ['s3-test', '<b>Test it!</b> Play on the game screen. When the timer hits zero, the game ends and shows your score.']
    ]}]
  },
  { n: 4, title: 'Pick your starter game', time: '20 minutes', c: CAT.Game, picker: true },
  {
    n: 5, title: 'Make it yours', time: 'rest of the time', c: CAT.Music, ideas: true,
    intro: 'Now turn your starter game into <b>your</b> game. Make sure it fits the jam theme announced at kickoff. Pick 2 or 3 ideas, and test your game after each one.',
    groups: [{ items: [
      ['s5-art', '<b>New art:</b> Redraw your player, enemies and background to match the theme.'],
      ['s5-sound', '<b>Sound effects:</b> Add {Music} → `play sound` when you score or get hit.'],
      ['s5-title', '<b>Title screen:</b> Put {Game} → `splash` at the top of `on start` with your game\'s name.'],
      ['s5-lives', '<b>Lives:</b> Use {Info} → `set life to 3`. The game ends when lives hit 0.'],
      ['s5-chase', '<b>An enemy that chases you:</b> Use {Sprites} → `set enemy follow mySprite`.'],
      ['s5-win', '<b>A way to win:</b> In {Game} → `on game update`, check if score > 20, then use `game over` and pick WIN.'],
      ['s5-levels', '<b>Levels:</b> Use {Scene} → `set tilemap` to draw walls and floors.']
    ]}],
    footer: '<p class="remind">Remember: A small game that works beats a big game that\'s broken.</p>'
  },
  { n: 6, title: 'Save and turn it in', time: 'by 3:45 PM', c: CAT.Scene, turnin: true }
];

const GAMES = [
  {
    id: 'dodge', name: 'Dodge the Rocks', level: 'Easy', lc: '#1f9d55',
    what: 'Move left and right to dodge falling rocks',
    intro: 'Rocks fall from the sky. Dodge them! You get 3 lives.',
    groups: [
      { h: 'Inside `on start`:', items: [
        ['g1-player', '{Sprites} → `set mySprite to sprite of kind Player`. Pick a character.'],
        ['g1-pos', '{Sprites} → `set mySprite position to x 80 y 110`. This puts you at the bottom.'],
        ['g1-move', '{Controller} → `move mySprite with buttons`. Click + and set vy to 0, so you only move left and right.'],
        ['g1-stay', '{Sprites} → `set mySprite stay in screen`. Turn it ON.'],
        ['g1-life', '{Info} → `set life to 3`']
      ]},
      { h: 'Make rocks fall:', items: [
        ['g1-update', '{Game} → drag out `on game update every 500 ms`.'],
        ['g1-proj', 'Inside it, add {Sprites} → `set projectile to projectile from side`. Set vx to 0 and vy to 50, and draw a rock.'],
        ['g1-kind', 'Add {Sprites} → `set projectile kind to Enemy`.'],
        ['g1-x', 'Add `set projectile x to pick random 0 to 160`.'],
        ['g1-score', 'Add {Info} → `change score by 1`.']
      ]},
      { h: 'When a rock hits you:', items: [
        ['g1-overlap', '{Sprites} → drag out `on sprite of kind Player overlaps otherSprite of kind Enemy`.'],
        ['g1-hit', 'Inside it, add `destroy otherSprite`, {Info} → `change life by -1` and {Scene} → `camera shake`.']
      ]}
    ],
    shot: 'images/dodge-the-rocks.jpg',
    remix: 'Make rocks fall faster, or add snacks that give you a life back.'
  },
  {
    id: 'shooter', name: 'Space Shooter', level: 'Medium', lc: '#d58a00',
    what: 'Fly a ship and blast enemies',
    intro: 'Fly your ship and press A to blast enemies. Each enemy you hit is worth 1 point.',
    groups: [
      { h: 'Inside `on start`:', items: [
        ['g2-player', '{Sprites} → `set mySprite to sprite of kind Player`. Pick or draw a ship.'],
        ['g2-pos', '{Sprites} → `set mySprite position to x 20 y 60`. This puts you on the left.'],
        ['g2-move', '{Controller} → `move mySprite with buttons`'],
        ['g2-stay', '{Sprites} → `set mySprite stay in screen`. Turn it ON.'],
        ['g2-life', '{Info} → `set life to 3`']
      ]},
      { h: 'Fire lasers:', items: [
        ['g2-a', '{Controller} → drag out `on A button pressed`.'],
        ['g2-laser', 'Inside it, add {Sprites} → `set projectile to projectile from mySprite`. Set vx to 150 and vy to 0, and draw a laser.']
      ]},
      { h: 'Send in enemies:', items: [
        ['g2-update', '{Game} → drag out `on game update every 1000 ms`.'],
        ['g2-proj', 'Inside it, add `projectile from side`. Set vx to -60 and vy to 0, and draw an enemy.'],
        ['g2-kind', 'Set its kind to Enemy.'],
        ['g2-y', 'Set its y to `pick random 10 to 110`.']
      ]},
      { h: 'When things collide:', items: [
        ['g2-hit', 'Drag out `on sprite of kind Projectile overlaps otherSprite of kind Enemy`. Inside it, add `destroy sprite`, `destroy otherSprite with fire effect` and `change score by 1`.'],
        ['g2-ouch', 'Drag out `on sprite of kind Player overlaps otherSprite of kind Enemy`. Inside it, add `destroy otherSprite` and `change life by -1`.']
      ]}
    ],
    shot: 'images/space-shooter.jpg',
    remix: 'Add a boss at 20 points, or play a "pew pew" sound each time you fire.'
  },
  {
    id: 'runner', name: 'Endless Runner', level: 'Harder', lc: '#c62828',
    what: 'Jump over boxes for as long as you can',
    intro: 'Boxes slide toward you. Press A to jump over them. One hit and it\'s game over.',
    groups: [
      { h: 'Inside `on start`:', items: [
        ['g3-player', '{Sprites} → `set mySprite to sprite of kind Player`. Pick a character.'],
        ['g3-pos', '{Sprites} → `set mySprite position to x 30 y 100`'],
        ['g3-ay', '{Sprites} → `set mySprite ay (acceleration y) to 300`. This adds gravity.'],
        ['g3-stay', '{Sprites} → `set mySprite stay in screen`. Turn it ON. The bottom of the screen is now the floor.'],
        ['g3-life', '{Info} → `set life to 1`']
      ]},
      { h: 'Jump:', items: [
        ['g3-a', '{Controller} → drag out `on A button pressed`.'],
        ['g3-if', 'Inside it, add {Logic} → `if then`.'],
        ['g3-cmp', 'For the if check, use {Logic} → a compare block (≥). Put `mySprite bottom` on the left and 119 on the right.'],
        ['g3-vy', 'Inside the if, add `set mySprite vy (velocity y) to -150`. The if check stops you from jumping in midair.']
      ]},
      { h: 'Send in boxes:', items: [
        ['g3-update', '{Game} → drag out `on game update every 1500 ms`.'],
        ['g3-proj', 'Inside it, add `projectile from side`. Set vx to -70 and vy to 0, and draw a box.'],
        ['g3-kind', 'Set its kind to Enemy and its bottom to 120.'],
        ['g3-score', 'Add `change score by 1`.']
      ]},
      { h: 'When a box hits you:', items: [
        ['g3-hit', 'Drag out `on sprite of kind Player overlaps otherSprite of kind Enemy`. Inside it, add `change life by -1`.']
      ]}
    ],
    shot: 'images/endless-runner.jpg',
    remix: 'Add a background picture, speed up the boxes over time, or add coins to collect.'
  }
];

const TURNIN = {
  done: [
    ['s6-share', 'Click `Share` (top of the screen), then `Publish`.'],
    ['s6-copy', 'Copy your game\'s link.'],
    ['s6-turnin', 'Turn in your team name, everyone\'s names, your game\'s title, your link and one sentence on how your game fits the theme.']
  ],
  present: [
    ['s6-p1', 'Say your team name and your game\'s title.'],
    ['s6-p2', 'Explain your idea and how it fits the theme.'],
    ['s6-p3', 'Play your game for the judges, using your link.'],
    ['s6-p4', 'Share one thing you learned or one problem you solved.']
  ]
};

const FIXES = [
  ['A block looks faded', 'It\'s not connected. Snap it inside `on start` or an "on" block.'],
  ['My character won\'t move', 'Check that `move mySprite with buttons` is inside `on start`.'],
  ['Nothing happens when things touch', 'Check the kinds in the overlap block, like Player and Food.'],
  ['The game screen froze', 'Click the restart button under the game screen.'],
  ['My project is gone', 'Click Home, then look under My Projects on the same computer.']
];

const PY = [
  ['Snack Dash', `scene.set_background_color(9)

player_sprite = sprites.create(img("""
    . . 2 2 2 2 . .
    . 2 2 2 2 2 2 .
    2 2 f 2 2 f 2 2
    2 2 2 2 2 2 2 2
    2 2 2 2 2 2 2 2
    2 2 f f f f 2 2
    . 2 2 2 2 2 2 .
    . . 2 2 2 2 . .
"""), SpriteKind.player)
controller.move_sprite(player_sprite)
player_sprite.set_stay_in_screen(True)

snack = sprites.create(img("""
    . . 5 5 5 5 . .
    . 5 5 4 4 5 5 .
    5 5 4 4 4 4 5 5
    5 4 4 4 4 4 4 5
    5 4 4 4 4 4 4 5
    5 5 4 4 4 4 5 5
    . 5 5 4 4 5 5 .
    . . 5 5 5 5 . .
"""), SpriteKind.food)
snack.set_position(randint(10, 150), randint(10, 110))

info.set_score(0)
info.start_countdown(30)

def on_overlap(sprite, other_sprite):
    info.change_score_by(1)
    other_sprite.set_position(randint(10, 150), randint(10, 110))

sprites.on_overlap(SpriteKind.player, SpriteKind.food, on_overlap)`],
  ['Dodge the Rocks', `player_sprite = sprites.create(img("""
    . . 8 8 8 8 . .
    . 8 8 8 8 8 8 .
    8 8 1 8 8 1 8 8
    8 8 8 8 8 8 8 8
    . 8 8 8 8 8 8 .
    . . 8 . . 8 . .
"""), SpriteKind.player)
player_sprite.set_position(80, 110)
controller.move_sprite(player_sprite, 100, 0)
player_sprite.set_stay_in_screen(True)
info.set_life(3)

def spawn_rock():
    rock = sprites.create_projectile_from_side(img("""
        . e e e e .
        e e d e e e
        e e e e d e
        e d e e e e
        . e e e e .
    """), 0, 50)
    rock.set_kind(SpriteKind.enemy)
    rock.x = randint(0, 160)
    info.change_score_by(1)

game.on_update_interval(500, spawn_rock)

def on_rock_hit(sprite, other_sprite):
    other_sprite.destroy()
    info.change_life_by(-1)
    scene.camera_shake(4, 500)

sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_rock_hit)`],
  ['Space Shooter', `ship = sprites.create(img("""
    8 8 . . . . . .
    8 8 8 8 . . . .
    . 8 8 8 8 8 8 .
    . 8 8 9 9 8 8 8
    . 8 8 8 8 8 8 .
    8 8 8 8 . . . .
    8 8 . . . . . .
"""), SpriteKind.player)
ship.set_position(20, 60)
controller.move_sprite(ship)
ship.set_stay_in_screen(True)
info.set_life(3)

def fire_laser():
    projectile = sprites.create_projectile_from_sprite(img("""
        5 5 5 5
    """), ship, 150, 0)

controller.A.on_event(ControllerButtonEvent.PRESSED, fire_laser)

def spawn_enemy():
    enemy = sprites.create_projectile_from_side(img("""
        . 2 2 2 2 .
        2 2 f 2 f 2
        2 2 2 2 2 2
        . 2 . . 2 .
    """), -60, 0)
    enemy.set_kind(SpriteKind.enemy)
    enemy.y = randint(10, 110)

game.on_update_interval(1000, spawn_enemy)

def on_laser_hit(laser, enemy_sprite):
    laser.destroy()
    enemy_sprite.destroy(effects.fire, 200)
    info.change_score_by(1)

sprites.on_overlap(SpriteKind.projectile, SpriteKind.enemy, on_laser_hit)

def on_ship_hit(player_ship, enemy_sprite):
    enemy_sprite.destroy()
    info.change_life_by(-1)

sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_ship_hit)`],
  ['Endless Runner', `runner = sprites.create(img("""
    . . 7 7 7 7 . .
    . 7 7 7 7 7 7 .
    . 7 f 7 7 f 7 .
    . 7 7 7 7 7 7 .
    . . 7 7 7 7 . .
    . 7 7 . . 7 7 .
"""), SpriteKind.player)
runner.set_position(30, 100)
runner.ay = 300
runner.set_stay_in_screen(True)
info.set_life(1)

def jump():
    if runner.bottom >= 119:
        runner.vy = -150

controller.A.on_event(ControllerButtonEvent.PRESSED, jump)

def spawn_box():
    box = sprites.create_projectile_from_side(img("""
        e e e e e e
        e d d d d e
        e d e e d e
        e d d d d e
        e e e e e e
    """), -70, 0)
    box.set_kind(SpriteKind.enemy)
    box.bottom = 120
    info.change_score_by(1)

game.on_update_interval(1500, spawn_box)

def on_crash(sprite, other_sprite):
    info.change_life_by(-1)

sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_crash)`]
];

/* ---------------------------------------------------------------- state */
const blank = () => ({ team: '', checks: {}, game: '', theme: '', sub: {}, backups: [] });
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------------------------------------------------------------- helpers */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* {Menu} → coloured chip, `block` → block name, [text](url) → link. Source text is ours. */
function fmt(s) {
  return s
    .replace(/\{(\w+)\}/g, (m, c) => `<span class="cat" style="--c:${CAT[c] || '#666'}">${c}</span>`)
    .replace(/`([^`]+)`/g, '<span class="blk">$1</span>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
const item = ([id, t]) => `<li><label class="chk"><input type="checkbox" data-id="${id}" ${S.checks[id] ? 'checked' : ''}><span class="box"></span><span class="txt">${fmt(t)}</span></label></li>`;
const groups = gs => (gs || []).map(g => `<div>${g.h ? `<h3>${fmt(g.h)}</h3>` : ''}<ul class="list">${g.items.map(item).join('')}</ul></div>`).join('');
const ids = gs => (gs || []).flatMap(g => g.items.map(i => i[0]));
const shot = (src, alt, note) => `<details class="shot"><summary>Check your work: see what your blocks should look like</summary>${note ? `<p class="note" style="margin:0 16px 10px">${note}</p>` : ''}<img src="${src}" alt="${alt}" loading="lazy"></details>`;

/* ---------------------------------------------------------------- pixel sprites */
const PAL = { 1: '#ffffff', 2: '#ff2121', 3: '#ff93c4', 4: '#ff8135', 5: '#fff609', 6: '#249ca3', 7: '#78dc52', 8: '#003fad', 9: '#87f2ff', a: '#8e2ec4', b: '#a4839f', c: '#5c406c', d: '#e5cdc4', e: '#91463d', f: '#000000' };
function pix(rows) {
  const r = rows.trim().split('\n').map(l => l.trim().split(/\s+/));
  const w = Math.max(...r.map(x => x.length)), h = r.length;
  let out = '';
  r.forEach((row, y) => row.forEach((c, x) => { if (PAL[c]) out += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[c]}"/>`; }));
  return `<svg class="bob" viewBox="-0.5 -0.5 ${w + 1} ${h + 1}" width="${(w + 1) * 6}" height="${(h + 1) * 6}">${out}</svg>`;
}
const imgs = PY.flatMap(p => [...p[1].matchAll(/img\("""([\s\S]*?)"""\)/g)].map(m => m[1]));
/* hero lineup: snack player, snack, rock-dodger, rock, ship, laser-enemy, runner, box */
$('#sprites').innerHTML = imgs.filter((_, i) => i !== 5).map(pix).join('');

/* ---------------------------------------------------------------- render steps */
function stepHead(s) {
  return `<div class="step-head"><div class="num" style="--c:${s.c}">${s.n}</div>
    <div><h2>Step ${s.n}: ${esc(s.title)}</h2><div class="meta">${esc(s.time)}</div></div>
    <div class="count" id="count-${s.n}">0 / 0</div></div>`;
}
function gameBlock(g) {
  return `<div class="game"><div><h3>${esc(g.name)} (${g.level})</h3><p class="intro"><b>The game:</b> ${esc(g.intro)}</p></div>
    ${groups(g.groups)}
    ${shot(g.shot, g.name + ' blocks')}
    <p class="tip"><b>Remix it:</b> ${esc(g.remix)}</p></div>`;
}
function body(s) {
  if (s.picker) {
    return `<p class="intro">Choose one of these games to build next. You'll turn it into your own game in Step 5.</p>
      <div class="picker" role="group" aria-label="Starter game">${GAMES.map(g => `
        <button type="button" class="pick" data-game="${g.id}" aria-pressed="${S.game === g.id}">
          <b>${g.name}</b><span>${g.what}</span><span class="lvl" style="--c:${g.lc}">${g.level}</span>
        </button>`).join('')}</div>
      <div id="gameArea"></div>`;
  }
  if (s.turnin) {
    return `<p class="tip"><b>Heads up:</b> Your game saves to this computer's browser only. If the browser is cleared or you switch computers, your work can disappear.</p>
      <div><h3>While you build</h3>
        <div class="backup" id="backup"><p id="backupText"></p>
        <button class="btn btn-small btn-ghost" id="backupBtn" type="button">I just downloaded a backup</button></div>
        <p class="note" style="margin-top:8px">Every hour, click the disk icon next to your project name to download a backup.</p></div>
      <div><h3>When you're done</h3><ul class="list">${TURNIN.done.map(item).join('')}</ul></div>
      <div class="info"><h3>Your turn-in</h3>
        <form class="form" id="sub" autocomplete="off">
          <label>Team name<input name="team" id="subTeam"></label>
          <label>Everyone's names<input name="names" placeholder="Separate names with commas"></label>
          <label>Game title<input name="title"></label>
          <label>Game link<input name="link" type="url" inputmode="url" placeholder="https://arcade.makecode.com/S..."></label>
          <label>How your game fits the theme (one sentence)<textarea name="fit"></textarea></label>
          <div class="form-actions"><button class="btn" type="submit">Copy my turn-in</button><span class="note" id="copied" aria-live="polite"></span></div>
          <textarea id="subOut" readonly hidden aria-label="Turn-in text"></textarea>
        </form></div>
      <div><h3>Your 5-minute presentation at 4:15 PM</h3><p class="note" style="margin:-4px 0 10px">Check each one off as you practice.</p><ul class="list">${TURNIN.present.map(item).join('')}</ul></div>`;
  }
  return `${s.intro ? `<p class="intro">${fmt(s.intro)}</p>` : ''}
    ${s.ideas ? `<div class="info"><label class="form" style="gap:4px"><b>Jam theme (announced at kickoff)</b><input id="theme" placeholder="Write the theme here"></label></div>
      <div class="ideas-head"><h3 style="margin:0">Pick 2 or 3 ideas</h3><span class="pill" id="ideaPill">0 picked</span></div>` : ''}
    ${groups(s.groups)}
    ${s.shot ? shot(...s.shot) : ''}
    ${groups(s.groupsAfter)}
    ${typeof s.after === 'function' ? s.after() : (s.after || '')}
    ${s.footer || ''}`;
}
$('#steps').innerHTML = STEPS.map(s => `<section class="step" id="step-${s.n}">${stepHead(s)}<div class="step-body">${body(s)}</div></section>`).join('');

function renderGame() {
  const g = GAMES.find(x => x.id === S.game);
  $('#gameArea').innerHTML = g ? gameBlock(g) : '<p class="empty">Pick a game above to see its steps.</p>';
  document.querySelectorAll('.pick').forEach(b => b.setAttribute('aria-pressed', b.dataset.game === S.game));
}
renderGame();

/* stuck + python */
$('#fixes').innerHTML = FIXES.map(([p, f]) => `<div class="fix"><b>${esc(p)}</b>${fmt(f)}</div>`).join('');
$('#code').innerHTML = PY.map(([n, c], i) => `<details class="codebox"><summary>${n} in Python<button class="btn btn-small btn-ghost" type="button" data-copy="${i}">Copy code</button></summary><pre><code>${esc(c)}</code></pre></details>`).join('');

/* timeline */
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const label = t => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${String(m).padStart(2, '0')} ${ap}`; };
$('#timeline').innerHTML = SCHEDULE.map(([t, w, tag]) => `<li class="${tag ? 'key' : ''}" data-t="${toMin(t)}"><time>${label(t)}</time>${esc(w)}${tag ? `<br><span class="tag">${tag}</span>` : ''}</li>`).join('');

/* ---------------------------------------------------------------- progress */
function stepUnits(s) {
  if (s.picker) {
    const g = GAMES.find(x => x.id === S.game);
    if (!g) return [0, 1];
    const all = ids(g.groups);
    return [all.filter(i => S.checks[i]).length, all.length];
  }
  if (s.ideas) return [Math.min(2, ids(s.groups).filter(i => S.checks[i]).length), 2];
  const all = s.turnin ? [...TURNIN.done, ...TURNIN.present].map(i => i[0]) : [...ids(s.groups), ...ids(s.groupsAfter)];
  return [all.filter(i => S.checks[i]).length, all.length];
}
function update() {
  let d = 0, t = 0, next = null, pips = '';
  STEPS.forEach(s => {
    const [a, b] = stepUnits(s);
    d += a; t += b;
    const done = a >= b;
    const el = $('#step-' + s.n);
    el.classList.toggle('done', done);
    const c = $('#count-' + s.n);
    if (s.ideas) c.textContent = done ? 'Done' : `${a} / 2 ideas`;
    else if (s.picker && !S.game) c.textContent = 'Pick a game';
    else c.textContent = done ? 'Done' : `${a} / ${b}`;
    if (!done && !next) next = s;
    pips += `<li><a href="#step-${s.n}" class="${done ? 'done' : a ? 'half' : ''}" title="Step ${s.n}: ${esc(s.title)}">${s.n}</a></li>`;
  });
  const pct = Math.round(100 * d / t);
  $('#pct').textContent = pct + '%';
  $('#meterFill').style.width = pct + '%';
  $('#meter').setAttribute('aria-valuenow', pct);
  $('#pips').innerHTML = pips;
  const nx = $('#next');
  if (next) { nx.href = '#step-' + next.n; nx.textContent = `Next up: Step ${next.n}, ${next.title}`; }
  else { nx.href = '#step-6'; nx.textContent = 'All done! Get ready to show the judges'; }
  const picked = ids(STEPS[4].groups).filter(i => S.checks[i]).length;
  const pill = $('#ideaPill');
  pill.textContent = picked === 1 ? '1 picked' : `${picked} picked`;
  pill.classList.toggle('ok', picked >= 2);
}

/* ---------------------------------------------------------------- clock + backups */
const fmtDur = m => m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m}m`;
function tick() {
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  const lis = [...document.querySelectorAll('#timeline li')];
  let cur = -1;
  lis.forEach((li, i) => { if (+li.dataset.t <= m) cur = i; });
  const over = m >= toMin('18:00');
  lis.forEach((li, i) => { li.classList.toggle('now', i === cur && !over); li.classList.toggle('past', i < cur || over); });
  const due = toMin('15:45'), stop = toMin('16:00'), show = toMin('16:15'), awards = toMin('17:00'), start = toMin('11:00');
  let msg;
  if (m < start) msg = `Building starts at <b>11:00 AM</b>.`;
  else if (m < due) msg = `Publish and turn in your link by 3:45 PM: <b>${fmtDur(due - m)}</b> left.`;
  else if (m < stop) msg = `Turn-in time! Building stops in <b>${fmtDur(stop - m)}</b>.`;
  else if (m < show) msg = `Building has stopped. Presentations start at <b>4:15 PM</b>.`;
  else if (m < awards) msg = `Show your game to the judges. Awards at <b>5:00 PM</b>.`;
  else msg = over ? `The jam is over. Great work!` : `<b>Awards</b> are happening now!`;
  $('#clock').innerHTML = msg;

  const last = S.backups[S.backups.length - 1];
  const box = $('#backup'), txt = $('#backupText');
  if (last) {
    const ago = Math.floor((Date.now() - last) / 60000);
    const late = ago >= 60;
    txt.textContent = late ? `Your last backup was ${fmtDur(ago)} ago. Time to download a new one!` : `Last backup ${ago < 1 ? 'just now' : fmtDur(ago) + ' ago'}. Next one due in ${fmtDur(60 - ago)}.`;
    box.classList.toggle('late', late);
  } else {
    txt.textContent = 'No backup yet. Click the disk icon next to your project name to download one.';
    box.classList.toggle('late', m >= start + 60 && m < stop);
  }
}

/* ---------------------------------------------------------------- inputs */
const team = $('#team'), subTeam = $('#subTeam'), theme = $('#theme'), form = $('#sub');
team.value = S.team;
theme.value = S.theme;
for (const el of form.elements) if (el.name) el.value = S.sub[el.name] || (el.name === 'team' ? S.team : '');

team.addEventListener('input', () => { S.team = team.value; if (!S.sub.team) subTeam.value = team.value; save(); });
theme.addEventListener('input', () => { S.theme = theme.value; save(); });
form.addEventListener('input', e => { if (e.target.name) { S.sub[e.target.name] = e.target.value; save(); } });
form.addEventListener('submit', async e => {
  e.preventDefault();
  const v = n => (form.elements[n].value || '').trim() || '(missing)';
  const text = `Team name: ${v('team')}\nNames: ${v('names')}\nGame title: ${v('title')}\nLink: ${v('link')}\nHow it fits the theme: ${v('fit')}`;
  const out = $('#subOut'), note = $('#copied');
  try { await navigator.clipboard.writeText(text); note.textContent = 'Copied! Paste it where your mentor asked.'; out.hidden = true; }
  catch (err) { out.value = text; out.hidden = false; out.select(); note.textContent = 'Select the text below and copy it.'; }
});

document.addEventListener('change', e => {
  const id = e.target.dataset && e.target.dataset.id;
  if (!id) return;
  S.checks[id] = e.target.checked;
  save(); update();
});
document.addEventListener('click', async e => {
  const p = e.target.closest('.pick');
  if (p) { S.game = p.dataset.game; save(); renderGame(); update(); return; }
  const c = e.target.closest('[data-copy]');
  if (c) {
    e.preventDefault();
    try { await navigator.clipboard.writeText(PY[c.dataset.copy][1]); c.textContent = 'Copied!'; }
    catch (err) { c.textContent = 'Select and copy below'; }
    setTimeout(() => { c.textContent = 'Copy code'; }, 2000);
  }
});
$('#backupBtn').addEventListener('click', () => { S.backups.push(Date.now()); save(); tick(); });

const confirmBox = $('#confirm'), resetBtn = $('#reset');
resetBtn.addEventListener('click', () => { confirmBox.hidden = false; resetBtn.hidden = true; $('#no').focus(); });
$('#no').addEventListener('click', () => { confirmBox.hidden = true; resetBtn.hidden = false; });
$('#yes').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); });

update();
tick();
setInterval(tick, 30000);
}

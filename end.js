"use strict";
/* ===== エンディング =====
   クリア・バッドエンド・番外編の文章と表示処理はすべてこのファイル。
   文章中の \n は改行、{name} はプレイヤー名に置き換わる。

   clearTitle / clearScene : クリア
   overTitle  / overScene  : 通常のバッドエンド
   overAlt                 : 直前の行動で変わるバッドエンド
     reject=拒絶する発言  jealous=嫉妬させる発言  idle=放置 */

var ENDINGS = {

/* ----- ソウタ ----- */
souta:{
  clearTitle:"二人だけの楽園",
  clearScene:"満足度が満ちて、ソウタは微かに目を細め、{name}の髪を梳いた。\n\n「世界中が敵になっても、僕が君の世界になる。……それだけじゃ不満か？」\n\n「ううん。十分すぎる」\n\n― ソウタ編 クリア ―",
  overTitle:"正当な理由",
  overScene:"嫉妬が限界を超えた。\n\nソウタは能面のような顔で立ち上がり、玄関の鍵をかけた。\n「僕は、君を部屋に閉じ込める正当な理由を得た」\n\n明日の予定は、もう必要ない。\n\n― ゲームオーバー ―",
  overAlt:{
    reject:{t:"一人にはしない", s:"「却下だ、と言ったはずだ」\n\n玄関の鍵が、静かに回った。\n「君が望もうと望むまいと、もう外には出さない」\n\n― BAD END ―"},
    jealous:{t:"全部、把握している", s:"「サヤ、だったか」\n\n画面には、{name}の全履歴が並んでいた。\n「君の交友関係は、今夜で整理する」\n\n― BAD END ―"},
    idle:{t:"沈黙の代償", s:"返事のない夜。ソウタは通知を切らずに、朝まで待ち続けた。\n\n「黙るなと言った」\n\n扉を開けたとき、その目に迷いはなかった。\n\n― BAD END ―"}
  }
},

/* ----- ハルト ----- */
haruto:{
  clearTitle:"愛しい愛しいスケープゴート",
  clearScene:"安心度が満ちて、ハルトはケラケラと笑い、{name}の首に腕を回した。\n\n「お前が俺に勝てないのはさ、俺を『好きすぎる』からだよ、羊飼いさん」\n\n「……意地が悪いな、君は」\n\n― ハルト編 クリア ―",
  overTitle:"つまんない",
  overScene:"退屈が限界を超えた。\n\n「ああ、つまんない」\n\nソウタがシャワーを浴びる15分。靴箱の奥の予備のスマホを手に、ハルトは静かに玄関を開けた。\n\n― ゲームオーバー ―",
  overAlt:{
    reject:{t:"じゃあ、バイバイ", s:"「そんなに言うなら、出てくよ」\n\n軽く手を振って、ハルトは本当に消えた。\n南京錠は、鍵穴に刺さったまま。\n\n― BAD END ―"},
    jealous:{t:"お互い様", s:"「その話、ソウタにも返すよ？」\n\nハルトは笑顔のまま、{name}のスマホを取り上げた。\n「俺の気持ちも、知れよ。羊飼いさん」\n\n― BAD END ―"},
    idle:{t:"いないじゃん", s:"呼んでも、返事がない。\n\nハルトは靴箱の奥から、予備のスマホを取り出した。\n「ほら。放っておくから」\n\n― BAD END ―"}
  }
},

/* ----- 悠真 ----- */
yuma:{
  clearTitle:"初日の出の約束",
  clearScene:"安心度が満ちた元日の朝。展望デッキで、悠真は朝日に照らされて笑った。\n\n「ねえ、湊。今年も、その次も、ずっと俺の隣にいてね」\n\nポケットの中で絡めた指に、力がこもる。マフラーの下で、二つのプレートが朝日を反射した。\n「……もし逃げようとしたら、今年こそ本当に鎖で繋ぐから」\n\n重すぎる鎖は、今日も心地よかった。\n\n― 悠真編 クリア ―",
  overTitle:"鎖の日",
  overScene:"見捨てられ不安が限界を超えた。\n\n帰宅すると、玄関で悠真が待っていた。手には、見覚えのない鎖。\n「湊が悪いんだよ。俺を不安にさせるから。……これで、もうどこにも行けないね」\n\n耳はぺたんこなのに、目だけが熱く笑っていた。\n\n― ゲームオーバー ―",
  overAlt:{
    reject:{t:"捨てないで", s:"首輪を外した手を、悠真が必死に掴む。\n「やだ、やだ……湊がいなきゃ息できない……！」\n\n離れた距離の分だけ、鎖は重くなった。\n\n― BAD END ―"},
    jealous:{t:"俺も行く", s:"「誰と会うの？ 俺も行く。ずっと隣にいる」\n\n悠真は、一歩も離れなくなった。\n湊の友達の連絡先は、いつの間にか空になっていた。\n\n― BAD END ―"},
    idle:{t:"待て、のその先", s:"「待て」は、できていたはずだった。\n\n返事のない部屋で、悠真は耳を伏せたまま、玄関の前から動かなくなった。\n\n― BAD END ―"}
  }
},

/* ----- 湊 ----- */
minato:{
  clearTitle:"世話してやるから",
  clearScene:"信頼度が満ちて、湊は呆れたように、でも嬉しそうに笑った。\n\n「……ったく、悠真。お前は本当に世話の焼ける駄犬だな」\n\nマフラーを巻き直す手つきは、相変わらず丁寧だった。首元のプレートが、ちらりと光る。\n「今年も世話してやるから、大人しくしてろよ。……俺の隣でな」\n\n― 湊編 クリア ―",
  overTitle:"駄犬の暴走",
  overScene:"悠真の不安が限界を超えた。\n\n「湊は俺だけのものだって、言ったのに……！」\n\n気づいたら、湊を抱え込むように引き寄せて、それきり離さなくなっていた。湊の「おい、落ち着け」という声も、もう届かない。\n平和な日常は、鎖の音と一緒に終わった。\n\n― ゲームオーバー ―",
  overAlt:{
    reject:{t:"もういい、なんて言うな", s:"「もういい」と言った悠真を、湊は怒らなかった。\nただ黙って抱え込み、低く呟く。\n「どこにも行かせねぇよ。……駄犬」\n\n― BAD END ―"},
    jealous:{t:"目移りするな", s:"悠真が口にした名前に、湊の手が止まった。\n「……お前が目移りしていいのは、俺だけだろ」\n\n独占の鎖は、今度は湊の手の中にある。\n\n― BAD END ―"},
    idle:{t:"既読がつかない", s:"返事のない悠真を、湊は三度呼んだ。四度目はなかった。\n\n気づけば、二人とも部屋から出られなくなっていた。\n\n― BAD END ―"}
  }
}
};

var BAD_VARIANTS = 4; /* default + reject + jealous + idle */

/* ===== 全員クリア特典：番外編 ===== */
var BONUS_TITLE = "番外編 ― 四人の初詣";
var BONUS_SCENE = "神社の石段。ソウタはハルトの手首を、悠真は湊の手を握ったまま登っていく。\n\n四人が引いたのは、ぜんぶ「大吉」。\n「願い事、どうせ同じでしょ」とハルトが笑う。\n\n「来年も、このまま」\n\n声が重なって、重すぎる鎖が、この日だけは同じ形で鳴った。\n\n― 神罪閣下製作委員会 小説部 ―";

/* ===== 判定と表示 ===== */
function checkEnd(id){
  var st = state[id];
  if (st.ended) return false;
  if (st.bad >= 100){ st.ended = "over"; }
  else if (st.good >= 100){ st.ended = "clear"; }
  else return false;
  setTimeout(function(){ if (state[id] === st) showEnding(id); }, 900);
  return true;
}

function showEnding(id){
  var c = CHARS[id], st = state[id], e = ENDINGS[id];
  var clear = st.ended === "clear";
  var alt = !clear && e.overAlt[st.lastCause];
  var vk = clear ? "clear" : (alt ? st.lastCause : "default");
  var seen = {};
  try { seen = JSON.parse(localStorage.getItem("minna-talk-endings")) || {}; } catch(e){}
  seen[id + ":" + vk] = 1;
  try { localStorage.setItem("minna-talk-endings", JSON.stringify(seen)); } catch(e){}
  var badSeen = ["default","reject","jealous","idle"].filter(function(k){ return seen[id+":"+k]; }).length;
  document.body.classList.remove("danger","danger-hard");
  var card = $("endcard");
  card.className = "endcard " + (clear ? "clear" : "over");
  card.innerHTML =
    '<figure class="endimg"><img src="'+c.img+'" alt="'+esc(c.alt)+'" style="object-position:'+c.pos+'" /></figure>'
    + '<div class="kind">'+(clear ? "★ CLEAR ★" : "✕ BAD END ✕")+'</div>'
    + '<h2>'+esc(clear ? e.clearTitle : alt ? alt.t : e.overTitle)+'</h2>'
    + '<div class="scene">'+esc(fill(clear ? e.clearScene : alt ? alt.s : e.overScene, id))+'</div>'
    + '<div class="stats">'+c.goodLabel+' '+st.good+' / '+c.badLabel+' '+st.bad+' / '+c.subLabel+' '+st.sub+' ・ '+st.turns+'回のやり取り'+(clear ? '' : '<br>バッドエンド回収 '+badSeen+' / '+BAD_VARIANTS)+'</div>'
    + '<div class="btns"><button class="primary" id="end-retry">リトライする</button>'
    + '<button id="end-close">タブに戻る</button></div>';
  $("ending").className = "show";
  $("end-retry").addEventListener("click", function(){ $("ending").className=""; retry(id); });
  $("end-close").addEventListener("click", function(){ $("ending").className=""; renderAll(); });
  renderAll();
  $("end-retry").focus();
  toast(clear ? "<b>"+c.short+"</b> 編クリア！" : "<b>"+c.short+"</b> との関係が破綻した…");
}

function showBonus(){
  var card = $("endcard");
  card.className = "endcard clear";
  card.innerHTML = '<div class="kind">★ BONUS ★</div><h2>'+esc(BONUS_TITLE)+'</h2>'
    + '<div class="scene">'+esc(BONUS_SCENE)+'</div>'
    + '<div class="btns"><button class="primary" id="end-close">閉じる</button></div>';
  $("ending").className = "show";
  $("end-close").addEventListener("click", function(){ $("ending").className = ""; });
  $("end-close").focus();
}


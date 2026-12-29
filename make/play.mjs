// The whole play. SPOILERS: if you are going to read Wyn, stop here.
//
// Each entry is one speech, or several at once. A speech is [who, words, extra].
//   note: a private instruction, printed only on that reader's sheet
//   cue:  what the reader listens for, when it isn't just the end of the speech before
//   on:   how many words of the speech before to give as the cue (4 if left out)
//   rule: said because of a standing rule, so it isn't printed on the sheet
//   full: what the sheet says, when the speaker is going to be interrupted
export const rule = { who: 'KIT', hear: 'any minute now', say: 'Can I put this cake down?' }

export const before = [
  [['WYN', 'Budge up. Is this everybody?', { cue: '(You start, when the light goes out.)' }]],
  [['ROBIN', 'This is everybody.']],
  [['WYN', 'Four of us, behind one sofa. I call that a good turnout.']],
  [['LOU', 'I THINK IT\'S A VERY GOOD TURNOUT.']],
  [['WYN', 'Whisper, Lou.']],
  [['LOU', 'THAT WAS ME WHISPERING.']],
  [['KIT', 'Where shall I put the cake?']],
  [['ROBIN', 'Don\'t put it anywhere. Just hold it. She\'ll be here any minute now.']],
  [['KIT', rule.say, { rule: true }]],
  [['ROBIN', 'No, Kit. You are the table.']],
  [['WYN', 'Well, isn\'t this nice. And I only came up to borrow a light bulb.']],
  [['ROBIN', 'You were very early.']],
  [['WYN', 'Early for what?']],
  [['ROBIN', 'For a light bulb.']],
  [['WYN', 'And you pulled me in by the sleeve and said, hide, it\'s for Joan.']],
  [['ROBIN', 'I did say that.']],
  [['WYN', 'And I thought, I don\'t know any Joan. But I do know how to get down.']],
  [['LOU', 'YOU WENT DOWN LIKE A SACK OF COAL. IT WAS WONDERFUL.']],
  [['WYN', 'Nobody should come home to an empty flat on their birthday. Which number is she?']],
  [['ROBIN', 'Nine.'], ['LOU', 'SIX.']],
  [['WYN', 'Nine or six?', { cue: '(You get two different answers.)' }]],
  [['KIT', 'It depends if the screw\'s come loose.']],
  [['WYN', 'Oh, has her number slipped round? I\'ll see to that tomorrow. I\'ve got a screwdriver.']],
  [['ROBIN', 'Of course you have.']],
  [['WYN', 'I can\'t think how I\'ve never met her. What\'s she like, Joan?']],
  [['ROBIN', 'Tall.'], ['LOU', 'SHORT.'], ['KIT', 'Medium.']],
  [['WYN', 'That\'s three different women.', { cue: '(You get three different answers.)' }]],
  [['ROBIN', 'She\'s tall, but she stoops.']],
  [['LOU', 'WHEN SHE STOOPS SHE\'S SHORT.']],
  [['KIT', 'And on the way down she\'s medium.']],
  [['WYN', 'The poor woman. With a back like that, and we\'re all going to leap out at her.']],
  [['ROBIN', 'Nobody\'s going to leap.']],
  [['WYN', 'Well, what are we going to do? Have we practised?']],
  [['LOU', 'WE HAVEN\'T PRACTISED THIS AT ALL.']],
  [['WYN', 'Then we\'d better have a go. I\'ll count, and on three we all shout surprise. Ready? One. Two.', { full: 'Then we\'d better have a go. I\'ll count, and on three we all shout surprise. Ready? One. Two. Three.' }]],
  [['ROBIN', 'No! Not yet!', { on: 2, note: 'Don\'t wait for the three. Jump in.' }]],
  [['WYN', 'Why, is she coming?']],
  [['ROBIN', 'She\'s not on the stairs, no. But she could be here any minute now.']],
  [['KIT', rule.say, { rule: true }]],
  [['ROBIN', 'No, Kit. Two hands.']],
  [['WYN', 'What does it say on the cake, Kit?']],
  [['KIT', 'Happy birthday.']],
  [['WYN', 'Happy birthday who?']],
  [['KIT', 'Just happy birthday.']],
  [['WYN', 'It doesn\'t say Joan?']],
  [['KIT', 'They ran out of room.']],
  [['WYN', 'For Joan? That\'s four letters.']],
  [['KIT', 'They did the happy very big.']],
  [['WYN', 'What a shame. Pass it here, let me have a look.']],
  [['ROBIN', 'No.'], ['LOU', 'NO.'], ['KIT', 'No.']],
  [['WYN', 'Well, all right.', { cue: '(Three people say no.)' }]],
  [['KIT', 'It\'s dark. You\'d put your thumb in it.']],
  [['LOU', 'ROBIN. ARE WE GOING TO DO THIS?']],
  [['ROBIN', 'I thought you were going to do it.']],
  [['LOU', 'I THOUGHT IT WAS GOING TO BE KIT.']],
  [['KIT', 'I\'m holding a cake.']],
  [['WYN', 'Going to do what?']],
  [['ROBIN', 'The light. Somebody has to put the light on when we shout.']],
  [['WYN', 'Lou\'s nearest. Lou can do the light.']],
  [['LOU', 'AND WHO SAYS WHEN?']],
  [['WYN', 'I will, if nobody else wants to.']],
  [['ROBIN', 'Honestly, Wyn, I think it had better be you.']],
  [['WYN', 'Lovely. I\'ve never been in charge of one of these. Shh! Was that the lift? Everybody listen.']],
  [['LOU', 'I\'m sorry. I can\'t do quiet. I go to pieces.', { note: 'Say nothing yet. Nobody else has a line now, and they\'ll all think somebody has got lost. Let them. Count ten slow breaths. Then speak, and from here on you really can whisper.' }]],
  [['WYN', 'It\'s all right, Lou. It wasn\'t the lift.']],
  [['LOU', 'Can I tell you something about Joan?']],
  [['WYN', 'I wish somebody would.']],
  [['LOU', 'When I came out of hospital there was soup on my doormat. Every day for a fortnight. No note, no name. Just soup.']],
  [['WYN', 'And that was Joan, was it?', { note: 'It was you. You left the soup. Lou seems to think it was Joan, and you are too polite to say.' }]],
  [['LOU', 'I don\'t even like soup. I ate all of it.']],
  [['WYN', 'Well. Good for Joan.']],
  [['KIT', 'I locked myself out once, and she sat on the stairs with me till the locksmith came. Four hours. She taught me gin rummy, and she let me win.']],
  [['WYN', 'I\'m sure she didn\'t let you win.', { note: 'That was you as well. You did not let Kit win.' }]],
  [['KIT', 'She did. I won the last one.']],
  [['WYN', 'I expect she was tired.']],
  [['ROBIN', 'The bulb goes on my landing about once a month. Six years I\'ve lived here, and I\'ve never changed it. I come home, and it\'s just on.']],
  [['WYN', 'Well, somebody might trip.', { note: 'You again.' }]],
  [['ROBIN', 'That\'s exactly what she\'d say.']],
  [['WYN', 'She sounds nice. Does she know?']],
  [['KIT', 'Know what?']],
  [['WYN', 'All that. What you\'ve just said. Has anybody ever told her?']],
  [['ROBIN', 'Not in so many words.']],
  [['LOU', 'I washed the bowls.']],
  [['KIT', 'I asked for a rematch.']],
  [['WYN', 'Well, you should tell her. People don\'t know. They go about thinking they\'re just somebody who lives downstairs.']],
  [['ROBIN', 'We were going to tell her tonight.']],
  [['WYN', 'Then let\'s do it properly. One good practice, so we\'re ready. Lou, have you got the light?']],
  [['LOU', 'I\'ve got the light.']],
  [['WYN', 'Kit, have you got the cake?']],
  [['KIT', 'I have never not had the cake.']],
  [['WYN', 'And Robin?']],
  [['ROBIN', 'Ready when you are, Wyn.']],
  [['WYN', 'As if she\'s just walked in, then. And mean it. One. Two. Three.', { note: 'Then shout SURPRISE with everybody else.' }]],
  [['ROBIN', 'SURPRISE!', { on: 3, note: 'Shout it at Wyn.' }], ['KIT', 'SURPRISE!', { on: 3, note: 'Shout it at Wyn.' }], ['LOU', 'SURPRISE!', { on: 3, note: 'Shout it at Wyn, and put the light on.' }]],
]

export const after = [
  [['WYN', 'Oh, that was good! Quick, light off again, she\'ll see it under the door.', { cue: '(Everybody has shouted.)' }]],
  [['LOU', 'I don\'t think I will, Wyn.']],
  [['WYN', 'But she\'ll be here any minute now!']],
  [['KIT', rule.say, { rule: true }]],
  [['ROBIN', 'Yes, Kit. Put it down in front of Wyn.']],
  [['WYN', 'It says Wyn.']],
  [['KIT', 'It\'s three letters. They had loads of room.']],
  [['WYN', 'But it\'s for Joan.']],
  [['ROBIN', 'There isn\'t a Joan. You were early, and I panicked.']],
  [['WYN', 'What about her back?']],
  [['LOU', 'There\'s no back.']],
  [['WYN', 'I was going to do her door.']],
  [['KIT', 'We know you were.']],
  [['LOU', 'It was your soup, Wyn.']],
  [['WYN', 'I know it was my soup. I thought you\'d got muddled. I didn\'t like to say.']],
  [['KIT', 'You did let me win, though.']],
  [['WYN', 'I was tired. And I really did come up for a bulb, you know. The one on Robin\'s landing has gone.']],
  [['ROBIN', 'It\'s in my pocket. I took it out at seven, to get you up here. I thought you\'d notice by eight.']],
  [['LOU', 'IT TOOK YOU FOUR MINUTES.', { note: 'You can be loud again.' }]],
  [['WYN', 'Well, somebody might trip.']],
  [['ROBIN', 'Happy birthday, Wyn.'], ['KIT', 'Happy birthday, Wyn.'], ['LOU', 'HAPPY BIRTHDAY, WYN.']],
  [['WYN', 'Well. Joan doesn\'t know what she\'s missing.', { cue: '(They all say happy birthday.)', note: 'That\'s the end.' }]],
]

const secret = 'There is no Joan. The party is for Wyn, who came up an hour early. Robin panicked and said it was for somebody called Joan, and now you are all stuck behind the sofa with it. Whoever is reading Wyn doesn\'t know this. Their sheet says it\'s for Joan. Don\'t let on.'
export const intro = {
  WYN: ['You live downstairs. You came up to Robin\'s flat to borrow a light bulb, and Robin pulled you in and told you to hide: it\'s a surprise party for Joan. You\'ve never met Joan. You are delighted to be asked, and you want it to go well for her.', 'The others seem a bit tense. You put it down to nerves.'],
  ROBIN: [secret, 'It\'s your flat and this is your fault. You are hoping one of the others will end it.'],
  KIT: [secret, 'You\'re holding the cake, which is heavy, and which says WYN on it. Hold something heavy.', 'You have one rule. Every time anybody says ANY MINUTE NOW, you say: "Can I put this cake down?" It isn\'t written in below, so listen for it. It never stops being true.'],
  LOU: [secret, 'You can\'t whisper. You think you can. Lines in CAPITALS are you whispering. Sit where you can reach the light switch.'],
}

const words = s => s.split(/\s+/)
export function part(who, scenes) {
  const out = []
  scenes.forEach((group, i) => {
    for (const [name, say, x = {}] of group) {
      if (name !== who || x.rule) continue
      const last = scenes[i - 1]?.[0][1] ?? ''
      const n = x.on ?? 4
      const cue = x.cue ?? (words(last).length > n ? '\u2026 ' : '') + words(last).slice(-n).join(' ')
      out.push({ cue, say: x.full ?? say, note: x.note, at: i })
    }
  })
  return out
}

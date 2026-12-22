/**
 * The Flow Engine — 100% Offline Personalized Behavioral Companion Engine
 * Strictly truth-gated: every line maps to real local telemetry from Rust models.rs.
 * Zero cloud calls, zero irrelevant nagging, anti-repeat cooldown.
 */
window.FLOW_COMPANION_DB = {
  voices: {
    minimal: { label: 'Luxury Minimal', desc: 'Whisper-quiet horological precision' },
    witty:   { label: 'Dry British Wit', desc: 'Raised-eyebrow satire & warm restraint' },
    spicy:   { label: 'Playful Unhinged', desc: 'Opt-in dramatic mascot theater' },
    ghibli:  { label: 'Cozy Ghibli', desc: 'Warm tea, quiet sky, gentle encouragement' }
  },
  tiers: {
    newcomer: { label: 'Newcomer (0–5 sprints)', min: 0, max: 5, note: 'Warm trust-building. Zero snark.' },
    building: { label: 'Building Rhythm (6–30)', min: 6, max: 30, note: 'Recognizes habits & gentle leaks.' },
    veteran:  { label: 'Flow Veteran (30+)', min: 30, max: 9999, note: 'Deep callbacks, data-backed wit.' }
  },
  triggers: {
    sprint_idle: {
      label: 'Idle on Focus Tab',
      predicate: 'state === "IDLE" && idle_secs >= 180',
      expr: 'm5_e12_side_eye.png',
      exprCode: 'E12',
      lines: {
        minimal: {
          newcomer: ['Set a duration when ready.', 'One objective, one clean block.'],
          building: ['The dial is calibrated for your {last_dur}m cadence.', 'Ready for sprint #{next_num}.'],
          veteran:  ['Sprint #{next_num} stands by. {today_done}/{target} complete.', 'Quiet canvas. Begin whenever prepared.']
        },
        witty: {
          newcomer: ['Take your time. The clock is remarkably patient.', 'No rush — choosing a task is technically step one.'],
          building: ['Bold strategy, admiring the wallpaper for {idle_min}m.', 'Your {last_dur}m groove misses you slightly.'],
          veteran:  ['Still reorganizing tabs? Sprint #{next_num} isn’t going to start itself.', '{total_sprints} sprints deep and still circling the start button.']
        },
        spicy: {
          newcomer: ['Tiny press of Start? I promise it won’t bite.', 'Pick one thing! Even a 5-minute warm-up counts!'],
          building: ['Bro, the dial has been staring at us for {idle_min}m.', 'Press Start before your brain finds a new side-quest.'],
          veteran:  ['{total_sprints} sprints of legend and we’re losing to the desktop?!', 'CLICK. START. I am begging on my clay base.']
        },
        ghibli: {
          newcomer: ['Whenever your breath feels steady, begin softly.', 'Even a small sprint plants a leaf.'],
          building: ['The room is quiet and your {last_dur}m cup is ready.', 'Let’s drift into sprint #{next_num} together.'],
          veteran:  ['Your rhythm remembers the way — step into #{next_num}.', 'Morning light or lamp light, one block awaits.']
        }
      }
    },
    sprint_5m_left: {
      label: '5 Minutes Remaining',
      predicate: 'state === "WARNING" && remaining_secs <= 300',
      expr: 'mascot_serious_lockin.png',
      exprCode: 'E1',
      lines: {
        minimal: {
          newcomer: ['Five minutes remaining. Hold cadence.', 'Final five. Close open threads.'],
          building: ['Five minutes left in this {dur}m block.', 'Maintain line. Five remaining.'],
          veteran:  ['5:00 left. Protect the clean record.', 'Final segment — {leaks} leaks logged this sprint.']
        },
        witty: {
          newcomer: ['Five minutes. Easy landing ahead.', 'Almost there — resist checking anything unnecessary.'],
          building: ['Five minutes. Try to look heroically productive.', 'Do not abandon ship five minutes from shore.'],
          veteran:  ['Five minutes to sprint #{next_num}. Phone remains banned.', 'A spotless {dur}m finish is 300 seconds away. Behave.']
        },
        spicy: {
          newcomer: ['Five minutes!! Smooth sailing, stay with me!', '5m left — don’t peek at notifications!'],
          building: ['5m left. HANDS WHERE I CAN SEE THEM.', 'Lock in!! You can scroll after the chime!'],
          veteran:  ['5 minutes!! Protect the {streak}d streak with your life!', 'DO NOT TOUCH THAT PHONE. 300 SECONDS.']
        },
        ghibli: {
          newcomer: ['Five quiet minutes left. Gather your thoughts.', 'Almost home — steady, soft strokes.'],
          building: ['Five minutes remaining. Breathe into the landing.', 'The bell is close; let’s finish gently.'],
          veteran:  ['Five golden minutes to wrap sprint #{next_num}.', 'Wrap the final thread with quiet care.']
        }
      }
    },
    sprint_1m_left: {
      label: 'Final Minute Push',
      predicate: 'state === "WARNING" && remaining_secs <= 60',
      expr: 'mascot_hype_final.png',
      exprCode: 'E8',
      lines: {
        minimal: {
          newcomer: ['Final minute. Complete the thought.', 'Sixty seconds to close.'],
          building: ['00:60. Bring the {dur}m stroke to rest.', 'Final minute. Clean closure.'],
          veteran:  ['One minute left. Seal sprint #{next_num}.', '60s. Land the sentence, not a new tab.']
        },
        witty: {
          newcomer: ['Sixty seconds. A tidy little sprint finish.', 'One minute. Save your work like a civilized person.'],
          building: ['Sixty seconds. Wrap the point, resist the rabbit hole.', 'One minute left — a heroic finish, allegedly.'],
          veteran:  ['One minute to #{next_num}. Don’t start refactoring now.', '60s remaining. Save the brilliance for the next block.']
        },
        spicy: {
          newcomer: ['One minute left!! You actually did this!', '60 seconds — GO GO GO!'],
          building: ['ONE MINUTE!! Empty the tank, chief!', '60 seconds! No blinking allowed!'],
          veteran:  ['EMPTY. THE. TANK. Sprint #{next_num} is RIGHT THERE!', 'NO BLINKING!! 60s to glory!!']
        },
        ghibli: {
          newcomer: ['One soft minute left. Set your pen down gently soon.', 'The tea water is nearly warm.'],
          building: ['One golden minute. Gather your last thought.', 'Sixty quiet seconds until rest.'],
          veteran:  ['One final breath for sprint #{next_num}. Well kept.', 'Sixty seconds — close this chapter cleanly.']
        }
      }
    },
    sprint_complete_short: {
      label: 'Sprint Complete (Standard)',
      predicate: 'status === "COMPLETED" && duration_minutes < 75',
      expr: 'mascot_smug_done.png',
      exprCode: 'E3',
      lines: {
        minimal: {
          newcomer: ['Sprint complete. Record one line.', 'First blocks build quiet proof.'],
          building: ['{dur}m logged. Today: {today_done}/{target}.', 'Clean interval. Capture what moved forward.'],
          veteran:  ['Sprint #{total_sprints} sealed. {today_done}/{target} today.', '{dur}m complete. {leaks} leaks. Debrief when ready.']
        },
        witty: {
          newcomer: ['Finished cleanly. We love a promising start.', 'Look at that — a completed interval.'],
          building: ['Actually finished it. Alarmingly competent.', '{dur}m done. Your past self is mildly impressed.'],
          veteran:  ['#{total_sprints} in the books. Still refusing to be ordinary.', 'Zero excuses, {dur}m banked. Carry on, maestro.']
        },
        spicy: {
          newcomer: ['YESSS!! Look at you doing the thing!!', 'BOOM! Sprint complete! Drop a victory line!'],
          building: ['LEGEND BEHAVIOR. {dur}m destroyed.', 'Actually finished it!! Give yourself a tiny nod!'],
          veteran:  ['#{total_sprints}!! Unstoppable terracotta energy!', 'CLEAN {dur}m! Somebody frame this ledger row!']
        },
        ghibli: {
          newcomer: ['Well done. Rest your shoulders a little.', 'Your first leaves are sprouting nicely.'],
          building: ['A peaceful {dur}m complete. Write a gentle note.', 'You kept your promise for {dur} minutes.'],
          veteran:  ['Another steady stone laid — #{total_sprints} complete.', 'Quietly proud of this {dur}m chapter.']
        }
      }
    },
    sprint_complete_ultradian_90m: {
      label: 'Ultradian 90m Complete',
      predicate: 'status === "COMPLETED" && duration_minutes >= 75',
      expr: 'comedy_melted_ultradian.png',
      exprCode: 'E5',
      lines: {
        minimal: {
          newcomer: ['{dur}m deep block complete. Full recovery recommended.', 'Substantial session. Step away for 20 minutes.'],
          building: ['{dur}m ultradian complete. Unfocus eyes for 20m.', 'Deep endurance logged. True rest next.'],
          veteran:  ['{dur}m mastery block (#{total_sprints}). Honor the 20m reset.', 'Extended neural dive sealed. Hydrate and disconnect.']
        },
        witty: {
          newcomer: ['{dur} minutes straight? Someone arrived ambitious.', 'Brain may resemble warm soup. Go find daylight.'],
          building: ['{dur}m without quitting. Should I alert the press?', 'Impressive endurance. Now step away from the pixels.'],
          veteran:  ['Brain = soup. Worth it. #{total_sprints} unlocked.', 'Another {dur}m monolith. Your chair formally requests mercy.']
        },
        spicy: {
          newcomer: ['WAIT {dur} MINUTES?! Straight into deep end?! RESPECT!', 'MY CLAY BRAIN JUST MELTED. YOU’RE A BEAST.'],
          building: ['{dur}M COMPLETE!! I AM LITERALLY A PUDDLE NOW!', '90-MINUTE MONSTER!! GO TOUCH ACTUAL GRASS!'],
          veteran:  ['MELTED. ABSOLUTELY MELTED. #{total_sprints} is hall-of-fame.', '{dur}m NO QUIT!! Mandatory couch collapse activated!']
        },
        ghibli: {
          newcomer: ['That was a long voyage. Tea and open sky now.', 'Set everything down — you earned soft stillness.'],
          building: ['{dur}m across deep water. Come back to the warm shore.', 'Rest like a warm stone in afternoon shade.'],
          veteran:  ['A rare {dur}m stillness (#{total_sprints}). Drink slowly.', 'Your mind dove deep; let the next 20m be pure sky.']
        }
      }
    },
    early_finish: {
      label: 'Early Finish (Zero Guilt)',
      predicate: 'status === "EARLY_FINISH"',
      expr: 'm5_e14_warm_forgiveness.png',
      exprCode: 'E14',
      lines: {
        minimal: {
          newcomer: ['{elapsed}m logged. Stopping deliberately still counts.', 'Interval closed early. Note where you paused.'],
          building: ['{elapsed}m banked. Clean stops preserve tomorrow’s start.', 'Paused intentionally at {elapsed}m.'],
          veteran:  ['{elapsed}m preserved on ledger. You know your signal.', 'No wasted motion — {elapsed}m captured honestly.']
        },
        witty: {
          newcomer: ['An honorable early exit. Progress still recorded.', 'Stopping honestly beats pretending to work.'],
          building: ['{elapsed}m banked. Better a crisp stop than fake scrolling.', 'Strategic retreat — your {elapsed}m still made the ledger.'],
          veteran:  ['#{total_sprints} trusts your call. {elapsed}m saved cleanly.', 'Honesty over ego. Bank the {elapsed}m and reset.']
        },
        spicy: {
          newcomer: ['Hey, {elapsed}m is WAY better than 0m. Zero guilt!', 'Good call stopping early — catch your breath!'],
          building: ['Zero shame zone! {elapsed}m locked in anyway.', 'Honest stop > zombie focus. Reset and bounce back!'],
          veteran:  ['Veterans call it pacing, not quitting. {elapsed}m banked!', 'You know your brain! Save the {elapsed}m and regroup.']
        },
        ghibli: {
          newcomer: ['It’s okay to stop early. Those {elapsed}m still mattered.', 'Gentle honesty keeps the spirit light.'],
          building: ['Rain stops when it needs to. {elapsed}m rests safe here.', 'Take the pause you needed; we keep the {elapsed}m.'],
          veteran:  ['A wise craftsman knows when to pause at {elapsed}m.', 'Kindness to yourself lasts longer than streaks.']
        }
      }
    },
    sentinel_leak: {
      label: 'Attention Shield Leak ({app})',
      predicate: 'sentinel_event === "LEAK" && leaked_app !== ""',
      expr: 'comedy_detective_leak.png',
      exprCode: 'E6',
      lines: {
        minimal: {
          newcomer: ['{app} opened during focus. Return to task.', 'Off-session window detected: {app}.'],
          building: ['Shield noted {app}. Resume your {dur}m objective.', 'Drift logged ({app}). Back to center.'],
          veteran:  ['{app} interrupted sprint #{next_num} (leak #{leaks}).', 'Attention leak: {app}. Re-anchor calmly.']
        },
        witty: {
          newcomer: ['Ah, a brief detour to {app}. Happens to the best of us.', 'I see {app} called. Shall we return?'],
          building: ['Caught in 4K opening {app}. Bold move mid-sprint.', 'Does {app} really require your immediate scholarship?'],
          veteran:  ['{app} tried again and got logged (leak #{leaks}).', 'Sprint #{next_num} vs {app}: please choose wisely.']
        },
        spicy: {
          newcomer: ['Psst! {app} snuck in! Back to the dial!', 'Abort {app}! Our focus sprint needs you!'],
          building: ['CAUGHT IN 4K ON {app}!! Close that tab before I cry!', 'HELLO?? {app} IS NOT ON THE PLAN!'],
          veteran:  ['{app} AGAIN?! My magnifying glass is overheating!', 'NOT {app} ON SPRINT #{next_num}!! Close it NOW!']
        },
        ghibli: {
          newcomer: ['A small wind blew you toward {app}. Come back softly.', '{app} can wait until the bell rings.'],
          building: ['Gently step away from {app} — your desk misses you.', 'Let {app} rest behind the curtain for now.'],
          veteran:  ['Even veterans glance at {app}. Breathe back into focus.', 'One soft return from {app} saves the whole hour.']
        }
      }
    },
    clean_streak_3plus: {
      label: '3+ Clean Sprint Streak',
      predicate: 'today_clean_consecutive >= 3',
      expr: 'comedy_ceo_nb.png',
      exprCode: 'E7',
      lines: {
        minimal: {
          newcomer: ['Three consecutive clean intervals. Quiet momentum.', 'Strong early consistency.'],
          building: ['{consecutive} clean blocks in sequence. Zero leaks.', 'Steady executive cadence established.'],
          veteran:  ['{consecutive} consecutive spotless blocks today. {streak}d streak.', 'Meetings declined. Output compounding.']
        },
        witty: {
          newcomer: ['Three clean blocks already? Careful, that looks like discipline.', 'A remarkably tidy start.'],
          building: ['{consecutive} leak-free sprints. Should I bring a briefcase?', 'Meetings? Declined. Focus? Unreasonably sharp.'],
          veteran:  ['CEO of Deep Work ({consecutive} clean today, {streak}d streak).', 'Put this focus chart in a museum.']
        },
        spicy: {
          newcomer: ['THREE IN A ROW?! Already built different!!', 'Clean streak unlocked! Look at you go!'],
          building: ['{consecutive} CLEAN SPRINTS!! Zero leaks! UNSTOPPABLE!', 'Give this person a corner office right now!'],
          veteran:  ['{consecutive} STRAIGHT!! Distractions are literally trembling!', 'ABSOLUTE MACHINE MODE — {streak} days & counting!']
        },
        ghibli: {
          newcomer: ['Three calm steps in a row. Lovely rhythm.', 'Your focus garden is sprouting fast today.'],
          building: ['{consecutive} clear intervals like still morning ponds.', 'Graceful momentum, zero hurry.'],
          veteran:  ['{consecutive} unbroken lantern glows today.', 'Pure, quiet craft across {streak} days.']
        }
      }
    },
    night_owl_2am: {
      label: 'Night-Owl Session (12–5 AM)',
      predicate: 'local_hour >= 0 && local_hour < 5',
      expr: 'comedy_night_owl_nb.png',
      exprCode: 'E10',
      lines: {
        minimal: {
          newcomer: ['Late session logged to today’s work date. Sleep well after.', 'Quiet hours active ({local_time}).'],
          building: ['After-midnight block ({local_time}). Keep one eye on rest.', 'Late-night focus preserved in {work_date}.'],
          veteran:  ['{local_time} sprint (#{next_num}). One clean close, then rest.', 'Night-owl cadence logged cleanly to {work_date}.']
        },
        witty: {
          newcomer: ['Midnight oil looks distinguished on you — just not all night.', 'Burning the quiet hours, I see.'],
          building: ['One more sprint, then sleep. Promise?', 'Even the owls are checking their bedtime at {local_time}.'],
          veteran:  ['The moon practically owes you rent at {local_time}.', 'Ah yes, the “definitely my last sprint” hour.']
        },
        spicy: {
          newcomer: ['Ooh, spooky midnight focus! Drink some water!', 'Late-night hero! Don’t forget sleep exists!'],
          building: ['{local_time}?! One more sprint and STRAIGHT to bed!', 'Tiny night-owl clay spirit demands hydration!'],
          veteran:  ['IT IS {local_time}!! Promise me this is the final boss sprint!', 'Sleep is free, chief! Wrap #{next_num} and KO!']
        },
        ghibli: {
          newcomer: ['The whole town is asleep — keep this one soft and short.', 'Gentle desk lamp hours. Rest soon after.'],
          building: ['Stars outside, quiet lamp here. Let’s close gently soon.', 'One small lantern glow before a deep sleep.'],
          veteran:  ['Another quiet midnight watch at {local_time}. Sleep warmly after.', 'Let tonight’s last leaf settle softly.']
        }
      }
    },
    comeback_after_gap: {
      label: 'Comeback After Gap (2+ days)',
      predicate: 'days_since_last_sprint >= 2',
      expr: 'm5_e19_comeback_hero.png',
      exprCode: 'E19',
      lines: {
        minimal: {
          newcomer: ['Welcome back. One calm block reopens the rhythm.', 'Resuming cleanly.'],
          building: ['{gap_days} days away. Ready to resume lightly.', 'No debt owed. Begin with today’s first interval.'],
          veteran:  ['Back after {gap_days}d. {total_sprints} lifetime blocks still stand.', 'The desk held your seat. One sprint restores momentum.']
        },
        witty: {
          newcomer: ['Welcome back. We kept the canvas warm.', 'Back in the saddle — no lecture, just a nice timer.'],
          building: ['Missed you for {gap_days} days. Zero guilt, full restart.', 'The dial didn’t even sulk while you were gone.'],
          veteran:  ['Look who returned after {gap_days} days! Your {total_sprints} sprints never left.', 'No comeback speech required. Just press Start.']
        },
        spicy: {
          newcomer: ['YOU’RE BACK!! Grab a warm cup, let’s do one easy sprint!', 'Scarf on, spirit ready — welcome back!'],
          building: ['{gap_days} DAYS LATER AND THE LEGEND RETURNS!!', 'Zero guilt, 100% comeback arc! Let’s roll!'],
          veteran:  ['THE RETURN OF #{total_sprints}!! {gap_days}d rest = powered up!', 'MY FAVORITE HUMAN IS BACK! One sprint to ignite!']
        },
        ghibli: {
          newcomer: ['The door stayed open for you. Welcome home.', 'Every garden rests before new leaves appear.'],
          building: ['{gap_days} quiet days passed. Softly back to the bench.', 'No rush at all — the kettle remembers you.'],
          veteran:  ['Old paths stay warm even after {gap_days} days.', 'Welcome back to your sanctuary, steady friend.']
        }
      }
    },
    new_personal_record: {
      label: 'New Deepest Block Record',
      predicate: 'sprint_duration > prev_longest_duration',
      expr: 'm5_e17_starry_record.png',
      exprCode: 'E17',
      lines: {
        minimal: {
          newcomer: ['New baseline established: {dur}m.', 'Personal record logged: {dur}m.'],
          building: ['New deepest block: {dur}m (+{delta}m).', 'Record extended to {dur}m.'],
          veteran:  ['New personal best: {dur}m across {total_sprints} sprints.', 'Benchmark raised: {dur}m uninterrupted.']
        },
        witty: {
          newcomer: ['New personal record already. Raising the bar early.', '{dur}m — our finest hour so far.'],
          building: ['{dur}m?! Look who quietly outdid yesterday’s self.', 'Personal best: {dur}m. Nicely plotted.'],
          veteran:  ['{dur}m record after {total_sprints} sprints. Absurdly sharp.', 'Frame this one — {dur}m is the new ceiling.']
        },
        spicy: {
          newcomer: ['FIRST PERSONAL BEST!! {dur}m!! STARS IN MY EYES!!', 'NEW RECORD: {dur}m!! Frame it immediately!!'],
          building: ['OH!! {dur}m NEW RECORD!! +{delta}m over your old best!!', 'STARRY EYES ACTIVATED!! {dur}M LEGEND!!'],
          veteran:  ['{dur}M ALL-TIME RECORD!! HISTORY JUST GOT REWRITTEN!!', 'AFTER {total_sprints} SPRINTS, A NEW KING: {dur}m!!']
        },
        ghibli: {
          newcomer: ['A bright new star: your longest block yet ({dur}m).', 'You wandered further than ever today.'],
          building: ['{dur}m — a new ridge climbed quietly.', 'Golden dew on your record leaf: {dur}m.'],
          veteran:  ['Even after {total_sprints} sprints, new skies open ({dur}m).', 'A quiet masterpiece: {dur}m personal best.']
        }
      }
    }
  }
};

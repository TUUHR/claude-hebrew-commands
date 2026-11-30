import type { Register } from 'claude-code'

// לא כאן בכוונה: הרשאות, מצב אוטומטי, תשלום, גישה לעיצובים, ship ו-steward.
// את אלה המשתמש מקליד בעצמו באנגלית.
const TARGETS: Record<string, string> = {
  'דחיסת-שיחה': 'compact',
  'סף-דחיסה-אוטומטית': 'autocompact',
  'החלפת-מודל': 'model',
  'עומק-חשיבה': 'effort',
  'מודל-יועץ': 'advisor',
  'הצבת-יעד': 'goal',
  'רענון-מיומנויות': 'reload-skills',
  'בדיקת-מיומנויות': 'skill-doctor',
  'דוח-הרגלי-עבודה': 'insights',
  'מדריך-לחבר-חדש': 'team-onboarding',
  'צילום-זיכרון-לתקלות': 'heapdump',
  'ייבוא-הגדרות-מכלי-אחר': 'import',
  'איתור-תקלות-בקלוד': 'debug',
  'שינוי-גדול-במקביל': 'batch',
  'וידוא-שהשינוי-עובד': 'verify',
  'סנכרון-מערכת-עיצוב': 'design-sync',
  'לימוד-הרצת-הפרויקט': 'run-skill-generator',
}

// רק מה שהאדם עצמו הקליד
const TYPED = new Set(['composer', 'bridge', 'sdk'])

export const register: Register = on => {
  on('command.run', async ($, e, next) => {
    const target = TARGETS[e.command]
    if (target === undefined || !TYPED.has(e.origin.kind)) return next(e)

    // הפקודה המקורית נכנסת לתור ורצה כשהשיחה פנויה, ולכן לא מחכים לה כאן
    $.clock.after(300, async () => {
      try {
        await $.command.run({ command: target, args: e.args })
      } catch (error) {
        const why = error instanceof Error ? error.message : String(error)
        $.ui.toast(`/${target} לא רץ: ${why}. אפשר להקליד אותו ביד.`)
      }
    })

    return { text: `מפעיל את /${target}` }
  })
}

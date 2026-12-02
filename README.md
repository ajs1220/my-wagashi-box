# my-wagashi-box

## my wagashi box is a dashboard that serves as a multi-timer helper. the goal is to help users feel more in control of how they spend their day-to-day life, by being able to see their daily time split.

# why

## in our current society, there are more forms of entertainment that are addicting and time-consuming than ever. for example, the biggest culprit for me, and for most in my age range, is 'doomscrolling' on social media. speaking from my personal experience, i find myself instinctively opening an app, spending hours without realizing, and finally closing the app to wonder where all that time went. with many repetitions of this routine in a day, it's lead me to want a better system to keep track of where i'm spending my time, not only for 'doomscrolling' but for other aspects of my life, like making sure i'm exercising or saving time for my hobbies.

# how it works

## core loop:

## 1. have a new wagashi box per day (depends on day of week, so it matches users' schedules)

## 2. choose category, and start timers when starting an activity

## 3. watch the wagashi form as you make progress

## 4. see your final wagashi box at the end of the day

## 5. look back at any wagashi box from the past


# screens

# decisions

## 1. how to represent social media usage visually --> i decided against using the same filling up sweets idea, because i didn't want to reward social media usage. instead, i opted for a drink visual on the side. my idea is to have it start full at the beginning of the day, and as soon as i pass my scrolling time limit for the day, the more depleted the drink gets. by the end of the day if i've passed the scroll time limit i've set for myself, my drink will be empty.

## 2. how to represent time usage / wagashi forming --> i considered 3 options: the wagashi would form by component (ex. red bean ball, mochi, leaf), the wagashi would have a dotted outline that would be filled in with progress through a sliding bar, or the wagashi would reduce its opacity as time went on. i came to the conclusion that the components would force big steps to the process, and the sliding bar would be easirer to visualize.

## 3. forgetting to stop timers --> i added a "stopped earlier?" button for users that forgot to stop their timer, and to be able to choose the time they actually stopped the activity.

## timer logistics:

## bugs encountered: stale state --> the timing of the tap and each second tick of the timer does not always line up exactly, which caused the tap to be before the start time of the session.

## allow multi-tasking timers? 

## EXAMPLE: while cooking, you're listening to a lecture (counts as cooking and studying, but wouldn't add up to 24 hours by the end of the day) 

## VERDICT: YES

## REASONING: the main purpose of this timer is to track how much time you're spending on certain things, so acceptable to do multiple tasks at once.


## design logistics:

## visual for wagashis representing overdoing things?

## categorizing the wagashis into 'good' vs 'bad' would be hard (ex. is spending too much time cooking considered bad?)


## form wagashi as components, or as a sliding effect?

## sliding effect would make the progress more intuitive

## component forming is more unique and thoughtful

## VERDICT:

## REASONING:

# future ideas

## idea flows:

## expand into an app for phone / apple watch that minimizes the amount of time and effort needed to start/stop timers

# data model

```

category: id, name, wagashi
session: id, category_id, start_time, end_time   (null while running)
plan: id, category_id, date, expected_minutes

```


# tech and local runs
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

## timer logistics:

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
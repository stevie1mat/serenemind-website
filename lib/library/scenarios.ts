export type Scenario = { id:string; title:string; thought:string; action:string; topic:string; topicId:string; tool:string };
type TopicSeed = {id:string; title:string; tool:string; items:string[]};

/* Distinct authored example situations, not clinical claims or real patient stories.
   Each situation pairs a practical guide with a private reflection worksheet. */
const topics: TopicSeed[] = [
{id:"work-boundaries",title:"Work boundaries",tool:"boundary-scripts",items:[
"An after-hours message|If I do not reply tonight, I will seem unreliable.|Draft a reply for your next working day and check whether a response is actually urgent.",
"Another task before your day ends|Saying no means I am not a team player.|Ask which existing task should move if this new task takes priority.",
"A meeting during lunch|Everyone else manages without a break.|Offer another time and leave one break in your calendar.",
"A colleague repeatedly interrupting|My focus does not matter as much as their question.|Suggest a short check-in time instead of responding to every interruption.",
"A request during annual leave|I must stay available or things will fall apart.|Check the agreed cover arrangements before deciding whether to respond.",
"A project with an unclear deadline|I should be able to guess what is expected.|Ask for the deadline and what a useful first version would include.",
"Work calls on a personal phone|Protecting my time will look unprofessional.|Choose one communication channel to discuss with your manager.",
"Being asked to take all the notes|It will be awkward if I question the arrangement.|Suggest rotating note-taking for the next meeting.",
"An overloaded calendar|If I am busy, I must be doing enough.|Identify one meeting where an update could replace attendance.",
"A boundary that gets ignored|Because I already asked once, there is nothing more I can do.|Write a specific follow-up naming the request and the working arrangement you need."
]},
{id:"job-search",title:"Job-search setbacks",tool:"journal",items:[
"A rejection after a promising interview|That rejection proves I have nothing to offer.|Separate the employer's decision from one skill you demonstrated.",
"No reply to an application|Silence means my application was embarrassing.|Set a follow-up date and choose one other opportunity to explore.",
"Seeing a peer announce a new job|Everyone is moving ahead except me.|Mute the comparison trigger briefly and record your own next step.",
"A job description with a long wish list|If I miss one requirement, applying is pointless.|Compare your experience with the essential requirements rather than every wish-list item.",
"Returning after a career break|A gap makes my experience worthless.|Write two examples of relevant experience without apologising for the break.",
"Rewriting a CV for the tenth time|One more edit will remove all chance of rejection.|Set a final review limit and check the role-specific essentials.",
"A recruiter cancelling a call|They must have decided I am not worth their time.|Ask whether the call can be rescheduled before drawing a conclusion.",
"Explaining a change of industry|My background will never make sense to someone else.|Write one sentence connecting an existing skill to the new role.",
"Feeling drained by job boards|Taking a day off means I am giving up.|Choose a manageable search window and a genuine stopping point.",
"Receiving vague feedback|I should already know exactly what went wrong.|Ask one concrete question that could inform a future application."
]},
{id:"interviews",title:"Interview nerves",tool:"journal",items:[
"Waiting for an interview to begin|If I feel anxious, I will not be able to answer.|Keep a short opening example where you can see it.",
"An unfamiliar interview question|A pause will make me look incapable.|Practise asking for a moment to think before answering.",
"Forgetting part of an example|One missing detail ruins the entire answer.|Return to the result and what you learned rather than replaying the mistake.",
"An interviewer with a neutral expression|They look bored, so I am failing.|Notice the expression without treating it as a verdict.",
"Asking about flexible work|Having needs will cost me the role.|Prepare a neutral question about the team's working arrangements.",
"Discussing salary expectations|Naming a figure will make me seem difficult.|Write a range and one question about the role's budget.",
"A video call with technical problems|The connection problem makes me look unprepared.|Prepare a backup contact method and explain the issue briefly.",
"An interview after a poor night of sleep|I need to feel perfect to do well.|Choose two key examples to rely on rather than trying to control every feeling.",
"Comparing yourself with other candidates|Someone else is guaranteed to be better.|Return to the experience you can describe instead of imagining the shortlist.",
"Replaying an interview afterwards|If I analyse every sentence, I can work out the result.|Write one learning point and set aside the rest until feedback arrives."
]},
{id:"presentations",title:"Speaking and presentations",tool:"fear-ladder",items:[
"Speaking first in a meeting|Everyone will judge my opening sentence.|Prepare one short point you would like the group to hear.",
"A shaky voice during a presentation|A shaky voice means the content no longer matters.|Keep attention on your next sentence rather than evaluating your voice.",
"Losing your place in the slides|I cannot recover once I lose the thread.|Add a brief signpost to your notes for returning to the topic.",
"Questions you cannot answer immediately|Not knowing one answer exposes me as a fraud.|Practise saying you will check and follow up.",
"Presenting to more senior colleagues|Their experience means my contribution is not useful.|Name the specific information you are there to share.",
"Being interrupted mid-sentence|There is no point continuing now.|Choose a calm phrase for returning to your point.",
"Listening to a recording of yourself|Sounding different proves I was terrible.|Review one clear moment and one practical improvement, then stop.",
"Preparing a short introduction|My introduction needs to explain everything about me.|Write a two-sentence introduction around the purpose of the meeting.",
"A small audience that does not react|No visible reaction means nobody understood.|Include one simple check-in question instead of guessing.",
"Practising in front of a friend|If I need practice, I am not ready.|Ask the friend to notice one specific part of the presentation."
]},
{id:"perfectionism",title:"Perfectionism",tool:"experiments",items:[
"Sending an email with a small typo|A typo makes the whole message look careless.|Check whether the meaning is clear before deciding if a correction is needed.",
"Starting a task without a complete plan|I should not begin until I know every step.|Choose a first draft that answers just one question.",
"Finishing something at a good-enough standard|If it could be better, I should not stop.|Define the task's actual requirements and compare the work with those.",
"Receiving a minor suggestion|Feedback means the original work was a failure.|Separate the useful suggestion from your judgement of yourself.",
"Leaving a nonessential chore unfinished|An unfinished room means I am not coping.|Choose which chore matters today and let another wait.",
"Learning something slowly|If I were capable, I would understand immediately.|Identify the next small practice step rather than ranking your ability.",
"Letting someone see a draft|They will think the draft is my final ability.|Label it as a draft and ask for feedback on one area.",
"Changing a plan halfway through|Adjusting the plan proves the first choice was wrong.|Write what new information changed the situation.",
"Taking a creative risk|If I cannot guarantee a good result, trying is foolish.|Decide what you want to learn from a small experiment.",
"Ending the day with tasks remaining|A worthwhile day has to include a completed list.|Record one useful action and one realistic priority for tomorrow."
]},
{id:"comparison",title:"Comparison and self-worth",tool:"journal",items:[
"Scrolling through polished home photos|Everyone else's home shows that they manage life better.|Compare the photo with what you actually know, not a whole imagined life.",
"A friend's promotion|Their success means I am falling behind.|Name what you value about your own next step.",
"A fitness milestone online|My body should look like someone else's progress picture.|Step away from the feed and choose a body-neutral activity.",
"Different relationship timelines|Being on a different timeline means something is wrong with me.|Write which part of the comparison reflects your wishes and which reflects pressure.",
"Comparing parenting choices|Someone else's routine proves mine is inadequate.|Return to your child's needs and the support available to your family.",
"A sibling receiving praise|There is only enough recognition for one of us.|Notice the praise without using it as a measure of your worth.",
"Measuring yourself against an earlier version of you|I should have the same energy as before.|Name one way your circumstances or needs have changed.",
"Comparing earnings with a friend|Income is a complete measure of success.|List two values that money alone does not describe.",
"A highly productive morning routine online|My ordinary morning means I lack discipline.|Choose a routine that fits your actual obligations.",
"Feeling envy and judging yourself for it|Envy means I am a bad friend.|Use the feeling to identify a need without acting against the other person."
]},
{id:"decisions",title:"Decision pressure",tool:"journal",items:[
"Choosing between two reasonable options|There must be one perfect answer I have missed.|Write the main trade-off in each option.",
"Making a small purchase slowly|If I choose badly, I cannot trust myself.|Set a proportionate time limit for the decision.",
"Asking several people for reassurance|One more opinion will remove every doubt.|Decide which information is still missing and which is repeated reassurance.",
"Saying yes before checking your capacity|Pausing to think will disappoint the other person.|Use a short phrase that gives you time to reply.",
"Revisiting a decision after new information|A different outcome proves I should have known better.|Separate what you knew then from what you know now.",
"Choosing a course or qualification|The choice has to settle my entire future.|Identify a smaller way to explore the subject first.",
"Deciding how to spend a free afternoon|I must use the time in the best possible way.|Choose one activity that meets a current need.",
"Turning down an otherwise good opportunity|A good opportunity is automatically right for me.|Compare the opportunity with your time, values and resources.",
"Making a decision that others dislike|Disagreement means my decision is selfish.|Distinguish a respectful disagreement from an obligation you actually hold.",
"Leaving a decision until the last minute|Avoiding it means I will feel ready later.|Choose one piece of information to gather today."
]},
{id:"friendships",title:"Friendship worries",tool:"journal",items:[
"A friend taking longer to reply|A slow reply means they no longer care.|List other explanations before choosing whether to follow up.",
"Declining a social invitation|If I say no, I will stop being included.|Decline kindly and suggest another time if you want to.",
"Feeling left out of a group plan|Being absent from one plan means I do not belong.|Check what you know before deciding what the plan means.",
"Asking a friend for support|Needing help makes me a burden.|Ask whether they have space for a short conversation.",
"A friendship changing after a move|Less contact means the friendship was never real.|Choose a manageable way to reconnect without testing the friendship.",
"Not sharing the same interests anymore|We must either be identical or stop being friends.|Identify one way you still enjoy spending time together.",
"A friend cancelling twice|I must be the reason they changed their plans.|Ask about another date without assuming an explanation.",
"Naming a hurt feeling|A disagreement will destroy the friendship.|Describe the specific moment and what you would like to understand.",
"Feeling socially tired|A good friend would always have energy to meet.|Choose a level of contact that fits your capacity.",
"Making friends in a new place|Everyone already has their people.|Choose one repeated, low-pressure setting where you can meet others."
]},
{id:"relationships",title:"Everyday relationship conversations",tool:"boundary-scripts",items:[
"Asking for time alone|Wanting space means I do not care about my partner.|Explain the kind of space you need and when you can reconnect.",
"Disagreeing about weekend plans|A healthy relationship would not have these disagreements.|Name each person's preference before looking for a compromise.",
"Discussing shared chores|If I have to ask, the conversation is pointless.|Describe one recurring task and a clearer division of responsibility.",
"A partner seeming distracted|Their distraction means I have done something wrong.|Ask how they are rather than filling in the explanation.",
"Expressing a preference|My needs will make things difficult.|Practise naming one preference without a long apology.",
"Replaying a minor disagreement|If I keep analysing it, I can prevent every future conflict.|Write one repair you can offer and one question you can ask.",
"Making plans with different energy levels|One of us must be wrong about what we need.|Explore a plan that allows different amounts of activity.",
"Discussing a spending limit|Talking about money will sound controlling.|Frame the discussion around a shared agreement and each person's needs.",
"Asking for reassurance clearly|They should automatically know what would help.|Name the support you are asking for in one specific sentence.",
"Receiving a request you cannot meet|Caring means never having limits.|Acknowledge the request and say what you can realistically offer."
]},
{id:"family-expectations",title:"Family expectations",tool:"boundary-scripts",items:[
"A family question about your life timeline|I owe everyone a full explanation.|Prepare a brief response that protects what you want to keep private.",
"Being expected to organise every gathering|If I step back, nobody will celebrate together.|Ask for another person to take a specific organising task.",
"Choosing not to attend an event|Missing one event means I am letting the family down.|Check the actual obligation and communicate your decision clearly.",
"Unsolicited advice about your choices|They must know better than I do.|Thank them if you wish and return to your own decision criteria.",
"Feeling responsible for everyone's mood|If somebody is upset, I have failed.|Separate your actions from feelings you cannot control.",
"A relative comparing you with someone else|Their comparison defines my progress.|Choose a sentence that ends or redirects the comparison.",
"Protecting a tradition that no longer fits|Changing a tradition means I do not value my family.|Name what you value and suggest a version you can sustain.",
"Explaining a boundary more than once|If I explain perfectly, they must agree.|Repeat the boundary briefly rather than building a longer argument.",
"Feeling pulled between two households|I must make everyone equally happy.|Decide what is practical before negotiating the schedule.",
"Ending a tiring phone conversation|Ending the call is unkind.|Use a warm closing sentence and say when you can speak again."
]},
{id:"mental-load",title:"The everyday mental load",tool:"boundary-scripts",items:[
"Remembering every household appointment|If I stop remembering, everything will be missed.|Choose one appointment category to move to a shared calendar and owner.",
"Delegating a task but keeping the planning|Asking for the whole task is asking too much.|Describe the full task from noticing to follow-through.",
"A list that grows faster than it shrinks|I need to work harder until it disappears.|Choose what can be dropped, shared or postponed.",
"Being the default person for questions|I should answer because I know the quickest way.|Redirect one question to the agreed source or responsible person.",
"Planning meals while handling other tasks|Everyone else's time matters more than this work.|Name meal planning as work when discussing responsibilities.",
"Tracking birthdays and gifts alone|If I do not do it, I am uncaring.|Agree which relationships or occasions each person will manage.",
"Feeling resentful about invisible work|Resentment means I am an ungrateful person.|Identify the unshared responsibility underneath the feeling.",
"Leaving a task undone on purpose|A missed task will prove I am irresponsible.|Choose a low-stakes task to discuss rather than silently carrying it.",
"Explaining how to help repeatedly|I must supervise every detail to get support.|Agree on the outcome and what the other person will decide independently.",
"Trying to rest while planning tomorrow|Rest only counts after all planning is finished.|Write one reminder and choose a clear stopping point for planning."
]},
{id:"caregiving",title:"Caregiving and personal space",tool:"care-notes",items:[
"Taking a break from a caring role|Needing a break means I do not care enough.|Identify a possible source of cover before you reach exhaustion.",
"Asking another person to help|They are busy, so I should manage alone.|Ask for one clearly defined task at a specific time.",
"Feeling mixed emotions about caring|A caring person would never feel frustrated.|Name the feeling without treating it as your whole relationship.",
"Preparing for a care conversation|I must remember every detail without notes.|Write the three most important questions to take with you.",
"Having to change your own plans|My needs are always less important.|Identify one personal commitment you would like to protect.",
"A relative questioning your approach|Their opinion means I am doing everything wrong.|Separate practical feedback from assumptions about your effort.",
"Feeling alert even during quiet time|If I relax, I will miss something important.|Check what monitoring is actually required and what cover is available.",
"Explaining your capacity to others|A limit makes me unreliable.|Describe what you can offer and where additional support is needed.",
"Comparing care with another household|Their arrangement means ours is failing.|List the resources and needs that differ between the situations.",
"Finding time for an appointment of your own|My appointment can always wait.|Choose one practical step toward making or keeping it."
]},
{id:"motherhood",title:"Motherhood and everyday pressure",tool:"journal",items:[
"A difficult school or childcare morning|A messy morning makes me a bad parent.|Separate the hard moment from a judgement about all your parenting.",
"Missing a nonessential activity|A caring mother attends everything.|Choose what matters most within your actual time and support.",
"Comparing your routine with another parent|Their routine should work for my family too.|Identify one difference in your households before borrowing an idea.",
"Wanting time for your own interests|Time for myself takes something away from my child.|Plan a small activity alongside appropriate care arrangements.",
"Losing patience during a tiring day|One impatient response defines our relationship.|Consider a simple repair and what support you need next.",
"Asking for help with childcare|I should not need help to manage ordinary days.|Name a specific time and task where support would matter.",
"A child not enjoying your plan|Their disappointment proves I chose badly.|Allow disappointment without turning it into a verdict on yourself.",
"Working while a child is in care|I should be fully present in two places at once.|Choose one transition ritual between work and family time.",
"A home that does not look organised|An untidy room shows that I am not coping.|Distinguish safety and essentials from a photo-ready appearance.",
"Feeling uncertain about a parenting decision|A good parent would always know what to do.|Identify the actual question and a reliable source of advice."
]},
{id:"postpartum-adjustment",title:"Postpartum everyday adjustments",tool:"postpartum",items:[
"Visitors wanting to stay longer|Setting a visiting limit is ungrateful.|Prepare a clear visiting window and ask someone to help communicate it.",
"Feeling different from the picture you imagined|My experience should match everyone else's happy story.|Describe your own day without comparing it with an announcement photo.",
"Needing practical support|I have to prove I can do this independently.|Choose one concrete support request such as food, laundry or company.",
"Returning a message slowly|I must keep every conversation going as before.|Send a short response that reflects your current capacity.",
"A plan changing after a broken night|Adjusting the day means I have failed already.|Choose one essential task and one thing that can wait.",
"Receiving conflicting everyday advice|There must be one perfect routine I should already know.|Write the question for an appropriate qualified professional rather than collecting endless opinions.",
"Wanting privacy around your recovery|People who ask deserve every detail.|Choose what you want to share and what you want to keep private.",
"Missing an old routine|Missing the old routine means I do not value my new life.|Allow both feelings and identify one small familiar activity you might enjoy.",
"Preparing for a postpartum appointment|My concerns are not important enough to mention.|Write the concern in your own words and take it to the appointment.",
"Feeling unable to put your experience into words|If I cannot explain it neatly, nobody can help.|Start with one sentence about what feels hard and ask for support."
]},
{id:"cycle-reflection",title:"Mood and cycle reflections",tool:"cycle",items:[
"Noticing a harder day before your period|The calendar means I cannot do anything useful today.|Record your actual feelings and choose a realistic task without predicting the whole day.",
"A cycle app predicting your mood|I should feel exactly what the app says.|Separate the prediction from what you notice in yourself.",
"Feeling frustrated while keeping cycle notes|If I do not find a pattern quickly, tracking is pointless.|Choose one simple observation rather than forcing a conclusion.",
"Explaining a need for a quieter day|I have to prove a hormonal reason before asking for space.|Describe the need without making a diagnosis.",
"A cycle-related conversation at work|I must share personal details to make a reasonable request.|Choose the practical request and the information you are comfortable sharing.",
"Comparing symptoms with a friend|Their experience decides whether mine matters.|Record how your symptoms affect your own life for a care conversation.",
"Forgetting to make a cycle note|A missing day ruins every other entry.|Continue with what you remember and leave uncertain details blank.",
"Interpreting irritability as your whole personality|A frustrated moment reveals who I really am.|Describe the moment and one possible repair without a global label.",
"Preparing cycle observations for an appointment|I need to arrive with a confirmed explanation.|Bring dates, examples and questions rather than a conclusion.",
"Finding tracking makes you preoccupied|I must keep tracking even if it feels worse.|Pause tracking and consider a different way to describe your experience."
]},
{id:"perimenopause",title:"Perimenopause and changing routines",tool:"perimenopause",items:[
"Preparing questions about a change you noticed|I should work out the cause before asking for advice.|Write the change, its timing and how it affects you for a professional conversation.",
"A familiar routine no longer fitting|Needing a different routine means I am losing myself.|Identify what the routine used to provide and another way to meet that need.",
"Feeling self-conscious about asking for support|I should manage life changes silently.|Choose one practical request you are comfortable making.",
"Comparing your experience with a friend's|If our experiences differ, one of us must be wrong.|Keep your own observations separate from comparison.",
"A word slipping your mind in a meeting|This one moment proves I cannot do my job.|Return to the point you wanted to make rather than judging your overall ability.",
"Adjusting social plans around your energy|Changing a plan makes me difficult.|Suggest a version of the plan that suits your current capacity.",
"Receiving sweeping claims online|A confident post must describe what is happening to me.|Write down the question and check it with a reliable source or clinician.",
"Not knowing which concern to raise first|If I cannot explain everything at once, the appointment will be wasted.|Choose your main concern and bring a short written list.",
"Feeling frustrated with changing needs|I should have exactly the same capacity as before.|Name one adjustment that respects how things are now.",
"Talking about changes with family|They will dismiss me, so there is no point explaining a need.|Start with a concrete request rather than trying to predict the entire conversation."
]},
{id:"sleep-wind-down",title:"Evening worry and winding down",tool:"journal",items:[
"A task coming to mind at bedtime|I must solve this now or I will forget.|Write a brief reminder for tomorrow rather than starting the task.",
"Replaying a conversation in bed|I can fix the conversation by analysing it again.|Note one possible follow-up and return to your evening routine.",
"Checking tomorrow's calendar repeatedly|More checking will make tomorrow certain.|Review the essentials once and choose a stopping point.",
"A night that does not go to plan|Tomorrow is already ruined.|Keep the prediction separate from what you know and choose a manageable morning priority.",
"Feeling pressure to relax perfectly|If I am not relaxed, I am doing the evening wrong.|Choose a quiet activity without requiring a particular feeling.",
"Comparing sleep with somebody else's|Their routine proves I am failing at rest.|Focus on what is practical in your own circumstances.",
"Work notifications during wind-down|Ignoring a notification means I am careless.|Use an agreed boundary for work contact where possible.",
"Remembering an unfinished chore|I cannot stop until the house is finished.|Decide whether the chore is essential tonight or can wait.",
"Trying many routines at once|I need to find a perfect routine immediately.|Choose one gentle, feasible change to observe rather than several rules.",
"Worrying about a difficult morning|Imagining every problem will prepare me.|Write one practical preparation and one uncertainty you cannot settle tonight."
]},
{id:"body-kindness",title:"Body-neutral self-talk",tool:"journal",items:[
"Seeing an unflattering photograph|One photograph tells the truth about my worth.|Notice the judgement and choose a description that does not rank your body.",
"Clothes fitting differently|Different clothing needs mean I have failed.|Choose clothing for comfort and the activity you need to do.",
"A comment about your appearance|I have to accept every opinion about my body.|Prepare a phrase for changing the topic or setting a limit.",
"Comparing your body with an edited image|I should look like that picture in ordinary life.|Identify what the picture does not show about lighting, editing or context.",
"Feeling pressure to earn a meal|Food requires a justification based on productivity.|Notice the rule without treating it as a fact and seek support if it feels hard to challenge.",
"Avoiding a photo with friends|Being visible is only acceptable when I look perfect.|Consider whether you want a memory of the moment rather than a perfect picture.",
"A changing body through life stages|Change means my body is letting me down.|Name a practical comfort or care need without attaching blame.",
"Judging yourself for needing comfortable shoes|Appearance should matter more than how I feel.|Choose footwear that supports what you need to do today.",
"A feed full of appearance advice|I must keep improving how I look.|Mute one account that leaves you feeling pressured and notice what changes.",
"Feeling self-conscious in a new setting|Everyone is concentrating on how I look.|Bring attention back to one activity or conversation you value."
]},
{id:"rest-guilt",title:"Rest and guilt",tool:"habits",items:[
"Sitting down before chores are finished|Rest has to be earned by an empty list.|Choose a short pause without requiring the list to disappear.",
"An unplanned free hour|A useful person would fill this time.|Ask what would meet a need rather than what looks productive.",
"Feeling guilty after saying no|Guilt proves my boundary was wrong.|Review the reason for the boundary before changing it to remove the feeling.",
"Letting someone else handle a task|If I am not doing it myself, I am not contributing.|Notice the value of shared responsibility.",
"Taking a quieter weekend|A quiet weekend is a wasted opportunity.|Choose one activity that fits the kind of weekend you need.",
"Resting while others are busy|I must match everybody else's pace.|Compare your actual responsibilities and needs rather than visible activity.",
"Enjoying an activity without a goal|An activity needs to improve me to count.|Let one activity be enjoyable without turning it into a project.",
"Not feeling better immediately after a break|If rest does not fix everything, it was pointless.|Notice what the break offered without demanding a complete reset.",
"Protecting recovery time after a busy week|I should be available again as soon as work stops.|Plan a transition that respects your capacity.",
"Cancelling a nonessential commitment|Changing a plan makes me a disappointment.|Communicate kindly and distinguish a changed plan from a label about yourself."
]},
{id:"social-nerves",title:"Everyday social nerves",tool:"fear-ladder",items:[
"Entering a room where people are talking|Everybody will notice that I arrived awkwardly.|Choose one person or practical task to approach.",
"Starting a conversation with an acquaintance|The first sentence has to be interesting.|Prepare a simple question about the shared setting.",
"A pause in a conversation|Silence means I am boring.|Allow a short pause before choosing the next topic.",
"Not understanding a joke|Asking will make me look foolish.|Choose whether to ask a straightforward question rather than pretending.",
"Eating alone in a shared space|People will assume nobody likes me.|Separate what you can observe from what you imagine others think.",
"Introducing yourself to a new group|Everyone already knows how to belong except me.|Choose a brief introduction and one reason you are there.",
"Leaving a gathering earlier than others|An early exit means I have failed socially.|Decide on a comfortable leaving time and a simple goodbye.",
"Remembering an awkward sentence later|Everyone else must be replaying it too.|Identify what evidence you have about their attention.",
"Sharing an ordinary opinion|Disagreeing will make people reject me.|Try one low-stakes opinion in a setting that feels safe.",
"Trying a new class alone|Being new will make me stand out in a bad way.|Find out how newcomers are welcomed before deciding what to expect."
]},
{id:"money-worries",title:"Money-related worry",tool:"journal",items:[
"Opening a routine bill|Avoiding the envelope will make the worry easier.|Choose a supported time to read the bill and identify its actual deadline.",
"Declining an expensive outing|Being honest about a limit will damage the friendship.|Suggest a lower-cost alternative without a long apology.",
"Comparing savings with a peer|A different financial situation makes me less worthy.|Separate your circumstances from a judgement about personal value.",
"Feeling embarrassed about asking a billing question|I should understand every charge without help.|Write the specific charge and question before contacting the provider.",
"Thinking about every future expense at once|I need to solve my entire future today.|Distinguish the next practical task from uncertainties further ahead.",
"Discussing a shared household cost|A money conversation has to become an argument.|Prepare the figures and one neutral question about the shared arrangement.",
"Making a small budgeting mistake|One mistake means I cannot handle responsibility.|Identify a practical correction without labelling yourself.",
"Feeling pressure to buy a gift beyond your means|A meaningful gift needs a high price.|Choose what you want to communicate and a limit you can manage.",
"Avoiding a conversation about pay|Asking about compensation is inappropriate.|Prepare a factual question about responsibilities and the pay-review process.",
"Needing qualified financial guidance|Asking for help proves I have failed.|List the questions you want to bring to an appropriate adviser."
]},
{id:"life-transitions",title:"Life changes and transitions",tool:"life-stage",items:[
"Starting in a new workplace|Feeling uncertain means the move was wrong.|Choose one practical question to ask during your first week.",
"Moving to a different home|Missing the old place means I should not have moved.|Name one familiar routine you can bring into the new space.",
"Returning to study|Being out of practice means I do not belong.|Identify one skill you can practise before judging your ability.",
"A friendship changing with a life stage|A different routine means the connection must end.|Discuss a smaller way to stay in touch.",
"A plan ending unexpectedly|If this plan ended, nothing useful comes next.|Choose one immediate support need before planning the whole future.",
"Feeling uncertain on a milestone birthday|By this age, my life should look a particular way.|Separate your values from an inherited timeline.",
"A familiar role becoming smaller|Without that role, I have nothing to contribute.|Name one interest or relationship that exists beyond the role.",
"A child becoming more independent|Needing me differently means I am no longer important.|Notice a form of connection that fits the new stage.",
"Starting again after a pause|A fresh start means the earlier years were wasted.|Identify something from the earlier experience that you can carry forward.",
"Feeling both relieved and sad about change|Mixed feelings mean I have made the wrong choice.|Allow more than one feeling without using either as a verdict."
]},
{id:"loneliness",title:"Loneliness and connection",tool:"goals",items:[
"A quiet weekend with no plans|Having no plans means nobody wants me.|Choose one low-pressure invitation you would genuinely like to make.",
"Being new in a neighbourhood|Everyone else's connections are closed to me.|Find one recurring local activity you could explore.",
"Feeling lonely around other people|I should not feel lonely unless I am alone.|Name the kind of connection you are missing rather than judging the feeling.",
"Sending the first message|Initiating contact makes me needy.|Send a clear invitation without asking the other person to prove your worth.",
"A friend being unavailable|Their schedule means I matter less.|Ask about another time while allowing for their circumstances.",
"Missing an old support network|New connections will never matter as much.|Choose a way to maintain an old connection and explore one new one.",
"Finding group activities tiring|Connection only counts if I enjoy large groups.|Consider a one-to-one or quieter form of contact.",
"Not knowing what to say when reconnecting|I need a perfect explanation for the gap.|Send one warm, simple message that asks how the other person has been.",
"Seeing social plans online|Their evening proves my life is empty.|Step away from the comparison and name one kind of contact you want.",
"Feeling disappointed after reaching out|One disappointing attempt means I should stop trying.|Review the specific experience without turning it into a prediction about everyone."
]},
{id:"uncertainty",title:"Living with uncertainty",tool:"journal",items:[
"Waiting for an important reply|Checking again will make the answer arrive sooner.|Choose a checking interval and another activity in between.",
"An unclear plan for next month|I cannot do anything until the whole plan is settled.|Identify one decision that does not depend on the unanswered question.",
"Imagining a worst-case outcome|Imagining it vividly makes it more likely.|Write the prediction as a possibility rather than an established fact.",
"Asking for repeated reassurance|The next answer will make me completely certain.|Notice what you still need to know versus what you have already asked.",
"A plan depending on another person|I must control their response to feel prepared.|Choose your own next step and a reasonable follow-up time.",
"Feeling anxious about a good opportunity|Anxiety is a warning that I should not try.|Compare the opportunity with your values and practical information.",
"A change in someone else's tone|I need to solve the meaning immediately.|Ask a clear question if needed instead of replaying the tone.",
"A choice with incomplete information|A responsible decision requires knowing every outcome.|Name the information that is available and the uncertainty that remains.",
"A day without a fixed schedule|An open day will inevitably go wrong.|Choose one anchor activity without planning every minute.",
"Trying to prepare for every possible difficulty|Any unprepared outcome will be my fault.|Focus on the most practical preparation and a source of support."
]},
{id:"appointments",title:"Preparing for appointments",tool:"care-notes",items:[
"Writing down a concern before a visit|A concern is only valid if I can explain it perfectly.|Write the words you have, including what feels unclear.",
"Choosing which question to ask first|Every question has to fit into one conversation.|Prioritise the main concern and ask how to address the rest.",
"Worrying you will forget a detail|Forgetting one detail will waste the appointment.|Bring a short note with dates and examples you want to mention.",
"Asking for an explanation in plain language|I should pretend I understand to avoid being difficult.|Prepare a simple request to explain the term another way.",
"Describing how a symptom affects your day|If I can still function, it is not worth mentioning.|Note concrete effects on work, sleep or daily activities.",
"Wanting a support person at a visit|Needing company means I am not capable.|Check the appointment arrangements and ask someone appropriate if you want support.",
"Following up on a question afterwards|A second question will annoy everyone.|Find the appropriate contact route and write one clear question.",
"Feeling nervous in a waiting room|Visible nerves mean I will not be taken seriously.|Use your notes to return to the concern you came to discuss.",
"Not feeling heard in a conversation|I must have explained my experience badly.|Write what remains unanswered and consider asking for clarification or further support.",
"Keeping appointment notes privately|I have to share every personal detail with everyone helping me.|Choose what needs to be shared for the specific conversation."
]},
{id:"gentle-habits",title:"Gentle habits and daily rituals",tool:"habits",items:[
"Missing one day of a routine|A missed day means the routine is ruined.|Choose the next realistic opportunity without making up for the missed day.",
"Starting several habits at once|A big change must happen all at the same time.|Choose the smallest useful version of one habit.",
"A routine that takes too much effort|If the plan is hard, I lack willpower.|Adjust the size or timing to fit your actual day.",
"Comparing your routine with a friend's|Their schedule should be my standard.|Identify the difference in your responsibilities and preferences.",
"A habit tracker showing an empty square|The empty square is evidence that I am failing.|Use the tracker as information rather than a personal score.",
"Returning after an illness or disruption|I must restart at my previous level immediately.|Choose a version that respects your current capacity and any professional advice.",
"Not feeling motivated before a small task|I need the right feeling before I can begin.|Try a brief first step if it feels appropriate rather than waiting for certainty.",
"A helpful ritual becoming another obligation|If I skip it, I do not care about myself.|Ask whether the ritual still serves a need or needs adjusting.",
"A day with no predictable free time|A routine only counts if it happens at an exact hour.|Choose a flexible cue or a smaller version.",
"Finishing a small step and dismissing it|Small actions do not count as progress.|Describe what you actually did without adding a judgement about its size."
]}
];
function slugify(text:string){return text.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
export const libraryTopics=topics.map(({id,title,tool})=>({id,title,tool}));
export const scenarios:Scenario[]=topics.flatMap(topic=>topic.items.map(item=>{
  const [title,thought,action]=item.split("|");
  return {id:`${topic.id}-${slugify(title)}`,title,thought,action,topic:topic.title,topicId:topic.id,tool:topic.tool};
}));
export const findScenario=(slug:string)=>scenarios.find(item=>item.id===slug);

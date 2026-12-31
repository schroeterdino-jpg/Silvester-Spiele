// Musik-Quiz: Lied am Fernseher, Titel und Interpret am Handy tippen
const SONGS=`1980|AC/DC|Back in Black
1981|Kim Wilde|Kids in America
1982|Michael Jackson|Billie Jean
1982|Trio|Da Da Da
1983|Nena|99 Luftballons
1984|Alphaville|Big in Japan
1984|Herbert Grönemeyer|Männer
1985|a-ha|Take On Me
1985|Modern Talking|Cheri Cheri Lady
1986|Europe|The Final Countdown
1986|Münchener Freiheit|Ohne dich
1987|Rick Astley|Never Gonna Give You Up
1988|Die Ärzte|Westerland
1989|David Hasselhoff|Looking for Freedom
1990|Matthias Reim|Verdammt, ich lieb' dich
1991|Nirvana|Smells Like Teen Spirit
1992|Die Fantastischen Vier|Die da
1993|Haddaway|What Is Love
1994|Lucilectric|Mädchen
1995|Coolio|Gangsta's Paradise
1996|Spice Girls|Wannabe
1996|Tic Tac Toe|Verpiss dich
1997|Wolfgang Petry|Die längste Single der Welt
1997|Aqua|Barbie Girl
1998|Cher|Believe
1998|Guildo Horn|Guildo hat euch lieb
1999|Lou Bega|Mambo No. 5
2000|Anton aus Tirol DJ Ötzi|Anton aus Tirol
2001|Kylie Minogue|Can't Get You Out of My Head
2002|Herbert Grönemeyer|Mensch
2003|Wir sind Helden|Denkmal
2003|OutKast|Hey Ya!
2004|Juli|Perfekte Welle
2005|Tokio Hotel|Durch den Monsun
2006|Sportfreunde Stiller|'54, '74, '90, 2006
2007|Rihanna|Umbrella
2008|Peter Fox|Haus am See
2009|Lady Gaga|Poker Face
2010|Lena|Satellite
2011|Adele|Rolling in the Deep
2011|Tim Bendzko|Nur noch kurz die Welt retten
2012|Die Toten Hosen|Tage wie diese
2013|Helene Fischer|Atemlos durch die Nacht
2013|Pharrell Williams|Happy
2014|Mark Forster|Au revoir
2015|Namika|Lieblingsmensch
2016|Max Giesinger|80 Millionen
2017|Ed Sheeran|Shape of You
2018|Namika|Je ne parle pas français
2019|The Weeknd|Blinding Lights
2020|Kerstin Ott|Regenbogenfarben
2021|The Kid LAROI Justin Bieber|Stay
2022|Harry Styles|As It Was
2023|Miley Cyrus|Flowers
2023|Udo Lindenberg Apache 207|Komet
2024|Shaboozey|A Bar Song (Tipsy)
2023|Teddy Swims|Lose Control
2024|Benson Boone|Beautiful Things
2021|Glass Animals|Heat Waves
2020|Dua Lipa|Levitating
2024|Billie Eilish|Birds Of A Feather
2024|Post Malone|I Had Some Help
2025|Alex Warren|Ordinary
2012|Imagine Dragons|Radioactive
2020|The Weeknd & Ariana Grande|Save Your Tears
2024|Sabrina Carpenter|Espresso
2024|Lady Gaga & Bruno Mars|Die With A Smile
2022|SZA|Snooze
2019|Post Malone|Circles
1997|LeAnn Rimes|How Do I Live
2025|Ella Langley|Choosin' Texas
2023|Morgan Wallen|Last Night
1996|Jewel|Foolish Games/You Were Meant For Me
2008|Jason Mraz|I'm Yours
2011|LMFAO|Party Rock Anthem
2025|Olivia Dean|Man I Need
2013|OneRepublic|Counting Stars
2022|Morgan Wallen|You Proof
2014|Mark Ronson|Uptown Funk!
2021|Ed Sheeran|Bad Habits
2023|Luke Combs|Fast Car
2018|Post Malone & Swae Lee|Sunflower (Spider-Man: Into The Spider-Verse)
2024|Chappell Roan|Pink Pony Club
2020|Gabby Barrett|I Hope
1999|Santana|Smooth
2017|Andy Williams|It's The Most Wonderful Time Of The Year
2019|Taylor Swift|Cruel Summer
2017|Ed Sheeran|Perfect
2022|Taylor Swift|Anti-Hero
2022|Zach Bryan|Something In The Orange
2012|Gotye|Somebody That I Used To Know
2024|Kendrick Lamar|Not Like Us
2018|Maroon 5|Girls Like You
2009|The Black Eyed Peas|I Gotta Feeling
2018|Halsey|Without Me
2009|Lady Antebellum|Need You Now
2006|Carrie Underwood|Before He Cheats
2013|Katy Perry|Dark Horse
2016|The Chainsmokers|Closer
1997|Savage Garden|Truly Madly Deeply
2023|Zach Bryan|I Remember Everything
1998|Next|Too Close
2022|SZA|Kill Bill
2019|Lewis Capaldi|Someone You Loved
1995|Los Del Rio|Macarena (Bayside Boys Mix)
2024|Hozier|Too Sweet
2018|Marshmello & Bastille|Happier
2020|24kGoldn|Mood
2014|Ed Sheeran|Thinking Out Loud
2018|Travis Scott|Sicko Mode
2023|Morgan Wallen|Thinkin' Bout Me
2025|HUNTR/X: EJAE, Audrey Nuna & REI AMI|Golden
2015|Fetty Wap|Trap Queen
2018|Post Malone|Better Now
2021|Olivia Rodrigo|Good 4 U
2012|The Lumineers|Ho Hey
2019|Billie Eilish|Bad Guy
2021|Ed Sheeran|Shivers
2001|Lifehouse|Hanging By A Moment
2013|John Legend|All Of Me
2016|Justin Timberlake|Can't Stop The Feeling!
2013|Avicii|Wake Me Up!
2020|Chris Brown & Young Thug|Go Crazy
2016|Bruno Mars|That's What I Like
2019|Dua Lipa|Don't Start Now
2024|Kendrick Lamar & SZA|Luther
2025|Olivia Dean|So Easy (To Fall In Love)
2014|Sam Smith|Stay With Me
2005|Lifehouse|You And Me
2012|Carly Rae Jepsen|Call Me Maybe
2015|The Weeknd|The Hills
2017|Bebe Rexha & Florida Georgia Line|Meant To Be
2018|Cardi B, Bad Bunny & J Balvin|I Like It
1999|Faith Hill|Breathe
2003|matchbox twenty|Unwell
2016|The Chainsmokers|Don't Let Me Down
2009|Train|Hey, Soul Sister
2014|Taylor Swift|Shake It Off
1999|Lonestar|Amazed
2008|Coldplay|Viva La Vida
1997|Paula Cole|I Don't Want To Wait
2018|benny blanco, Halsey & Khalid|Eastside
2019|Harry Styles|Adore You
2022|Metro Boomin, The Weeknd & 21 Savage|Creepin'
2008|Taylor Swift|Love Story
2017|Luis Fonsi & Daddy Yankee|Despacito
2018|Juice WRLD|Lucid Dreams
2024|Chappell Roan|Good Luck, Babe!
2025|Leon Thomas|Mutt
2011|AWOLNATION|Sail
2021|Justin Bieber|Ghost
2008|Taylor Swift|You Belong With Me
2012|Florida Georgia Line|Cruise
2015|Wiz Khalifa|See You Again
2011|Maroon 5|Moves Like Jagger
2004|Usher|Yeah!
2019|Jonas Brothers|Sucker
2000|3 Doors Down|Kryptonite
2010|Bruno Mars|Just The Way You Are
2001|Nickelback|How You Remind Me
2001|Train|Drops Of Jupiter (Tell Me)
2017|Imagine Dragons|Believer
2021|Elton John & Dua Lipa|Cold Heart (PNAU Remix)
2007|Fergie|Big Girls Don't Cry
2012|fun.|Some Nights
2019|Lil Nas|Old Town Road
2003|3 Doors Down|Here Without You
2015|Shawn Mendes|Stitches
2018|Panic! At The Disco|High Hopes
2014|Meghan Trainor|All About That Bass
2025|Kehlani|Folded
2015|Silento|Watch Me
1993|Tag Team|Whoomp! (There It Is)
2000|Faith Hill|The Way You Love Me
2019|Chris Brown|No Guidance
2022|Rema & Selena Gomez|Calm Down
1997|Usher|You Make Me Wanna...
2013|Robin Thicke|Blurred Lines
2010|Taio Cruz|Dynamite
2010|CeeLo Green|F**k You! (Forget You)
2012|Macklemore & Ryan Lewis|Thrift Shop
2021|Doja Cat|Need To Know
2016|Sia|Cheap Thrills
2022|David Guetta & Bebe Rexha|I'm Good (Blue)
2025|sombr|Back To Friends
2008|Kings Of Leon|Use Somebody
1995|The Tony Rich Project|Nobody Knows
2011|Pitbull|Give Me Everything
2017|Jose Feliciano|Feliz Navidad
2019|Post Malone|Wow.
1996|Duncan Sheik|Barely Breathing
1995|Everything But The Girl|Missing
2007|Timbaland|Apologize
2021|Lil Nas|Industry Baby
2024|Billie Eilish|Wildflower
2015|twenty one pilots|Stressed Out
1994|Real McCoy|Another Night
2021|Doja Cat|Kiss Me More
1998|Shania Twain|You're Still The One
2019|Khalid|Talk
2004|Kelly Clarkson|Since U Been Gone
2006|The Fray|How To Save A Life
2013|Imagine Dragons|Demons
1997|Third Eye Blind|How's It Going To Be
2022|Bailey Zimmerman|Rock And A Hard Place
2021|Morgan Wallen|Wasted On You
2024|ROSE & Bruno Mars|APT.
2020|DaBaby|Rockstar
1999|Creed|Higher
1996|Toni Braxton|Un-Break My Heart
2013|Lorde|Royals
2023|Noah Kahan|Stick Season
2011|Ellie Goulding|Lights
2014|WALK THE MOON|Shut Up And Dance
2011|Rihanna|We Found Love
2020|Jack Harlow|Whats Poppin
2015|Justin Bieber|Love Yourself
2019|Maren Morris|The Bones
2021|Latto|Big Energy
1995|Blues Traveler|Run-Around
2004|Kelly Clarkson|Breakaway
2015|Major Lazer & DJ Snake|Lean On
2008|Lady Gaga|Just Dance
2019|Lizzo|Truth Hurts
2013|Bastille|Pompeii
2018|5 Seconds Of Summer|Youngblood
2005|Mariah Carey|We Belong Together
2019|Sam Smith & Normani|Dancing With A Stranger
2018|The Ronettes|Sleigh Ride
2016|Post Malone|Congratulations
2017|Camila Cabello|Havana
2018|Khalid & Normani|Love Lies
2010|The Band Perry|If I Die Young
2015|Justin Bieber|Sorry
2024|Morgan Wallen|Love Somebody
1998|Faith Hill|This Kiss
2001|The Calling|Wherever You Will Go
2000|Joe|I Wanna Know
2019|Maroon 5|Memories
2020|Pop Smoke|For The Night
1997|Janet|Together Again
2021|Walker Hayes|Fancy Like
1999|702|Where My Girls At?
1997|Backstreet Boys|Quit Playing Games (With My Heart)
2016|James Arthur|Say You Won't Let Go
2015|The Weeknd|Can't Feel My Face
2003|Nickelback|Someday
2015|Maroon 5|Sugar
1997|Third Eye Blind|Semi-Charmed Life
2011|LMFAO|Sexy And I Know It
2007|Alicia Keys|No One
2004|Maroon 5|This Love
1996|Toni Braxton|You're Makin' Me High/Let It Flow
2023|Tate McRae|Greedy
1996|Gin Blossoms|Follow You Down/Til I Hear It From You
2022|Future|Wait For U
2001|Mary J. Blige|Family Affair
2004|Alicia Keys|If I Ain't Got You
2011|Miguel|Sure Thing
2014|Sia|Chandelier
2013|Kelly Clarkson|Underneath The Tree
2020|Lewis Capaldi|Before You Go
2001|Staind|It's Been Awhile
2007|Flo Rida|Low
2017|Imagine Dragons|Thunder
2002|3 Doors Down|When I'm Gone
1994|Ace Of Base|The Sign
2016|twenty one pilots|Heathens
2021|Lil Nas X|Thats What I Want
1996|Eric Clapton|Change The World
2018|Lady Gaga & Bradley Cooper|Shallow
2005|Weezer|Beverly Hills
2017|Sam Hunt|Body Like A Back Road
2023|Jack Harlow|Lovin On Me
2003|Lil Jon & The East Side Boyz|Get Low
2015|Fetty Wap|679
1996|Donna Lewis|I Love You Always Forever
2003|OutKast|The Way You Move
2022|Lizzo|About Damn Time
2024|Myles Smith|Stargazing
2019|Roddy Ricch|The Box
2013|Justin Timberlake|Mirrors
2004|Maroon 5|She Will Be Loved
2011|fun.|We Are Young
2012|Maroon 5|One More Night
2019|Shawn Mendes & Camila Cabello|Senorita
2018|Zedd, Maren Morris & Grey|The Middle
2009|Jay Sean|Down
2015|The Weeknd|Earned It (Fifty Shades Of Grey)
2002|Vanessa Carlton|A Thousand Miles
2007|Colbie Caillat|Bubbly
2018|Drake|God's Plan
2000|Vertical Horizon|Everything You Want
2016|Bruno Mars|24K Magic
2017|Dua Lipa|New Rules
1997|Mark Morrison|Return Of The Mack
2016|Rihanna|Needed Me
1997|Elton John|Candle In The Wind 1997/Something About The Way You Look Tonight
2000|matchbox twenty|If You're Gone
2007|Finger Eleven|Paralyzer
1996|Keith Sweat|Twisted
2014|MAGIC!|Rude
2021|Silk Sonic (Bruno Mars & Anderson .Paak)|Leave The Door Open
2010|Katy Perry|Firework
2019|Ed Sheeran & Justin Bieber|I Don't Care
2017|French Montana|Unforgettable
2021|Doja Cat & The Weeknd|You Right
2023|Jelly Roll|Need A Favor
2017|The Chainsmokers & Coldplay|Something Just Like This
2020|Future|Life Is Good
2000|matchbox twenty|Bent
2013|Passenger|Let Her Go
2005|Natasha Bedingfield|Unwritten
2008|Leona Lewis|Bleeding Love
2011|Nicki Minaj|Super Bass
2023|Doja Cat|Paint The Town Red
1996|Tracy Chapman|Give Me One Reason
2016|Drake|One Dance
1999|Marc Anthony|I Need To Know
2017|Portugal. The Man|Feel It Still
2004|Ciara|1, 2 Step
2002|R. Kelly|Ignition
2014|Taylor Swift|Blank Space
2025|Morgan Wallen|I'm The Problem
2021|Kodak Black|Super Gremlin
1994|Crystal Waters|100% Pure Love
2005|Kanye West|Gold Digger
2018|Khalid|Better
1994|John Mellencamp|Wild Night
2000|Creed|With Arms Wide Open
1996|No Mercy|Where Do You Go
2008|Rihanna|Disturbia
2024|The Weeknd & Playboi Carti|Timeless
2000|Lee Ann Womack|I Hope You Dance
2016|Desiigner|Panda
2007|Timbaland|The Way I Are
2004|Hoobastank|The Reason
2024|Sabrina Carpenter|Taste
2006|Gwen Stefani|The Sweet Escape
2011|Adele|Someone Like You
2005|Gorillaz|Feel Good Inc
2008|Katy Perry|Hot N Cold
2012|Bruno Mars|Locked Out Of Heaven
2017|Kendrick Lamar|Humble.
2005|Fall Out Boy|Sugar, We're Goin' Down
2008|The Fray|You Found Me
1996|Dishwalla|Counting Blue Cars
2024|Gracie Abrams|That's So True
1994|Des'ree|You Gotta Be
2005|The Pussycat Dolls|Don't Cha
2014|Hozier|Take Me To Church
2015|Skrillex & Diplo|Where Are U Now
2022|Chris Brown|Under The Influence
2015|DNCE|Cake By The Ocean
2022|Sam Smith & Kim Petras|Unholy
2016|Rihanna|Work
2016|Shawn Mendes|Treat You Better
2006|Snow Patrol|Chasing Cars
2006|The Fray|Over My Head (Cable Car)
2015|Drake|Hotline Bling
2024|Sabrina Carpenter|Please Please Please
1999|Brian McKnight|Back At One
2012|Phillip Phillips|Home
1997|Sister Hazel|All For You
2006|Rascal Flatts|What Hurts The Most
2021|Lil Nas X|Montero (Call Me By Your Name)
2011|Lady Antebellum|Just A Kiss
2004|Ciara|Goodies
2022|Post Malone|I Like You (A Happier Song)
2007|Sara Bareilles|Love Song
2025|Justin Bieber|Daisies
1994|Hootie & The Blowfish|Hold My Hand
2007|Taylor Swift|Teardrops On My Guitar
2013|Katy Perry|Roar
2013|Macklemore & Ryan Lewis|Can't Hold Us
2025|Taylor Swift|The Fate Of Ophelia
2004|Mario|Let Me Love You
2022|Steve Lacy|Bad Habit
1996|En Vogue|Don't Let Go (Love)
2014|Iggy Azalea|Fancy
2005|Chris Brown|Run It!
1993|Toni Braxton|Breathe Again
1998|K-Ci & JoJo|All My Life
2020|Pop Smoke|What You Know Bout Love
2009|Lady Gaga|Bad Romance
2001|Linkin Park|In The End
1995|Goo Goo Dolls|Name
2016|Alessia Cara|Scars To Your Beautiful
2023|Morgan Wallen|Cowgirls
1995|Seal|Kiss From A Rose
2017|Charlie Puth|Attention
2000|Toni Braxton|He Wasn't Man Enough
1996|Quad City DJ's|C'mon N' Ride It (The Train)
2005|The Black Eyed Peas|My Humps
2011|Flo Rida|Good Feeling
1998|Goo Goo Dolls|Slide
2023|Doja Cat|Agora Hills
1994|Boyz II Men|I'll Make Love To You
1996|Keith Sweat|Nobody
2012|The Wanted|Glad You Came
2016|Mike Posner|I Took A Pill In Ibiza
1995|Dionne Farris|I Know
2011|Kelly Clarkson|Stronger (What Doesn't Kill You)
1993|Ace Of Base|All That She Wants
2020|Machine Gun Kelly|My Ex's Best Friend
1997|The Verve Pipe|The Freshmen
2014|DJ Snake & Lil Jon|Turn Down For What
2005|Kelly Clarkson|Because Of You
2009|David Guetta|Sexy Chick
2018|Dan + Shay|Tequila
2001|Dido|Thank You
2001|Puddle Of Mudd|Blurry
2005|James Blunt|You're Beautiful
2010|Usher|DJ Got Us Fallin' In Love
2002|Santana|The Game Of Love
2024|Tommy Richman|Million Dollar Baby
2004|Green Day|Boulevard Of Broken Dreams
2016|Migos|Bad And Boujee
2018|Lil Baby & Gunna|Drip Too Hard
2025|Justin Bieber|Yukon
2016|D.R.A.M.|Broccoli
2013|Capital Cities|Safe And Sound
2017|Khalid|Location
2017|Cardi B|Bodak Yellow (Money Moves)
2025|Morgan Wallen|I Got Better
1995|Sophie B. Hawkins|As I Lay Me Down
2015|Flo Rida|My House
1992|Snap!|Rhythm Is A Dancer
2013|P!nk|Just Give Me A Reason
1996|Celine Dion|Because You Loved Me (From "Up Close & Personal")
2019|Ariana Grande|7 Rings
2005|The Killers|Mr. Brightside
2018|Meek Mill|Going Bad
1996|R. Kelly|I Believe I Can Fly (From "Space Jam")
2019|Mustard & Roddy Ricch|Ballin'
2016|Calvin Harris|This Is What You Came For
2007|T-Pain|Buy U A Drank (Shawty Snappin')
2016|Lukas Graham|7 Years
2021|Adele|Easy On Me
1994|69 Boyz|Tootsee Roll
2008|The All-American Rejects|Gives You Hell
1995|TLC|Waterfalls
2021|Doja Cat|Woman
1994|Melissa Etheridge|I'm The Only One
2014|Tove Lo|Habits (Stay High)
2007|Soulja Boy Tell'em|Crank That (Soulja Boy)
2025|Taylor Swift|Opalite
2008|Kevin Rudolf|Let It Rock
2014|Sam Smith|I'm Not The Only One
2015|OMI|Cheerleader
2022|Morgan Wallen|Thought You Should Know
2022|Kane Brown|Thank God
2009|The Black Eyed Peas|Boom Boom Pow
1997|Puff Daddy & Faith Evans|I'll Be Missing You
2006|John Mayer|Waiting On The World To Change
2008|Chris Brown|Forever
2011|Foster The People|Pumped Up Kicks
2015|Ellie Goulding|Love Me Like You Do
2024|SZA|Saturn
2020|SAINt JHN|Roses
2023|Olivia Rodrigo|Vampire
2012|One Direction|What Makes You Beautiful
2006|Justin Timberlake|SexyBack
2012|Taylor Swift|I Knew You Were Trouble.
2010|Bruno Mars|Grenade
2011|Adele|Set Fire To The Rain
2019|DaBaby|Suge
1994|TLC|Creep
1994|Babyface|When Can I See You
2015|Jason Derulo|Want To Want Me
2016|twenty one pilots|Ride
1999|Savage Garden|I Knew I Loved You
1992|Boyz II Men|End Of The Road (From "Boomerang")
2011|Drake|The Motto
2013|Drake|Hold On, We're Going Home
2020|Doja Cat|Say So
2010|Katy Perry|Teenage Dream
2012|Jason Mraz|I Won't Give Up
1995|La Bouche|Be My Lover
2022|Bad Bunny|Titi Me Pregunto
2015|Justin Bieber|What Do You Mean?
1997|Az Yet|Hard To Say I'm Sorry
2008|Jordin Sparks Duet|No Air
1997|Destiny's Child|No, No, No
2012|Maroon 5|Payphone
2007|Plain White T's|Hey There Delilah
2018|XXXTENTACION|Sad!
1992|Jon Secada|Just Another Day
2011|Gym Class Heroes|Stereo Hearts
2012|Imagine Dragons|It's Time
2014|Jason Derulo|Talk Dirty
2001|Eve|Let Me Blow Ya Mind
2017|Logic|1-800-273-8255
2017|Demi Lovato|Sorry Not Sorry
2017|Lil Uzi Vert|XO TOUR Llif3
2019|Tones And I|Dance Monkey
1998|Britney Spears|...Baby One More Time
2019|Harry Styles|Watermelon Sugar
2001|Alicia Keys|Fallin'
2012|Hunter Hayes|Wanted
2025|Ravyn Lenae|Love Me Not
2009|Pitbull|I Know You Want Me (Calle Ocho)
2012|Neon Trees|Everybody Talks
2005|Kelly Clarkson|Behind These Hazel Eyes
2012|Nicki Minaj|Starships
2013|Miley Cyrus|Wrecking Ball
1996|Celine Dion|It's All Coming Back To Me Now
1996|Jann Arden|Insensitive (From "Bed Of Roses")
2001|Jennifer Lopez|I'm Real
2001|Usher|U Got It Bad
1994|Bon Jovi|Always
2000|Aaliyah|Try Again
2003|Dido|White Flag
2009|Jason Derulo|Whatcha Say
2025|Morgan Wallen|What I Want
2001|Enrique Iglesias|Hero
2020|Luke Combs|Forever After All
2009|The Script|Breakeven
1995|Brandy|Sittin' Up In My Room (From "Waiting To Exhale")
2012|Flo Rida|Wild Ones
1995|Collective Soul|December
1996|Mariah Carey|Always Be My Baby
2023|Dua Lipa|Dance The Night
2005|Nickelback|Photograph
2017|Shawn Mendes|There's Nothing Holdin' Me Back
2018|Ella Mai|Boo'd Up
2012|Bruno Mars|When I Was Your Man
1993|Celine Dion|The Power Of Love
2010|B.o.B|Airplanes
2008|T.I.|Whatever You Like
2010|Katy Perry|E.T.
2016|The Weeknd|Starboy
2015|G-Eazy|Me, Myself & I
2005|Mary J. Blige|Be Without You
2023|Gunna|Fukumean
1996|Alanis Morissette|Ironic
2006|Daniel Powter|Bad Day
1992|Jade|Don't Walk Away
2002|Ashanti|Foolish
2025|SZA|30 For 30
1997|Monica|For You I Will (From "Space Jam")
2002|Kid Rock|Picture
2014|Jessie J, Ariana Grande & Nicki Minaj|Bang Bang
2017|Camila Cabello|Never Be The Same
1996|BLACKstreet (Featuring Dr. Dre)|No Diggity
1998|Sixpence None The Richer|Kiss Me
2008|P!nk|So What
2015|Meghan Trainor|Like I'm Gonna Lose You
2025|Morgan Wallen|Just In Case
2000|P!nk|There You Go
2004|Terror Squad|Lean Back
2018|Bazzi|Mine
2000|Lenny Kravitz|Again
2009|Jason Derulo|In My Head
2020|Justin Bieber|Intentions
2003|Sean Paul|Get Busy
2002|Avril Lavigne|Complicated
1985|Kate Bush|Running Up That Hill (A Deal With God)
2004|Snoop Dogg|Drop It Like It's Hot
2012|Train|Drive By
2003|Chingy|Right Thurr
2010|Usher|OMG
2009|Jay-Z + Alicia Keys|Empire State Of Mind
2013|One Direction|Story Of My Life
1994|Sheryl Crow|All I Wanna Do
2004|Usher|Burn
2006|Sean Paul|Temperature
1994|Madonna|Take A Bow
2003|Uncle Kracker|Drift Away
2005|Gwen Stefani|Hollaback Girl
2009|Iyaz|Replay
2024|Shaboozey|Good News
1995|Hootie & The Blowfish|Only Wanna Be With You
2021|Justin Bieber|Peaches
2003|Santana|Why Don't You & I
2024|Future, Metro Boomin & Kendrick Lamar|Like That
1992|Whitney Houston|I Will Always Love You
1994|Ace Of Base|Don't Turn Around
1999|Destiny's Child|Say My Name
2009|Lady Gaga|Telephone
2004|Petey Pablo|Freek-A-Leek
2006|Hinder|Lips Of An Angel
2013|Lorde|Team
1994|Melissa Etheridge|Come To My Window
1993|Duice|Dazzey Duks
2002|Nelly|Dilemma
2011|Jay Z Kanye West|Ni**as in Paris
1994|All-4-One|I Swear
2006|The All-American Rejects|Move Along
1995|Natalie Merchant|Wonder
2003|50 Cent|In Da Club
2003|Baby Bash|Suga Suga
2020|Drake|Laugh Now Cry Later
2008|Shinedown|Second Chance
1992|TLC|Baby-Baby-Baby
1998|Deborah Cox|Nobody's Supposed To Be Here
2014|Nico & Vinz|Am I Wrong
2009|Keri Hilson|Knock You Down
2020|The Kid LAROI|Without You
2009|Miley Cyrus|Party In The U.S.A.
2003|Evanescence|Bring Me To Life
1995|Deep Blue Something|Breakfast At Tiffany's
2008|Kanye West|Heartless
1997|Savage Garden|I Want You
2022|Jack Harlow|First Class
1999|Backstreet Boys|I Want It That Way
2020|Ariana Grande|Positions
2006|Beyonce|Irreplaceable
2011|Drake|Take Care
2001|Incubus|Drive
2006|Unk|Walk It Out
2013|Idina Menzel|Let It Go
2013|Daft Punk|Get Lucky
2005|Rob Thomas|Lonely No More
1995|Groove Theory|Tell Me
2024|Kendrick Lamar|TV Off
2012|Mumford & Sons|I Will Wait
2002|Aaliyah|Miss You
2003|Beyonce|Baby Boy
2002|Creed|One Last Breath
2021|Imagine Dragons|Enemy
1999|Sugar Ray|Every Morning
2006|Panic! At The Disco|I Write Sins Not Tragedies
2003|Sheryl Crow|The First Cut Is The Deepest
2014|Maroon 5|Animals
2010|Taio Cruz|Break Your Heart
2017|Future|Mask Off
2010|Eminem|Love The Way You Lie
2000|Destiny's Child|Jumpin', Jumpin'
2004|50 Cent|Disco Inferno
1995|Adina Howard|Freak Like Me
1995|All-4-One|I Can Love You Like That
2006|Akon|Smack That
1997|Puff Daddy (Featuring Mase)|Can't Nobody Hold Me Down
2016|gnash|I Hate U I Love U
2020|Jawsh 685|Savage Love (Laxed - Siren Beat)
2009|OneRepublic|Good Life
2021|Olivia Rodrigo|Drivers License
1995|Del Amitri|Roll To Me
2000|Marc Anthony|You Sang To Me
2001|Uncle Kracker|Follow Me
2011|The Black Eyed Peas|Just Can't Get Enough
2023|Billie Eilish|What Was I Made For?
1998|Will Smith|Gettin' Jiggy Wit It
2007|Chris Brown|With You
1998|Brandy & Monica|The Boy Is Mine
2022|Luke Combs|The Kind Of Love We Make
2003|Trapt|Headstrong
2009|Michael Buble|Haven't Met You Yet
2014|Fall Out Boy|Centuries
1997|The Notorious B.I.G.|Mo Money Mo Problems
2008|Natasha Bedingfield|Pocketful Of Sunshine
2011|Snoop Dogg & Wiz Khalifa|Young, Wild & Free
2021|Olivia Rodrigo|Deja Vu
1995|Mariah Carey & Boyz II Men|One Sweet Day
2010|P!nk|Raise Your Glass
2013|Eminem|The Monster
2020|Lil Mosey|Blueberry Faygo
2013|Anna Kendrick|Cups (Pitch Perfect's When I'm Gone)
2003|Nelly, P. Diddy & Murphy Lee|Shake Ya Tailfeather
2001|Blu Cantrell|Hit 'Em Up Style (Oops!)
1999|TLC|No Scrubs
2003|YoungBloodZ|Damn!
1999|Smash Mouth|All Star
2006|Nelly Furtado|Say It Right
1993|Mariah Carey|Dreamlover
2022|Nicky Youre & dazy|Sunroof
1995|Hootie & The Blowfish|Let Her Cry
2000|Mya|Case Of The Ex (Whatcha Gonna Do)
1996|Merril Bainbridge|Mouth
1994|Toni Braxton|You Mean The World To Me
2004|Mario Winans|I Don't Wanna Know
2011|David Guetta|Titanium
2006|Chamillionaire|Ridin'
2008|T.I.|Live Your Life
1997|Chumbawamba|Tubthumping
1999|TLC|Unpretty
2008|Lil Wayne|Lollipop
1994|Jon Secada|If You Go
2001|Ginuwine|Differences
2006|Justin Timberlake|My Love
1995|Monica|Don't Take It Personal (Just One Of Dem Days)
2007|Taylor Swift|Our Song
2006|Shakira|Hips Don't Lie
2010|Nelly|Just A Dream
2006|The Pussycat Dolls|Buttons
2000|Destiny's Child|Independent Women Part I
2004|J-Kwon|Tipsy
1998|Monica|Angel Of Mine
2010|Katy Perry|California Gurls
1994|Boyz II Men|On Bended Knee
2009|Owl City|Fireflies
2022|Beyonce|Cuff It
2002|Fat Joe|What's Luv?
2006|Nickelback|Far Away
1995|3T|Anything
2001|Jagged Edge|Where The Party At
2002|No Doubt|Underneath It All
2001|Toya|I Do!!
1997|Meredith Brooks|Bitch
2005|The All-American Rejects|Dirty Little Secret
2014|Nick Jonas|Jealous
2020|Megan Thee Stallion|Savage
2004|Evanescence|My Immortal
2020|Dua Lipa|Break My Heart
2006|Gnarls Barkley|Crazy
2004|Usher And Alicia Keys|My Boo
2007|Jordin Sparks|Tattoo
1992|Sir Mix-A-Lot|Baby Got Back
2003|Beyonce|Crazy In Love
2001|Nelly|Ride Wit Me
1994|Ini Kamoze|Here Comes The Hotstepper (From "Ready To Wear")
2003|Ludacris|Stand Up
1996|Alanis Morissette|You Learn/You Oughta Know
1998|Jay-Z|Can I Get A...
2025|Sabrina Carpenter|Manchild
2002|Nelly|Hot In Herre
2000|Santana|Maria Maria
2003|Linkin Park|Numb
1992|P.M. Dawn|I'd Die Without You (From "Boomerang")
2001|Creed|My Sacrifice
1993|UB40|Can't Help Falling In Love (From "Sliver")
2005|Fall Out Boy|Dance, Dance
2014|Iggy Azalea|Black Widow
2009|Beyonce|Halo
2009|Miley Cyrus|The Climb
2014|Vance Joy|Riptide
2001|Five For Fighting|Superman (It's Not Easy)
1998|Divine|Lately
2010|Jeremih|Down On Me
1997|Shawn Colvin|Sunny Came Home
1999|Whitney Houston|My Love Is Your Love
1982|Laura Branigan|Gloria
1998|Sarah McLachlan|Adia
1999|Montell Jordan|Get It On Tonite
1992|En Vogue|My Lovin' (You're Never Gonna Get It)
2010|Waka Flocka Flame|No Hands
2014|Ed Sheeran|Don't
1989|Young M.C.|Bust A Move
2010|B.o.B|Nothin' On You
2022|Cole Swindell|She Had Me At Heads Carolina
2004|Juvenile|Slow Motion
1992|Shai|If I Ever Fall In Love
1991|CeCe Peniston|Finally
1991|Color Me Badd|All 4 Love
1994|Martin Page|In The House Of Stone And Light
1981|Rick Springfield|Jessie's Girl
2005|Beyonce|Check On It
1999|Blaque|Bring It All To Me
1994|Salt-N-Pepa|Whatta Man
2007|Rihanna|Don't Stop The Music
2025|Drake|Nokia
1992|Mary J. Blige|Real Love
2000|Sisqo|Thong Song
2010|Lupe Fiasco|The Show Goes On
2023|Tyla|Water
2010|Rihanna|Only Girl (In The World)
2010|Mike Posner|Cooler Than Me
1997|Freak Nasty|Da' Dip
2007|Baby Bash|Cyclone
2023|Sabrina Carpenter|Feather
2007|P!nk|Who Knew
2005|Nelly|Grillz
2025|Chris Brown|It Depends
1992|House Of Pain|Jump Around
1993|Dr. Dre|Nuthin' But A "G" Thang
2008|3OH!3|Don't Trust Me
2000|Shaggy|Angel
2002|Missy "Misdemeanor" Elliott|Work It
1993|Bryan Adams|Please Forgive Me
2002|Dixie Chicks|Landslide
2002|Christina Aguilera|Beautiful
2002|Nivea|Don't Mess With My Man
2007|Fergie|Glamorous
2010|Pitbull|Hey Baby (Drop It To The Floor)
1992|Paperboy|Ditty
2004|The Game|How We Do
1993|SWV|Weak
1999|Goo Goo Dolls|Black Balloon
2008|Ne-Yo|Miss Independent
2009|Jamie Foxx|Blame It
1992|Wreckx-N-Effect|Rump Shaker
2002|Avril Lavigne|I'm With You
1980|Queen|Another One Bites The Dust
1998|Eagle-Eye Cherry|Save Tonight
1999|Christina Aguilera|Genie In A Bottle
2004|Alicia Keys|Diary
2005|Papa Roach|Scars
2000|Shaggy|It Wasn't Me
2000|BBMak|Back Here
2025|Morgan Wallen|20 Cigarettes
2007|Avril Lavigne|Girlfriend
2023|Toosii|Favorite Song
1992|Vanessa Williams|Save The Best For Last
1998|Usher|My Way
2009|Lady Gaga|Paparazzi
2002|Default|Wasting My Time
2025|Bad Bunny|DTMF
1982|John Cougar|Hurts So Good
1998|Marcy Playground|Sex And Candy
1998|Jennifer Paige|Crush
2002|P. Diddy & Ginuwine|I Need A Girl (Part Two)
1998|Lenny Kravitz|Fly Away
1998|Whitney Houston|Heartbreak Hotel
1999|Celine Dion|That's The Way It Is
1992|Eric Clapton|Tears In Heaven
1993|Silk|Freak Me
2000|Macy Gray|I Try
2002|Eminem|Lose Yourself
1984|UB40|Red Red Wine
1998|Monica|The First Night
2000|P!nk|Most Girls
1981|Olivia Newton-John|Physical
1998|Voices Of Theory|Say It
1980|Kool & The Gang|Celebration
2007|Chris Brown|Kiss Kiss
1993|Billy Joel|The River Of Dreams
1993|Janet Jackson|If
2003|Fabolous|Into You
1980|Benny Mardones|Into The Night
1993|Spin Doctors|Two Princes
1992|Red Hot Chili Peppers|Under The Bridge
2002|Usher|U Don't Have To Call
2003|No Doubt|It's My Life
1998|Jon B|They Don't Know
2007|OneRepublic|Stop And Stare
2002|Michelle Branch|All You Wanted
1993|10,000 Maniacs|Because The Night
1993|Robin S.|Show Me Love
1999|Jennifer Lopez|If You Had My Love
1999|Red Hot Chili Peppers|Scar Tissue
2007|Elliott Yamin|Wait For You
2023|The Weeknd & Ariana Grande|Die For You
1991|Shanice|I Love Your Smile
1993|Tevin Campbell|Can We Talk
1993|Salt-N-Pepa|Shoop
1992|Jon Secada|Do You Believe In Us
1983|Michael Jackson|Beat It
1982|Moving Pictures|What About Me
1982|The Human League|Don't You Want Me
1992|TLC|What About Your Friends
1983|Irene Cara|Flashdance...What A Feeling
1992|N2Deep|Back To The Hotel
1993|SWV|I'm So Into You
1982|The Pointer Sisters|I'm So Excited
1993|Vanessa Williams/Brian McKnight|Love Is (From "Beverly Hills, 90210")
1980|Dolly Parton|9 To 5
1993|Janet Jackson|That's The Way Love Goes
1992|Billy Ray Cyrus|Achy Breaky Heart
1993|Snow|Informer
1993|Gin Blossoms|Found Out About You
1982|Patti Austin A Duet|Baby, Come To Me
1992|Patty Smyth|Sometimes Love Just Ain't Enough
1981|Kim Carnes|Bette Davis Eyes
1982|Survivor|Eye Of The Tiger
1981|Diana Ross & Lionel Richie|Endless Love
1983|Bonnie Tyler|Total Eclipse Of The Heart
1992|Tom Cochrane|Life Is A Highway
1990|Damn Yankees|High Enough
1999|Juvenile|Back That Thang Up
1982|The Steve Miller Band|Abracadabra
1980|Diana Ross|Upside Down
1983|Kenny Rogers Duet|Islands In The Stream
1981|The J. Geils Band|Centerfold
1984|Michael Jackson|Thriller
1984|Ray Parker Jr.|Ghostbusters
1982|Eddie Rabbitt|You And I
2023|Eslabon Armado|Ella Baila Sola
1980|Eddie Rabbitt|I Love A Rainy Night
1980|Blondie|Call Me
1984|Tina Turner|What's Love Got To Do With It
1980|REO Speedwagon|Keep On Loving You
2023|Luke Combs|Love You Anyway
1981|Foreigner|Waiting For A Girl Like You
1981|Juice Newton|Queen Of Hearts
1982|Men At Work|Down Under
2023|PinkPantheress & Ice Spice|Boy's A Liar, Pt. 2
1990|Maxi Priest|Close To You
1980|Air Supply|All Out Of Love
1983|Lionel Richie|All Night Long (All Night)
1981|Quarterflash|Harden My Heart
1980|Barbra Streisand|Woman In Love
1983|The Police|Every Breath You Take
1982|Soft Cell|Tainted Love
1980|Kenny Rogers|Lady
1985|Klymaxx|I Miss You
1980|Pink Floyd|Another Brick In The Wall (Part II)
1989|Soul II Soul|Back To Life
1981|Joey Scarbury|Theme From "Greatest American Hero" (Believe It or Not)
1990|Mariah Carey|Love Takes Time
1982|Toni Basil|Mickey
1990|Bette Midler|From A Distance
1984|Prince|When Doves Cry
1989|Linda Ronstadt (Featuring Aaron Neville)|Don't Know Much
1983|Paul McCartney And Michael Jackson|Say Say Say
1991|Tevin Campbell|Tell Me What You Want Me To Do
1983|Eurythmics|Sweet Dreams (Are Made Of This)
1981|Bertie Higgins|Key Largo
1982|Culture Club|Do You Really Want To Hurt Me
1991|Boyz II Men|It's So Hard To Say Goodbye To Yesterday
1990|Wilson Phillips|Hold On
1990|C+C Music Factory|Gonna Make You Sweat (Everybody Dance Now)
1981|The Rolling Stones|Start Me Up
1981|Christopher Cross|Arthur's Theme (Best That You Can Do)
1985|Baltimora|Tarzan Boy (From "Teenage Mutant Ninja Turtles III")
1991|Mr. Big|To Be With You
1981|Smokey Robinson|Being With You
1982|Men At Work|Who Can It Be Now?
1991|Boyz II Men|Motownphilly
1988|Taylor Dayne|I'll Always Love You
1984|Rockwell|Somebody's Watching Me
1983|Matthew Wilder|Break My Stride
1988|Breathe|Hands To Heaven
1982|Daryl Hall John Oates|Maneater
1990|Surface|The First Time
1989|Bette Midler|Wind Beneath My Wings (From "Beaches")
1987|INXS|Need You Tonight
1987|Debbie Gibson|Only In My Dreams
1990|Linear|Sending All My Love
1984|Phil Collins|Against All Odds (Take A Look At Me Now)
1984|Lionel Richie|Hello
1990|Roxette|It Must Have Been Love (From "Pretty Woman")
1982|Toto|Rosanna
1991|Extreme|More Than Words
1982|The Alan Parsons Project|Eye In The Sky
1984|Chaka Khan|I Feel For You
1984|Kenny Loggins|Footloose
1981|The Pointer Sisters|Slow Hand
1989|The B-52s|Love Shack
1980|The Pointer Sisters|He's So Shy
1981|Daryl Hall John Oates|I Can't Go For That (No Can Do)
1981|Ray Parker Jr. & Raydio|A Woman Needs Love (Just Like You Do)
1983|Yes|Owner Of A Lonely Heart
1981|Juice Newton|The Sweetest Thing (I've Ever Known)
1982|Bob Seger & The Silver Bullet Band|Shame On The Moon
1983|Air Supply|Making Love Out Of Nothing At All
1991|Natural Selection|Do Anything
1982|John Cougar|Jack & Diane
1980|Billy Joel|It's Still Rock And Roll To Me
1981|Grover Washington, Jr.|Just The Two Of Us
1982|Tommy Tutone|867-5309/jenny
1991|Right Said Fred|I'm Too Sexy
1984|Stevie Wonder|I Just Called To Say I Love You
1985|Dionne & Friends|That's What Friends Are For
1988|The Escape Club|Wild, Wild West
1980|Bette Midler|The Rose
1980|Blondie|The Tide Is High
1988|Boy Meets Girl|Waiting For A Star To Fall
1981|Daryl Hall John Oates|Private Eyes
1990|Bell Biv DeVoe|Poison
1985|Whitney Houston|How Will I Know
1988|Chicago|Look Away
1988|Paula Abdul|Straight Up
1990|Billy Idol|Cradle Of Love (From "Ford Fairlane")
1991|Mariah Carey|Can't Let Go
1991|Hi-Five|I Like The Way (The Kissing Game)
1981|Daryl Hall John Oates|Kiss On My List
1987|Whitesnake|Here I Go Again
1989|Michel'le|No More Lies
1980|ABBA|The Winner Takes It All
1991|P.M. Dawn|Set Adrift On Memory Bliss
1983|Prince|Little Red Corvette
1988|The Beach Boys|Kokomo (From"Cocktail" )
1982|Joe Jackson|Steppin' Out
1984|Wham!|Careless Whisper
1988|Terence Trent D'Arby|Wishing Well
1982|Melissa Manchester|You Should Hear How She Talks About You
1990|Madonna|Vogue
1984|John Waite|Missing You
1990|Stevie B|Because I Love You (The Postman Song)
1991|Karyn White|Romantic
1989|Luther Vandross|Here And Now
1990|Mariah Carey|Vision Of Love
1980|Gary Numan|Cars
1983|The Romantics|Talking In Your Sleep
1982|Golden Earring|Twilight Zone
1989|Milli Vanilli|Girl You Know It's True
1991|Bryan Adams|Can't Stop This Thing We Started
1981|Vangelis|Chariots Of Fire - Titles
1986|The Bangles|Walk Like An Egyptian
1987|Eric Carmen|Hungry Eyes (From "Dirty Dancing")
1990|Timmy T.|One More Try
1991|Prince And The N.P.G.|Diamonds And Pearls
1991|Mariah Carey|Emotions
1980|Stevie Wonder|Master Blaster (Jammin')
1981|Climax Blues Band|I Love You
1987|T'Pau|Heart And Soul
1984|Madonna|Borderline
1985|Starship|We Built This City
1991|Color Me Badd|I Wanna Sex You Up (From "New Jack City")
1991|EMF|Unbelievable
1989|Technotronic|Pump Up The Jam
1988|Cheap Trick|The Flame
1981|Foreigner|Urgent
1980|Air Supply|Lost In Love
1983|Donna Summer|She Works Hard For The Money
1985|Phil Collins and Marilyn Martin|Separate Lives
1980|Olivia Newton-John|Magic
1984|Chicago|Hard Habit To Break
1980|Paul McCartney And Wings|Coming Up (Live At Glasgow)
1983|Sergio Mendes|Never Gonna Let You Go
1983|Peabo Bryson/Roberta Flack|Tonight, I Celebrate My Love
1991|Naughty By Nature|O.P.P.
1980|Neil Diamond|Love On The Rocks
1983|Michael Sembello|Maniac
1986|Robbie Nevil|C'est La Vie
1988|Samantha Fox|Naughty Girls (Need Love Too)
1983|Cyndi Lauper|Girls Just Want To Have Fun
1991|Scorpions|Wind Of Change
1987|Chris de Burgh|The Lady In Red
1984|Wham!|Wake Me Up Before You Go-Go
1991|Michael Bolton|When A Man Loves A Woman
1984|Billy Ocean|Caribbean Queen (No More Love On The Run)
1983|Michael Jackson|Human Nature
1985|Survivor|Burning Heart
1990|Tony Toni Tone|Feels Good
1991|Jesus Jones|Right Here, Right Now
1984|Laura Branigan|Self Control
1987|Crowded House|Don't Dream It's Over
1989|Michael Bolton|How Am I Supposed To Live Without You
1984|Sheila E.|The Glamorous Life
1983|Men Without Hats|The Safety Dance
1984|Foreigner|I Want To Know What Love Is
1985|Mr. Mister|Broken Wings
1984|Prince And The Revolution|Purple Rain
1984|Philip Bailey|Easy Lover
1985|Kool & The Gang|Cherish
1983|Billy Joel|Uptown Girl
1984|Dan Hartman|I Can Dream About You
1988|Bobby Brown|My Prerogative
1990|James Ingram|I Don't Have The Heart
1983|Culture Club|Karma Chameleon
1985|Tears For Fears|Everybody Wants To Rule The World
1986|The Jets|You Got It All
1986|Gregory Abbott|Shake You Down
1990|Bell Biv DeVoe|Do Me!
1985|Paul Young|Everytime You Go Away
1985|Miami Sound Machine|Conga
1990|Johnny Gill|Rub You The Right Way
1990|Alannah Myles|Black Velvet
1983|Kool & The Gang|Joanna
1988|Will To Power|Baby, I Love Your Way/Freebird Medley
1986|Patti LaBelle & Michael McDonald|On My Own
1989|Great White|Once Bitten Twice Shy
1989|Milli Vanilli|Blame It On The Rain
1985|Lionel Richie|Say You, Say Me
1987|Tiffany|I Think We're Alone Now
1988|New Kids On The Block|You Got It (The Right Stuff)
1990|UB40|The Way You Do The Things You Do
1988|Def Leppard|Pour Some Sugar On Me
1986|Level 42|Something About You
1986|Bruce Hornsby & The Range|The Way It Is
1990|After 7|Can't Stop
1988|Guns N' Roses|Sweet Child O' Mine
1990|Celine Dion|Where Does My Heart Beat Now
1986|Bon Jovi|You Give Love A Bad Name
1985|Heart|Never
1988|Anita Baker|Giving You The Best That I Got
1987|Taylor Dayne|Tell It To My Heart(Dub)
1985|Eddie Murphy|Party All The Time
1987|Starship|Nothing's Gonna Stop Us Now
1988|Breathe|How Can I Fall?
1988|Kylie Minogue|The Loco-Motion
1988|Gloria Estefan & Miami Sound Machine|Anything For You
1989|Paula Abdul (Duet|Opposites Attract
1987|George Michael|Faith
1988|Phil Collins|Groovy Kind Of Love
1987|George Harrison|Got My Mind Set On You
1987|Whitney Houston|I Wanna Dance With Somebody (Who Loves Me)
1985|Atlantic Starr|Secret Lovers
1989|Paula Abdul|Cold Hearted
1985|Simple Minds|Alive & Kicking
1985|Dire Straits|Money For Nothing
1989|Seduction|Two To Make It Right
1989|Paula Abdul|Forever Your Girl
1988|Poison|Every Rose Has Its Thorn
1988|Rod Stewart|My Heart Can't Tell You No
1985|Madonna|Crazy For You
1989|Neneh Cherry|Buffalo Stance
1986|Nu Shooz|I Can't Wait
1986|Bon Jovi|Livin' On A Prayer
1986|Carl Anderson & Gloria Loring|Friends And Lovers
1988|Bobby McFerrin|Don't Worry, Be Happy (From "Cocktail")
1986|Prince And The Revolution|Kiss
1986|Robert Palmer|Addicted To Love
1989|Bad English|When I See You Smile
1987|Cher|I Found Someone
1987|Belinda Carlisle|Heaven Is A Place On Earth
1989|Simply Red|If You Don't Know Me By Now
1985|Billy Ocean|When The Going Gets Tough, The Tough Get Going
1987|Debbie Gibson|Shake Your Love
1989|Jody Watley|Everything
1986|Whitney Houston|Greatest Love Of All
1986|Wang Chung|Everybody Have Fun Tonight
1985|Stevie Wonder|Part-Time Lover
1986|Peter Cetera|The Next Time I Fall
1989|Fine Young Cannibals|She Drives Me Crazy
1987|Prince|U Got The Look
1989|Cher|If I Could Turn Back Time
1986|Glass Tiger|Don't Forget Me (When I'm Gone)
1989|New Kids On The Block|I'll Be Loving You (Forever)
1986|Steve Winwood|Higher Love
1985|Simple Minds|Don't You (Forget About Me)
1987|Expose|Seasons Change
1987|Heart|Alone
1987|Billy Idol|Mony Mony
1986|Lisa Lisa And Cult Jam|All Cried Out
1986|Simply Red|Holding Back The Years
1986|Billy Ocean|There'll Be Sad Songs (To Make You Cry)
1986|Billy Vera & The Beaters|At This Moment
1986|Samantha Fox|Touch Me (I Want Your Body)
1987|Los Lobos|La Bamba
1987|Glenn Medeiros|Nothing's Gonna Change My Love For You
1987|Pretty Poison|Catch Me (I'm Falling) (From The Film "Hiding Out")
2026|Ayliva|Renn!
2026|Lacazette & Jazeek|CDY
2026|BTS|Swim
2026|Tame Impala|Dracula
2026|Dara|Bangaranga
2026|Helene Fischer|Heute Nacht
2026|Taylor Swift|I Knew It, I Knew You
2026|KitschKrieg, Blumengarten & Shirin David|Gut genug
2026|Shakira & Burna Boy|Dai Dai
2026|Taylor Swift|Patient Zero
2026|Druckluft|Karnevalsmaus
2026|Bruno Mars|I Just Might
2026|Bruno Mars|Risk It All
2026|Olivia Rodrigo|Drop Dead
2026|Olivia Rodrigo|Stupid Song
2026|Zara Larsson|Midnight Sun
2026|PinkPantheress & Zara Larsson|Stateside
2026|Ariana Grande|Hate That I Made You Love Me
2026|Raye|Where Is My Husband!
2026|Harry Styles|Aperture
2026|Harry Styles|American Girls
2026|Noah Kahan|The Great Divide
2026|Sam Fender & Olivia Dean|Rein Me In
2026|Drake|Janice STFU
2026|Sienna Spiro|Die on This Hill
2026|Luke Combs|Sleepless in a Hotel Room
2026|Gracie Abrams|Hit the Wall
2026|Stella Lefty|Boston
2026|Bella Kay|Iloveitiloveitiloveit`.split("\n").map(l=>{const[y,a,t]=l.split("|");return{y:+y,a,t}});
const DEPOP=`1981|Spider Murphy Gang|Skandal im Sperrbezirk
1982|Markus|Ich will Spaß
1982|Falco|Der Kommissar
1982|Peter Schilling|Major Tom (Völlig losgelöst)
1982|Nicole|Ein bißchen Frieden
1983|Geier Sturzflug|Bruttosozialprodukt
1983|Ideal|Blaue Augen
1983|Peter Maffay|Sonne in der Nacht
1984|Nena|Irgendwie, irgendwo, irgendwann
1984|Klaus Lage|1000 und 1 Nacht
1984|Herbert Grönemeyer|Flugzeuge im Bauch
1985|Falco|Rock Me Amadeus
1986|Udo Jürgens|Mit 66 Jahren
1987|Die Toten Hosen|Hier kommt Alex
1988|Westernhagen|Sexy
1989|Westernhagen|Freiheit
1990|Pur|Lena
1993|Die Prinzen|Alles nur geklaut
1995|Pur|Abenteuerland
1998|Die Ärzte|Männer sind Schweine
1999|Xavier Naidoo|Sie sieht mich nicht
1999|Echt|Du trägst keine Liebe in dir
2000|Die Ärzte|Wie es geht
2002|Die Toten Hosen|Nur zu Besuch
2003|Silbermond|Symphonie
2004|Silbermond|Durch die Nacht
2005|Wir sind Helden|Nur ein Wort
2006|LaFee|Heul doch
2007|Ich + Ich|Vom selben Stern
2007|Ich + Ich|Stark
2008|Polarkreis 18|Allein Allein
2009|Silbermond|Irgendwas bleibt
2010|Unheilig|Geboren um zu leben
2011|Andreas Bourani|Nur in meinem Kopf
2012|Cro|Einmal um die Welt
2013|Adel Tawil|Lieder
2014|Andreas Bourani|Auf uns
2014|Revolverheld|Ich lass für dich das Licht an
2015|Sarah Connor|Wie schön du bist
2015|Joris|Herz über Kopf
2016|AnnenMayKantereit|Pocahontas
2016|Clueso|Neuanfang
2017|Wincent Weiss|Feuerwerk
2017|Mark Forster|Chöre
2018|Michael Patrick Kelly|iD
2018|Mark Forster|Sowieso
2019|Johannes Oerding|An guten Tagen
2019|Sarah Connor|Vincent
2020|Wincent Weiss|Hier mit dir
2020|Nico Santos|Play With Fire
2021|Mark Forster|Übermorgen
2022|Nina Chuba|Wildberry Lillet
2022|Luna|Verlierer
2023|Ayliva|Sie weiß
2023|Ayliva|Was mal war
2024|Ayliva & Apache 207|Wunder
2024|Zah1de|Ich liebe mein Leben
2025|Zartmann|Tau mich auf
2025|Berq|Rote Flaggen`.split("\n").map(l=>{const[y,a,t]=l.split("|");return{y:+y,a,t}});
const DERAP=`1992|Die Fantastischen Vier|Die da
1995|Die Fantastischen Vier|Sie ist weg
1999|Die Fantastischen Vier|MfG
1996|Fettes Brot|Jein
2005|Fettes Brot|Emanuela
2001|Fettes Brot|Schwule Mädchen
1999|Absolute Beginner|Liebes Lied
2003|Sido|Mein Block
2009|Sido|Hey Du
2013|Sido|Bilder im Kopf
2015|Sido|Astronaut
2008|Peter Fox|Alles neu
2008|Peter Fox|Schwarz zu blau
2022|Peter Fox|Zukunft Pink
2005|Seeed|Ding
2019|Seeed|Ticket
2006|Bushido|Von der Skyline zum Bordstein zurück
2011|Casper|So Perfekt
2012|Marteria|Lila Wolken
2014|Marteria|Kids
2012|Cro|Easy
2012|Cro|Du
2014|Cro|Traum
2014|Kollegah|Du bist Boss
2017|Bausa|Was du Liebe nennst
2018|Capital Bra|Neymar
2019|Capital Bra & Samra|Tilidin
2019|Apache 207|Roller
2019|Apache 207|Wieso tust du dir das an
2020|Apache 207|Bläulich
2019|Juju|Vermissen
2019|Shirin David|Gib ihm
2021|Shirin David|Lieben wir
2024|Shirin David|Bauch Beine Po
2021|Pashanim|Sommergewitter
2020|Pashanim|Airwaves
2022|Luciano|Beautiful Girl
2022|RAF Camora & Bonez MC|Blaues Licht
2016|Bonez MC & RAF Camora|Palmen aus Plastik
2022|Ski Aggu|Party Sahne
2023|Ski Aggu & Joost|Friesenjung
2023|01099|Frisch
2023|Kontra K|Erfolg ist kein Glück
2021|Montez|Auf & Ab
2020|Fero47|Zu spät
2022|Domiziana|Ohne Benzin`.split("\n").map(l=>{const[y,a,t]=l.split("|");return{y:+y,a,t}});
const DEART=/^(Nena|Trio|Grönemeyer|Modern Talking|Münchener Freiheit|Die Ärzte|Matthias Reim|Fantastischen Vier|Lucilectric|Tic Tac Toe|Wolfgang Petry|Guildo|DJ Ötzi|Wir sind Helden|Juli|Tokio Hotel|Sportfreunde|Peter Fox|Lena|Bendzko|Toten Hosen|Helene Fischer|Forster|Namika|Giesinger|Kerstin Ott|Lindenberg|Rammstein|Seeed|Silbermond|Ich \+ Ich|Revolverheld|Bourani|Cro|Sido|Apache|Capital Bra|Nina Chuba|Ayliva|Scooter|Culcha Candela|Xavier Naidoo|Sarah Connor|Unheilig|Andrea Berg|Roland Kaiser|Santiano|Beatrice Egli|Vanessa Mai)$|(Nena|Trio|Grönemeyer|Modern Talking|Münchener Freiheit|Die Ärzte|Matthias Reim|Fantastischen Vier|Lucilectric|Tic Tac Toe|Wolfgang Petry|Guildo|DJ Ötzi|Wir sind Helden|Tokio Hotel|Sportfreunde|Peter Fox|Bendzko|Toten Hosen|Helene Fischer|Forster|Namika|Giesinger|Kerstin Ott|Lindenberg|Rammstein|Seeed|Silbermond|Ich \+ Ich|Revolverheld|Bourani|Sido|Apache|Capital Bra|Nina Chuba|Ayliva|Scooter|Culcha Candela|Xavier Naidoo|Sarah Connor|Unheilig|Andrea Berg|Roland Kaiser|Santiano|Beatrice Egli|Vanessa Mai)/;
const POOL={d:[...DEPOP,...SONGS.filter(s=>DEART.test(s.a)&&!DERAP.some(r=>r.t===s.t)&&!DEPOP.some(r=>r.t===s.t))],r:DERAP,e:SONGS.filter(s=>!DEART.test(s.a)&&!DERAP.some(r=>r.t===s.t))};
// Pro Runde 10 Lieder: 4 deutsche Hits, 3 deutscher Rap, 3 internationale
const mische=()=>"ddddrrreee".split("").sort(()=>Math.random()-.5);
function findSong(s){return new Promise(res=>{const n="cb"+Math.random().toString(36).slice(2),e=document.createElement("script");
const done=v=>{clearTimeout(to);window[n]=()=>{};e.remove();res(v)};const to=setTimeout(()=>done(null),7000);
const k=x=>x.toLowerCase().replace(/[^a-z0-9äöü]/g,"");
window[n]=d=>{const r=(d.results||[]).find(r=>r.previewUrl&&k(r.trackName).includes(k(s.t.split("(")[0]).slice(0,8))&&!/karaoke|tribute|cover/i.test(r.artistName+r.collectionName));done(r?r.previewUrl:null)};
e.onerror=()=>done(null);e.src="https://itunes.apple.com/search?media=music&entity=song&country=de&limit=10&term="+encodeURIComponent(s.a+" "+s.t)+"&callback="+n;document.body.appendChild(e)})}

TITLES.musik=["🎵 Musik-Quiz","Hör das Lied und tippe Titel und Interpret in dein Handy. Titel 100 Punkte, Interpret 50. Wer schnell ist, bekommt mehr."];
const mn=s=>norm(String(s).replace(/\(.*?\)|\[.*?\]/g,"").replace(/\b(feat|ft)\b\.?.*$/i,""));
function dist(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
const close=(x,y)=>x.length>1&&dist(x,y)<=Math.floor(y.length/6);
const titleOk=(g,t)=>close(mn(g),mn(t))||close(mn(g),norm(t));
function artistOk(g,a){const x=mn(g);if(!x)return false;const parts=a.split(/&|,| feat\.? | ft\.? | und | x |\+/i);
  return close(x,mn(a))||parts.some(p=>close(x,mn(p)))||a.split(/[^A-Za-zÀ-ÿ0-9]+/).some(w=>w.length>=4&&!/^(the|band|und|feat)$/i.test(w)&&close(x,norm(w)))}
let musikUsed=[];
H.musik={audio:new Audio(),start(){this.n=0;this.gain={};this.plan=mische();this.load()},
  stop(){this.audio.pause()},
  async load(){clear();this.stop();ph="intro";publish();const run=this.run=Date.now();
    A.innerHTML=`<h1>🎵 Lied ${this.n+1} von 10</h1><p>Wird geladen …</p>`;B.innerHTML=stopBtn;
    const all=POOL[this.plan[this.n%10]];
    for(let k=0;k<6;k++){let s;let z=0;do{s=all[Math.floor(Math.random()*all.length)]}while(musikUsed.includes(s.t)&&++z<500);musikUsed.push(s.t);
      const url=await findSong(s);if(this.run!==run||game!=="musik")return;if(url){this.song=s;this.audio.src=url;return this.play()}}
    A.innerHTML=`<h1>Kein Lied ladbar</h1><p>Ist der Fernseher im Internet?</p>`;B.innerHTML=`<button onclick="H.musik.load()">Nochmal ▶</button>`+stopBtn},
  play(){this.audio.currentTime=0;this.audio.play().then(()=>this.ask()).catch(()=>{
      A.innerHTML=`<h1>🔇 Ton ist gesperrt</h1><p>Einmal mit der Fernbedienung auf den Knopf klicken:</p><button style="font-size:8vmin" onclick="H.musik.play()">🔊 Ton an</button>`})},
  ask(){clear();this.since=Date.now();R={ans:{},order:[],open:true};play({n:this.n,stage:"type"});let left=30;
    A.innerHTML=`<p>Lied ${this.n+1} von 10</p><h1 style="font-size:20vmin">🎵</h1><h1 id="t" style="font-size:16vmin">30</h1><p id="st">Titel und Interpret ins Handy tippen!</p>`;
    B.innerHTML=`<button onclick="H.musik.solve()">Auflösen</button>`+stopBtn;
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=0)this.solve()},1000)},
  input(p,m){if(!R.open||R.ans[p.id])return;R.ans[p.id]={t:String(m.title||"").slice(0,60),a:String(m.artist||"").slice(0,60)};R.order.push(p);beep(880,.05);
    if($("st"))$("st").textContent=R.order.length+" haben getippt";if(active().every(q=>R.ans[q.id]))later(()=>this.solve(),600)},
  solve(){if(!R.open)return;
    // Das Lied laeuft mindestens 6 Sekunden, bevor aufgeloest wird
    const rest=6000-(Date.now()-this.since);if(rest>0){if(!R.warte){R.warte=true;const r=R;setTimeout(()=>{if(R===r&&game==="musik"&&ph==="play"){r.warte=false;this.solve()}},rest)}return}
    R.open=false;clear();const s=this.song;let bonus=30;const rows=[];
    for(const p of R.order){const x=R.ans[p.id],t=titleOk(x.t,s.t),a=artistOk(x.a,s.a);let pts=(t?100:0)+(a?50:0);if(pts){pts+=bonus;bonus=Math.max(0,bonus-10)}
      if(pts)this.gain[p.id]=(this.gain[p.id]||0)+pts;rows.push(`<div style="color:${p.col}"><span>${esc(p.n)}</span><span>${t?"✅":"❌"} Titel &nbsp;${a?"✅":"❌"} Interpret &nbsp;+${pts*(dbl?2:1)}</span></div>`)}
    play({stage:"wait",title:s.t,artist:s.a});this.n++;
    A.innerHTML=`<h1 style="font-size:8vmin">${esc(s.t)}</h1><p style="font-size:6vmin">${esc(s.a)} · ${esc(s.y)}</p><div class="board">${rows.join("")||"<div>Keiner hat getippt</div>"}</div>`;beep(1046,.3,"triangle",.1);
    B.innerHTML=(this.n<10?`<button onclick="H.musik.load()">Weiter ▶</button><button class="dim" onclick="H.musik.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.musik.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){this.stop();ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`🎵 ${esc(l[0][0].n)} gewinnt das Musik-Quiz!`:"Keine Punkte",l,null)}};

// "Straßen-König": Felder, Karten und Farben
const MF=(function(){
  const S=(n,g,p,m)=>({t:"s",n,g,p,m}),B=n=>({t:"b",n,p:200}),W=n=>({t:"w",n,p:150}),X=(t,n,v)=>({t,n,v});
  return[X("los","Start"),
    S("Pfützenweg",0,60,[2,10,30,90,160,250]),X("kasse","Stadtkasse"),S("Maulwurf\u00adgasse",0,60,[4,20,60,180,320,450]),X("steuer","Einkommen\u00adsteuer",200),B("Hafen\u00adbahnhof"),
    S("Entenweg",1,100,[6,30,90,270,400,550]),X("glueck","Glücks\u00adkarte"),S("Froschteich",1,100,[6,30,90,270,400,550]),S("Schnecken\u00adpfad",1,120,[8,40,100,300,450,600]),X("knast","Knast"),
    S("Bonbon\u00adallee",2,140,[10,50,150,450,625,750]),W("Strom\u00adwerk"),S("Lakritz\u00adstraße",2,140,[10,50,150,450,625,750]),S("Zuckerwatte\u00adplatz",2,160,[12,60,180,500,700,900]),B("Wald\u00adbahnhof"),
    S("Kürbis\u00adstraße",3,180,[14,70,200,550,750,950]),X("kasse","Stadtkasse"),S("Fuchsbau",3,180,[14,70,200,550,750,950]),S("Laternen\u00adweg",3,200,[16,80,220,600,800,1000]),X("frei","Frei Parken"),
    S("Feuerwehr\u00adring",4,220,[18,90,250,700,875,1050]),X("glueck","Glücks\u00adkarte"),S("Kirsch\u00adallee",4,220,[18,90,250,700,875,1050]),S("Raketen\u00adstraße",4,240,[20,100,300,750,925,1100]),B("See\u00adbahnhof"),
    S("Sonnen\u00addeich",5,260,[22,110,330,800,975,1150]),S("Honig\u00adweg",5,260,[22,110,330,800,975,1150]),W("Wasser\u00adturm"),S("Goldener Hof",5,280,[24,120,360,850,1025,1200]),X("ab","Er\u00adwischt!"),
    S("Förster\u00adallee",6,300,[26,130,390,900,1100,1275]),S("Kleeblatt\u00adpark",6,300,[26,130,390,900,1100,1275]),X("kasse","Stadtkasse"),S("Tannen\u00adchaussee",6,320,[28,150,450,1000,1200,1400]),B("Berg\u00adbahnhof"),
    X("glueck","Glücks\u00adkarte"),S("Sternen\u00adboulevard",7,350,[35,175,500,1100,1300,1500]),X("steuer","Zusatz\u00adsteuer",100),S("Schloss\u00adpromenade",7,400,[50,200,600,1400,1700,2000])];
})();
const MG=["#8b5a2b","#8fd8f5","#e0559b","#f28c28","#e5233b","#ffd92e","#12994a","#1c4fd6"],MH=[50,50,100,100,150,150,200,200];
// Karten: [Text, Art, Wert]
const MGLUECK=[["Rücke vor bis auf Start.","geh",0],["Ausflug in die Raketenstraße.","geh",24],["Rücke vor bis zur Bonbonallee.","geh",11],["Rücke vor bis zur Schlosspromenade.","geh",39],
  ["Fahr zum nächsten Bahnhof. Gehört er jemandem, zahl doppelte Miete.","bahn"],["Fahr zum nächsten Bahnhof. Gehört er jemandem, zahl doppelte Miete.","bahn"],["Geh zum nächsten Werk. Gehört es jemandem, zahl das Zehnfache deines Wurfs.","werk"],
  ["Die Bank zahlt dir 50 € Zinsen.","plus",50],["Du kommst aus dem Knast frei. Behalte diese Karte.","frei"],["Geh 3 Felder zurück.","zurueck"],["Ab in den Knast!","knast"],
  ["Deine Häuser brauchen Farbe: 25 € je Haus, 100 € je Hotel.","haus",[25,100]],["Zu schnell gefahren: 15 € Strafe.","minus",15],["Ausflug zum Hafenbahnhof.","geh",5],["Du bist Vereinsvorsitz: Zahl jedem 50 €.","jedem",50],["Dein Sparvertrag ist fällig: 150 €.","plus",150]];
const MKASSE=[["Rücke vor bis auf Start.","geh",0],["Bankfehler zu deinen Gunsten: 200 €.","plus",200],["Arztrechnung: 50 €.","minus",50],["Du verkaufst alten Kram auf dem Flohmarkt: 50 €.","plus",50],
  ["Du kommst aus dem Knast frei. Behalte diese Karte.","frei"],["Ab in den Knast!","knast"],["Urlaubsgeld: 100 €.","plus",100],["Steuererstattung: 20 €.","plus",20],["Du hast Geburtstag: Jeder schenkt dir 10 €.","vonjedem",10],
  ["Deine Versicherung zahlt 100 €.","plus",100],["Krankenhaus: 100 €.","minus",100],["Schulgeld: 50 €.","minus",50],["Du hast beim Nachbarn geholfen: 25 €.","plus",25],
  ["Straße ausbessern: 40 € je Haus, 115 € je Hotel.","haus",[40,115]],["Zweiter Platz beim Kuchenwettbewerb: 10 €.","plus",10],["Du erbst 100 €.","plus",100]];

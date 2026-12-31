#!/bin/sh
# APK bauen: ./build.sh <keystore> <passwort> <ziel.apk>   (Keystore gehoert NICHT ins Projekt)
set -e
cd "$(dirname "$0")"; J=/usr/lib/android-sdk/platforms/android-23/android.jar; T=$(mktemp -d)
javac -source 8 -target 8 -bootclasspath $J -d $T/obj app/src/*.java
dalvik-exchange --dex --output=$T/classes.dex $T/obj
aapt package -f -M app/AndroidManifest.xml -S app/res -A web -I $J --min-sdk-version 24 --target-sdk-version 34 --version-code 4 --version-name 1.3 -F $T/u.apk
(cd $T && aapt add u.apk classes.dex >/dev/null)
zipalign -f 4 $T/u.apk $T/a.apk
apksigner sign --ks "$1" --ks-pass "pass:$2" --out "$3" $T/a.apk
apksigner verify --min-sdk-version 24 "$3"; rm -rf $T

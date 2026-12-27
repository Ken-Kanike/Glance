"""Tries the app in the running emulator: the sample, then a sign in front of the pretended camera."""
import pathlib, re, subprocess, sys, time

APP = "io.github.kenkanike.glance"
SEEN = pathlib.Path("seen"); SEEN.mkdir(exist_ok=True)

def adb(*args, binary=False):
    done = subprocess.run(["adb", *args], capture_output=True, timeout=180)
    return done.stdout if binary else done.stdout.decode(errors="replace")

def screen():
    adb("shell", "uiautomator", "dump", "/sdcard/ui.xml")
    return adb("exec-out", "cat", "/sdcard/ui.xml")

def picture(name):
    (SEEN / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p", binary=True))

def wait_for(pattern, seconds):
    end = time.time() + seconds
    while time.time() < end:
        found = re.search(rf'text="({pattern})[^"]*"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', screen())
        if found: return found
        time.sleep(2)
    picture("missing")
    log = adb("logcat", "-d")
    (SEEN / "log.txt").write_text("\n".join(l for l in log.splitlines() if re.search("AndroidRuntime|chromium|glance", l)))
    sys.exit(f"Not on screen after {seconds} s: {pattern}")

def tap(found):
    x1, y1, x2, y2 = map(int, found.groups()[-4:])
    adb("shell", "input", "tap", str((x1 + x2) // 2), str((y1 + y2) // 2))

print(adb("install", "-r", sys.argv[1]))
adb("shell", "pm", "grant", APP, "android.permission.CAMERA")

# Only for people to look at: the icon among the other apps, and the logo while the app starts.
adb("shell", "input", "keyevent", "HOME"); time.sleep(3)
adb("shell", "input", "swipe", "540", "1900", "540", "500", "200"); time.sleep(3); picture("icon")
adb("shell", "am", "start", "-n", f"{APP}/.MainActivity")
for number in range(4): picture(f"splash-{number}")
adb("shell", "am", "force-stop", APP)

# The app keeps still when animations are off, which makes its screen readable for the test.
for name in ("window_animation_scale", "transition_animation_scale", "animator_duration_scale"):
    adb("shell", "settings", "put", "global", name, "0")
adb("shell", "am", "start", "-W", "-n", f"{APP}/.MainActivity")
sample = wait_for("No sign nearby", 90); picture("start")
tap(sample)
for words in ("Dish of the day", "Green salad"):
    print("translated:", wait_for(words, 120).group(1))
picture("sample")
tap(wait_for("Use the camera", 20))
wait_for("Freeze the picture", 60); time.sleep(5); picture("camera")
# This sign is not in the app's own list of common signs, so only ML Kit can translate it. The
# language has to be downloaded first. See scripts/hang_signs.sh for the sign.
print("translated by ML Kit:", wait_for('[^"]*(?i:clos|shut)[^"]*door', 240).group(1))
picture("translated")
# A frozen picture is read again, and the live view has to come back afterwards.
tap(wait_for("Freeze the picture", 20))
wait_for("Continue the live view", 60)
print("translated when frozen:", wait_for('[^"]*(?i:clos|shut)[^"]*door', 120).group(1))
picture("frozen")
tap(wait_for("Continue the live view", 20))
wait_for("Freeze the picture", 60)
print("translated again:", wait_for('[^"]*(?i:clos|shut)[^"]*door', 120).group(1))
# The tool that reads the screen can crash too, which says nothing about the app.
if f"Process: {APP}" in adb("logcat", "-d", "AndroidRuntime:E", "*:S"): sys.exit("The app crashed.")
print("The app works.")

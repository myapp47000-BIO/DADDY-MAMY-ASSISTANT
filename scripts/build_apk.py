#!/usr/bin/env python3
"""رفيق المسنّ — بناء ملف APK موقّع من واجهة الموقع (WebView wrapper) دون Gradle.

المتطلبات: JDK 17 + Android cmdline-tools (platforms;android-34 + build-tools;34.0.0)
تُقرأ من مجلد الأدوات: RAFIQ_APK_TOOLS أو %TEMP%/rafiq-apk-tools
"""
import glob
import os
import re
import shutil
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANDROID = os.path.join(ROOT, 'android')
BUILD = os.path.join(ANDROID, 'build')
ASSETS = os.path.join(ANDROID, 'assets', 'www')
TOOLS = os.environ.get('RAFIQ_APK_TOOLS') or os.path.join(
    os.environ.get('TEMP') or os.environ.get('TMP') or '/tmp', 'rafiq-apk-tools')
KEYSTORE = os.path.join(ANDROID, 'keystore', 'rafiq-release.jks')
KS_PASS_FILE = os.path.join(ANDROID, 'keystore', 'password.txt')
KS_ALIAS = 'rafiq'
OUT = os.path.join(ROOT, 'download', 'rafiq-almusin.apk')

VERSION_NAME = '2.5.0'
VERSION_CODE = '8'


def die(msg):
    print('ERROR: ' + msg)
    sys.exit(1)


def get_ks_pass():
    p = os.environ.get('RAFIQ_KS_PASS')
    if p:
        return p
    if os.path.isfile(KS_PASS_FILE):
        return open(KS_PASS_FILE, encoding='utf-8').read().strip()
    return None


def run(args, env=None, cwd=None, quiet=False):
    shown = ['pass:***' if a.startswith('pass:') else (os.path.basename(a) if os.path.isabs(a) else a) for a in args]
    print('> ' + ' '.join(shown))
    r = subprocess.run(args, env=env, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                       text=True, encoding='utf-8', errors='replace')
    if r.returncode != 0:
        print(r.stdout)
        die('command failed: ' + args[0])
    if not quiet and r.stdout.strip():
        print(r.stdout.strip()[:1500])
    return r.stdout


def find_toolchain():
    if not os.path.isdir(TOOLS):
        die('toolchain dir not found: ' + TOOLS)
    jdks = [d for d in glob.glob(os.path.join(TOOLS, 'jdk*')) if os.path.isdir(d)]
    if not jdks:
        die('JDK not found in ' + TOOLS)
    jdk = sorted(jdks)[-1]
    sdk = os.path.join(TOOLS, 'sdk')
    bt = os.path.join(sdk, 'build-tools', '34.0.0')
    jar = os.path.join(sdk, 'platforms', 'android-34', 'android.jar')
    if not os.path.isfile(jar):
        die('android.jar not found: ' + jar)
    env = dict(os.environ)
    env['JAVA_HOME'] = jdk
    env['PATH'] = os.path.join(jdk, 'bin') + os.pathsep + env.get('PATH', '')
    return jdk, bt, jar, env


# ------------------------- stage web assets -------------------------
def stage_assets():
    if os.path.isdir(ASSETS):
        shutil.rmtree(ASSETS)
    os.makedirs(ASSETS)

    shutil.copy2(os.path.join(ROOT, 'index.html'), os.path.join(ASSETS, 'index.html'))
    shutil.copy2(os.path.join(ROOT, 'manifest.webmanifest'), os.path.join(ASSETS, 'manifest.webmanifest'))
    for sub in ('css', 'icons', 'js'):
        shutil.copytree(os.path.join(ROOT, sub), os.path.join(ASSETS, sub))

    # ES modules are blocked on file:// in WebView, so bundle three.js + sim.js as a classic script.
    three_path = os.path.join(ROOT, 'js', 'vendor', 'three.module.min.js')
    sim_path = os.path.join(ROOT, 'js', 'sim.js')
    three = open(three_path, encoding='utf-8').read()
    sim = open(sim_path, encoding='utf-8').read()

    idx = three.rfind('export{')
    end = three.rfind('}')
    if idx < 0 or end < idx or three.rstrip()[-2:] != '};':
        die('unexpected three.module.min.js export format')
    body = three[:idx]
    spec = three[idx + len('export{'):end]
    pairs = []
    for e in spec.split(','):
        e = e.strip()
        if not e:
            continue
        if ' as ' in e:
            a, b = e.split(' as ')
            pairs.append('%s:%s' % (b.strip(), a.strip()))
        else:
            pairs.append('%s:%s' % (e, e))
    sim_body = re.sub(r"^\s*import\s+\*\s+as\s+THREE\s+from\s+['\"]\./vendor/three\.module\.min\.js['\"];?\s*$",
                      '', sim, count=1, flags=re.M)
    if re.search(r'^\s*(import|export)\s', sim_body, flags=re.M):
        die('sim.js still contains import/export statements')
    bundle = ('/* رفيق المسنّ — حزمة المحاكاة 3D (three.js + sim.js) بصيغة سكريبت تقليدي لتطبيق APK */\n'
              '(function(){\n' + body + '\nwindow.THREE={' + ','.join(pairs) + '};\n'
              'var THREE=window.THREE;\n' + sim_body + '\n})();\n')
    open(os.path.join(ASSETS, 'js', 'sim.bundle.js'), 'w', encoding='utf-8', newline='\n').write(bundle)

    for rm in ('js/sim.js', 'js/vendor/three.module.min.js'):
        p = os.path.join(ASSETS, rm)
        if os.path.isfile(p):
            os.remove(p)
    vendor = os.path.join(ASSETS, 'js', 'vendor')
    if os.path.isdir(vendor) and not os.listdir(vendor):
        os.rmdir(vendor)

    html_path = os.path.join(ASSETS, 'index.html')
    html = open(html_path, encoding='utf-8').read()
    new_html, n = re.subn(r'<script\s+type="module"\s+src="js/sim\.js"\s*></script>',
                          '<script src="js/sim.bundle.js"></script>', html)
    if n != 1:
        die('could not patch module script tag in index.html (matches=%d)' % n)
    open(html_path, 'w', encoding='utf-8', newline='\n').write(new_html)
    print('assets staged ->', ASSETS)


# ------------------------- icons -------------------------
def gen_icons():
    from PIL import Image
    sizes = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
    src_icon = Image.open(os.path.join(ROOT, 'icons', 'icon-512.png')).convert('RGBA')
    src_mask = Image.open(os.path.join(ROOT, 'icons', 'icon-maskable-512.png')).convert('RGBA')
    for d, sz in sizes.items():
        out_dir = os.path.join(ANDROID, 'res', 'mipmap-' + d)
        os.makedirs(out_dir, exist_ok=True)
        src_icon.resize((sz, sz), Image.LANCZOS).save(os.path.join(out_dir, 'ic_launcher.png'))
        src_mask.resize((sz, sz), Image.LANCZOS).save(os.path.join(out_dir, 'ic_launcher_round.png'))
    print('launcher icons generated')


# ------------------------- keystore -------------------------
def gen_keystore(jdk, env, ks_pass):
    if os.path.isfile(KEYSTORE):
        print('keystore exists')
        return
    os.makedirs(os.path.dirname(KEYSTORE), exist_ok=True)
    with open(KS_PASS_FILE, 'w', encoding='utf-8', newline='\n') as f:
        f.write(ks_pass + '\n')
    keytool = os.path.join(jdk, 'bin', 'keytool.exe')
    run([keytool, '-genkeypair', '-v', '-keystore', KEYSTORE, '-storetype', 'PKCS12',
         '-alias', KS_ALIAS, '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10950',
         '-storepass', ks_pass, '-keypass', ks_pass,
         '-dname', 'CN=Rafiq Al-Moussin, OU=Medical Encyclopedia, O=Rafiq Al-Moussin, L=Algiers, C=DZ'],
        env=env)


# ------------------------- build -------------------------
def build():
    jdk, bt, jar, env = find_toolchain()
    ks_pass = get_ks_pass()
    if not os.path.isfile(KEYSTORE):
        if not ks_pass:
            import secrets
            ks_pass = secrets.token_urlsafe(18)
    elif not ks_pass:
        die('keystore password not found: set RAFIQ_KS_PASS or create ' + KS_PASS_FILE)
    gen_icons()
    stage_assets()
    gen_keystore(jdk, env, ks_pass)

    if os.path.isdir(BUILD):
        shutil.rmtree(BUILD)
    os.makedirs(os.path.join(BUILD, 'classes'))
    os.makedirs(os.path.join(BUILD, 'res'))
    os.makedirs(os.path.join(BUILD, 'dex'))
    os.makedirs(os.path.join(BUILD, 'gen'))

    # 1) javac -> classes
    javac = os.path.join(jdk, 'bin', 'javac.exe')
    srcs = glob.glob(os.path.join(ANDROID, 'src', '**', '*.java'), recursive=True)
    run([javac, '--release', '8', '-encoding', 'UTF-8', '-cp', jar, '-d', os.path.join(BUILD, 'classes')] + srcs, env=env)

    # 2) d8 -> classes.dex
    class_files = glob.glob(os.path.join(BUILD, 'classes', '**', '*.class'), recursive=True)
    d8 = os.path.join(bt, 'd8.bat')
    run(['cmd', '/c', d8, '--release', '--lib', jar, '--min-api', '24',
         '--output', os.path.join(BUILD, 'dex')] + class_files, env=env)

    # 3) aapt2 compile + link -> base apk (resources only; assets are added below
    #    because aapt2 on Windows writes backslash separators for `-A` asset paths)
    aapt2 = os.path.join(bt, 'aapt2.exe')
    run([aapt2, 'compile', '--dir', os.path.join(ANDROID, 'res'), '-o', os.path.join(BUILD, 'res')], env=env)
    flats = sorted(glob.glob(os.path.join(BUILD, 'res', '*.flat')))
    base_apk = os.path.join(BUILD, 'base.apk')
    run([aapt2, 'link', '-o', base_apk, '-I', jar,
         '--manifest', os.path.join(ANDROID, 'AndroidManifest.xml'),
         '--java', os.path.join(BUILD, 'gen')] + flats, env=env)

    # 4) add classes.dex + assets/www
    unaligned = os.path.join(BUILD, 'unaligned.apk')
    shutil.copy2(base_apk, unaligned)
    with zipfile.ZipFile(unaligned, 'a', zipfile.ZIP_DEFLATED) as z:
        z.write(os.path.join(BUILD, 'dex', 'classes.dex'), 'classes.dex')
        for dirpath, _dirs, files in os.walk(ASSETS):
            for fn in sorted(files):
                full = os.path.join(dirpath, fn)
                rel = os.path.relpath(full, ANDROID).replace(os.sep, '/')
                z.write(full, rel)
    with zipfile.ZipFile(unaligned) as z:
        bad = z.testzip()
        if bad:
            die('corrupt apk entry: ' + bad)
        names = z.namelist()
        for must in ('classes.dex', 'assets/www/index.html', 'assets/www/js/sim.bundle.js',
                     'assets/www/js/app.js', 'assets/www/css/styles.css'):
            if must not in names:
                die('missing apk entry: ' + must)
        print('  apk entries: %d' % len(names))

    # 5) zipalign
    aligned = os.path.join(BUILD, 'aligned.apk')
    run([os.path.join(bt, 'zipalign.exe'), '-f', '-p', '4', unaligned, aligned], env=env)

    # 6) sign
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    if os.path.isfile(OUT):
        os.remove(OUT)
    apksigner = os.path.join(bt, 'apksigner.bat')
    run(['cmd', '/c', apksigner, 'sign', '--ks', KEYSTORE, '--ks-key-alias', KS_ALIAS,
         '--ks-pass', 'pass:' + ks_pass, '--key-pass', 'pass:' + ks_pass,
         '--v4-signing-enabled', 'false', '--out', OUT, aligned], env=env)

    # 7) verify
    run(['cmd', '/c', apksigner, 'verify', '--verbose', '--print-certs', OUT], env=env)
    badging = run([aapt2, 'dump', 'badging', OUT], env=env, quiet=True)
    for line in badging.splitlines():
        if line.startswith(('package:', 'application-label', 'launchable-activity', 'sdkVersion', 'targetSdkVersion', 'native-code')):
            print('  ' + line)
    print('APK OK ->', OUT, '%.1f MB' % (os.path.getsize(OUT) / 1048576.0))


if __name__ == '__main__':
    build()

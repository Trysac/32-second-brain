set windows-shell := ["powershell.exe", "-NoLogo", "-NoProfile", "-Command"]

verify:
    npm run typecheck
    npm run test
    npm run build

test:
    npm run test

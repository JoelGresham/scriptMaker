# Simple script - open 3 Ubuntu tabs and Chrome with URLs

Write-Host "Opening 3 Ubuntu tabs..." -ForegroundColor Green

# Open first tab (new window)
wt.exe -w -1 new-tab -p Ubuntu `; new-tab -p Ubuntu `; new-tab -p Ubuntu

Start-Sleep -Seconds 2

Write-Host "Opening Chrome with URLs..." -ForegroundColor Cyan
Start-Process "chrome.exe" -ArgumentList "--new-window","http://localhost:5000","https://replit.com/@joelgresham/makeforme","https://www.makeforme.ai"

Write-Host "Done!" -ForegroundColor Green

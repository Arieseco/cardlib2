param(
  [string]$BaseUrl = "http://localhost:3000/api"
)

$ErrorActionPreference = "Stop"

function Print-Step($message) {
  Write-Host ""
  Write-Host "=== $message ===" -ForegroundColor Cyan
}

function To-JsonBody($obj) {
  return ($obj | ConvertTo-Json -Depth 10 -Compress)
}

Print-Step "Cards POST"
$cardCreateBody = @{
  name = "Body Slam"
  description = "Deal damage equal to Block"
  cardType = "attack"
  character = "ironclad"
  rarity = "uncommon"
  cost = 1
  isUpgraded = $false
  imageUrl = "https://example.com/body-slam.png"
}
$createdCard = Invoke-RestMethod -Method POST -Uri "$BaseUrl/cards" -ContentType "application/json" -Body (To-JsonBody $cardCreateBody)
$cardId = $createdCard.id
Write-Host "Created card id: $cardId"

Print-Step "Cards PUT"
$cardUpdateBody = @{
  name = "Body Slam+"
  description = "Upgraded effect text"
  cardType = "attack"
  character = "ironclad"
  rarity = "uncommon"
  cost = 1
  isUpgraded = $true
  imageUrl = "https://example.com/body-slam-plus.png"
}
$updatedCard = Invoke-RestMethod -Method PUT -Uri "$BaseUrl/cards/$cardId" -ContentType "application/json" -Body (To-JsonBody $cardUpdateBody)
Write-Host "Updated card name: $($updatedCard.name)"

Print-Step "Cards DELETE"
Invoke-RestMethod -Method DELETE -Uri "$BaseUrl/cards/$cardId"
Write-Host "Deleted card id: $cardId"

Print-Step "Relics POST"
$relicCreateBody = @{
  name = "Torii"
  description = "Reduce heavy damage"
  character = "common"
  rarity = "rare"
  imageUrl = "https://example.com/torii.png"
}
$createdRelic = Invoke-RestMethod -Method POST -Uri "$BaseUrl/relics" -ContentType "application/json" -Body (To-JsonBody $relicCreateBody)
$relicId = $createdRelic.id
Write-Host "Created relic id: $relicId"

Print-Step "Relics PUT"
$relicUpdateBody = @{
  name = "Torii v2"
  description = "Updated relic effect text"
  character = "common"
  rarity = "rare"
  imageUrl = "https://example.com/torii-v2.png"
}
$updatedRelic = Invoke-RestMethod -Method PUT -Uri "$BaseUrl/relics/$relicId" -ContentType "application/json" -Body (To-JsonBody $relicUpdateBody)
Write-Host "Updated relic name: $($updatedRelic.name)"

Print-Step "Relics DELETE"
Invoke-RestMethod -Method DELETE -Uri "$BaseUrl/relics/$relicId"
Write-Host "Deleted relic id: $relicId"

Print-Step "CRUD manual checks completed"
Write-Host "All POST/PUT/DELETE checks finished successfully." -ForegroundColor Green

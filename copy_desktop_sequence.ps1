# Script to rename and copy new cinematic desktop image sequence
# Source: C:\temp\1a
# Destination: c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-desktop

$sourcePath = "C:\temp\1a"
$destPath = "c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-desktop"

# Clear the destination directory
Write-Host "Clearing destination directory: $destPath"
if (Test-Path $destPath) {
    Remove-Item "$destPath\*" -Force
}
else {
    New-Item -ItemType Directory -Path $destPath
}

# Get all source images and rename/copy them
Write-Host "Copying and renaming 123 frames..."
$sourceFiles = Get-ChildItem -Path $sourcePath -Filter "Comp_*.jpg" | Sort-Object Name

$frameNumber = 0
foreach ($file in $sourceFiles) {
    $newName = "frame_${frameNumber}_delay-0.04s.jpg"
    $destFile = Join-Path $destPath $newName
    
    Copy-Item -Path $file.FullName -Destination $destFile
    
    $frameNumber++
}

Write-Host "`nCompleted! Copied $frameNumber frames."

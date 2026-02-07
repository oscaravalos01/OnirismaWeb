# Script to rename and copy new desktop image sequence
# Source: D:\Produccion\ONIRISMA\Web\PaginaSeq\JPG 1920
# Destination: c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-desktop

$sourcePath = "D:\Produccion\ONIRISMA\Web\PaginaSeq\JPG 1920"
$destPath = "c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-desktop"

# Clear the destination directory
Write-Host "Clearing destination directory: $destPath"
Remove-Item "$destPath\*" -Force

# Get all source images and rename/copy them
Write-Host "Copying and renaming 88 frames..."
$sourceFiles = Get-ChildItem -Path $sourcePath -Filter "Comp_*.jpg" | Sort-Object Name

$frameNumber = 0
foreach ($file in $sourceFiles) {
    $newName = "frame_${frameNumber}_delay-0.04s.jpg"
    $destFile = Join-Path $destPath $newName
    
    Copy-Item -Path $file.FullName -Destination $destFile
    # Write-Host "Copied: $($file.Name) -> $newName"
    
    $frameNumber++
}

Write-Host "`nCompleted! Copied $frameNumber frames."

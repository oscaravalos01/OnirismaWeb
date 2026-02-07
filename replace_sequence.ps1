# Script to rename and copy new image sequence
# Source: D:\Produccion\ONIRISMA\Web\PaginaSeq\JPG
# Destination: c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence

$sourcePath = "D:\Produccion\ONIRISMA\Web\PaginaSeq\JPG"
$destPath = "c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence"

# First, backup the old sequence
$backupPath = "c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence_backup_$(Get-Date -Format 'yyyyMMdd_HHmmss')"
Write-Host "Creating backup of old sequence at: $backupPath"
Copy-Item -Path $destPath -Destination $backupPath -Recurse

# Clear the destination directory
Write-Host "Clearing destination directory..."
Remove-Item "$destPath\*" -Force

# Get all source images and rename/copy them
Write-Host "Copying and renaming 83 frames..."
$sourceFiles = Get-ChildItem -Path $sourcePath -Filter "Comp_*.jpg" | Sort-Object Name

$frameNumber = 0
foreach ($file in $sourceFiles) {
    $newName = "frame_${frameNumber}_delay-0.04s.jpg"
    $destFile = Join-Path $destPath $newName
    
    Copy-Item -Path $file.FullName -Destination $destFile
    Write-Host "Copied: $($file.Name) -> $newName"
    
    $frameNumber++
}

Write-Host "`nCompleted! Copied $frameNumber frames."
Write-Host "Old sequence backed up to: $backupPath"

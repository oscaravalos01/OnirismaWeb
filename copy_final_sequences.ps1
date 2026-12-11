# Script to rename and copy final image sequences
# Mobile Source: D:\Produccion\ONIRISMA\Web\PaginaSeq\Jpg Mobile
# Desktop Source: D:\Produccion\ONIRISMA\Web\PaginaSeq\Jpg desktop
# Mobile Destination: c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-mobile
# Desktop Destination: c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-desktop

$mobileSource = "D:\Produccion\ONIRISMA\Web\PaginaSeq\Jpg Mobile"
$desktopSource = "D:\Produccion\ONIRISMA\Web\PaginaSeq\Jpg desktop"
$mobileDest = "c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-mobile"
$desktopDest = "c:\Users\SAGER\Antigravity Google\onirisma\public\assets\sequence-desktop"

function Copy-Sequence {
    param($source, $dest, $filter)
    Write-Host "Clearing destination directory: $dest"
    if (Test-Path $dest) {
        Remove-Item "$dest\*" -Force
    }
    else {
        New-Item -ItemType Directory -Path $dest
    }

    Write-Host "Copying and renaming frames from $source to $dest..."
    $sourceFiles = Get-ChildItem -Path $source -Filter $filter | Sort-Object Name

    $frameNumber = 0
    foreach ($file in $sourceFiles) {
        $newName = "frame_${frameNumber}_delay-0.04s.jpg"
        $destFile = Join-Path $dest $newName
        Copy-Item -Path $file.FullName -Destination $destFile
        $frameNumber++
    }
    Write-Host "Completed! Copied $frameNumber frames.`n"
}

# Process Mobile
Copy-Sequence -source $mobileSource -dest $mobileDest -filter "OnirismaWeb Mobile_*.jpg"

# Process Desktop
Copy-Sequence -source $desktopSource -dest $desktopDest -filter "OnirismaDesktop*.jpg"

Write-Host "All sequences copied successfully!"

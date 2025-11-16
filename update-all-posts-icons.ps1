# Complete Icon Update Script for All Blog Posts
# This script updates posts 3-12 with Font Awesome icons

$postsToUpdate = 3..12

foreach ($i in $postsToUpdate) {
    $file = "d:\workout\posts\post-$i.html"
    
    if (Test-Path $file) {
        Write-Host "Updating post-$i.html..."
        
        # Read file content
        $content = Get-Content $file -Raw -Encoding UTF8
        
        # Add Font Awesome CDN if not present
        if ($content -notmatch "font-awesome") {
            $content = $content -replace '(<link rel="stylesheet" href="\.\./assets/styles\.css">)', 
                '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">`n  $1'
        }
        
        # Replace logo (💪 to icon)
        $content = $content -replace '(<a href="\.\./index\.html" class="logo">).{1,3} FitLife', '$1<i class="fas fa-dumbbell"></i> FitLife'
        
        # Replace theme toggle button (🌙 to icon)
        $content = $content -replace '(<button class="theme-toggle"[^>]*>).{1,3}(</button>)', '$1<i class="fas fa-moon"></i>$2'
        
        # Replace mobile menu toggle (☰ to icon)
        $content = $content -replace '(<button class="mobile-menu-toggle"[^>]*>).{1,3}(</button>)', '$1<i class="fas fa-bars"></i>$2'
        
        # Replace footer logo (💪 to icon)
        $content = $content -replace '(<h3>).{1,3} FitLife(</h3>)', '$1<i class="fas fa-dumbbell"></i> FitLife$2'
        
        # Replace back-to-top button (↑ to icon)
        $content = $content -replace '(<button class="back-to-top"[^>]*>).{1,3}(</button>)', '$1<i class="fas fa-arrow-up"></i>$2'
        
        # Write updated content back
        [System.IO.File]::WriteAllText($file, $content, [System.Text.Encoding]::UTF8)
        
        Write-Host "✓ Completed post-$i.html" -ForegroundColor Green
    } else {
        Write-Host "× File not found: $file" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "All blog posts updated successfully!" -ForegroundColor Green
Write-Host "Your website now uses professional Font Awesome icons!" -ForegroundColor Cyan

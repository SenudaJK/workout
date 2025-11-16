# PowerShell script to update emojis to Font Awesome icons in all blog post files

$postFiles = Get-ChildItem -Path "d:\workout\posts" -Filter "post-*.html"

foreach ($file in $postFiles) {
    $content = Get-Content $file.FullName -Raw
    
    # Add Font Awesome CDN link before styles.css
    $content = $content -replace '<link rel="stylesheet" href="../assets/styles.css">', '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">`n  <link rel="stylesheet" href="../assets/styles.css">'
    
    # Replace logo emoji with icon
    $content = $content -replace '💪 FitLife', '<i class="fas fa-dumbbell"></i> FitLife'
    
    # Replace theme toggle moon emoji with icon
    $content = $content -replace '🌙</button>', '<i class="fas fa-moon"></i></button>'
    
    # Replace mobile menu hamburger with icon
    $content = $content -replace '☰</button>', '<i class="fas fa-bars"></i></button>'
    
    # Replace back to top arrow with icon
    $content = $content -replace '↑</button>', '<i class="fas fa-arrow-up"></i></button>'
    
    # Write updated content back to file
    Set-Content -Path $file.FullName -Value $content -NoNewline
    
    Write-Host "Updated: $($file.Name)"
}

Write-Host "`nAll blog posts updated successfully!"

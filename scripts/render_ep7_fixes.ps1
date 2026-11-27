$frames = @(
    @{ frame = 360; out = "out/preview_ep7_s3.png" },
    @{ frame = 650; out = "out/preview_ep7_s5.png" }
)

foreach ($item in $frames) {
    Write-Host "Rendering frame $($item.frame) to $($item.out)..."
    npx remotion still EyelidMyokymia $item.out --frame=$($item.frame)
}
Write-Host "Selected previews rendered!"

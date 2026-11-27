$frames = @(
    @{ frame = 60; out = "out/preview_ep7_s1.png" },
    @{ frame = 210; out = "out/preview_ep7_s2.png" },
    @{ frame = 360; out = "out/preview_ep7_s3.png" },
    @{ frame = 510; out = "out/preview_ep7_s4.png" },
    @{ frame = 650; out = "out/preview_ep7_s5.png" },
    @{ frame = 790; out = "out/preview_ep7_s6.png" },
    @{ frame = 940; out = "out/preview_ep7_s7.png" },
    @{ frame = 1080; out = "out/preview_ep7_s8.png" }
)

foreach ($item in $frames) {
    Write-Host "Rendering frame $($item.frame) to $($item.out)..."
    npx remotion still EyelidMyokymia $item.out --frame=$($item.frame)
}
Write-Host "All previews rendered!"

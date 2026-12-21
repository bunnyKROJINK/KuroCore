$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Set-Location $PSScriptRoot
function New-Art([int]$w,[int]$h,[string]$name) {
  $canvas = [Drawing.Bitmap]::new($w,$h,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [Drawing.Graphics]::FromImage($canvas)
  $g.SmoothingMode = 'AntiAlias'
  $rect = [Drawing.Rectangle]::new(0,0,$w,$h)
  $sky = [Drawing.Drawing2D.LinearGradientBrush]::new($rect,[Drawing.Color]::FromArgb(16,30,44),[Drawing.Color]::FromArgb(46,102,137),55.0)
  $g.FillRectangle($sky,$rect)
  $ring = [Drawing.Pen]::new([Drawing.Color]::FromArgb(55,180,228,255),1.5)
  $g.TranslateTransform(($w*0.5),($h*0.5))
  $size = [Math]::Min($w,$h)
  foreach ($r in @(0.36,0.41,0.58,0.82)) {
    $d = $size*$r
    $g.DrawEllipse($ring,[single](-$d),[single](-$d),[single](2*$d),[single](2*$d))
  }
  $rand = [Random]::new(21)
  1..90 | ForEach-Object {
    $x = $rand.Next($w)-$w/2
    $y = $rand.Next($h)-$h/2
    if ($x*$x+$y*$y -gt ($size*0.36)*($size*0.36)) {
      $g.FillEllipse([Drawing.Brushes]::LightCyan,[single]$x,[single]$y,2,2)
    }
  }
  $g.ScaleTransform(($size/96),($size/96))
  $g.TranslateTransform(-23,-25)
  foreach ($shape in @('1,8 11,15 23,0 35,15 45,8 42,27 36,31 37,19 23,11 9,19 10,31 4,27','13,21 23,15 33,21 33,31 23,37 13,31','4,32 21,42 21,50 5,41','42,32 25,42 25,50 41,41')) {
    $points = foreach ($pair in $shape.Split(' ')) {
      $x,$y = $pair.Split(',')
      [Drawing.Point]::new([int]$x,[int]$y)
    }
    $g.FillPolygon([Drawing.Brushes]::LightCyan,[Drawing.Point[]]$points)
  }
  $canvas.Save((Join-Path $PSScriptRoot $name),[Drawing.Imaging.ImageFormat]::Bmp)
  $ring.Dispose()
  $sky.Dispose()
  $g.Dispose()
  $canvas.Dispose()
}
New-Art 328 628 'installerSidebar.bmp'
New-Art 300 114 'installerHeader.bmp'

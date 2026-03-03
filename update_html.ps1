$content = Get-Content 'index.html' -Raw
$categories = @('bracelets', 'bracelets', 'bracelets', 'bracelets', 
                'jhumkas', 'jhumkas', 'jhumkas', 'jhumkas', 
                'keychains', 'keychains', 'keychains', 'keychains', 
                'pendants', 'pendants', 'pendants', 'pendants', 
                'general', 'general', 'general', 'general')

$html = ""
for ($i=1; $i -le 20; $i++) {
    $cat = $categories[$i-1]
    $name = "Item $i"
    if ($cat -eq "general") { $display_cat = "General Art" }
    elseif ($cat.EndsWith('s')) { $display_cat = $cat.Substring(0, $cat.Length-1) }
    else { $display_cat = $cat }

    # Capitalize
    if ($display_cat.Length -gt 1) {
        $display_cat = $display_cat.Substring(0,1).ToUpper() + $display_cat.Substring(1)
    }

    $html += @"
                <!-- Product $i -->
                <div class=`"card product-card`" data-category=`"$cat`">
                    <div class=`"card-img-wrapper`">
                        <img src=`"assets/product-$i.jpg`" alt=`"$name`" class=`"card-img editable-img`" id=`"img-$i`" title=`"Click to change image`">
                        <div class=`"card-actions`">
                            <button class=`"btn btn-sm btn-white`">View Details</button>
                        </div>
                    </div>
                    <div class=`"card-body`">
                        <span class=`"category-tag editable`" id=`"tag-$i`" contenteditable=`"true`" title=`"Click to edit category`">$display_cat</span>
                        <h3 class=`"product-title editable`" id=`"title-$i`" contenteditable=`"true`" title=`"Click to edit title`">$name</h3>
                        <p class=`"product-desc editable`" id=`"desc-$i`" contenteditable=`"true`" title=`"Click to edit description`">Beautiful handmade $($display_cat.ToLower()).</p>
                        <div class=`"product-footer`">
                            <span class=`"price editable`" id=`"price-$i`" title=`"Click to edit price`" contenteditable=`"true`">[Price]</span>
                            <button class=`"btn btn-primary btn-sm btn-order`">Order Now</button>
                        </div>
                    </div>
                </div>

"@
}

$regex = [regex]::new("(?s)(<div class=`"grid gallery-grid`">).*?(</div>\s*</div>\s*</section>)")
$new_content = $regex.Replace($content, "`$1`n" + $html + "            `$2")

Set-Content -Path 'index.html' -Value $new_content -Encoding UTF8

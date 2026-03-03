import re

with open("index.html", "r", encoding="utf-8") as f:
    content = f.read()

categories = ["bracelets"]*4 + ["jhumkas"]*4 + ["keychains"]*4 + ["pendants"]*4 + ["general"]*4
html = ""
for i in range(1, 21):
    cat = categories[i-1]
    name = f"Item {i}"
    # Default tags
    if cat == "general":
        display_cat = "General Art"
    else:
        display_cat = cat[:-1].capitalize() if cat.endswith('s') else cat.capitalize()
        
    html += f'''
                <!-- Product {i} -->
                <div class="card product-card" data-category="{cat}">
                    <div class="card-img-wrapper">
                        <img src="assets/product-{i}.jpg" alt="{name}" class="card-img editable-img" id="img-{i}" title="Click to change image">
                        <div class="card-actions">
                            <button class="btn btn-sm btn-white">View Details</button>
                        </div>
                    </div>
                    <div class="card-body">
                        <span class="category-tag editable" id="tag-{i}" contenteditable="true" title="Click to edit category">{display_cat}</span>
                        <h3 class="product-title editable" id="title-{i}" contenteditable="true" title="Click to edit title">{name}</h3>
                        <p class="product-desc editable" id="desc-{i}" contenteditable="true" title="Click to edit description">Beautiful handmade {display_cat.lower()}.</p>
                        <div class="product-footer">
                            <span class="price editable" id="price-{i}" title="Click to edit price" contenteditable="true">[Price]</span>
                            <button class="btn btn-primary btn-sm btn-order">Order Now</button>
                        </div>
                    </div>
                </div>
'''

new_content = re.sub(r'(<div class="grid gallery-grid">).*?(</div>\s*</div>\s*</section>)', r'\g<1>\n' + html.replace('\\', '\\\\') + r'            \g<2>', content, flags=re.DOTALL)

# Replace the phone number line with editable if not already
if '<p>+1 (555) 123-4567</p>' in new_content:
    new_content = re.sub(r'<p>\+1 \(555\) 123-4567</p>', r'<p class="editable" id="contact-phone" title="Click to edit number" contenteditable="true">[Add Contact Number]</p>', new_content)

with open("index.html", "w", encoding="utf-8") as f:
    f.write(new_content)


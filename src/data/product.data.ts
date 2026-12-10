export const product = {
    prodURL: "https://e-commerce-dev.betterbytesvn.com/product/fullstack-automation-qa-voi-playwright-typescript/",
    name: "FullStack Automation QA với Playwright Typescript",
    originPrice: "2.499.000",
    salePrice: "1.749.000",
    description: "Khoá học automation test từ chưa biết gì, với Playwright TypeScript",
    noReview: "There are no reviews yet",
    yourRating: 5,
    yourReview: "Khoa hoc chat luong",
    yourName: "TNT03",
    yourEmail: "tnt03@gmail.com",
    waitingApprove: "Your review is awaiting approval"
}

export const newProduct = {
    addProductUrl: "post-new.php?post_type=product",
    prodName: "TienThanh_K25: Full-stack Automation QA với Playwright TypeScript",
    description: "Sản phẩm tạo từ code automation của học viên",
    type: ["Simple product", "virtual"],
    originPrice: "100",
    salePrice: "85",
    currency: "$"
}

export const producType = [
    "Simple product",
    "Grouped product",
    "External/Affiliate product",
    "Variable product"
]

export const productDataTab = [
    { name: 'General', tabId: 'general_product_data', fields: ['//input[@id="_regular_price"]', '//input[@id="_sale_price"]'] },
    { name: 'Inventory', tabId: 'inventory_product_data', fields: ['//input[@id="_sku"]', '//input[@id="_manage_stock"]'] },
    { name: 'Shipping', tabId: 'shipping_product_data', fields: ['//input[@id="_weight"]', '//select[@id="product_shipping_class"]'] },
    { name: 'Linked Products', tabId: 'linked_product_data', fields: ['//select[@id="upsell_ids"]/following-sibling::span[1]', '//select[@id="crosssell_ids"]/following-sibling::span[1]'] },
    { name: 'Attributes', tabId: 'product_attributes', fields: ['//button[contains(@class,"add_custom_attribute")]'] },
    { name: 'Advanced', tabId: 'advanced_product_data', fields: ['//textarea[@id="_purchase_note"]', '//input[@id="menu_order"]', '//input[@id="comment_status"]'] },
];
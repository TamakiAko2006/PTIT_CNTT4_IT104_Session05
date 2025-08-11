function calculateOrderTotal(order) {
    return order.items.reduce(function (total, item) {
        return total + item.product.price * item.quantity;
    }, 0);
}
var order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        {
            product: {
                id: "P001",
                name: "Áo sơ mi",
                price: 250000,
            },
            quantity: 2,
        },
        {
            product: {
                id: "P002",
                name: "Quần tây",
                price: 400000,
            },
            quantity: 1,
        },
    ],
    note: "Giao sau 18h",
};
function printOrder(order) {
    console.log("\u0110\u01A1n h\u00E0ng: #".concat(order.orderId));
    console.log("Kh\u00E1ch h\u00E0ng: ".concat(order.customerName));
    console.log("S\u1EA3n ph\u1EA9m:");
    order.items.forEach(function (item) {
        var name = item.product.name;
        var quantity = item.quantity;
        var total = item.product.price * quantity;
        console.log("- ".concat(name, " \u00D7 ").concat(quantity, " \u2192 ").concat(total.toLocaleString("vi-VN"), " VND"));
    });
    var total = calculateOrderTotal(order);
    console.log("T\u1ED5ng c\u1ED9ng: ".concat(total.toLocaleString("vi-VN"), " VND"));
    if (order.note) {
        console.log("Ghi ch\u00FA: ".concat(order.note));
    }
}
printOrder(order);

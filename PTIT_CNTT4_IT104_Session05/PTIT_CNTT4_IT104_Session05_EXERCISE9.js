var Member = /** @class */ (function () {
    function Member(id, name) {
        this.id = id;
        this.name = name;
        this.status = "active";
    }
    Member.prototype.getId = function () {
        return this.id;
    };
    Member.prototype.getName = function () {
        return this.name;
    };
    Member.prototype.getStatus = function () {
        return this.status;
    };
    Member.prototype.setStatus = function (newStatus) {
        this.status = newStatus;
    };
    return Member;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.members = [];
    }
    Library.prototype.registerMember = function (id, name) {
        var newMember = new Member(id, name);
        this.members.push(newMember);
        console.log("\u0110\u00E3 \u0111\u0103ng k\u00FD th\u00E0nh vi\u00EAn: ".concat(name));
    };
    Library.prototype.blockMember = function (id) {
        var member = this.members.find(function (m) { return m.getId() === id; });
        if (member) {
            member.setStatus("blocked");
            console.log("Th\u00E0nh vi\u00EAn ID ".concat(id, " \u0111\u00E3 b\u1ECB kh\u00F3a."));
        }
        else {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y th\u00E0nh vi\u00EAn c\u00F3 ID ".concat(id, "."));
        }
    };
    Library.prototype.showMembers = function () {
        console.log("Danh sách thành viên:");
        if (this.members.length === 0) {
            console.log("Không có thành viên nào.");
            return;
        }
        this.members.forEach(function (m) {
            console.log("ID: ".concat(m.getId(), " | T\u00EAn: ").concat(m.getName(), " | Tr\u1EA1ng th\u00E1i: ").concat(m.getStatus()));
        });
    };
    return Library;
}());
var myLibrary = new Library();
myLibrary.registerMember(1, "Nguyễn Văn A");
myLibrary.registerMember(2, "Trần Thị B");
myLibrary.registerMember(3, "Lê Văn C");
myLibrary.showMembers();
myLibrary.blockMember(2);
console.log("Sau khi khóa thành viên:");
myLibrary.showMembers();

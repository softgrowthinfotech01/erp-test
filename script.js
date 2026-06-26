
// ================= SIDEBAR =================

function sidebarToggle() {

    const sidebar = document.getElementById("sidebar");

    if (window.innerWidth < 768) {
        // MOBILE
        sidebar.classList.toggle("-translate-x-full");
    } else {
        // DESKTOP
        sidebar.classList.toggle("sidebar-collapsed");

        // ✅ DEBUG (check in console)
        console.log("Sidebar classes:", sidebar.classList.toString());
    }
}


// ================= MENU =================

function toggleMenu(menuId) {
    const menu = document.getElementById(menuId);
    if (menu) {
        menu.classList.toggle("hidden");
    }
}


// ================= PROFILE =================

function profileToggle(event) {
    event.stopPropagation();

    const dropdown = document.getElementById("ProfileDropDown");
    dropdown.classList.toggle("hidden");
}


// CLOSE DROPDOWN OUTSIDE CLICK
document.addEventListener("click", function (event) {

    const dropdown = document.getElementById("ProfileDropDown");
    const profileArea = event.target.closest(".profile-area");

    if (!profileArea && dropdown) {
        dropdown.classList.add("hidden");
    }

});

function toggleMenu(menuId){

    const menu = document.getElementById(menuId);
    const arrow = document.getElementById("adminArrow");

    if(menu){
        menu.classList.toggle("hidden");
        arrow.classList.toggle("rotate-90"); // simple rotation
    }
}
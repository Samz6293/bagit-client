export const dashboardPaths = {
    customer: "/dashboard",
    operator: "/operator/dashboard",
    admin: "/admin/dashboard",
};

// shown in the bar at the top of each overview
export const dashboardNames = {
    customer: "Customer dashboard",
    operator: "Operator dashboard",
    admin: "Admin dashboard",
};

export const profilePaths = {
    customer: "/dashboard/profile",
    operator: "/operator/profile",
    admin: "/admin/profile",
};

// where each role's private pages live
export const areaPaths = {
    customer: "/dashboard",
    operator: "/operator",
    admin: "/admin",
};

// whose pages these are: /admin/requests is admin
// the proxy keeps everyone in their own area, so this is also the role of the person looking
export function getAreaRole(pathname: string) {
    if (pathname.startsWith(areaPaths.admin)) return "admin";
    if (pathname.startsWith(areaPaths.operator)) return "operator";
    return "customer";
}

// where to go after login: the page they first asked for (/login?next=/dashboard/payments), or their own dashboard
// next only counts inside their own area, so a link can't send anyone to another website
export function getPathAfterLogin(role: keyof typeof areaPaths, search: string) {
    const next = new URLSearchParams(search).get("next");
    return next?.startsWith(areaPaths[role]) ? next : dashboardPaths[role];
}

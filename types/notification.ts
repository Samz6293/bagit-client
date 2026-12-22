// one notification under the bell, as GET /notifications sends it
export interface Notification {
    _id: string
    text: string        // "BG-1038 was approved. Omar Aziz will collect it"
    link: string        // the page it opens: "/dashboard/requests/…"
    isRead: boolean
    createdAt: string
}

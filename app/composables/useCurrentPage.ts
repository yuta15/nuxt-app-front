import { ref } from "vue"
import { capitalize } from "~/utils/capitalize";

export const useCurrentPage = () => {
    const router = useRoute();
    let currentPath = (router.path)
    if (currentPath === "/") {
        currentPath = 'Home'
    } else {
        currentPath = currentPath.slice(1)
    }
    const currentPathName = ref(capitalize(currentPath))
    return currentPathName
}
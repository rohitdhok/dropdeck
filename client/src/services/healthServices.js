import { api_url } from "../api/api_url";

export async function fetchApiHealth() {
    const response = await fetch(`${api_url}/api/health`)
    const data = response.json()
    return data
}
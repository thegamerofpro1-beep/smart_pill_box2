import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY='pillbox.role';
export async function setRole(role:'patient'|'caregiver'){ await AsyncStorage.setItem(KEY, role); }
export async function getRole(){ const v=await AsyncStorage.getItem(KEY); return (v==='patient'||v==='caregiver')?v:null; }
export async function clearRole(){ await AsyncStorage.removeItem(KEY); }

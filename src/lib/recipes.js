import {
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    serverTimestamp
} from 'firebase/firestore'

import { db } from './firebase'

const recipesCollection = collection(db, 'recipes')


export async function createRecipe(recipe, uid) {
    if (!uid) {
        throw new Error('인증 정보가 없습니다.')
    }

    const docRef = await addDoc(recipesCollection, {
        name: recipe.name.trim(),
        ingredients: recipe.ingredients.trim(),
        instructions: recipe.instructions.trim(),
        ownerId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    })

    return docRef.id
}


export async function getRecipes(uid) {
    if (!uid) {
        throw new Error('인증 정보가 없습니다.')
    }

    const q = query(
        recipesCollection,
        where('ownerId', '==', uid)
    )

    const snapshot = await getDocs(q)

    return snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id
    }))
}


export async function getRecipeById(id, uid) {
    if (!uid) {
        throw new Error('인증 정보가 없습니다.')
    }

    const docRef = doc(db, 'recipes', id)
    const snapshot = await getDoc(docRef)

    if (!snapshot.exists()) {
        throw new Error('레시피를 찾을 수 없습니다.')
    }

    const data = snapshot.data()

    if (data.ownerId !== uid) {
        throw new Error('조회 권한이 없습니다.')
    }

    return {
        ...data,
        id: snapshot.id
    }
}


export async function updateRecipe(id, recipe, uid) {
    if (!uid) {
        throw new Error('인증 정보가 없습니다.')
    }

    await getRecipeById(id, uid)

    const docRef = doc(db, 'recipes', id)

    await updateDoc(docRef, {
        name: recipe.name.trim(),
        ingredients: recipe.ingredients.trim(),
        instructions: recipe.instructions.trim(),
        updatedAt: serverTimestamp()
    })
}


export async function deleteRecipe(id, uid) {
    if (!uid) {
        throw new Error('인증 정보가 없습니다.')
    }

    await getRecipeById(id, uid)

    const docRef = doc(db, 'recipes', id)

    await deleteDoc(docRef)
}

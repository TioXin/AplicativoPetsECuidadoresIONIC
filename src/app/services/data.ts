import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  doc,
  collectionData,
  docData,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from '@angular/fire/firestore'
import { Observable } from 'rxjs';

export interface pets {
  id?: string;
  nome: string;
  especie: string;
  raca: string;
  idade: number;
  descricao: string;
  createdAt?: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private firestore: Firestore) {}

  getItems(): Observable<pets[]> {
    const petsCollectionRef = collection(this.firestore, 'pets'); 
    const q = query(petsCollectionRef, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<pets[]>;
  }

  getItem(id: string): Observable<pets | undefined> {
    const petDocRef = doc(this.firestore, `pets/${id}`);
    return docData(petDocRef, { idField: 'id' }) as Observable<pets | undefined>;
  }

  addItem(item: pets) {
    const petsCollectionRef = collection(this.firestore, 'pets');
    return addDoc(petsCollectionRef, { ...item, createdAt: Date.now() });
  }

  updateItem(item: pets) {
    const petDocRef = doc(this.firestore, `pets/${item.id}`);
    return updateDoc(petDocRef, {
      nome: item.nome,
      especie: item.especie,
      raca: item.raca,
      idade: item.idade,
      descricao: item.descricao
    });
  }

  deleteItem(id: string) {
    const petDocRef = doc(this.firestore, `pets/${id}`);
    return deleteDoc(petDocRef);
  }
}
